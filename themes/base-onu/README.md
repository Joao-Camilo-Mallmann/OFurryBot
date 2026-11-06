# 🌐 Theme: Official Base (`base-onu`)

This is the **official default theme** of the **Organização das Nações Unidas (ONU)**. It is the restore point whenever a seasonal event (Halloween, Christmas, New Year, Easter) ends.

- **Automation File**: [`theme.json`](./theme.json)
- **Official Static Logo**: [`./assets/icon.png`](./assets/icon.png)
- **Animated Logo (GIF)**: [`./assets/icon.gif`](./assets/icon.gif)
- **Reference Preview**: [`../../img/onu-base.png`](../../img/onu-base.png)

<p align="left">
  <img src="./assets/icon.png" width="140" alt="ONU base logo" />
  <img src="./assets/icon.gif" width="140" alt="ONU base animated logo" />
</p>

---

## 🏛️ Server Identity

| Property | Value |
| :--- | :--- |
| **Server Name** | `Organização das Nações Unidas` |
| **Category Frame** | `▬▬▬▬▬▬  Name  ▬▬▬▬▬▬` |
| **Channel Separator** | `│` |
| **Role Separator** | `-----------------` |

---

## 📂 Category & Channel Structure

```text
Organização das Nações Unidas
│
├── 📁 ▬▬▬▬▬▬  Geral  ▬▬▬▬▬▬ (794044198881198090)
│   ├── # 🌍│geral-do-geral       (794044202803658752)
│   ├── # 🎵│musiquinha           (794044204488720415)
│   └── # 👋│salve-salve          (794044207596568628)
│
├── 📁 ▬▬▬▬▬ Assembleia  ▬▬▬▬▬ (794044199514406923)
│   ├── 🔊 🛰️│Central de Voz      (794044207231926302)
│   ├── 🔊 🏛️│Supremo Tribunal    (794044205231112232)
│   ├── 🔊 🎙️│Palanque Central    (794044203771363328)
│   ├── 🔊🔒 🎉│Salão da Festa    (812400426108452865)
│   └── 🔊🔒 💤│AFK               (794044208855777322)
│
└── 📁 ▬▬▬▬▬ ADM ▬▬▬▬▬ (794044200756051989)
    ├── #🔒 🤙adm-chat             (794044213368848396)
    ├── #🔒 📉│chat-falido-de-memes (794044205848723468)
    └── 🔊🔒 Call Dos Ademar       (794044216933089320)
```

---

## 🛡️ Main Role Hierarchy (Official Diplomatic Palette)

> [!NOTE]
> Only the 4 main hierarchy roles and the 4 visual separators are changed by themes. All other custom/joke roles stay untouched.

| Tier | Role ID | Base Name | Hex Color | Color Meaning |
| :--- | :--- | :--- | :---: | :--- |
| **Tier 1 (Top)** | `794044179029819392` | `Secretariado` | `#5B92E5` | 🔵 Official UN flag blue |
| **Tier 2** | `845826535810269225` | `Corte Jurídica` | `#F1C40F` | 🟡 Sovereign justice gold |
| **Tier 3** | `794044189042147340` | `Corpo Diplomático` | `#95A5A6` | ⚪ Diplomatic silver |
| **Tier 4 (Base)** | `794044191951945778` | `Assembleia Geral` | `#1ABC9C` | 🟢 Assembly turquoise |
| **Separators (x4)** | `900181759507968031`, `845826404380835841`, `854712377982976010`, `794044188408283217` | `-----------------` | `None` | Classic default dash |
