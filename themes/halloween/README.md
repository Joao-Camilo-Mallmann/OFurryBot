# 🎃 Theme: Halloween (`halloween`)

Special **Halloween (October)** theme for the ONU. Replaces the straight bars with rounded gothic frames (`╭─── 🎃 ... ───╮`), a thick vertical separator (`┃`) and a dark palette.

- **Automation File**: [`theme.json`](./theme.json)
- **Official Halloween Logo**: [`./assets/icon.png`](./assets/icon.png)
- **Event Window**: Oct 31 — 1 warm-up week + the Mon–Sun week of the event + 4 days (Mon–Thu), then back to `base-onu` on Friday. Run `bun run theme:schedule` for this year's dates.

<p align="left">
  <img src="./assets/icon.png" width="180" alt="ONU Halloween logo" />
</p>

---

## 🏛️ Server Identity

| Property | Base ONU | Halloween Theme |
| :--- | :--- | :--- |
| **Server Name** | `Organização das Nações Unidas` | `Organização das Nações Assombradas 🎃` |
| **Category Frame** | `▬▬▬▬▬▬  Name  ▬▬▬▬▬▬` | `╭─── 🎃 Name 🎃 ───╮` |
| **Channel Separator** | `│` | `┃` |
| **Role Separator** | `-----------------` | `─── 🦇 ───` |

---

## 📂 Category & Channel Structure

```text
Organização das Nações Assombradas 🎃
│
├── 📁 ╭─── 🎃 Cripta Geral 🎃 ───╮ (794044198881198090)
│   ├── # 🕸️┃geral-do-além          (794044202803658752)
│   ├── # 🎻┃sinfonia-macabra       (794044204488720415)
│   └── # 🪦┃novas-almas            (794044207596568628)
│
├── 📁 ╭── 💀 Seita Suprema 💀 ──╮ (794044199514406923)
│   ├── 🔊 🕯️┃Câmara das Sombras     (794044207231926302)
│   ├── 🔊 ⚰️┃Tribunal da Inquisição (794044205231112232)
│   ├── 🔊 🔮┃Altar do Ritual        (794044203771363328)
│   ├── 🔊🔒 🎃┃Baile dos Vampiros   (812400426108452865)
│   └── 🔊🔒 🧟┃Cemitério AFK        (794044208855777322)
│
└── 📁 ╭─── 🩸 Submundo ADM 🩸 ───╮ (794044200756051989)
    ├── #🔒 🩸┃pacto-adm             (794044213368848396)
    ├── #🔒 👻┃memes-amaldiçoados    (794044205848723468)
    └── 🔊🔒 🦇┃Covil dos Ademar      (794044216933089320)
```

---

## 🛡️ Main Role Hierarchy (Halloween Palette)

| Tier | Role ID | Original Name | Halloween Name | Hex Color | Color Style |
| :--- | :--- | :--- | :--- | :---: | :--- |
| **Tier 1** | `794044179029819392` | `Secretariado` | `🎃 Lordes das Sombras` | `#FF6B00` | 🟠 Pumpkin orange |
| **Tier 2** | `845826535810269225` | `Corte Jurídica` | `💀 Inquisidores Supremos` | `#9B59B6` | 🟣 Necromancer purple |
| **Tier 3** | `794044189042147340` | `Corpo Diplomático` | `🧛 Emissários Noturnos` | `#C0392B` | 🔴 Vampire red |
| **Tier 4** | `794044191951945778` | `Assembleia Geral` | `👻 Almas da Assembleia` | `#2ECC71` | 🟢 Ectoplasm green |
| **Separators (x4)** | `900181759507968031` etc. | `-----------------` | `─── 🦇 ───` | `None` | Bat dividers |
