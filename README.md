<p align="center">
  <img src="./assets/bot-icon.png" width="180" alt="OFurryBot icon" />
</p>

# OFurryBot 🐾

**OFurryBot** is a seasonal theme manager bot built for the **Organização das Nações Unidas (ONU)** Discord server.

It automatically updates the server's visual identity throughout the year—changing the **server name**, **icon**, **categories**, **channels**, and **main role hierarchy** to match special holidays and commemorative dates, and restoring the default look once each event ends.

---

## 🖼️ Seasonal Themes

| 🌐 Official Base (ONU) | 🎂 ONU Anniversary | 🐰 Easter | 🔥 Festa Junina |
| :---: | :---: | :---: | :---: |
| <img src="./themes/base-onu/assets/icon.png" width="110" /> | <img src="./themes/aniversario/assets/icon.png" width="110" /> | <img src="./themes/pascoa/assets/icon.png" width="110" /> | <img src="./themes/festa-junina/assets/icon.png" width="110" /> |
| **Default Theme** | **Mar 31** | **Easter Sunday** | **Jun 24** |

| 🎃 Halloween | 🎄 Christmas | 🎆 New Year |
| :---: | :---: | :---: |
| <img src="./themes/halloween/assets/icon.png" width="110" /> | <img src="./themes/natal/assets/icon.gif" width="110" /> | <img src="./themes/ano-novo/assets/icon.png" width="110" /> |
| **Oct 31** | **Dec 25** | **Jan 1** |

---

## ✨ How It Works

Weeks always run **Monday to Sunday**. Each seasonal theme stays on the server for **18 days**:

1. **Warm-up** (Mon–Sun): the week before the event week.
2. **Event week** (Mon–Sun): the week that contains the holiday.
3. **After the event** (Mon–Thu): only **4 days**.
4. **Back to normal** (Fri): the server returns to `base-onu`.

The windows are calculated from each theme's `schedule.eventDate` (`"MM-DD"`, or `"easter"` for Easter Sunday), so weekdays and Easter are always right for the current year. When two windows overlap, the theme in its **event week** wins over one in its last 4 days, which wins over one in its warm-up — e.g. Christmas hands over straight to New Year, and Easter to the ONU Anniversary.

**Next dates:**

| Theme | Warm-up | Event Week | After (4 days) | Back to `base-onu` |
| :--- | :---: | :---: | :---: | :---: |
| 🎄 Christmas 2026 | Dec 14 – Dec 20 | Dec 21 – Dec 27 | — (New Year takes over) | — |
| 🎆 New Year 2027 | — (still Christmas) | Dec 28 – Jan 3 | Jan 4 – Jan 7 | Fri Jan 8 |
| 🐰 Easter 2027 | Mar 15 – Mar 21 | Mar 22 – Mar 28 | — (Anniversary takes over) | — |
| 🎂 ONU Anniversary 2027 | — (still Easter) | Mar 29 – Apr 4 | Apr 5 – Apr 8 | Fri Apr 9 |
| 🔥 Festa Junina 2027 | Jun 14 – Jun 20 | Jun 21 – Jun 27 | Jun 28 – Jul 1 | Fri Jul 2 |
| 🎃 Halloween 2027 | Oct 18 – Oct 24 | Oct 25 – Oct 31 | Nov 1 – Nov 4 | Fri Nov 5 |

- **During an event window**: The bot applies the holiday theme (custom server name, logo, themed channel names, and role colors/titles).
- **Outside event windows**: The server automatically returns to the default **Official Base (`base-onu`)** theme.
- **Automated Daily Check**: A daily GitHub Actions workflow checks the calendar and updates the server only when a theme transition occurs.

---

## 🚀 Basic Usage

### Requirements
- [Bun](https://bun.sh/) installed
- `DISCORD_TOKEN` and `DISCORD_GUILD_ID` set as GitHub secrets (or in a local `.env`, see [`.env.example`](./.env.example))

### Running

There is a single command and it takes no arguments. It reads today's date, picks the right theme from the calendar and applies it to the server (only what actually changed):

```bash
bun run theme
```

In production nobody runs it by hand: the [`Tema automático`](./.github/workflows/theme-auto.yml) GitHub Actions workflow runs it **every day at 03:17 (Brasília)**, so the server manages itself — it enters each event window, switches between overlapping events, and returns to `base-onu` on its own. The repository needs the `DISCORD_TOKEN` and `DISCORD_GUILD_ID` secrets set.

---

## 📁 Project Structure

- [`themes/`](./themes) — Theme definitions (`theme.json`), visual assets (`icon.png` / `icon.gif`), and previews for each season.
- [`scripts/apply-theme.ts`](./scripts/apply-theme.ts) — Entry point: picks today's theme from the calendar and applies it to the Discord server.
- [`scripts/lib/schedule.ts`](./scripts/lib/schedule.ts) — Event calendar: Monday-based windows, Easter calculation and overlap rules.
- [`scripts/lib/discord.ts`](./scripts/lib/discord.ts) — Discord REST client and a snapshot of the server's current state.
- [`scripts/lib/types.ts`](./scripts/lib/types.ts) — Shared TypeScript types (theme config, schedule/event windows, Discord state).
- [`.github/workflows/theme-auto.yml`](./.github/workflows/theme-auto.yml) — Daily scheduled workflow for automatic theme switching.
- [`.github/workflows/keepalive.yml`](./.github/workflows/keepalive.yml) — Weekly keepalive check that pushes an empty commit after 45 days of inactivity so GitHub Actions does not pause scheduled workflows.
