import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

interface ThemeSchedule {
  // "MM-DD" for fixed dates, or "easter" for Easter Sunday (moves every year).
  eventDate: string;
  fallbackTheme: string;
}

interface ThemeConfig {
  id: string;
  name: string;
  description: string;
  guildId: string;
  schedule?: ThemeSchedule;
  server: {
    name: string;
    icon?: string;
    animatedIcon?: string;
  };
  categories: Array<{
    id: string;
    slot: string;
    name: string;
    position: number;
  }>;
  channels: Array<{
    id: string;
    slot: string;
    type: "TEXT" | "VOICE";
    categoryId: string;
    name: string;
    topic?: string;
  }>;
  roles: {
    hierarchy: Array<{
      id: string;
      slot: string;
      name: string;
      color: string;
      hoist: boolean;
    }>;
    separators: Array<{
      id: string;
      position: number;
      name: string;
    }>;
  };
}

const DISCORD_API = "https://discord.com/api/v10";
const THEMES_DIR = join(process.cwd(), "themes");

function hexToInt(hex: string | null | undefined): number {
  if (!hex || hex === "None") return 0;
  return parseInt(hex.replace("#", ""), 16);
}

// ---------------------------------------------------------------------------
// Event window (weeks always run Monday → Sunday):
//   warm-up    : the Mon–Sun week before the event week
//   event week : the Mon–Sun week that contains the event date
//   after      : 4 days (Mon–Thu) after the event week
//   then       : back to base-onu on Friday
// ---------------------------------------------------------------------------
const AFTER_DAYS = 4;

type Phase = "warmup" | "event" | "after";
const PHASE_PRIORITY: Record<Phase, number> = { event: 3, after: 2, warmup: 1 };
const PHASE_LABEL: Record<Phase, string> = {
  warmup: "Aquecimento",
  event: "Semana do evento",
  after: "Pós-evento",
};

interface EventWindow {
  eventDate: Date;
  warmupStart: Date;
  eventWeekStart: Date;
  eventWeekEnd: Date;
  afterEnd: Date;
  returnDate: Date;
}

function addDays(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function formatShort(date: Date): string {
  const weekday = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"][date.getDay()];
  const d = String(date.getDate()).padStart(2, "0");
  const m = String(date.getMonth() + 1).padStart(2, "0");
  return `${weekday} ${d}/${m}`;
}

// Anonymous Gregorian algorithm (Meeus/Jones/Butcher).
function easterSunday(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month - 1, day);
}

function eventDateFor(schedule: ThemeSchedule, year: number): Date {
  if (schedule.eventDate === "easter") return easterSunday(year);
  const [m, d] = schedule.eventDate.split("-").map(Number);
  return new Date(year, m - 1, d);
}

function windowFor(eventDate: Date): EventWindow {
  const daysSinceMonday = (eventDate.getDay() + 6) % 7;
  const eventWeekStart = addDays(eventDate, -daysSinceMonday);
  const eventWeekEnd = addDays(eventWeekStart, 6);
  const afterEnd = addDays(eventWeekEnd, AFTER_DAYS);
  return {
    eventDate,
    warmupStart: addDays(eventWeekStart, -7),
    eventWeekStart,
    eventWeekEnd,
    afterEnd,
    returnDate: addDays(afterEnd, 1),
  };
}

function phaseOn(day: Date, w: EventWindow): Phase | null {
  if (day < w.warmupStart || day > w.afterEnd) return null;
  if (day < w.eventWeekStart) return "warmup";
  if (day <= w.eventWeekEnd) return "event";
  return "after";
}

// Next occurrence of the theme's window that hasn't ended yet (or the one in progress).
function upcomingWindow(schedule: ThemeSchedule, today: Date): EventWindow {
  for (const year of [today.getFullYear() - 1, today.getFullYear(), today.getFullYear() + 1]) {
    const w = windowFor(eventDateFor(schedule, year));
    if (w.afterEnd >= today) return w;
  }
  return windowFor(eventDateFor(schedule, today.getFullYear() + 1));
}

// Accepts --date=YYYY-MM-DD (or MM-DD for the current year).
function parseDateArg(arg: string | undefined): Date {
  if (!arg) return startOfDay(new Date());
  const parts = arg.split("-").map(Number);
  if (parts.length === 3) return new Date(parts[0], parts[1] - 1, parts[2]);
  if (parts.length === 2) return new Date(new Date().getFullYear(), parts[0] - 1, parts[1]);
  throw new Error(`Data inválida em --date: "${arg}" (use YYYY-MM-DD)`);
}

function loadAllThemes(): ThemeConfig[] {
  const dirs = readdirSync(THEMES_DIR).filter((d) =>
    existsSync(join(THEMES_DIR, d, "theme.json"))
  );
  return dirs.map((d) =>
    JSON.parse(readFileSync(join(THEMES_DIR, d, "theme.json"), "utf8"))
  );
}

interface ResolvedTheme {
  active: ThemeConfig;
  isFallback: boolean;
  phase?: Phase;
  window?: EventWindow;
}

// When windows overlap (e.g. Christmas → New Year, Easter → ONU Anniversary),
// the theme in its event week wins over one in its "after" days, which wins over warm-up.
function resolveThemeForDate(today: Date): ResolvedTheme {
  const all = loadAllThemes();
  let best: (ResolvedTheme & { score: number; distance: number }) | null = null;

  for (const theme of all) {
    if (!theme.schedule) continue;
    for (const year of [today.getFullYear() - 1, today.getFullYear(), today.getFullYear() + 1]) {
      const window = windowFor(eventDateFor(theme.schedule, year));
      const phase = phaseOn(today, window);
      if (!phase) continue;
      const score = PHASE_PRIORITY[phase];
      const distance = Math.abs(window.eventDate.getTime() - today.getTime());
      if (!best || score > best.score || (score === best.score && distance < best.distance)) {
        best = { active: theme, isFallback: false, phase, window, score, distance };
      }
    }
  }

  if (best) return { active: best.active, isFallback: false, phase: best.phase, window: best.window };
  const base = all.find((t) => t.id === "base-onu")!;
  return { active: base, isFallback: true };
}

function describeWindow(w: EventWindow): string {
  return `${formatShort(w.warmupStart)} até ${formatShort(w.afterEnd)}`;
}

function loadIconAsDataUri(themeDir: string, iconRelPath?: string): string | null {
  if (!iconRelPath || iconRelPath.startsWith("http")) return null;
  const fullPath = join(themeDir, iconRelPath);
  if (!existsSync(fullPath)) return null;
  const ext = extname(fullPath).toLowerCase();
  const mime = ext === ".gif" ? "image/gif" : ext === ".jpg" || ext === ".jpeg" ? "image/jpeg" : "image/png";
  const base64 = readFileSync(fullPath).toString("base64");
  return `data:${mime};base64,${base64}`;
}

async function discordRequest(endpoint: string, method: string, token: string, body?: unknown) {
  const res = await fetch(`${DISCORD_API}${endpoint}`, {
    method,
    headers: {
      Authorization: `Bot ${token}`,
      "Content-Type": "application/json",
      "User-Agent": "DiscordBot (https://github.com/Joao-Camilo-Mallmann/OFurryBot, 1.0)",
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Discord API error (${res.status}) on ${endpoint}: ${errText}`);
  }
  return res.json();
}

interface CurrentState {
  guild: { name: string };
  channels: Map<string, { name: string; topic?: string | null }>;
  roles: Map<string, { name: string; color: number; hoist: boolean }>;
}

// Lê o estado atual do servidor para só enviar PATCH do que realmente mudou
// (o Discord limita renomear canais a 2x a cada 10 minutos por canal).
async function fetchCurrentState(guildId: string, token: string): Promise<CurrentState> {
  const [guild, channels, roles] = await Promise.all([
    discordRequest(`/guilds/${guildId}`, "GET", token),
    discordRequest(`/guilds/${guildId}/channels`, "GET", token),
    discordRequest(`/guilds/${guildId}/roles`, "GET", token),
  ]);
  return {
    guild,
    channels: new Map(channels.map((c: any) => [c.id, c])),
    roles: new Map(roles.map((r: any) => [r.id, r])),
  };
}

async function main() {
  const args = process.argv.slice(2);
  const isDryRun = args.includes("--dry-run");
  const isList = args.includes("--list");
  const isSchedule = args.includes("--schedule");
  const isAuto = args.includes("--auto");
  const isForce = args.includes("--force");
  const dateArg = args.find((a) => a.startsWith("--date="))?.split("=")[1];
  const today = parseDateArg(dateArg);
  const todayLabel = formatDate(today);

  if (isSchedule) {
    const all = loadAllThemes()
      .filter((t) => t.schedule)
      .map((t) => ({ theme: t, window: upcomingWindow(t.schedule!, today) }))
      .sort((a, b) => a.window.warmupStart.getTime() - b.window.warmupStart.getTime());
    console.log(
      `📅 Próximos eventos (semanas de seg a dom: 1 semana de aquecimento + semana do evento + ${AFTER_DAYS} dias depois):\n`
    );
    for (const { theme: t, window: w } of all) {
      console.log(`🎯 ${t.name} (${t.id})`);
      console.log(`   • Data do evento   : ${formatShort(w.eventDate)}/${w.eventDate.getFullYear()}`);
      console.log(`   • Aquecimento      : ${formatShort(w.warmupStart)} a ${formatShort(addDays(w.eventWeekStart, -1))}`);
      console.log(`   • Semana do evento : ${formatShort(w.eventWeekStart)} a ${formatShort(w.eventWeekEnd)}`);
      console.log(`   • Pós-evento       : ${formatShort(addDays(w.eventWeekEnd, 1))} a ${formatShort(w.afterEnd)}`);
      console.log(`   • Depois           : "${t.schedule!.fallbackTheme}" a partir de ${formatShort(w.returnDate)} (se nenhum outro evento estiver ativo)\n`);
    }
    const resolved = resolveThemeForDate(today);
    console.log(
      `📌 Status em [${todayLabel}]: Tema Ativo = "${resolved.active.id}" (${resolved.active.server.name})${
        resolved.isFallback ? " [Fora de janela de evento]" : ` [${PHASE_LABEL[resolved.phase!]}]`
      }`
    );
    return;
  }

  let themeArg = args.find((a) => !a.startsWith("--"));

  if (isAuto) {
    const resolved = resolveThemeForDate(today);
    themeArg = resolved.active.id;
    console.log(
      `🤖 [Modo Automático - Data ${todayLabel}] -> Selecionado: "${themeArg}" (${
        resolved.isFallback
          ? "Fora de janela de evento -> Base ONU"
          : `${PHASE_LABEL[resolved.phase!]} · janela ${describeWindow(resolved.window!)}`
      })`
    );
  }

  if (isList || !themeArg) {
    const all = loadAllThemes();
    const resolved = resolveThemeForDate(today);
    console.log("🎨 Temas disponíveis no OFurryBot:");
    for (const data of all) {
      const schedInfo = data.schedule
        ? `[Próxima janela: ${describeWindow(upcomingWindow(data.schedule, today))}]`
        : `[Tema Permanente / Fallback]`;
      const activeMarker = resolved.active.id === data.id ? " 👈 ATIVO HOJE" : "";
      console.log(`  • ${data.id.padEnd(14)} → ${data.name.padEnd(36)} ${schedInfo}${activeMarker}`);
    }
    console.log("\nUso:");
    console.log("  bun run theme:list          # Lista os temas e mostra qual está ativo hoje");
    console.log("  bun run theme:schedule      # Exibe as datas da próxima janela de cada evento");
    console.log("  bun run theme:dry <tema>    # Simula as alterações sem tocar no Discord");
    console.log("  bun run theme <tema>        # Aplica o tema manualmente no servidor Discord");
    console.log("  bun run theme:auto          # Aplica automaticamente o tema da semana ou restaura a base-onu");
    console.log("  bun run theme <tema> --force # Reenvia tudo (inclusive o ícone), mesmo sem diferença");
    return;
  }

  const themeDir = join(THEMES_DIR, themeArg);
  const themePath = join(themeDir, "theme.json");
  if (!existsSync(themePath)) {
    console.error(`❌ Tema "${themeArg}" não encontrado em themes/${themeArg}/theme.json`);
    process.exit(1);
  }

  const theme: ThemeConfig = JSON.parse(readFileSync(themePath, "utf8"));
  const guildId = process.env.DISCORD_GUILD_ID || theme.guildId;
  const token = process.env.DISCORD_TOKEN;
  const iconDataUri = loadIconAsDataUri(themeDir, theme.server.icon);

  console.log(`\n=============================================================`);
  console.log(`🎨 Aplicando Tema: ${theme.name} (${theme.id})`);
  console.log(`🏛️  Servidor Alvo : ${theme.server.name} (ID: ${guildId})`);
  if (theme.schedule) {
    console.log(
      `📅 Janela        : ${describeWindow(upcomingWindow(theme.schedule, today))} -> Volta p/ ${theme.schedule.fallbackTheme}`
    );
  } else {
    console.log(`📅 Ciclo         : Permanente (Base Oficial - fora de temporada de eventos)`);
  }
  console.log(`🖼️  Ícone Local   : ${iconDataUri ? `${theme.server.icon} (Carregado ✅)` : "Não encontrado / Remoto"}`);
  console.log(`🧪 Modo          : ${isDryRun ? "SIMULAÇÃO (--dry-run)" : "PRODUÇÃO (Alterando no Discord)"}${isForce ? " [--force]" : ""}`);
  console.log(`=============================================================\n`);

  if (!isDryRun && !token) {
    console.error("❌ Variável DISCORD_TOKEN não definida no arquivo .env!");
    process.exit(1);
  }

  // Com token (inclusive em --dry-run) compara com o estado atual; sem token, mostra tudo.
  const current = token && !isForce ? await fetchCurrentState(guildId, token) : null;
  const UNCHANGED = " (sem alteração)";
  let changes = 0;

  // 1. Nome e Ícone do Servidor
  // O ícone não dá para comparar (a API só devolve um hash), então só é enviado
  // quando o nome do servidor muda (troca de tema) ou com --force.
  const serverChanged = !current || current.guild.name !== theme.server.name;
  const sendIcon = serverChanged && !!iconDataUri;
  console.log(
    `[Servidor] Nome -> "${theme.server.name}"${sendIcon ? ` + Ícone (${theme.server.icon})` : ""}${serverChanged ? "" : UNCHANGED}`
  );
  if (serverChanged) {
    changes++;
    if (!isDryRun && token) {
      await discordRequest(`/guilds/${guildId}`, "PATCH", token, {
        name: theme.server.name,
        ...(sendIcon ? { icon: iconDataUri } : {}),
      });
    }
  }

  // 2. Categorias
  console.log(`\n[Categorias (${theme.categories.length})]`);
  for (const cat of theme.categories) {
    const changed = !current || current.channels.get(cat.id)?.name !== cat.name;
    console.log(`  📁 (${cat.id}) -> "${cat.name}"${changed ? "" : UNCHANGED}`);
    if (!changed) continue;
    changes++;
    if (!isDryRun && token) {
      await discordRequest(`/channels/${cat.id}`, "PATCH", token, {
        name: cat.name,
      });
    }
  }

  // 3. Canais
  console.log(`\n[Canais (${theme.channels.length})]`);
  for (const ch of theme.channels) {
    const icon = ch.type === "TEXT" ? "#" : "🔊";
    const cur = current?.channels.get(ch.id);
    const topicChanged = ch.type === "TEXT" && ch.topic !== undefined && (cur?.topic ?? "") !== ch.topic;
    const changed = !cur || cur.name !== ch.name || topicChanged;
    console.log(`  ${icon} (${ch.id}) -> "${ch.name}"${changed ? "" : UNCHANGED}`);
    if (!changed) continue;
    changes++;
    if (!isDryRun && token) {
      await discordRequest(`/channels/${ch.id}`, "PATCH", token, {
        name: ch.name,
        ...(ch.type === "TEXT" && ch.topic !== undefined ? { topic: ch.topic } : {}),
      });
    }
  }

  // 4. Cargos da Hierarquia Principal
  console.log(`\n[Hierarquia Principal (${theme.roles.hierarchy.length})]`);
  for (const role of theme.roles.hierarchy) {
    const cur = current?.roles.get(role.id);
    const changed = !cur || cur.name !== role.name || cur.color !== hexToInt(role.color) || cur.hoist !== role.hoist;
    console.log(`  🛡️  (${role.id}) -> "${role.name}" [Cor: ${role.color}]${changed ? "" : UNCHANGED}`);
    if (!changed) continue;
    changes++;
    if (!isDryRun && token) {
      await discordRequest(`/guilds/${guildId}/roles/${role.id}`, "PATCH", token, {
        name: role.name,
        color: hexToInt(role.color),
        hoist: role.hoist,
      });
    }
  }

  // 5. Separadores Visuais de Cargos
  console.log(`\n[Separadores de Cargos (${theme.roles.separators.length})]`);
  for (const sep of theme.roles.separators) {
    const changed = !current || current.roles.get(sep.id)?.name !== sep.name;
    console.log(`  ➖ (${sep.id}) -> "${sep.name}"${changed ? "" : UNCHANGED}`);
    if (!changed) continue;
    changes++;
    if (!isDryRun && token) {
      await discordRequest(`/guilds/${guildId}/roles/${sep.id}`, "PATCH", token, {
        name: sep.name,
      });
    }
  }

  if (current && changes === 0) {
    console.log(`\n✅ Tema "${theme.name}" já está ativo, nada a alterar.`);
    return;
  }
  console.log(`\n✅ Tema "${theme.name}" ${isDryRun ? "simulado" : "aplicado"} com sucesso! (${changes} alteração(ões))`);
}

main().catch((err) => {
  console.error("❌ Erro ao executar o tema:", err);
  process.exit(1);
});
