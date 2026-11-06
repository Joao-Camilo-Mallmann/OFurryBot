# 🐰 Theme: Easter (`pascoa`)

Special **Easter (March / April)** theme for the ONU, based exactly on the reference structure from the `#eventos-pascoa` channel and using the ONU's official Easter logo.

- **Automation File**: [`theme.json`](./theme.json)
- **Official Easter Logo**: [`./assets/icon.png`](./assets/icon.png)
- **Event Window**: Easter Sunday (date changes every year) — 1 warm-up week + the Mon–Sun week of the event + 4 days (Mon–Thu), then back to `base-onu` on Friday. Run `bun run theme:schedule` for this year's dates.

<p align="left">
  <img src="./assets/icon.png" width="180" alt="ONU Easter logo" />
</p>

---

## 🏛️ Server Identity

| Property | Base ONU | Easter Theme |
| :--- | :--- | :--- |
| **Server Name** | `Organização das Nações Unidas` | `Organização das Nações da Páscoa 🐰` |
| **Category Frame** | `▬▬▬▬▬▬  Name  ▬▬▬▬▬▬` | `🌸 ─── Name ─── 🌸` |
| **Channel Separator** | `│` | `┆` |
| **Role Separator** | `-----------------` | `─── 🥚 ───` |

---

## 📂 Category & Channel Structure

```text
Organização das Nações da Páscoa 🐰
│
├── 📁 🌸 ─── Grande Conselho da Páscoa ─── 🌸 (794044198881198090)
│   ├── # 🌍┆chat-geral-da-paz                 (794044202803658752)
│   ├── # 🎵┆sinfonia-da-páscoa                (794044204488720415)
│   └── # 👋┆boas-vindas-da-renovação          (794044207596568628)
│
├── 📁 🥚 ─── Plenário de Primavera ─── 🥚 (794044199514406923)
│   ├── 🔊 🗳️┆Plenário da Primavera            (794044207231926302)
│   ├── 🔊 ⚖️┆Tribunal do Coelho               (794044205231112232)
│   ├── 🔊 🕊️┆Mesa Redonda dos Ovos            (794044203771363328)
│   ├── 🔊🔒 🎉┆Salão de Festa dos Ovos         (812400426108452865)
│   └── 🔊🔒 💤┆Túmulo dos Inativos da Páscoa   (794044208855777322)
│
└── 📁 🍫 ─── Alto Comando do Cacau ─── 🍫 (794044200756051989)
    ├── #🔒 🔒┆arquivos-secretos-do-conselho    (794044213368848396)
    ├── #🔒 📉┆memes-chocos                     (794044205848723468)
    └── 🔊🔒 👑┆Cúpula dos Coelhos Supremos     (794044216933089320)
```

---

## 🛡️ Main Role Hierarchy (Easter Palette)

| Tier | Role ID | Original Name | Easter Name | Hex Color | Color Style |
| :--- | :--- | :--- | :--- | :---: | :--- |
| **Tier 1** | `794044179029819392` | `Secretariado` | `🍫 Alto Comando do Cacau` | `#A0522D` | 🟤 Royal chocolate |
| **Tier 2** | `845826535810269225` | `Corte Jurídica` | `⚖️ Tribunal do Coelho` | `#FFD166` | 🟡 Cream gold |
| **Tier 3** | `794044189042147340` | `Corpo Diplomático` | `🕊️ Embaixadores da Primavera` | `#FF85A1` | 🌸 Pastel pink |
| **Tier 4** | `794044191951945778` | `Assembleia Geral` | `🥚 Plenário da Páscoa` | `#80ED99` | 🟢 Pastel mint green |
| **Separators (x4)** | `900181759507968031` etc. | `-----------------` | `─── 🥚 ───` | `None` | Easter egg dividers |
