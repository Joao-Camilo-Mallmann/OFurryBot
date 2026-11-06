// Thin Discord REST client: one request helper + a snapshot of the server's current state.

import type { ChannelState, CurrentState, RoleState } from "./types";

const DISCORD_API = "https://discord.com/api/v10";

export async function discordRequest<T = unknown>(
  endpoint: string,
  method: string,
  token: string,
  body?: unknown,
): Promise<T> {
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
  return (await res.json()) as T;
}

// Lê o estado atual do servidor para só enviar PATCH do que realmente mudou
// (o Discord limita renomear canais a 2x a cada 10 minutos por canal).
export async function fetchCurrentState(guildId: string, token: string): Promise<CurrentState> {
  const [guild, channels, roles] = await Promise.all([
    discordRequest<CurrentState["guild"]>(`/guilds/${guildId}`, "GET", token),
    discordRequest<Array<{ id: string } & ChannelState>>(
      `/guilds/${guildId}/channels`,
      "GET",
      token,
    ),
    discordRequest<Array<{ id: string } & RoleState>>(
      `/guilds/${guildId}/roles`,
      "GET",
      token,
    ),
  ]);
  return {
    guild,
    channels: new Map(channels.map((c) => [c.id, c])),
    roles: new Map(roles.map((r) => [r.id, r])),
  };
}
