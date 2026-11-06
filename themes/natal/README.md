# 🎄 Theme: Christmas (`natal`)

Special **Christmas (December)** theme for the ONU. Uses snowy double frames (`❄️ ═══ ... ═══ ❄️`), a dotted vertical separator (`┇`) and a classic Christmas palette (red, gold, pine and emerald).

- **Automation File**: [`theme.json`](./theme.json)
- **Official Christmas Logo (Static)**: [`./assets/icon.png`](./assets/icon.png)
- **Official Christmas Logo (Animated GIF)**: [`./assets/icon.gif`](./assets/icon.gif)
- **Event Window**: Dec 25 — 1 warm-up week + the Mon–Sun week of the event + 4 days (Mon–Thu), then `ano-novo` takes over on the next Monday. Run `bun run theme:schedule` for this year's dates.

<p align="left">
  <img src="./assets/icon.png" width="140" alt="ONU Christmas logo" />
  <img src="./assets/icon.gif" width="140" alt="ONU Christmas animated logo" />
</p>

---

## 🏛️ Server Identity

| Property | Base ONU | Christmas Theme |
| :--- | :--- | :--- |
| **Server Name** | `Organização das Nações Unidas` | `Organização das Nações Natalinas 🎄` |
| **Category Frame** | `▬▬▬▬▬▬  Name  ▬▬▬▬▬▬` | `❄️ ═══ Name ═══ ❄️` |
| **Channel Separator** | `│` | `┇` |
| **Role Separator** | `-----------------` | `═══ ❄️ ═══` |

---

## 📂 Category & Channel Structure

```text
Organização das Nações Natalinas 🎄
│
├── 📁 ❄️ ═══ Vila do Noel ═══ ❄️ (794044198881198090)
│   ├── # 🎄┇ceia-geral              (794044202803658752)
│   ├── # 🔔┇jingle-bells            (794044204488720415)
│   └── # 🎁┇cartinhas-pro-noel      (794044207596568628)
│
├── 📁 🎄 ═══ Polo Norte ═══ 🎄 (794044199514406923)
│   ├── 🔊 🛷┇Trenó Central           (794044207231926302)
│   ├── 🔊 📜┇Lista dos Bons e Maus   (794044205231112232)
│   ├── 🔊 ⭐┇Chaminé Central         (794044203771363328)
│   ├── 🔊🔒 🍗┇Ceia de Natal         (812400426108452865)
│   └── 🔊🔒 ⛄┇Boneco Congelado AFK  (794044208855777322)
│
└── 📁 🦌 ═══ Oficina ADM ═══ 🦌 (794044200756051989)
    ├── #🔒 🎅┇conselho-do-noel       (794044213368848396)
    ├── #🔒 🧦┇meia-de-memes          (794044205848723468)
    └── 🔊🔒 🦌┇Estábulo dos Ademar    (794044216933089320)
```

---

## 🛡️ Main Role Hierarchy (Christmas Palette)

| Tier | Role ID | Original Name | Christmas Name | Hex Color | Color Style |
| :--- | :--- | :--- | :--- | :---: | :--- |
| **Tier 1** | `794044179029819392` | `Secretariado` | `🎅 Conselho do Bom Velhinho` | `#D62828` | 🔴 Santa red |
| **Tier 2** | `845826535810269225` | `Corte Jurídica` | `⭐ Guardiões da Estrela Guia` | `#F7B801` | 🟡 Star gold |
| **Tier 3** | `794044189042147340` | `Corpo Diplomático` | `🦌 Embaixadores do Polo Norte` | `#2A9D8F` | 🌲 Pine green |
| **Tier 4** | `794044191951945778` | `Assembleia Geral` | `🧝 Duendes da Assembleia` | `#52B788` | 🟢 Holly green |
| **Separators (x4)** | `900181759507968031` etc. | `-----------------` | `═══ ❄️ ═══` | `None` | Snowflake dividers |
