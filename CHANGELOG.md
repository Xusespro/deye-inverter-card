# Changelog

## v1.1.0

- Microinverter and generator in the energy flow. They appear only while they give power, with their own flow line, and the generator shows its *Gen Signal*. Tap them for power, energy, voltage and frequency.
- The flow dots now move at the same steady speed whatever the power, like on the inverter.
- Gen Port Use: AC couple on grid side and on load side, off grid immediately off and AC Couple Frz High can now be edited. ✔ saves them in the card configuration as `gen_values`; nothing is sent to the inverter.
- Icon at the top of the README, and installation steps for the Home Assistant Marketplace.

## v1.0.0

First public release.

- Animated energy flow: solar, grid, battery and load gauges, flow dots, arrows and off-grid indication.
- Detail screens (Status, Solar, Grid, Battery, Li-BMS, Load) and Day / Month / Year / Total energy charts.
- Settings menus: Battery Setting, System Work Mode, Grid Setting, Gen Port Use, Basic Setting, Advanced Function, Device Info.
- Visual editor, automatic entity detection, manual entity overrides and ×10 multipliers.
- Light Deye background, four dark backgrounds, transparent mode and custom CSS backgrounds.
- English and Spanish.
