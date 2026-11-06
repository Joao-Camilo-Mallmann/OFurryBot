# 🔥 Theme: Festa Junina (`festa-junina`)

Special **São João / Festa Junina (June)** theme for the ONU. Uses rustic corn-cob frames (`🌽 ─── ... ─── 🌽`), a wavy flag separator (`⸾`) and a warm palette of bonfire, corn, red flags and countryside.

- **Automation File**: [`theme.json`](./theme.json)
- **Official Festa Junina Logo**: [`./assets/icon.png`](./assets/icon.png)
- **Event Window**: Jun 24 — 1 warm-up week + the Mon–Sun week of the event + 4 days (Mon–Thu), then back to `base-onu` on Friday. Run `bun run theme:schedule` for this year's dates.

<p align="left">
  <img src="./assets/icon.png" width="180" alt="ONU Festa Junina logo" />
</p>

---

## 🏛️ Server Identity

| Property | Base ONU | Festa Junina Theme |
| :--- | :--- | :--- |
| **Server Name** | `Organização das Nações Unidas` | `Organização das Nações Juninas 🔥` |
| **Category Frame** | `▬▬▬▬▬▬  Name  ▬▬▬▬▬▬` | `🌽 ─── Name ─── 🌽` |
| **Channel Separator** | `│` | `⸾` |
| **Role Separator** | `-----------------` | `─── 🔥 ───` |

---

## 📂 Category & Channel Structure

```text
Organização das Nações Juninas 🔥
│
├── 📁 🌽 ─── Arraial Geral ─── 🌽 (794044198881198090)
│   ├── # 🔥⸾prosa-na-fogueira          (794044202803658752)
│   ├── # 🪗⸾forrozinho-e-sanfona       (794044204488720415)
│   └── # 🤠⸾novos-compadres            (794044207596568628)
│
├── 📁 🔥 ─── Quadrilha Suprema ─── 🔥 (794044199514406923)
│   ├── 🔊 🔥⸾Roda da Fogueira          (794044207231926302)
│   ├── 🔊 🐍⸾Cadeia do Arraial         (794044205231112232)
│   ├── 🔊 💌⸾Correio Elegante          (794044203771363328)
│   ├── 🔊🔒 🍷⸾Barraca do Quentão      (812400426108452865)
│   └── 🔊🔒 🌾⸾Cochilo no Paiol AFK    (794044208855777322)
│
└── 📁 🤠 ─── Barraca ADM ─── 🤠 (794044200756051989)
    ├── #🔒 🤠⸾delegacia-do-arraial     (794044213368848396)
    ├── #🔒 🌽⸾memes-de-pamonha         (794044205848723468)
    └── 🔊🔒 🪗⸾Paiol dos Ademar        (794044216933089320)
```

---

## 🛡️ Main Role Hierarchy (São João Palette)

| Tier | Role ID | Original Name | Festa Junina Name | Hex Color | Color Style |
| :--- | :--- | :--- | :--- | :---: | :--- |
| **Tier 1** | `794044179029819392` | `Secretariado` | `🔥 Coronéis do Arraial` | `#E65100` | 🟠 Bonfire orange |
| **Tier 2** | `845826535810269225` | `Corte Jurídica` | `🤠 Xerifes da Quadrilha` | `#FBC02D` | 🟡 Corn / straw yellow |
| **Tier 3** | `794044189042147340` | `Corpo Diplomático` | `🪗 Sanfoneiros Diplomáticos` | `#D32F2F` | 🔴 Party-flag red |
| **Tier 4** | `794044191951945778` | `Assembleia Geral` | `🌽 Caipiras da Assembleia` | `#7CB342` | 🟢 Countryside green |
| **Separators (x4)** | `900181759507968031` etc. | `-----------------` | `─── 🔥 ───` | `None` | Bonfire dividers |
