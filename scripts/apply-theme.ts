// Runs once a day (GitHub Actions). Picks the theme for today's date and
// applies it to the Discord server. No arguments: the calendar decides.
import { discordRequest, fetchCurrentState } from "./lib/discord";
import {
  PHASE_LABEL,
  describeWindow,
  formatDate,
  resolveThemeForDate,
  startOfDay,
} from "./lib/schedule";
import type { ThemeConfig } from "./lib/types";

const THEMES_DIR = `${import.meta.dir}/../themes`;
const UNCHANGED = " (sem alteração)";

function hexToInt(hex: string | null | undefined): number {
  if (!hex || hex === "None") return 0;
  return parseInt(hex.replace("#", ""), 16);
}

async function loadAllThemes(): Promise<ThemeConfig[]> {
  const files: string[] = [];
  for await (const file of new Bun.Glob("*/theme.json").scan({
    cwd: THEMES_DIR,
  })) {
    files.push(file);
  }
  files.sort();
  return Promise.all(
    files.map((file) => Bun.file(`${THEMES_DIR}/${file}`).json()),
  );
}

async function loadIconAsDataUri(
  themeDir: string,
  iconRelPath?: string,
): Promise<string | null> {
  if (!iconRelPath || iconRelPath.startsWith("http")) return null;
  const file = Bun.file(`${themeDir}/${iconRelPath}`);
  if (!(await file.exists())) return null;
  const bytes = new Uint8Array(await file.arrayBuffer());
  return `data:${file.type};base64,${bytes.toBase64()}`;
}

// Compares the server with the theme and only PATCHes what actually differs
// (Discord rate-limits channel renames).
async function applyTheme(theme: ThemeConfig, guildId: string, token: string) {
  const iconDataUri = await loadIconAsDataUri(
    `${THEMES_DIR}/${theme.id}`,
    theme.server.icon,
  );
  const current = await fetchCurrentState(guildId, token);
  let changes = 0;

  // 1. Server name and icon.
  // The icon can't be compared (the API only returns a hash), so it is only
  // sent when the server name changes, i.e. on a theme switch.
  const serverChanged = current.guild.name !== theme.server.name;
  const sendIcon = serverChanged && !!iconDataUri;
  console.log(
    `[Servidor] Nome -> "${theme.server.name}"${sendIcon ? ` + Ícone (${theme.server.icon})` : ""}${serverChanged ? "" : UNCHANGED}`,
  );
  if (serverChanged) {
    changes++;
    await discordRequest(`/guilds/${guildId}`, "PATCH", token, {
      name: theme.server.name,
      ...(sendIcon ? { icon: iconDataUri } : {}),
    });
  }

  // 2. Categories
  console.log(`\n[Categorias (${theme.categories.length})]`);
  for (const cat of theme.categories) {
    const changed = current.channels.get(cat.id)?.name !== cat.name;
    console.log(`  📁 (${cat.id}) -> "${cat.name}"${changed ? "" : UNCHANGED}`);
    if (!changed) continue;
    changes++;
    await discordRequest(`/channels/${cat.id}`, "PATCH", token, {
      name: cat.name,
    });
  }

  // 3. Channels
  console.log(`\n[Canais (${theme.channels.length})]`);
  for (const ch of theme.channels) {
    const icon = ch.type === "TEXT" ? "#" : "🔊";
    const cur = current.channels.get(ch.id);
    const topicChanged =
      ch.type === "TEXT" &&
      ch.topic !== undefined &&
      (cur?.topic ?? "") !== ch.topic;
    const changed = !cur || cur.name !== ch.name || topicChanged;
    console.log(
      `  ${icon} (${ch.id}) -> "${ch.name}"${changed ? "" : UNCHANGED}`,
    );
    if (!changed) continue;
    changes++;
    await discordRequest(`/channels/${ch.id}`, "PATCH", token, {
      name: ch.name,
      ...(ch.type === "TEXT" && ch.topic !== undefined
        ? { topic: ch.topic }
        : {}),
    });
  }

  // 4. Main role hierarchy
  console.log(`\n[Hierarquia Principal (${theme.roles.hierarchy.length})]`);
  for (const role of theme.roles.hierarchy) {
    const cur = current.roles.get(role.id);
    const changed =
      !cur ||
      cur.name !== role.name ||
      cur.color !== hexToInt(role.color) ||
      cur.hoist !== role.hoist;
    console.log(
      `  🛡️  (${role.id}) -> "${role.name}" [Cor: ${role.color}]${changed ? "" : UNCHANGED}`,
    );
    if (!changed) continue;
    changes++;
    await discordRequest(
      `/guilds/${guildId}/roles/${role.id}`,
      "PATCH",
      token,
      {
        name: role.name,
        color: hexToInt(role.color),
        hoist: role.hoist,
      },
    );
  }

  // 5. Role separators
  console.log(`\n[Separadores de Cargos (${theme.roles.separators.length})]`);
  for (const sep of theme.roles.separators) {
    const changed = current.roles.get(sep.id)?.name !== sep.name;
    console.log(`  ➖ (${sep.id}) -> "${sep.name}"${changed ? "" : UNCHANGED}`);
    if (!changed) continue;
    changes++;
    await discordRequest(`/guilds/${guildId}/roles/${sep.id}`, "PATCH", token, {
      name: sep.name,
    });
  }

  if (changes === 0) {
    console.log(`\n✅ Tema "${theme.name}" já está ativo, nada a alterar.`);
    return;
  }
  console.log(
    `\n✅ Tema "${theme.name}" aplicado com sucesso! (${changes} alteração(ões))`,
  );
}

async function main() {
  const token = Bun.env.DISCORD_TOKEN;
  if (!token) throw new Error("Variável DISCORD_TOKEN não definida!");

  const today = startOfDay(new Date());
  const resolved = resolveThemeForDate(await loadAllThemes(), today);
  const theme = resolved.active;
  const guildId = Bun.env.DISCORD_GUILD_ID || theme.guildId;

  console.log(
    `🤖 [${formatDate(today)}] -> "${theme.id}" (${
      resolved.isFallback
        ? "fora de janela de evento -> Base ONU"
        : `${PHASE_LABEL[resolved.phase!]} · janela ${describeWindow(resolved.window!)}`
    })\n`,
  );

  await applyTheme(theme, guildId, token);
}

// An uncaught error makes Bun exit with code 1, which fails the workflow run.
await main();
