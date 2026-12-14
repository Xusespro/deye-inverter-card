<p align="center"><img src="images/icon.png" width="150" alt="Deye Inverter Card icon"></p>

# Deye Inverter Card

[![Marketplace](https://img.shields.io/badge/Marketplace-Custom-18BCF2.svg)](https://www.home-assistant.io/integrations/marketplace/)
[![HACS Custom](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://hacs.xyz)
[![Release](https://img.shields.io/github/v/release/Xusespro/deye-inverter-card)](https://github.com/Xusespro/deye-inverter-card/releases)
[![Validate](https://github.com/Xusespro/deye-inverter-card/actions/workflows/validate.yml/badge.svg)](https://github.com/Xusespro/deye-inverter-card/actions/workflows/validate.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

**English** · [Español](README.es.md)

The touchscreen of your Deye hybrid inverter as a Home Assistant dashboard card: the animated energy flow, the detail screens, the energy charts and the settings menus, laid out like the real thing.

<p align="center"><img src="images/main.jpg" width="640" alt="Main screen with the energy flow"></p>

- **Pick your inverter and it works.** Entities are found automatically from the device.
- **Read and change settings** from the same screens you know from the inverter. Nothing is sent until you press ✔.
- **Energy charts** for day, month, year and total, from Home Assistant's own statistics.
- **One JavaScript file**, no dependencies. English and Spanish.

## Contents

- [Requirements](#requirements)
- [Installation](#installation)
- [Getting started](#getting-started)
- [How to use it](#how-to-use-it)
- [What you can change on each screen](#what-you-can-change-on-each-screen)
- [Options](#options)
- [Backgrounds](#backgrounds)
- [Troubleshooting](#troubleshooting)

## Requirements

- Home Assistant 2024.11 or newer.
- A Deye hybrid inverter already in Home Assistant. The card does not talk to the inverter; it uses the entities of your integration.

The card is built for [ha-solarman](https://github.com/davidrapan/ha-solarman) and tested with a **single-phase low-voltage hybrid (SG0\*LP1, 3 MPPT)** using its `deye_hybrid` profile. Other Deye models and other integrations (Modbus YAML, ESPHome, MQTT…) can work if you [assign the entities](#other-integrations), but they have not been tested. Three-phase hybrids (ha-solarman `deye_p3` profile) and split-phase inverters show each phase on the Grid and Load screens; the main screen shows totals. Three-phase support has been tested in simulation only.

## Installation

### Marketplace (Home Assistant 2026.11 or newer)

The [Marketplace](https://www.home-assistant.io/integrations/marketplace/) is built into Home Assistant and replaces HACS.

1. Settings → **Marketplace** → **Add from link** (top right).
2. In **GitHub link**, paste `https://github.com/Xusespro/deye-inverter-card` and press **Add**. If it asks for the type, choose **Dashboard**. The first time, it may ask you to connect a GitHub account.
3. Open **Deye Inverter Card**, press **Install** and reload the browser.

If you installed the card with HACS, updating Home Assistant moves it to the Marketplace by itself.

### HACS (Home Assistant 2026.10 or older)

[![Open in HACS](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=Xusespro&repository=deye-inverter-card&category=plugin)

Or by hand:

1. HACS → ⋮ → **Custom repositories**.
2. Paste `https://github.com/Xusespro/deye-inverter-card` and choose the type **Dashboard**.
3. Open **Deye Inverter Card**, press **Download** and reload the browser.

### Manual

1. Copy [`deye-inverter-card.js`](deye-inverter-card.js) to `config/www/`.
2. Settings → Dashboards → ⋮ → **Resources** → **Add resource**: URL `/local/deye-inverter-card.js`, type **JavaScript module**.
3. Reload the browser.

## Getting started

1. Edit your dashboard → **Add card** → **Deye Inverter Card**.
2. Choose your **inverter** and its **rated power** (the scale of the gauges).
3. Compare the values with the inverter screen. If one of them is ten times too small, turn on its switch under **×10 multipliers**.

The same in YAML:

```yaml
type: custom:deye-inverter-card
device_id: YOUR_DEVICE_ID   # easier to choose in the visual editor
inverter_power: "6"
```

## How to use it

| Where | Tap | Press and hold |
| --- | --- | --- |
| Solar, grid, battery or load gauge | Opens its detail screen | Opens its history in Home Assistant |
| ON/OFF circle | Opens the Status screen | Opens the inverter's on/off switch |
| Microinverter or generator | Opens its screen: power, today, total, voltage and frequency | Opens its history in Home Assistant |
| Gear | Opens System Setup | – |

The green dots move with the energy at a steady speed, and the arrow points to where it is going. When the grid goes down, the grid line shows a red ✕ and the gauge reads **OFFGRID**.

A microinverter (top) or a generator (bottom) on the GEN port appears only while it is giving power. Under the generator, **Signal on/off** is the *Gen Signal* box of Battery Setting. The card reads the `generator_*` entities, or the `microinverter_*` ones if your integration has them. In Micro Inv mode it also uses `generator_*`, the names ha-solarman gives to whatever is on the GEN port.

| Generator | Microinverter |
| --- | --- |
| <img src="images/generator.jpg" width="400" alt="Generator in the energy flow"> | <img src="images/microinverter.jpg" width="400" alt="Microinverter in the energy flow"> |

| Off-grid | Status |
| --- | --- |
| <img src="images/offgrid.jpg" width="400" alt="Off-grid indication"> | <img src="images/status.jpg" width="400" alt="Status screen"> |
| **Solar** | **Energy chart** |
| <img src="images/solar.jpg" width="400" alt="Solar screen"> | <img src="images/chart.jpg" width="400" alt="Solar production chart"> |

In the settings menus:

- **⬆ ⬇** change page.
- **✔** saves every pending change. Pending changes have an amber outline.
- **✖** goes back to System Setup and discards what you have not saved.

> [!WARNING]
> Pressing ✔ writes real settings to your inverter. Change only what you understand, and check the result on the inverter. Use the card at your own risk.

## What you can change on each screen

- ✅ **Editable** – you can change it from the card.
- 👁️ **Read only** – shows the value but cannot change it.
- ⬜ **Greyed out** – ha-solarman has no entity for it. Change it on the inverter itself.
- 📝 **Saved in the card** – you can edit it, but ✔ saves it in the card configuration only. The inverter does not change. Marked with `*` on screen.

This table is for ha-solarman with the `deye_hybrid` profile. With another integration, a setting is editable only if there is an entity for it.

<p align="center"><img src="images/menu.jpg" width="480" alt="System Setup menu"></p>

### Information screens

| Grid | Battery |
| --- | --- |
| <img src="images/grid.jpg" width="400" alt="Grid screen"> | <img src="images/battery.jpg" width="400" alt="Battery screen"> |

On three-phase and split-phase inverters, Grid and Load show voltage, current and power for each phase:

<p align="center"><img src="images/grid-3phase.jpg" width="400" alt="Grid screen on a three-phase inverter"></p>

Status, Solar, Grid, Battery, Li-BMS, Load and Device Info are 👁️ read only. Data your integration does not provide is hidden or shown as `--`; for example, most Li-BMS values need an integration that provides them.

### Battery Setting

<img src="images/battery-setting.jpg" width="480" alt="Battery Setting">

| Page | ✅ Editable | ⬜ Greyed out |
| --- | --- | --- |
| Batt Mode | Battery mode (Lithium, Use Batt V, Use Batt %, No Batt), capacity, max A charge, max A discharge, Activate Battery | Disable Float Charge |
| Batt Set2 | Generator and grid charging: start (% or V), current, Gen Charge, Grid Charge, Gen Signal, Grid Signal | Gen Force |
| Batt Set3 | Lithium mode (BMS protocol), shutdown, low battery, restart (% or V) | – |

### System Work Mode

| Work Mode 1 | Work Mode 2 |
| --- | --- |
| <img src="images/work-mode-1.jpg" width="400" alt="Work Mode 1"> | <img src="images/work-mode-2.jpg" width="400" alt="Work Mode 2, time of use"> |

| Page | ✅ Editable | 👁️ Read only |
| --- | --- | --- |
| Work Mode 1 | Selling First / Zero Export To Load / Zero Export To CT, Solar Sell, Max Sell Power, Zero-export Power, energy pattern, Grid Peak Shaving and its power | **Max Solar Power**: informative. Set the number in the card options; it never changes the inverter |
| Work Mode 2 | Time Of Use on/off and its six slots: grid charge, gen charge, time, power, battery (% or V) | – |
| Work Mode 3 | Days of the week. ha-solarman accepts only certain combinations (single days, weekdays, weekend, whole week, whole week minus one day); the card warns you if yours is not one of them | – |

Each slot ends when the next one starts, so changing an end time also changes the next start time.

### Grid Setting

<img src="images/grid-setting.jpg" width="480" alt="Grid Setting, locked">

👁️ The seven pages are **locked**, as on the inverter: these are grid-code protections.

- Grid frequency (50/60 Hz) and the *Normal connect* frequency and voltage limits are read live from Home Assistant.
- ✅ To change them, tick **Unlock Grid Setting** and enter the inverter's installer password (`7777`). The lock comes back when you leave the screen. Only the values above can be changed; everything else stays locked.
- Everything else shows `--` until you copy your own values into the card. See [Grid Setting values](#grid-setting-values).

### Gen Port Use

<img src="images/gen-port.jpg" width="480" alt="Gen Port Use">

| Setting | State |
| --- | --- |
| Mode: Generator Input, SmartLoad Output, Micro Inv Input | ✅ Editable |
| Rated Power | ✅ Editable in Generator mode |
| Power (SmartLoad) | ✅ Editable in SmartLoad mode, up to 8000 W. If the inverter has more than that, ha-solarman reports it as unknown and the card shows `--` |
| ON / OFF (% or V) | ✅ Editable in SmartLoad and Micro Inv modes |
| GEN connect to Grid input, On Grid always on | ✅ Editable |
| AC couple on grid side, on load side | 📝 Saved in the card. They start from what the inverter reports. ha-solarman can turn these on but not off again, so the card never writes them |
| off grid immediately off, AC Couple Frz High | 📝 Saved in the card. ✅ Editable if your integration has an entity for it |

See [Gen Port values](#gen-port-values) for how these are saved.

### Basic Setting

| Setting | State |
| --- | --- |
| Year, month, day, hour, minute | ✅ Editable while the inverter's **Date & Time** entity is enabled in Home Assistant |
| Time Syncs, Beep, Auto Dim, 24-Hour, Factory Reset, Lock out all changes | ⬜ Greyed out |

### Advanced Function

<img src="images/advanced-function.jpg" width="480" alt="Advanced Function">

| Page | ✅ Editable | 👁️ Read only | ⬜ Greyed out |
| --- | --- | --- | --- |
| Func Set1 | Gen peak-shaving | – | Solar Arc Fault, Clear Arc_Fault, System selfcheck, DRM, Signal ISLAND MODE, BMS_Err_Stop, Backup Delay, CT Ratio, CEI 0-21 Report |
| Paral. Set3 | – | Modbus SN, Ex_Meter For CT | Parallel, Master/Slave, phases, Meter Select, Grid Tie Meter2 |
| Func Set4 | Export power limiter, Import power limiter | – | ATS, AC Output Power Limit, Low Noise Mode, Low Power Mode, MPPT Multi-Point Scanning |

*Export power limiter* is the same setting as *Max Sell Power*, and *Import power limiter* is the same as the *Grid Peak Shaving* power. Changing one changes the other.

*Ex_Meter For CT* is read only because ha-solarman would overwrite the AC couple setting when changing it.

## Options

Everything is in the visual editor except the options marked *YAML only*.

| Option | Default | Description |
| --- | --- | --- |
| `device_id` | – | Your inverter. |
| `integration` | detected | Integration used to filter the inverter list. `_none` = no device, use `prefix`. |
| `prefix` | – | Entity prefix when there is no device. With `deye`, the card looks for `sensor.deye_pv_power` and so on. |
| `language` | `auto` | `auto`, `en` or `es`. |
| `inverter_power` | `6` | Rated power in kW: the full scale of the gauges. |
| `mppt` | `auto` | Number of PV inputs on the Solar screen. |
| `model` | from the device | Model shown in Device Info, for example `SG05LP1`. |
| `max_solar_power` | from the integration | Watts shown as Max Solar Power. Display only. |
| `x10_grid`, `x10_load`, `x10_battery`, `x10_battery_current` | `false` | Multiply that reading by ten. |
| `background` | `default` | `default`, `dark_night`, `dark_carbon`, `dark_purple`, `dark_green` or `transparent`. |
| `main_background`, `setup_background` | – | Your own CSS background for the main screen and the menus. |
| `grid_values` | – | Values for the Grid Setting screens. Display only. |
| `gen_values` | – | Gen Port Use settings that only the inverter screen can change. Saved from the card with ✔. Display only. |
| `entities` | detected | Replace individual entities. |
| `max_pv`, `max_grid`, `max_battery`, `max_load` | `inverter_power` | Separate scale for each gauge, in kW. *YAML only.* |
| `invert_grid`, `invert_battery` | `false` | Change the sign. The card expects grid + = buying and battery + = discharging. *YAML only.* |
| `flow_threshold` | `10` | Below these watts a flow is shown as stopped. *YAML only.* |

### Grid Setting values

Most grid settings are not available in Home Assistant, so the card lets you copy them from the inverter for reference. In the editor, open **Grid setting (display only)** and paste your values:

```yaml
general:
  mode: General Standard
  frequency: 50
  output_voltage: 230
  type: 1        # 1 = single phase, 2 = 120/240 V split phase, 3 = 120/208 V three phase
connect:
  ramp: 60
  re_ramp: 60
  re_time: 60
```

All the available keys are in [`examples/grid_values.yaml`](examples/grid_values.yaml). Anything you leave out shows `--`.

### Gen Port values

On the Gen Port Use screen, the settings marked with `*` cannot be changed from Home Assistant. You can still edit them, so the card shows what you have on the inverter. When you press ✔, the card saves them in its own configuration as `gen_values`. Nothing is sent to the inverter.

Saving needs an administrator account and a dashboard edited from the UI. In a YAML dashboard, write them by hand:

```yaml
gen_values:
  ac_grid: true        # AC couple on grid side
  ac_load: false       # AC couple on load side
  off_grid_off: false  # off grid immediately off
  ac_freq_high: 52     # AC Couple Frz High, Hz
```

### Other integrations

The card looks for each value by its ha-solarman name. If yours are called something else, open **Entities (advanced)** in the editor: every field tells you which entity was found, and you can choose another one. Many of the greyed-out settings can be assigned there too, if you have an entity for them.

Without a device, for example with Modbus in YAML:

```yaml
type: custom:deye-inverter-card
integration: _none
prefix: deye
inverter_power: "8"
entities:
  sensor.grid_power: sensor.my_meter_power
  sensor.battery: sensor.my_battery_soc
```

## Backgrounds

<img src="images/dark-themes.jpg" width="640" alt="The four dark backgrounds: night blue, carbon, violet and forest green">

Night blue, carbon, violet and forest green. There is also a transparent mode that follows your Home Assistant theme.

## Troubleshooting

**"Custom element doesn't exist: deye-inverter-card"** – reload the browser without cache (Ctrl + F5). In the mobile app, close it completely and open it again.

**Grid, load or battery values are ten times too small** – some models report them divided by ten. Turn on the matching switch under **×10 multipliers**.

**The arrow points the wrong way** – your integration uses the opposite sign. Set `invert_grid: true` or `invert_battery: true`.

**A value shows `--` or a setting is grey** – there is no entity for it, or it is disabled in Home Assistant. Check **Entities (advanced)** in the editor, and the disabled entities of your inverter.

**"Could not find this card in the dashboard to save it"** – the Gen Port values could not be saved. Your dashboard may be in YAML mode: add `gen_values` by hand (see [Gen Port values](#gen-port-values)).

**The charts are empty** – they use long-term statistics, so a newly added inverter needs some time to collect data.

Still stuck? [Open an issue](https://github.com/Xusespro/deye-inverter-card/issues) with your inverter model, integration and a screenshot. Hide your serial number first.

## License and disclaimer

[MIT](LICENSE). This is an independent community project, not affiliated with or endorsed by Deye. Deye is a trademark of its owner.

The screenshots use demonstration data.
