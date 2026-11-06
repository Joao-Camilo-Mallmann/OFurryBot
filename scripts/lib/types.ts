// Shared types for the theme scripts.

// ---- Schedule -------------------------------------------------------------

export interface ThemeSchedule {
  // "MM-DD" for fixed dates, or "easter" for Easter Sunday (moves every year).
  eventDate: string;
  fallbackTheme: string;
}

export type Phase = "warmup" | "event" | "after";

export interface EventWindow {
  eventDate: Date;
  warmupStart: Date;
  eventWeekStart: Date;
  eventWeekEnd: Date;
  afterEnd: Date;
  returnDate: Date;
}

export interface ResolvedTheme<T> {
  active: T;
  isFallback: boolean;
  phase?: Phase;
  window?: EventWindow;
}

// ---- Theme (themes/<id>/theme.json) ---------------------------------------

export interface ThemeConfig {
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

// ---- Discord --------------------------------------------------------------

export interface ChannelState {
  name: string;
  topic?: string | null;
}

export interface RoleState {
  name: string;
  color: number;
  hoist: boolean;
}

export interface CurrentState {
  guild: { name: string };
  channels: Map<string, ChannelState>;
  roles: Map<string, RoleState>;
}
