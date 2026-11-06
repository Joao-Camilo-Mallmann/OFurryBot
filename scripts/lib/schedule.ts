// ---------------------------------------------------------------------------
// Event calendar. Weeks always run Monday → Sunday:
//   warm-up    : the Mon–Sun week before the event week
//   event week : the Mon–Sun week that contains the event date
//   after      : 4 days (Mon–Thu) after the event week
//   then       : back to base-onu on Friday
// Pure date logic: no filesystem, no Discord.
// ---------------------------------------------------------------------------

import type { EventWindow, Phase, ResolvedTheme, ThemeSchedule } from "./types";

const AFTER_DAYS = 4;

const PHASE_PRIORITY: Record<Phase, number> = { event: 3, after: 2, warmup: 1 };

export const PHASE_LABEL: Record<Phase, string> = {
  warmup: "Aquecimento",
  event: "Semana do evento",
  after: "Pós-evento",
};

// ---- Date helpers ---------------------------------------------------------

function addDays(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

export function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function formatShort(date: Date): string {
  const weekday = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"][
    date.getDay()
  ];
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

// ---- Windows --------------------------------------------------------------

function eventDateFor(schedule: ThemeSchedule, year: number): Date {
  if (schedule.eventDate === "easter") return easterSunday(year);
  const [m, d] = schedule.eventDate.split("-").map(Number);
  if (!m || !d) {
    throw new Error(
      `schedule.eventDate inválido: "${schedule.eventDate}" (use "MM-DD" ou "easter")`,
    );
  }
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

export function describeWindow(w: EventWindow): string {
  return `${formatShort(w.warmupStart)} até ${formatShort(w.afterEnd)}`;
}

// When windows overlap (e.g. Christmas → New Year, Easter → ONU Anniversary),
// the theme in its event week wins over one in its "after" days, which wins over warm-up.
export function resolveThemeForDate<
  T extends { id: string; schedule?: ThemeSchedule },
>(themes: T[], today: Date, baseId = "base-onu"): ResolvedTheme<T> {
  let best: {
    theme: T;
    phase: Phase;
    window: EventWindow;
    score: number;
    distance: number;
  } | null = null;

  for (const theme of themes) {
    if (!theme.schedule) continue;
    for (const year of [
      today.getFullYear() - 1,
      today.getFullYear(),
      today.getFullYear() + 1,
    ]) {
      const window = windowFor(eventDateFor(theme.schedule, year));
      const phase = phaseOn(today, window);
      if (!phase) continue;
      const score = PHASE_PRIORITY[phase];
      const distance = Math.abs(window.eventDate.getTime() - today.getTime());
      if (
        !best ||
        score > best.score ||
        (score === best.score && distance < best.distance)
      ) {
        best = { theme, phase, window, score, distance };
      }
    }
  }

  if (best)
    return {
      active: best.theme,
      isFallback: false,
      phase: best.phase,
      window: best.window,
    };
  return { active: themes.find((t) => t.id === baseId)!, isFallback: true };
}
