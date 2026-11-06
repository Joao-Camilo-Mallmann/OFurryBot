# 🎆 Theme: New Year (`ano-novo`)

Special **New Year's Eve / New Year (late December / January)** theme for the ONU. Uses bright solid lines (`✨ ━━━ ... ━━━ ✨`), a dashed double separator (`╏`) and a champagne gold, amber and silver palette.

- **Automation File**: [`theme.json`](./theme.json)
- **Official New Year Logo**: [`./assets/icon.png`](./assets/icon.png)
- **Event Window**: Jan 1 — 1 warm-up week + the Mon–Sun week of the event + 4 days (Mon–Thu), then back to `base-onu` on Friday. Run `bun run theme:schedule` for this year's dates.

<p align="left">
  <img src="./assets/icon.png" width="180" alt="ONU New Year logo" />
</p>

---

## 🏛️ Server Identity

| Property              | Base ONU                        | New Year Theme                        |
| :-------------------- | :------------------------------ | :------------------------------------ |
| **Server Name**       | `Organização das Nações Unidas` | `Organização das Nações Renovadas 🎆` |
| **Category Frame**    | `▬▬▬▬▬▬  Name  ▬▬▬▬▬▬`          | `✨ ━━━ Name ━━━ ✨`                  |
| **Channel Separator** | `│`                             | `╏`                                   |
| **Role Separator**    | `-----------------`             | `━━━ ✨ ━━━`                          |

---

## 📂 Category & Channel Structure

```text
Organização das Nações Renovadas 🎆
│
├── 📁 ✨ ━━━ Réveillon Geral ━━━ ✨ (794044198881198090)
│   ├── # 🥂╏brinde-geral              (794044202803658752)
│   ├── # 🎶╏playlist-da-virada        (794044204488720415)
│   └── # 🎇╏novos-ciclos              (794044207596568628)
│
├── 📁 🎆 ━━━ Cúpula da Virada ━━━ 🎆 (794044199514406923)
│   ├── 🔊 🎆╏Praia de Copacabana       (794044207231926302)
│   ├── 🔊 ⚖️╏Retrospectiva do Ano      (794044205231112232)
│   ├── 🔊 ⏳╏Contagem Regressiva       (794044203771363328)
│   ├── 🔊🔒 🍾╏After da Virada         (812400426108452865)
│   └── 🔊🔒 🥴╏Ressaca AFK             (794044208855777322)
│
└── 📁 🥂 ━━━ Camarote ADM ━━━ 🥂 (794044200756051989)
    ├── #🔒 🍾╏vip-adm                  (794044213368848396)
    ├── #🔒 📉╏retrospectiva-de-memes   (794044205848723468)
    └── 🔊🔒 🥂╏Camarote dos Ademar     (794044216933089320)
```

---

## 🛡️ Main Role Hierarchy (New Year's Eve Palette)

| Tier                | Role ID                   | Original Name       | New Year Name                | Hex Color | Color Style             |
| :------------------ | :------------------------ | :------------------ | :--------------------------- | :-------: | :---------------------- |
| **Tier 1**          | `794044179029819392`      | `Secretariado`      | `🎆 Soberanos do Novo Ciclo` | `#FFD700` | 🟡 Champagne gold       |
| **Tier 2**          | `845826535810269225`      | `Corte Jurídica`    | `🥂 Guardiões do Tempo`      | `#F4A261` | 🟠 Solar amber          |
| **Tier 3**          | `794044189042147340`      | `Corpo Diplomático` | `✨ Embaixadores da Virada`  | `#90E0EF` | 🔵 Crystal sky blue     |
| **Tier 4**          | `794044191951945778`      | `Assembleia Geral`  | `🎇 Cidadãos do Novo Ano`    | `#E0FBFC` | ⚪ New Year's Eve white |
| **Separators (x4)** | `900181759507968031` etc. | `-----------------` | `━━━ ✨ ━━━`                 |  `None`   | Golden star dividers    |
