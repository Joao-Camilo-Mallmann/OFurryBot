# 🎂 Theme: Server Anniversary (`aniversario`)

Special **ONU Anniversary Gala (March 31 — founded on 2019-03-31)** theme. Uses royal double frames (`👑 ═══ ... ═══ 👑`), double-column separators (`║`) and a royal gold, gala ONU blue and festive ruby palette.

- **Automation File**: [`theme.json`](./theme.json)
- **Official Anniversary Logo**: [`./assets/icon.png`](./assets/icon.png)
- **Event Window**: Mar 31 — 1 warm-up week + the Mon–Sun week of the event + 4 days (Mon–Thu), then back to `base-onu` on Friday. Run `bun run theme:schedule` for this year's dates.

<p align="left">
  <img src="./assets/icon.png" width="180" alt="ONU Anniversary logo" />
</p>

---

## 🏛️ Server Identity

| Property | Base ONU | Anniversary Theme |
| :--- | :--- | :--- |
| **Server Name** | `Organização das Nações Unidas` | `Organização das Nações em Gala 🎂` |
| **Category Frame** | `▬▬▬▬▬▬  Name  ▬▬▬▬▬▬` | `👑 ═══ Name ═══ 👑` |
| **Channel Separator** | `│` | `║` |
| **Role Separator** | `-----------------` | `═══ 🎂 ═══` |

---

## 📂 Category & Channel Structure

```text
Organização das Nações em Gala 🎂
│
├── 📁 🎂 ═══ Salão Real da ONU ═══ 🎂 (794044198881198090)
│   ├── # 🎂║parabens-geral             (794044202803658752)
│   ├── # 🎺║hino-da-gala               (794044204488720415)
│   └── # 🎈║convidados-de-honra        (794044207596568628)
│
├── 📁 👑 ═══ Cúpula de Aniversário ═══ 👑 (794044199514406923)
│   ├── 🔊 👑║Palco do Aniversário      (794044207231926302)
│   ├── 🔊 🏛️║Corte Histórica da ONU    (794044205231112232)
│   ├── 🔊 🎙️║Discurso de Fundação      (794044203771363328)
│   ├── 🔊🔒 🍰║Hora do Bolo            (812400426108452865)
│   └── 🔊🔒 🎁║Coma de Brigadeiro AFK  (794044208855777322)
│
└── 📁 🥂 ═══ Conselho Fundador ADM ═══ 🥂 (794044200756051989)
    ├── #🔒 👑║cupula-fundadora-adm     (794044213368848396)
    ├── #🔒 📸║capsula-de-memes         (794044205848723468)
    └── 🔊🔒 🥂║Salão VIP dos Ademar    (794044216933089320)
```

---

## 🛡️ Main Role Hierarchy (Gala Palette)

| Tier | Role ID | Original Name | Anniversary Name | Hex Color | Color Style |
| :--- | :--- | :--- | :--- | :---: | :--- |
| **Tier 1** | `794044179029819392` | `Secretariado` | `👑 Fundadores Supremos` | `#FFD700` | 🟡 Royal gold |
| **Tier 2** | `845826535810269225` | `Corte Jurídica` | `🎂 Guardiões da Coroa` | `#3B82F6` | 🔵 ONU gala blue |
| **Tier 3** | `794044189042147340` | `Corpo Diplomático` | `🥂 Embaixadores de Gala` | `#F43F5E` | 🔴 Festive ruby |
| **Tier 4** | `794044191951945778` | `Assembleia Geral` | `🎈 Convidados da Assembleia` | `#38BDF8` | 🩵 ONU sky blue |
| **Separators (x4)** | `900181759507968031` etc. | `-----------------` | `═══ 🎂 ═══` | `None` | Cake dividers |
