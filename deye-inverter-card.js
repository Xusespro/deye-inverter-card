/*
 * Deye Inverter Card for Home Assistant
 * Replica of the Deye hybrid inverter touchscreen: energy flow, detail screens, charts and settings menus.
 * Built for the ha-solarman integration (davidrapan/ha-solarman, deye_hybrid profile); pick the device and
 * the entities are found by their translation_key.
 * https://github.com/Xusespro/deye-inverter-card - MIT License
 */
const DEYE_CARD_VERSION = "1.2.0";

/* ------------------------------------------------------------------ textos */
const T = {
  es: {
    setup: "Configuración del sistema", battSetting: "Ajustes de batería", workMode: "Modo de trabajo",
    sysWorkMode: "Modo de trabajo", gridSetting: "Ajustes de red", genPort: "Uso puerto Gen",
    basic: "Ajustes básicos", advanced: "Funciones avanzadas", info: "Info. equipo",
    stTitle: "Estado", stGrid: "Estado de la red", stOn: "Conectada", stPv: "Potencia solar", stGridP: "Potencia red", stLoad: "Potencia cargas", stBatt: "Potencia batería", stBuy: "Compra", stSell: "Venta",
    gsTitles: ["Ajustes de red", "Ajustes de red/Conexión", "Ajustes de red/Protección IP", "Ajustes de red/F(W)", "Ajustes de red/V(W) V(Q)", "Ajustes de red/P(Q) P(F)", "Ajustes de red/LVRT"], gsPage: (n) => `Red ${n}`,
    gsUnlock: "Desbloquear ajustes", gsLocked: "(bloqueado)", gsUnlocked: "(desbloqueado)", gsRO: "Bloqueado: marca «Desbloquear ajustes» y escribe la contraseña", gsFixed: "No se puede cambiar desde aquí", gsPin: "Contraseña", gsPinBad: "Contraseña incorrecta", ok: "Aceptar", gsMode: "Modo de red", gsFreq: "Frecuencia red", gsVout: "Voltaje salida INV", gsType: "Tipo de red",
    gsTypes: ["Monofásica", "120/240V fase partida", "120/208V trifásica"], gsNormal: "Conexión normal", gsRamp: "Rampa normal", gsLF: "Frec. baja", gsHF: "Frec. alta", gsLV: "Voltaje bajo", gsHV: "Voltaje alto",
    gsRecon: "Reconexión tras fallo", gsReRamp: "Rampa reconex.", gsReTime: "Tiempo reconexión", gsOv10: "Sobretensión U> (media 10 min)", gsOver: "Sobrefrecuencia", gsUnder: "Subfrecuencia", gsDroop: "Estatismo f",
    gsStart: "Frec. inicio", gsStop: "Frec. parada", gsStartD: "Retardo inicio", gsStopD: "Retardo parada",
    advPages: ["Func. 1", "Paral. 3", "Func. 4"], arcOn: "Fallo arco solar ON", arcClear: "Borrar fallo arco", selfcheck: "Autotest sistema", drm: "DRM", island: "Señal modo ISLA", bmsStop: "Parar si error BMS",
    backupDelay: "Retardo backup", genPeak: "Recorte picos Gen", ctRatio: "Relación CT", cei: "Informe CEI 0-21", parallel: "Paralelo", master: "Maestro", slave: "Esclavo", modbusSn: "Modbus SN",
    phase: (x) => `Fase ${x}`, exMeter: "Medidor ext. para CT", meterSel: "Tipo de medidor", meter2: "Medidor 2 (Grid Tie)", acLimit: "Límite potencia salida AC", expLimit: "Límite de exportación", impLimit: "Límite de importación",
    lowNoise: "Modo silencioso", lowPower: "Bajo consumo < Bat. baja", mpptScan: "Escaneo multipunto MPPT", pvEnable: (n) => `Activar PV${n}`,
    genPages: ["Puerto 1"], genMode: "Modo", genInput: "Entrada generador", ratedPower: "Pot. nominal", smartOut: "Salida SmartLoad", microInput: "Entrada microinv.", signal: "Señal", xMicro: "Microinversor", xGen: "Generador", freq: "Frec", cardShort: "solo se guarda en la tarjeta", cardOnly: "Se guarda en la configuración de la tarjeta: no cambia el inversor", cardSaved: "Guardado en la tarjeta (el inversor no cambia)", cfgNotFound: "No encuentro esta tarjeta en el panel para guardarla",
    acGrid: "Acople AC lado red", acLoad: "Acople AC lado carga", genToGrid: "GEN conectado a red", onGridOn: "Siempre ON con red", offGridOff: "Apagar al caer la red", acFrz: "Frec. alta acople AC",
    acRO: "Solo lectura: cámbialo en la pantalla del inversor", modeOff: "No se usa en el modo seleccionado",
    battMode: "Modo batería", lithium: "Litio", useV: "Usar V bat.", usePct: "Usar % bat.", noBatt: "Sin batería",
    cap: "Capacidad bat.", maxChg: "Máx. A carga", maxDis: "Máx. A descarga",
    activate: "Activar batería", noFloat: "Sin carga flotación",
    start: "Inicio", amps: "A", genChg: "Carga Gen", gridChg: "Carga red", genSig: "Señal Gen",
    gridSig: "Señal red", genForce: "Forzar Gen",
    liMode: "Modo litio", shutdown: "Apagado", lowBatt: "Bat. baja", restart: "Reinicio",
    battPages: ["Modo bat.", "Bat. 2", "Bat. 3"], workPages: ["Modo 1", "Modo 2", "Modo 3"],
    sellFirst: "Prioridad venta", zeroLoad: "Export. cero a carga", zeroCT: "Export. cero a CT",
    maxSolar: "Máx. solar", solarSell: "Venta solar", maxSell: "Máx. venta", zeroPow: "Pot. export. cero",
    pattern: "Prioridad", battFirst: "Batería", loadFirst: "Consumo", peak: "Recorte picos red", power: "Potencia",
    tou: "Horario de uso", time: "Hora", batt: "Bat.", gridC: "Carga red", genC: "Gen",
    days: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"],
    weekdays: ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"],
    saved: "Guardado", nothing: "Sin cambios", saving: "Guardando…", error: "Error",
    na: "No disponible en Home Assistant", soon: "Próximamente", noDevice: "Selecciona tu inversor Deye en la configuración de la tarjeta.",
    touNA: "Esa combinación de días no existe en la integración", repr: "Valor informativo: se cambia en la configuración de la tarjeta, no en el inversor", unsaved: "cambios sin guardar", basicPage: "Básicos", timeSync: "Sinc. hora", beep: "Pitido", autoDim: "Atenuar", year: "Año", month: "Mes", day: "Día", hour: "Hora", minute: "Minuto", h24: "24 horas", factory: "Reset fábrica", lock: "Bloquear cambios", dtNA: "Activa la entidad «Date & Time» en HA para usar la hora.",
    solar: "Solar", powerLbl: "Potencia", today: "Hoy", total: "Total", energy: "Energía", cancel: "CANCELAR",
    prodTitle: "Producción solar", gridTitle: "Energía de red", offgrid: "SIN RED", loadTitle: "Consumo", load: "Consumo", upsLoad: "Carga backup", gridLoad: "Carga red", battHdr: "Bat", standby: "Reposo", charge: "Carga", discharge: "Descarga", bVolt: "Voltaje batería", bCurr: "Corriente batería", bTemp: "Temp. batería", alarms: "Alarmas", bChgV: "Voltaje de carga", bChgI: "Límite corriente carga", bDisI: "Límite corriente descarga", grid: "Red", buy: "COMPRA", sell: "VENTA", modes: { day: "Día", month: "Mes", year: "Año", total: "Total" },
    model: "Modelo", manufacturer: "Fabricante", firmware: "Firmware", serial: "Nº serie", state: "Estado",
    tempDC: "Temp. DC", tempAC: "Temp. inversor", tempBatt: "Temp. batería", alarm: "Alarma", fault: "Fallo",
  },
  en: {
    setup: "System Setup", battSetting: "Battery Setting", workMode: "Work Mode",
    sysWorkMode: "System Work Mode", gridSetting: "Grid Setting", genPort: "Gen Port Use",
    basic: "Basic Setting", advanced: "Advanced Function", info: "Device Info.",
    stTitle: "Status", stGrid: "Grid status", stOn: "Connected", stPv: "Solar power", stGridP: "Grid power", stLoad: "Load power", stBatt: "Battery power", stBuy: "Buy", stSell: "Sell",
    gsTitles: ["Grid Setting", "Grid Setting/Connect", "Grid Setting/IP protection", "Grid Setting/F(W)", "Grid Setting/V(W) V(Q)", "Grid Setting/P(Q) P(F)", "Grid Setting/LVRT"], gsPage: (n) => `Grid Set${n}`,
    gsUnlock: "Unlock Grid Setting", gsLocked: "(locked)", gsUnlocked: "(unlocked)", gsRO: "Locked: tick «Unlock Grid Setting» and enter the password", gsFixed: "Cannot be changed from here", gsPin: "Password", gsPinBad: "Wrong password", ok: "OK", gsMode: "Grid Mode", gsFreq: "Grid Frequency", gsVout: "INV Output Voltage", gsType: "Grid Type",
    gsTypes: ["Single Phase", "120/240V Split Phase", "120/208V 3 Phase"], gsNormal: "Normal connect", gsRamp: "Normal Ramp rate", gsLF: "Low frequency", gsHF: "High frequency", gsLV: "Low voltage", gsHV: "High voltage",
    gsRecon: "Reconnect after trip", gsReRamp: "Reconn. Ramp rate", gsReTime: "Reconnection Time", gsOv10: "Over voltage U>(10 min. running mean)", gsOver: "Over frequency", gsUnder: "Under frequency", gsDroop: "Droop f",
    gsStart: "start freq f", gsStop: "stop freq f", gsStartD: "start delay f", gsStopD: "stop delay f",
    advPages: ["Func Set1", "Paral. Set3", "Func Set4"], arcOn: "Solar Arc Fault ON", arcClear: "Clear Arc_Fault", selfcheck: "System selfcheck", drm: "DRM", island: "Signal ISLAND MODE", bmsStop: "BMS_Err_Stop",
    backupDelay: "Backup Delay", genPeak: "Gen peak-shaving", ctRatio: "CT Ratio", cei: "CEI 0-21 Report", parallel: "Parallel", master: "Master", slave: "Slave", modbusSn: "Modbus SN",
    phase: (x) => `${x} Phase`, exMeter: "Ex_Meter For CT", meterSel: "Meter Select", meter2: "Grid Tie Meter2", acLimit: "AC Output Power Limit", expLimit: "Export power limiter", impLimit: "Import power limiter",
    lowNoise: "Low Noise Mode", lowPower: "Low Power Mode<Low Batt", mpptScan: "MPPT Multi-Point Scanning", pvEnable: (n) => `PV${n} Enable`,
    genPages: ["PORT Set1"], genMode: "Mode", genInput: "Generator Input", ratedPower: "Rated Power", smartOut: "SmartLoad Output", microInput: "Micro Inv Input", signal: "Signal", xMicro: "Microinverter", xGen: "Generator", freq: "Freq", cardShort: "saved in the card only", cardOnly: "Saved in the card configuration: the inverter does not change", cardSaved: "Saved in the card (the inverter does not change)", cfgNotFound: "Could not find this card in the dashboard to save it",
    acGrid: "AC couple on grid side", acLoad: "AC couple on load side", genToGrid: "GEN connect to Grid input", onGridOn: "On Grid always on", offGridOff: "off grid immediately off", acFrz: "AC Couple Frz High",
    acRO: "Read only: change it on the inverter screen", modeOff: "Not used in the selected mode",
    battMode: "Batt Mode", lithium: "Lithium", useV: "Use Batt V", usePct: "Use Batt %", noBatt: "No Batt",
    cap: "Batt Capacity", maxChg: "Max A Charge", maxDis: "Max A Discharge",
    activate: "Activate Battery", noFloat: "Disable Float Charge",
    start: "Start", amps: "A", genChg: "Gen Charge", gridChg: "Grid Charge", genSig: "Gen Signal",
    gridSig: "Grid Signal", genForce: "Gen Force",
    liMode: "Lithium Mode", shutdown: "Shutdown", lowBatt: "Low Batt", restart: "Restart",
    battPages: ["Batt Mode", "Batt Set2", "Batt Set3"], workPages: ["Work Mode1", "Work Mode2", "Work Mode3"],
    sellFirst: "Selling First", zeroLoad: "Zero Export To Load", zeroCT: "Zero Export To CT",
    maxSolar: "Max Solar Power", solarSell: "Solar Sell", maxSell: "Max Sell Power", zeroPow: "Zero-export Power",
    pattern: "Energy pattern", battFirst: "Batt First", loadFirst: "Load First", peak: "Grid Peak Shaving", power: "Power",
    tou: "Time Of Use", time: "Time", batt: "Batt", gridC: "Grid Charge", genC: "Gen",
    days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    weekdays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    saved: "Saved", nothing: "No changes", saving: "Saving…", error: "Error",
    na: "Not available in Home Assistant", soon: "Coming soon", noDevice: "Select your Deye inverter in the card configuration.",
    touNA: "That day combination does not exist in the integration", repr: "Informative value: set in the card configuration, not in the inverter", unsaved: "unsaved changes", basicPage: "Basic Set", timeSync: "Time Syncs", beep: "Beep", autoDim: "Auto Dim", year: "Year", month: "Month", day: "Day", hour: "Hour", minute: "Minute", h24: "24-Hour", factory: "Factory Reset", lock: "Lock out all changes", dtNA: "Enable the inverter «Date & Time» entity in HA to use the clock.",
    solar: "Solar", powerLbl: "Power", today: "Today", total: "Total", energy: "Energy", cancel: "CANCEL",
    prodTitle: "Solar Power Production", gridTitle: "Grid Energy", offgrid: "OFFGRID", loadTitle: "Load Consumption", load: "Load", upsLoad: "UPS load", gridLoad: "Grid load", battHdr: "Batt", standby: "Standby", charge: "Charge", discharge: "Discharge", bVolt: "Battery Voltage", bCurr: "Battery Current", bTemp: "Battery Temp.", alarms: "Alarms", bChgV: "Battery Charge Voltage", bChgI: "Charge Current limit", bDisI: "Discharge Current limit", grid: "Grid", buy: "BUY", sell: "SELL", modes: { day: "Day", month: "Month", year: "Year", total: "Total" },
    model: "Model", manufacturer: "Manufacturer", firmware: "Firmware", serial: "Serial", state: "State",
    tempDC: "DC temp.", tempAC: "Inverter temp.", tempBatt: "Battery temp.", alarm: "Alarm", fault: "Fault",
  },
};

/* Máscara de bits de select.time_of_use (perfil deye_hybrid): bit0 = activo, bit1..7 = Lun..Dom */
const TOU_MASK = {
  Disabled: 0, Monday: 0x03, Tuesday: 0x05, Wednesday: 0x09, Thursday: 0x11, Friday: 0x21,
  Saturday: 0x41, Sunday: 0x81, Weekdays: 0x3f, Weekend: 0xc1, "Week -Monday": 0xfd,
  "Week -Tuesday": 0xfb, "Week -Wednesday": 0xf7, "Week -Thursday": 0xef, "Week -Friday": 0xdf,
  "Week -Saturday": 0xbf, "Week -Sunday": 0x7f, Week: 0xff,
};

/* fondos modo oscuro: main/setup/header = degradados, solid = color liso para los huecos de los iconos,
   btn = botones laterales, accent = bordes y selección */
const DARK_THEMES = {
  dark_night: { es: "Oscuro · Azul noche", en: "Dark · Night blue",
    main: "linear-gradient(160deg, #16233a 0%, #0f1a2c 50%, #08101d 100%)", setup: "linear-gradient(150deg, #0a1222 0%, #0f1d36 50%, #16305a 100%)",
    header: "linear-gradient(180deg, #23426f 0%, #193256 55%, #122643 100%)", solid: "#101b2e", btn: "linear-gradient(180deg,#2c4f86,#1a3159)", accent: "#6db3ff" },
  dark_carbon: { es: "Oscuro · Carbón", en: "Dark · Carbon",
    main: "linear-gradient(160deg, #2a2d31 0%, #1d1f22 50%, #121315 100%)", setup: "linear-gradient(150deg, #141517 0%, #1e2023 50%, #2d3035 100%)",
    header: "linear-gradient(180deg, #44484f 0%, #33363b 55%, #26282c 100%)", solid: "#1f2124", btn: "linear-gradient(180deg,#50555d,#33373d)", accent: "#c3cad3" },
  dark_purple: { es: "Oscuro · Violeta", en: "Dark · Violet",
    main: "linear-gradient(160deg, #2a1c45 0%, #1b1230 50%, #0f0a1c 100%)", setup: "linear-gradient(150deg, #120b22 0%, #20143b 50%, #35205f 100%)",
    header: "linear-gradient(180deg, #4d3385 0%, #3a2666 55%, #2a1b4c 100%)", solid: "#1d1334", btn: "linear-gradient(180deg,#5c3fa0,#382465)", accent: "#c3a4ff" },
  dark_green: { es: "Oscuro · Verde bosque", en: "Dark · Forest green",
    main: "linear-gradient(160deg, #14302a 0%, #0d201c 50%, #061210 100%)", setup: "linear-gradient(150deg, #071512 0%, #0d2721 50%, #164338 100%)",
    header: "linear-gradient(180deg, #22594b 0%, #194439 55%, #12332b 100%)", solid: "#0e231e", btn: "linear-gradient(180deg,#2b6d5c,#18443a)", accent: "#6fe0c0" },
};
const DEFAULT_MAIN_BG = "linear-gradient(160deg, #fdfefd 0%, #eef1ee 50%, #d8ddd8 100%)";
const DEFAULT_SETUP_BG = "linear-gradient(150deg, #0b1785 0%, #1530b8 40%, #1f6fdc 75%, #3bb0f0 100%)";
const DEFAULT_HEADER_BG = "linear-gradient(180deg, #8fd6f6 0%, #4fb2e6 55%, #2f98d6 100%)";

const slug = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
  .replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const BAD = ["unknown", "unavailable", "", undefined, null];
/* contraseña de Ajustes de red, la misma que pide el inversor */
const GS_PIN = "7777";
/* entidades de ha-solarman que ya controlan algunos campos de Ajustes de red */
const GS_LIVE = {
  "connect.lf": "number.grid_frequency_protection_low", "connect.hf": "number.grid_frequency_protection_high",
  "connect.lv": "number.grid_voltage_protection_low", "connect.hv": "number.grid_voltage_protection_high",
  "protection.lf3": "number.grid_frequency_protection_low", "protection.hf3": "number.grid_frequency_protection_high",
  "protection.lv3": "number.grid_voltage_protection_low", "protection.hv3": "number.grid_voltage_protection_high",
};
const niceMax = (v) => {
  if (!(v > 0)) return 1;
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  for (const k of [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]) if (k * p >= v) return k * p;
  return 10 * p;
};

/* ------------------------------------------------------------------ iconos SVG */
const ICON = {
  check: `<svg viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  up: `<svg viewBox="0 0 40 40"><path d="M20 4 L35 20 H26 V36 H14 V20 H5 Z" fill="#fff" stroke="#123a8a" stroke-width="2" stroke-linejoin="round"/></svg>`,
  down: `<svg viewBox="0 0 40 40"><path d="M20 36 L35 20 H26 V4 H14 V20 H5 Z" fill="#fff" stroke="#123a8a" stroke-width="2" stroke-linejoin="round"/></svg>`,
  x: `<svg viewBox="0 0 40 40"><path d="M9 9 L31 31 M31 9 L9 31" stroke="#123a8a" stroke-width="11" stroke-linecap="round"/><path d="M9 9 L31 31 M31 9 L9 31" stroke="#f2f4f7" stroke-width="7" stroke-linecap="round"/></svg>`,
  ok: `<svg viewBox="0 0 40 40"><path d="M6 21 L16 31 L34 10" fill="none" stroke="#123a8a" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 21 L16 31 L34 10" fill="none" stroke="#f2f4f7" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
};

/* ------------------------------------------------------------------ geometría pantalla principal */
const VB_W = 500, VB_H = 330;
const G = { // centros de los relojes
  pv: [112, 120], grid: [388, 120], batt: [112, 256], load: [388, 256],
};
const CENTER = [250, 188];
const R = 47; // radio arco
const A0 = 215, SWEEP = 250;
const FLOW = { // puntos en sentido "positivo"
  pv: [[167, 107], [207, 107], [207, 178], [225, 178]], // PV -> inversor
  grid: [[333, 107], [293, 107], [293, 178], [275, 178]], // red -> inversor (importar)
  batt: [[225, 198], [207, 198], [207, 269], [167, 269]], // inversor -> batería (cargar)
  load: [[275, 198], [293, 198], [293, 269], [333, 269]], // inversor -> casa
  micro: [[250, 101], [250, 163]], // microinversor (arriba) -> inversor
  gen: [[250, 262], [250, 213]], // generador (abajo) -> inversor
};
const FLOW_SPEED = 50; // unidades del dibujo por segundo: misma velocidad sea cual sea la potencia
const pathLen = (pts) => pts.slice(1).reduce((n, p, i) => n + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);

const pt = (cx, cy, r, deg) => {
  const a = (deg * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy - r * Math.sin(a)];
};
const arcPath = (cx, cy, r, p) => {
  const s = pt(cx, cy, r, A0);
  const sw = SWEEP * Math.max(0, Math.min(1, p));
  const e = pt(cx, cy, r, A0 - Math.max(sw, 0.01));
  return `M${s[0].toFixed(2)} ${s[1].toFixed(2)} A${r} ${r} 0 ${sw > 180 ? 1 : 0} 1 ${e[0].toFixed(2)} ${e[1].toFixed(2)}`;
};
/* degradado del reloj como el Deye: verde -> oliva -> rojo según se acerca al tope */
const GAUGE_STOPS = [[0, [47, 191, 74]], [0.35, [70, 180, 60]], [0.6, [140, 150, 40]], [0.8, [175, 95, 40]], [1, [170, 40, 38]]];
/* misma escala, más luminosa, para fondos oscuros */
const GAUGE_STOPS_DARK = [[0, [61, 220, 95]], [0.35, [110, 220, 80]], [0.6, [215, 210, 70]], [0.8, [255, 160, 70]], [1, [255, 98, 88]]];
const gaugeColor = (f, dark) => {
  const GS = dark ? GAUGE_STOPS_DARK : GAUGE_STOPS;
  f = Math.max(0, Math.min(1, f));
  for (let i = 1; i < GS.length; i++) {
    const [f1, c1] = GS[i];
    if (f <= f1) {
      const [f0, c0] = GS[i - 1], k = (f - f0) / (f1 - f0);
      return `rgb(${c0.map((v, j) => Math.round(v + (c1[j] - v) * k)).join(",")})`;
    }
  }
  return "rgb(170,40,38)";
};
/* relleno del arco en tramos de ~4°, cada uno con el color de su posición */
const arcSegments = (cx, cy, r, p, dark) => {
  if (!(p > 0)) return "";
  const total = SWEEP * p, n = Math.max(1, Math.ceil(total / 4));
  let out = "";
  for (let i = 0; i < n; i++) {
    const a = A0 - (total * i) / n, b = A0 - Math.min(total, (total * (i + 1)) / n + 0.6);
    const s = pt(cx, cy, r, a), e = pt(cx, cy, r, b);
    out += `<path d="M${s[0].toFixed(2)} ${s[1].toFixed(2)} A${r} ${r} 0 0 1 ${e[0].toFixed(2)} ${e[1].toFixed(2)}" stroke="${gaugeColor((SWEEP * p * (i + 0.5)) / n / SWEEP, dark)}"/>`;
  }
  return out;
};
/* fecha local "YYYY-MM-DD HH:MM" (precisión de minutos, como la pantalla del Deye) */
const dtLocal = (d) => { const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`; };
const ptsToPath = (pts) => "M" + pts.map((p) => p.join(" ")).join(" L");

/* sol con corona de 16 puntas, recortado por detrás del panel de 4x3 celdas en perspectiva */
const PV_ICON = (() => {
  const f = (n) => n.toFixed(2), CX = 4.9, GAP = 1.7;
  const hw = (y) => 16.6 + (y + 2.9) * 0.312; // semiancho del panel a cada altura
  const x = (y, i, side) => f(CX - hw(y) + (i * hw(y)) / 2 + (i > 0 && i < 4 ? (side * GAP) / 2 : 0));
  const cells = [[-2.9, 0.5], [2, 5.6], [8, 12.8]].flatMap(([y0, y1]) => [0, 1, 2, 3].map((i) =>
    `M${x(y0, i, 1)} ${y0} L${x(y0, i + 1, -1)} ${y0} L${x(y1, i + 1, -1)} ${y1} L${x(y1, i, 1)} ${y1} Z`)).join(" ");
  const rays = Array.from({ length: 16 }, (_, k) => {
    const pt = (r, d) => { const g = ((k * 22.5 + d) * Math.PI) / 180; return `${f(r * Math.cos(g))} ${f(r * Math.sin(g))}`; };
    return `M${pt(11, -7)} L${pt(14.4, 0)} L${pt(11, 7)} Z`;
  }).join(" ");
  return `<g fill="currentColor">
    <clipPath id="sunclip"><path d="M-40 -40 H40 V-4.9 H-12.8 L-18.6 14.5 H-40 Z"/></clipPath>
    <g clip-path="url(#sunclip)"><g transform="translate(-12.9 -6.9)">
      <path d="${rays}"/><circle r="10.7" fill="none" stroke="currentColor" stroke-width="1.7"/>
      <path fill-rule="evenodd" d="M-8.6 0 A8.6 8.6 0 1 1 8.6 0 A8.6 8.6 0 1 1 -8.6 0 Z M-7 1.2 A7.1 7.1 0 0 1 1.9 -6.8 A8.6 8.6 0 0 0 -7 1.2 Z"/>
    </g></g>
    <path d="${cells}"/>
    <path d="M-17.3 14.6 H27.1 V16.5 H-17.3 Z M2.5 16.5 H7.3 V20.6 L9.6 21.7 H16 V23.2 H-6.2 V21.7 H0.2 L2.5 20.6 Z"/>
  </g>`;
})();
const ICONS_MAIN = {
  pv: PV_ICON,
  grid: `<g fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round">
    <path d="M-9 20 L-4.2 -1.5 V-20.5 H4.2 V-1.5 L9 20" stroke-width="2.6"/>
    <path d="M-4 -18.5 L-12.5 -12.3 H12.5 L4 -18.5 M-12.5 -12.3 V-8.8 M12.5 -12.3 V-8.8 M-4 -7 L-12.5 -1.2 H12.5 L4 -7 M-12.5 -1.2 V2.3 M12.5 -1.2 V2.3" stroke-width="1.9"/>
    <path d="M-4 -20 L4 -12.3 M4 -20 L-4 -12.3 M-4 -12 L4 -1.5 M4 -12 L-4 -1.5 M-4.4 -1 L6.2 8 M4.4 -1 L-6.2 8 M-6.4 8 L8.6 19.5 M6.4 8 L-8.6 19.5" stroke-width="1.3"/>
    <path d="M-15 -13 L-27 -4 M-15 -6.8 L-26.5 -1.6 M-15 -0.6 L-26 0.8 M15 -13 L27 -4 M15 -6.8 L26.5 -1.6 M15 -0.6 L26 0.8" stroke-width="1"/>
    <path d="M-15.5 19.6 H15.5 V23.2 H-15.5 Z" fill="currentColor" stroke="none"/>
  </g>`,
  load: `<g fill="currentColor">
    <path d="M-23.5 -10.8 L0 -22 L10.5 -17 V-22 H16.3 V-14.2 L23.5 -10.8 L22.2 -7.8 L0 -18.4 L-22.2 -7.8 Z"/>
    <path fill-rule="evenodd" d="M-18.4 -7 L0 -15.6 L18.4 -7 V17.3 H-18.4 Z M-7.6 -3.4 V9.2 H-1.3 V-3.4 Z M1.3 -3.4 V9.2 H7.6 V-3.4 Z"/>
    <path d="M-19.2 20.4 H19.2 L21.8 23.2 H-21.8 Z"/>
  </g>`,
  /* microinversor: caja con borde rojo (CC arriba, onda abajo) y los cables de los paneles a la izquierda */
  micro: `<g>
    <path d="M-23 -8.6 H-12 M-23 -5 H-12" fill="none" stroke="currentColor" stroke-width="1.3"/>
    <path d="M-35 5 H-12 M18 4.6 H23" fill="none" stroke="currentColor" stroke-width="2.4"/>
    <rect x="-33.8" y="-10.3" width="10.9" height="3.3" rx="0.6" fill="currentColor"/>
    <rect x="-33.8" y="-6.6" width="10.9" height="3.3" rx="0.6" fill="currentColor"/>
    <path d="M-32.8 -9.5 h4.2 v1.7 h-4.2 Z M-27.9 -9.5 h4.2 v1.7 h-4.2 Z M-32.8 -5.8 h4.2 v1.7 h-4.2 Z M-27.9 -5.8 h4.2 v1.7 h-4.2 Z" fill="#f4f4f4"/>
    <rect x="-12" y="-13" width="30" height="26.7" fill="#b5b5b5" stroke="#b5524f" stroke-width="0.9"/>
    <path d="M-12 -2.8 H18 M-12 -1.5 H18" fill="none" stroke="#b5524f" stroke-width="0.7"/>
    <path d="M-2 -8.4 H8.6" fill="none" stroke="#b5524f" stroke-width="1"/>
    <path d="M-2 -5.4 H8.6" fill="none" stroke="#b5524f" stroke-width="1" stroke-dasharray="2.2 1.7"/>
    <path d="M-3.30 5.60 L-2.73 4.67 L-2.17 3.80 L-1.60 3.05 L-1.03 2.48 L-0.47 2.12 L0.10 2.00 L0.67 2.12 L1.23 2.48 L1.80 3.05 L2.37 3.80 L2.93 4.67 L3.50 5.60 L4.07 6.53 L4.63 7.40 L5.20 8.15 L5.77 8.72 L6.33 9.08 L6.90 9.20 L7.47 9.08 L8.03 8.72 L8.60 8.15 L9.17 7.40 L9.73 6.53 L10.30 5.60" fill="none" stroke="#b5524f" stroke-width="1" stroke-linejoin="round"/>
  </g>`,
  /* generador portátil: tapón arriba, panel con pantalla y dos enchufes, pata y rueda */
  gen: `<g fill="currentColor">
    <path d="M-5 -19.5 H5 V-14 H-5 Z"/>
    <rect x="-22" y="-15.5" width="40" height="27" rx="5"/>
    <rect x="-18" y="-10" width="32" height="15.5" rx="2" fill="var(--dc-bg-solid)"/>
    <rect x="-15" y="-7" width="9" height="7.5" rx="1"/>
    <circle cx="0.5" cy="-3" r="2.7"/><circle cx="8.5" cy="-3" r="2.7"/>
    <path d="M-20 11 H-13 V17 H-20 Z"/>
    <circle cx="15" cy="13.5" r="7.6"/><circle cx="15" cy="13.5" r="4.4" fill="var(--dc-bg-solid)"/><circle cx="15" cy="13.5" r="1.9"/>
  </g>`,
  batt: `<g>
    <rect x="-17" y="-9" width="32" height="19" rx="2.5" fill="none" stroke="currentColor" stroke-width="2.4"/>
    <rect x="15" y="-3.5" width="4" height="8" rx="1" fill="currentColor"/>
    <path d="M2 -6 L-6 2 H-1 L-4 8 L5 -1 H0 Z" fill="currentColor"/>
  </g>`,
};

/* ------------------------------------------------------------------ tarjeta */
/* español para es/ca/gl/eu; inglés para el resto de idiomas */
const autoLang = (h) => (["es", "ca", "gl", "eu"].includes((h?.locale?.language || h?.language || "en").slice(0, 2)) ? "es" : "en");

class DeyeCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._screen = "main";
    this._page = 0;
    this._draft = {};
    this._cdraft = {}; // cambios de gen_values (se guardan en la configuración de la tarjeta, no en el inversor)
    this._pending = {};
    this._touMask = null;
    this._map = {};
  }

  static getStubConfig(hass) {
    const integration = detectIntegrations(hass)[0] || "solarman";
    const e = Object.values(hass?.entities || {}).find((x) => x.platform === integration && x.device_id);
    return { integration, device_id: e ? e.device_id : "", inverter_power: "6" };
  }

  static getConfigElement() { return document.createElement("deye-inverter-card-editor"); }

  setConfig(config) {
    this._raw = config;
    this._config = { language: "auto", background: "default", ...config };
    this._mapKey = null;
    this._built = false;
    if (this._hass) this.hass = this._hass;
  }

  getCardSize() { return 7; }
  getGridOptions() { return { columns: "full", min_columns: 6, rows: "auto" }; }

  connectedCallback() {
    this._clock = setInterval(() => this._tick(), 1000);
  }
  disconnectedCallback() {
    clearInterval(this._clock);
  }

  /* ---------------------------------------------------------- utilidades */
  get _t() {
    let l = this._config?.language;
    if (!l || l === "auto") l = autoLang(this._hass);
    return T[l] || T.en;
  }
  get _lang() {
    let l = this._config?.language;
    if (!l || l === "auto") l = autoLang(this._hass);
    return T[l] ? l : "en";
  }

  _resolve() {
    const h = this._hass;
    const key = `${this._config.device_id}|${this._config.prefix}|${JSON.stringify(this._config.entities || {})}|${Object.keys((this._config.device_id ? h.entities : h.states) || {}).length}`;
    if (key === this._mapKey) return;
    this._mapKey = key;
    const r = resolveMap(h, this._config);
    this._map = r.map;
    this._dev = r.dev;
  }

  _e(key) { return this._map[key]; }
  _st(key) { const e = this._e(key); return e ? this._hass.states[e] : undefined; }
  _stateVal(key) {
    const s = this._st(key);
    if (!s) return undefined;
    if (key.startsWith("time.")) return String(s.state).slice(0, 5);
    if (key.startsWith("datetime.")) { const d = new Date(s.state); return isNaN(d) ? s.state : dtLocal(d); }
    return s.state;
  }
  _v(key) {
    const eid = this._e(key);
    if (!eid) return undefined;
    if (eid in this._draft) return this._draft[eid];
    const sv = this._stateVal(key);
    const p = this._pending[eid];
    if (p) {
      if (this._same(key, sv, p.v) || Date.now() - p.t > 30000) delete this._pending[eid];
      else return p.v;
    }
    return sv;
  }
  _same(key, a, b) {
    if (key.startsWith("number.")) return parseFloat(a) === parseFloat(b);
    return String(a) === String(b);
  }
  _isOn(key) { return this._v(key) === "on"; }
  _dirty(key) { const e = this._e(key); return e && e in this._draft; }
  _setDraft(key, val) {
    const eid = this._e(key);
    if (!eid) return;
    if (this._same(key, this._stateVal(key), val)) delete this._draft[eid];
    else this._draft[eid] = String(val);
  }

  _power(key, x10, invert) {
    const s = this._st(key);
    if (!s || BAD.includes(s.state)) return null;
    let w = parseFloat(s.state);
    if (isNaN(w)) return null;
    const u = (s.attributes.unit_of_measurement || "W").toLowerCase();
    if (u === "kw") w *= 1000;
    if (x10) w *= 10;
    if (invert) w = -w;
    return w;
  }

  /* ---------------------------------------------------------- ciclo */
  set hass(h) {
    this._hass = h;
    if (!this._config) return;
    this._resolve();
    if (!this._built) { this._render(); return; }
    if (this._screen === "main") this._updateMain();
    else if (this._screen !== "energy") {
      const sig = this._sig();
      if (sig !== this._lastSig && !this.shadowRoot.activeElement) { this._lastSig = sig; this._render(); }
    }
  }

  _sig() {
    return Object.values(this._map).map((e) => this._hass.states[e]?.state).join("|");
  }

  _tick() {
    if (this._screen !== "main" || !this._built) return;
    const d = new Date();
    const p = (n) => String(n).padStart(2, "0");
    const date = this._lang === "en"
      ? `${p(d.getMonth() + 1)}/${p(d.getDate())}/${d.getFullYear()}`
      : `${p(d.getDate())}/${p(d.getMonth() + 1)}/${d.getFullYear()}`;
    const el = this.shadowRoot.getElementById("clock");
    if (el) el.textContent = `${date} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
    const wd = this.shadowRoot.getElementById("wday");
    if (wd) wd.textContent = this._t.weekdays[d.getDay()];
  }

  /* ---------------------------------------------------------- render */
  _render() {
    const c = this._config;
    const transparent = c.background === "transparent";
    const th = DARK_THEMES[c.background];
    this._dark = !!th || (transparent && !!this._hass?.themes?.darkMode); // colores claros de relojes sobre fondo oscuro
    const mainBg = transparent ? "transparent" : (c.main_background || th?.main || DEFAULT_MAIN_BG);
    const setupBg = transparent ? "transparent" : (c.setup_background || th?.setup || DEFAULT_SETUP_BG);
    const headerBg = transparent ? "rgba(127,127,127,.18)" : (th?.header || DEFAULT_HEADER_BG);
    const thVars = th ? `;--dc-bg-solid:${th.solid};--dc-btn:${th.btn};--dc-accent:${th.accent}` : "";
    let body;
    if (!c.device_id && !c.prefix) body = `<div class="msg">${esc(this._t.noDevice)}</div>`;
    else if (this._screen === "main") body = this._renderMain();
    else if (this._screen === "menu") body = this._renderMenu();
    else if (this._screen === "solar") body = this._renderSolar();
    else if (this._screen === "grid") body = this._renderGrid();
    else if (this._screen === "battinfo") body = this._renderBattInfo();
    else if (this._screen === "loadinfo") body = this._renderLoadInfo();
    else if (this._screen === "status") body = this._renderStatus();
    else if (this._screen === "xmicro" || this._screen === "xgen") body = this._renderXInfo(this._screen.slice(1));
    else if (this._screen === "bms") body = this._renderBms();
    else if (this._screen === "energy") body = this._renderEnergy();
    else body = this._renderSetup();

    this.shadowRoot.innerHTML = `
      <style>${STYLE}</style>
      <ha-card class="${transparent ? "transparent" : ""} ${this._dark ? "lum" : ""} ${th ? "dark" : ""}" style="--dc-main-bg:${esc(mainBg)};--dc-setup-bg:${esc(setupBg)};--dc-header-bg:${esc(headerBg)}${thVars}">
        <div class="screen ${this._screen === "main" ? "main" : "setup"}">${body}${this._screen === "gridset" ? this._pinBox() : ""}</div>
        <div class="toast" id="toast"></div>
      </ha-card>`;
    this._built = true;
    this._lastSig = this._sig();
    this._bind();
    if (this._screen === "main") { this._lastFlow = {}; this._updateMain(); this._tick(); }
  }

  _bind() {
    const root = this.shadowRoot;
    root.querySelectorAll("[data-a]").forEach((el) => el.addEventListener("click", (ev) => {
      ev.stopPropagation();
      this._action(el.dataset.a, el.dataset.p);
    }));
    root.querySelectorAll("[data-cv]").forEach((el) => el.addEventListener("change", () => {
      const n = parseFloat(el.value);
      this._setCv(el.dataset.cv, isNaN(n) ? undefined : n);
      this._render();
    }));
    root.querySelectorAll("[data-k]").forEach((el) => el.addEventListener("change", () => {
      this._setDraft(el.dataset.k, el.value);
      this._render();
    }));
    // toque = pantalla de detalle (si existe), mantener pulsado = historial de HA (more-info)
    root.querySelectorAll("[data-more]").forEach((el) => {
      let timer = null, long = false, down = false;
      const more = () => {
        const eid = this._e(el.dataset.more);
        if (eid) this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: eid }, bubbles: true, composed: true }));
      };
      el.addEventListener("pointerdown", (ev) => {
        if (ev.button > 0) return;
        down = true; long = false;
        timer = setTimeout(() => { long = true; more(); }, 550);
      });
      el.addEventListener("pointerup", () => {
        clearTimeout(timer);
        if (!down || long) return;
        down = false;
        if (el.dataset.tap) this._action(el.dataset.tap); else more();
      });
      const cancel = () => { clearTimeout(timer); down = false; };
      el.addEventListener("pointerleave", cancel);
      el.addEventListener("pointercancel", cancel);
      el.addEventListener("contextmenu", (ev) => ev.preventDefault());
    });
  }

  _toast(msg, err) {
    const t = this.shadowRoot.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.className = "toast show" + (err ? " err" : "");
    clearTimeout(this._toastT);
    this._toastT = setTimeout(() => { t.className = "toast"; }, err ? 5000 : 2200);
  }

  /* ---------------------------------------------------------- pantalla principal */
  _renderMain() {
    const t = this._t;
    const gauge = (id, icon) => {
      const [cx, cy] = G[id];
      const max = this._max(id);
      const isBatt = id === "batt";
      return `<g class="gauge" ${id === "pv" ? 'data-tap="solar"' : id === "grid" ? 'data-tap="grid"' : id === "batt" ? 'data-tap="battinfo"' : 'data-tap="loadinfo"'} data-more="${{ pv: "sensor.pv_power", grid: "sensor.grid_power", batt: "sensor.battery_power", load: "sensor.load_power" }[id]}">
        <circle cx="${cx}" cy="${cy}" r="${R + 14}" fill="transparent"/>
        <path d="${arcPath(cx, cy, R, 1)}" class="arc-bg"/>
        <g id="arc-${id}" class="arc-fg"></g>
        <g transform="translate(${cx} ${cy + (isBatt ? 7 : -2)}) scale(${isBatt ? 0.95 : 1})">${icon}</g>
        ${isBatt ? `<text id="soc" x="${cx}" y="${cy - 13}" class="soc">--%</text>` : ""}
        <text x="${cx - 60}" y="${cy + 41}" class="lim">0</text>
        <text x="${cx + 60}" y="${cy + 41}" class="lim">${max.toFixed(1)}</text>
        <text id="val-${id}" x="${cx}" y="${cy + 40}" class="val">--</text>
        <text id="unit-${id}" x="${cx}" y="${cy + 51}" class="unit">KW</text>
      </g>`;
    };
    const flow = (id) => `<g>
        <path id="line-${id}" d="${ptsToPath(FLOW[id])}" class="dots"/>
        <path id="arrow-${id}" d="M0 0" class="arrow"/>
        <circle id="dot-${id}" r="3.8" class="dot" style="display:none">
          <animateMotion id="mot-${id}" dur="2s" repeatCount="indefinite" path="${ptsToPath(FLOW[id])}"/>
        </circle>
      </g>`;
    return `
      <svg viewBox="0 0 ${VB_W} ${VB_H}" class="mainsvg" preserveAspectRatio="xMidYMid meet">
        <text id="clock" x="${VB_W / 2}" y="31" class="clock"></text>
        <text id="wday" x="422" y="32" class="wday"></text>
        <g class="gear" data-a="menu" transform="translate(468 25)">
          <circle r="17" fill="transparent"/>
          ${Array.from({ length: 8 }, (_, i) => `<rect x="-3.6" y="-15" width="7.2" height="7" rx="1" transform="rotate(${i * 45})" fill="currentColor"/>`).join("")}
          <circle r="10.5" fill="currentColor"/><circle r="4.6" fill="var(--dc-bg-solid)"/>
        </g>
        <g transform="translate(${CENTER[0]} ${CENTER[1]}) scale(1.1) translate(${-CENTER[0]} ${-CENTER[1]})">
        ${["pv", "grid", "batt", "load"].map(flow).join("")}
        ${gauge("pv", ICONS_MAIN.pv)}${gauge("grid", ICONS_MAIN.grid)}${gauge("batt", ICONS_MAIN.batt)}${gauge("load", ICONS_MAIN.load)}
        <g id="x-micro" class="xdev" data-tap="xmicro" data-more="sensor.microinverter_power" style="display:none">
          ${flow("micro")}
          <rect x="218" y="50" width="64" height="50" fill="transparent"/>
          <text id="val-micro" x="250" y="62" class="xval">--</text>
          <g transform="translate(246.4 85) scale(1.2)">${ICONS_MAIN.micro}</g>
        </g>
        <g id="x-gen" class="xdev" data-tap="xgen" data-more="sensor.generator_power" style="display:none">
          ${flow("gen")}
          <path d="M243 220 V258" class="sigline"/>
          <text x="226" y="236" class="sigtxt">${esc(t.signal)}</text><text id="sig-gen" x="226" y="246" class="sigtxt"></text>
          <rect x="222" y="262" width="56" height="44" fill="transparent"/>
          <g transform="translate(250 283)">${ICONS_MAIN.gen}</g>
          <text id="val-gen" x="258" y="238" class="xval st">--</text>
          <text x="262" y="248" class="unit st">KW</text>
        </g>
        <g id="gridx" style="display:none"><path d="M286 135.5 L300 149.5 M300 135.5 L286 149.5" class="xmark"/></g>
        <g class="center" data-tap="status" data-more="switch.">
          <circle id="inv-ring" cx="${CENTER[0]}" cy="${CENTER[1]}" r="22" class="ring"/>
          <text id="inv-txt" x="${CENTER[0]}" y="${CENTER[1] + 7}" class="ontxt">--</text>
        </g>
        </g>
      </svg>`;
  }

  _max(id) {
    const v = parseFloat(this._config[{ pv: "max_pv", grid: "max_grid", batt: "max_battery", load: "max_load" }[id]]);
    if (v > 0) return v;
    const inv = parseFloat(this._config.inverter_power);
    return inv > 0 ? inv : 6;
  }

  _updateMain() {
    const root = this.shadowRoot;
    if (!root.getElementById("arc-pv")) return;
    const c = this._config;
    const P = {
      pv: this._power("sensor.pv_power"),
      grid: this._power("sensor.grid_power", c.x10_grid, c.invert_grid),
      batt: this._power("sensor.battery_power", c.x10_battery, c.invert_battery),
      load: this._power("sensor.load_power", c.x10_load),
    };
    // red caída (binary_sensor del inversor en "off"): X roja en la línea y "SIN RED" en el reloj
    const gs = this._st("binary_sensor.grid");
    const offgrid = !!gs && gs.state === "off";
    root.getElementById("gridx").style.display = offgrid ? "" : "none";
    if (offgrid) P.grid = null;
    for (const id of Object.keys(P)) {
      const w = P[id];
      const max = this._max(id) * 1000;
      const frac = w === null ? 0 : Math.min(1, Math.abs(w) / max);
      root.getElementById(`arc-${id}`).innerHTML = arcSegments(...G[id], R, frac, this._dark);
      const vt = root.getElementById(`val-${id}`);
      const off = id === "grid" && offgrid;
      vt.textContent = off ? this._t.offgrid : w === null ? "--" : (w / 1000).toFixed(2);
      vt.style.fill = off ? (this._dark ? "#ff5a52" : "#d32f2f") : gaugeColor(frac, this._dark);
      vt.classList.toggle("offg", off);
      root.getElementById(`unit-${id}`).style.display = off ? "none" : "";
      // dirección: positivo = sentido de FLOW
      let dir = 0;
      if (w !== null && Math.abs(w) >= (c.flow_threshold ?? 10)) {
        if (id === "pv" || id === "load") dir = w > 0 ? 1 : -1;
        else if (id === "grid") dir = w > 0 ? 1 : -1; // + importar (hacia inversor)
        else if (id === "batt") dir = w < 0 ? 1 : -1; // - cargar (hacia batería)
      }
      this._setFlow(id, dir);
    }
    this._updateExtra(P);
    const soc = this._st("sensor.battery");
    root.getElementById("soc").textContent = soc && !BAD.includes(soc.state) ? `${Math.round(parseFloat(soc.state))}%` : "--%";
    const sw = this._st("switch.");
    const on = sw ? sw.state === "on" : true;
    root.getElementById("inv-txt").textContent = sw && BAD.includes(sw.state) ? "--" : on ? "ON" : "OFF";
    root.getElementById("inv-ring").classList.toggle("off", !on);
    root.getElementById("inv-txt").classList.toggle("off", !on);
  }

  /* puntos y flecha de una línea del flujo: dir 1 = sentido de FLOW, -1 = al revés, 0 = parado */
  _setFlow(id, dir) {
    const root = this.shadowRoot;
    if (this._lastFlow[id] === dir) return;
    this._lastFlow[id] = dir;
    const pts = dir === -1 ? [...FLOW[id]].reverse() : FLOW[id];
    const dot = root.getElementById(`dot-${id}`);
    const arrow = root.getElementById(`arrow-${id}`);
    if (!dir) { dot.style.display = "none"; arrow.setAttribute("d", "M0 0"); return; }
    const mot = root.getElementById(`mot-${id}`);
    mot.setAttribute("path", ptsToPath(pts));
    mot.setAttribute("dur", `${(pathLen(pts) / FLOW_SPEED).toFixed(2)}s`);
    dot.style.display = "";
    const [x2, y2] = pts[pts.length - 1], [x1, y1] = pts[pts.length - 2];
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const a = (d, r) => [x2 + r * Math.cos(ang + d), y2 + r * Math.sin(ang + d)].map((n) => n.toFixed(2)).join(" ");
    arrow.setAttribute("d", `M${x2 + 2 * Math.cos(ang)} ${y2 + 2 * Math.sin(ang)} L${a(Math.PI - 0.5, 7)} L${a(Math.PI + 0.5, 7)} Z`);
  }

  /* De qué entidades sale cada equipo del puerto Gen. ha-solarman llama "generator_*" a lo que entra por el puerto,
     sea generador o microinversor; si hay entidades "microinverter_*" se usan esas para el microinversor. */
  _xBase(kind) {
    const mode = this._ioMode(), micro = !!this._e("sensor.microinverter_power");
    if (kind === "micro") return micro ? "microinverter" : mode === "micro" ? "generator" : null;
    return mode === "micro" || mode === "smart" ? null : this._e("sensor.generator_power") ? "generator" : null;
  }

  /* microinversor y generador: solo se dibujan mientras dan potencia */
  _updateExtra() {
    const root = this.shadowRoot, thr = this._config.flow_threshold ?? 10;
    for (const kind of ["micro", "gen"]) {
      const g = root.getElementById(`x-${kind}`);
      if (!g) continue;
      const base = this._xBase(kind);
      const w = base ? this._power(`sensor.${base}_power`) : null;
      const show = w !== null && Math.abs(w) >= thr;
      g.style.display = show ? "" : "none";
      if (base) g.dataset.more = `sensor.${base}_power`;
      this._setFlow(kind, show ? 1 : 0);
      if (show) root.getElementById(`val-${kind}`).textContent = kind === "micro" ? `${Math.round(Math.abs(w))}W` : (Math.abs(w) / 1000).toFixed(2);
    }
    // "Signal on/off": casilla Gen Signal de Ajustes de batería (select charging_signal = Generator o Both)
    const sig = this._stateVal("select.charging_signal");
    root.getElementById("sig-gen").textContent = BAD.includes(sig) ? "--" : /gen|both/i.test(sig) ? "on" : "off";
  }

  /* ---------------------------------------------------------- menú */
  _renderMenu() {
    const t = this._t;
    const b = (cls, label, act) => `<button class="mbtn ${cls}" data-a="${act}">${esc(label)}</button>`;
    return `
      <div class="hdr"><span>${esc(t.setup)}</span><button class="hx" data-a="main" title="✕">✕</button></div>
      <div class="menu">
        ${b("m-batt", t.battSetting, "open:batt")}
        ${b("m-work", t.sysWorkMode, "open:work")}
        ${b("m-grid", t.gridSetting, "open:gridset")}
        ${b("m-gen", t.genPort, "open:gen")}
        ${b("m-basic", t.basic, "open:basic")}
        ${b("m-adv", t.advanced, "open:adv")}
        ${b("m-info", t.info, "open:info")}
      </div>`;
  }

  /* ---------------------------------------------------------- ajustes */
  _pages() {
    if (this._screen === "batt") return [() => this._pBatt1(), () => this._pBatt2(), () => this._pBatt3()];
    if (this._screen === "work") return [() => this._pWork1(), () => this._pWork2(), () => this._pWork3()];
    if (this._screen === "info") return [() => this._pInfo()];
    if (this._screen === "basic") return [() => this._pBasic()];
    if (this._screen === "gen") return [() => this._pGen()];
    if (this._screen === "gridset") return [1, 2, 3, 4, 5, 6, 7].map((n) => () => this[`_pGrid${n}`]());
    if (this._screen === "adv") return [() => this._pAdv1(), () => this._pAdv2(), () => this._pAdv3()];
    return [() => ""];
  }

  _renderSetup() {
    const t = this._t;
    const pages = this._pages();
    if (this._page >= pages.length) this._page = 0;
    const title = { batt: t.battSetting, work: this._page === 0 ? t.workMode : t.sysWorkMode, info: t.info, basic: t.basic, gen: t.genPort, adv: t.advanced, gridset: t.gsTitles[this._page] }[this._screen] || "";
    const label = { batt: t.battPages, work: t.workPages, info: [""], basic: [t.basicPage], gen: t.genPages, adv: t.advPages, gridset: t.gsTitles.map((_, i) => t.gsPage(i + 1)) }[this._screen]?.[this._page] || "";
    const nd = Object.keys(this._draft).length + Object.keys(this._cdraft).length;
    return `
      <div class="hdr"><span>${esc(title)}</span>${nd ? `<em class="dirty-n">${nd} ${esc(t.unsaved)}</em>` : ""}</div>
      <div class="body">
        <div class="content">${pages[this._page]()}</div>
        <div class="side">
          <div class="nav">
            <button class="sbtn" data-a="page" data-p="-1">${ICON.up}</button>
            <div class="plabel">${esc(label)}</div>
            <button class="sbtn" data-a="page" data-p="1">${ICON.down}</button>
          </div>
          <div class="nav2">
            <button class="sbtn" data-a="cancel">${ICON.x}</button>
            <button class="sbtn" data-a="save">${ICON.ok}</button>
          </div>
        </div>
      </div>`;
  }

  /* --- controles --- */
  _na() { return `title="${esc(this._t.na)}"`; }

  _num(key, unit, cls = "") {
    const s = this._st(key);
    if (!s) return `<div class="box na ${cls}" ${this._na()}>--</div>`;
    const v = this._v(key);
    const a = s.attributes;
    const shown = BAD.includes(v) ? "" : String(parseFloat(v));
    return `<label class="box ${cls} ${this._dirty(key) ? "dirty" : ""}">
      <input type="number" inputmode="decimal" data-k="${key}" value="${esc(shown)}"
        ${a.min !== undefined ? `min="${a.min}"` : ""} ${a.max !== undefined ? `max="${a.max}"` : ""} step="${a.step ?? "any"}">
      ${unit ? `<span class="u">${esc(unit)}</span>` : ""}</label>`;
  }

  _time(key, cls = "") {
    if (!this._st(key)) return `<div class="box na ${cls}" ${this._na()}>--:--</div>`;
    const v = this._v(key) || "";
    return `<label class="box ${cls} ${this._dirty(key) ? "dirty" : ""}"><input type="time" data-k="${key}" value="${esc(v)}"></label>`;
  }

  _chk(checked, act, p, enabled = true, dirty = false) {
    return `<button class="chk ${checked ? "on" : ""} ${dirty ? "dirty" : ""} ${enabled ? "" : "na"}" ${enabled ? `data-a="${act}" data-p="${esc(p)}"` : this._na()}>${checked ? ICON.check : ""}</button>`;
  }
  _swChk(key) {
    return this._chk(this._isOn(key), "sw", key, !!this._st(key), this._dirty(key));
  }
  /* casilla de solo lectura */
  _roChk(on, title = this._t.acRO) {
    return `<span class="chk ro ${on ? "on" : ""}" title="${esc(title)}">${on ? ICON.check : ""}</span>`;
  }
  /* casilla + texto; gris si la entidad no existe */
  _swRow(key, label, cls = "") {
    return `<div class="row ${cls}">${this._swChk(key)}<span class="${this._st(key) ? "" : "dim"}">${esc(label)}</span></div>`;
  }
  _radio(checked, act, p, enabled = true, dirty = false) {
    return `<button class="radio ${checked ? "on" : ""} ${dirty ? "dirty" : ""} ${enabled ? "" : "na"}" ${enabled ? `data-a="${act}" data-p="${esc(p)}"` : this._na()}></button>`;
  }

  /* --- batería --- */
  _battMode() {
    const op = this._v("select.battery_operation_mode");
    const ctl = this._v("select.battery_control_mode");
    if (op === "No Battery") return "none";
    if (ctl && /lithium/i.test(ctl)) return "li";
    if (op === "Voltage") return "v";
    return "pct";
  }
  _useVolt() { return this._battMode() === "v"; }

  _pBatt1() {
    const t = this._t;
    const m = this._battMode();
    const ok = !!this._st("select.battery_control_mode") || !!this._st("select.battery_operation_mode");
    const d = this._dirty("select.battery_control_mode") || this._dirty("select.battery_operation_mode");
    const r = (id, label) => `<div class="row">${this._radio(m === id, "bm", id, ok, d && m === id)}<span>${esc(label)}</span></div>`;
    return `<div class="pg b1">
      <div class="col">
        <div class="sub">${esc(t.battMode)}</div>
        ${r("li", t.lithium)}${r("v", t.useV)}${r("pct", t.usePct)}${r("none", t.noBatt)}
      </div>
      <div class="col kv">
        <div class="row"><span>${esc(t.cap)}</span>${this._num("number.battery_capacity", "Ah")}</div>
        <div class="row"><span>${esc(t.maxChg)}</span>${this._num("number.battery_max_charging_current", "A")}</div>
        <div class="row"><span>${esc(t.maxDis)}</span>${this._num("number.battery_max_discharging_current", "A")}</div>
      </div>
      <div class="foot">
        <div class="row">${this._swChk("switch.battery_wake_up")}<span>${esc(t.activate)}</span></div>
        <div class="row">${this._chk(false, "", "", false)}<span class="dim">${esc(t.noFloat)}</span></div>
      </div>
    </div>`;
  }

  _pBatt2() {
    const t = this._t;
    const v = this._useVolt();
    const sig = this._v("select.charging_signal") || "";
    const sigOk = !!this._st("select.charging_signal");
    const sd = this._dirty("select.charging_signal");
    const has = (w) => sig === "Both" || sig === w;
    return `<div class="pg b2">
      <div class="grid2">
        <span>${esc(t.start)}</span>
        ${v ? this._num("number.battery_generator_charging_start_voltage", "V") : this._num("number.battery_generator_charging_start", "%")}
        ${v ? this._num("number.battery_grid_charging_start_voltage", "V") : this._num("number.battery_grid_charging_start", "%")}
        <span>${esc(t.amps)}</span>
        ${this._num("number.battery_generator_charging_current", "A")}
        ${this._num("number.battery_grid_charging_current", "A")}
      </div>
      <div class="grid2 chks">
        <div class="row">${this._swChk("switch.battery_generator_charging")}<span>${esc(t.genChg)}</span></div>
        <div class="row">${this._swChk("switch.battery_grid_charging")}<span>${esc(t.gridChg)}</span></div>
        <div class="row">${this._chk(has("Generator"), "sig", "Generator", sigOk, sd)}<span>${esc(t.genSig)}</span></div>
        <div class="row">${this._chk(has("Grid"), "sig", "Grid", sigOk, sd)}<span>${esc(t.gridSig)}</span></div>
        <div class="row">${this._chk(false, "", "", false)}<span class="dim">${esc(t.genForce)}</span></div>
      </div>
    </div>`;
  }

  _pBatt3() {
    const t = this._t;
    const v = this._useVolt();
    const bms = this._st("select.battery_bms_type");
    let liBox;
    if (!bms) liBox = `<div class="box na wide" ${this._na()}>--</div><span></span>`;
    else {
      const opts = bms.attributes.options || [];
      const cur = this._v("select.battery_bms_type");
      liBox = `<label class="box wide ${this._dirty("select.battery_bms_type") ? "dirty" : ""}"><select data-k="select.battery_bms_type">
        ${opts.map((o, i) => `<option value="${esc(o)}" ${o === cur ? "selected" : ""}>${String(i).padStart(2, "0")}</option>`).join("")}
      </select></label><span class="bmsname">${esc(cur || "")}</span>`;
    }
    const k = (n) => v ? [`number.battery_${n}_voltage`, "V"] : [`number.battery_${n}_soc`, "%"];
    return `<div class="pg b3">
      <span>${esc(t.liMode)}</span>${liBox}
      <span>${esc(t.shutdown)}</span>${this._num(...k("shutdown"), "wide")}<span></span>
      <span>${esc(t.lowBatt)}</span>${this._num(...k("low"), "wide")}<span></span>
      <span>${esc(t.restart)}</span>${this._num(...k("restart"), "wide")}<span></span>
    </div>`;
  }

  /* --- modo de trabajo --- */
  _pWork1() {
    const t = this._t;
    const wm = this._st("select.work_mode");
    const opts = wm?.attributes.options || ["Export First", "Zero Export To Load", "Zero Export To CT"];
    const cur = this._v("select.work_mode");
    const wd = this._dirty("select.work_mode");
    const r = (i, label) => `<div class="row">${this._radio(cur === opts[i], "wm", opts[i], !!wm, wd && cur === opts[i])}<span>${esc(label)}</span></div>`;
    const ep = this._v("select.energy_pattern");
    const epOk = !!this._st("select.energy_pattern");
    const epd = this._dirty("select.energy_pattern");
    return `<div class="pg w1">
      ${r(0, t.sellFirst)}<div class="row r">${this._maxSolar()}<span>${esc(t.maxSolar)}</span></div>
      ${r(1, t.zeroLoad)}<div class="row r">${this._swChk("switch.export_surplus")}<span>${esc(t.solarSell)}</span></div>
      ${r(2, t.zeroCT)}<div class="row r">${this._swChk("switch.export_surplus")}<span>${esc(t.solarSell)}</span></div>
      <div class="row"><span>${esc(t.maxSell)}</span>${this._num("number.export_surplus_power", "W", "mid")}</div>
      <div class="row r"><span>${esc(t.zeroPow)}</span>${this._num("number.zero_export_power", "W", "sm")}</div>
      <div class="row"><span>${esc(t.pattern)}</span>${this._chk(ep === "Battery First", "ep", "Battery First", epOk, epd)}<span>${esc(t.battFirst)}</span></div>
      <div class="row r">${this._chk(ep === "Load First", "ep", "Load First", epOk, epd)}<span>${esc(t.loadFirst)}</span></div>
      <div class="row span2">${this._swChk("switch.grid_peak_shaving")}<span>${esc(t.peak)}</span>${this._num("number.grid_peak_shaving", "W", "mid")}<span>${esc(t.power)}</span></div>
    </div>`;
  }

  /* Max Solar Power: solo visual. Manda el valor de la configuración; si no hay, number.pv_power o su atributo max. */
  _maxSolar() {
    const s = this._st("number.pv_power");
    let v = parseFloat(this._config.max_solar_power);
    if (!(v > 0)) v = !s ? NaN : !BAD.includes(s.state) ? parseFloat(s.state) : parseFloat(s.attributes.max);
    if (isNaN(v)) return `<div class="box mid na" ${this._na()}>--</div>`;
    return `<div class="box mid fixed" title="${esc(this._t.repr)}">${v}<span class="u">W</span></div>`;
  }

  _touState() {
    const v = this._v("select.time_of_use");
    if (this._touMask !== null) return this._touMask;
    if (v in TOU_MASK) return TOU_MASK[v];
    if (v === "Enabled") return 0xff;
    return 0;
  }

  _pWork2() {
    const t = this._t;
    const v = this._useVolt();
    const mask = this._touState();
    const touOk = !!this._st("select.time_of_use");
    const rows = [];
    for (let n = 1; n <= 6; n++) {
      const pc = this._v(`select.program_${n}_charging`) || "Disabled";
      const ok = !!this._st(`select.program_${n}_charging`);
      const d = this._dirty(`select.program_${n}_charging`);
      const next = (n % 6) + 1;
      rows.push(`
        ${this._chk(pc === "Grid" || pc === "Both", "pc", `${n}:Grid`, ok, d)}
        ${this._chk(pc === "Generator" || pc === "Both", "pc", `${n}:Generator`, ok, d)}
        ${this._time(`time.program_${n}_time`)}
        ${this._time(`time.program_${next}_time`)}
        ${this._num(`number.program_${n}_power`, "")}
        ${v ? this._num(`number.program_${n}_voltage`, "V") : this._num(`number.program_${n}_soc`, "%")}`);
    }
    return `<div class="pg w2">
      <div class="th r2">${esc(t.gridC)}</div><div class="th r2">${esc(t.genC)}</div>
      <div class="th tou">${this._chk(mask & 1, "tou", "", touOk, this._dirty("select.time_of_use") || this._touMask !== null)}<span>${esc(t.tou)}</span></div>
      <div class="th span2">${esc(t.time)}</div><div class="th">${esc(t.power)}</div><div class="th">${esc(t.batt)}</div>
      ${rows.join("")}
    </div>`;
  }

  _pWork3() {
    const t = this._t;
    const mask = this._touState();
    const touOk = !!this._st("select.time_of_use");
    const d = this._dirty("select.time_of_use") || this._touMask !== null;
    const unmapped = this._touMask !== null && !this._touOption(this._touMask);
    return `<div class="pg w3">
      ${t.days.map((dn, i) => `<div class="day"><span>${esc(dn)}</span>${this._chk(!!(mask & (1 << (i + 1))), "day", String(i + 1), touOk, d)}</div>`).join("")}
      ${unmapped ? `<div class="warn">${esc(t.touNA)}</div>` : ""}
    </div>`;
  }

  _touOption(mask) {
    const opts = this._st("select.time_of_use")?.attributes.options || [];
    return opts.find((o) => TOU_MASK[o] === mask);
  }

  _setTou(mask) {
    this._touMask = mask;
    const o = this._touOption(mask);
    if (o) { this._setDraft("select.time_of_use", o); if (!this._dirty("select.time_of_use")) this._touMask = null; }
  }

  /* --- puerto Gen --- */
  _ioMode() {
    const m = String(this._v("select.io_mode") || "");
    return /smart/i.test(m) ? "smart" : /micro/i.test(m) ? "micro" : /gen/i.test(m) ? "gen" : "";
  }
  /* campos que solo usa cada modo (los demás salen en gris, como en el inversor) */
  _genKeys(mode) {
    const v = this._useVolt() ? "_voltage" : "";
    return { gen: ["number.generator_peak_shaving"], smart: ["number.generator_min_pv_power", `number.smartload_on${v}`, `number.smartload_off${v}`],
      micro: [`number.smartload_on${v}`, `number.smartload_off${v}`] }[mode] || [];
  }

  /* gen_values: lo que el inversor no deja cambiar desde HA. Se ve y se edita aquí, pero solo se guarda en la tarjeta. */
  _genFallback(k) {
    const ac = this._st("select.ac_coupling");
    if (!ac || BAD.includes(ac.state)) return k === "ac_freq_high" ? undefined : false;
    const raw = Number(ac.attributes.value), num = ac.attributes.value != null && !isNaN(raw);
    if (k === "ac_grid") return num ? !!(raw & 64) : ac.state === "Grid";
    if (k === "ac_load") return num ? !!(raw & 128) : ac.state === "Load";
    return k === "ac_freq_high" ? undefined : false;
  }
  _cv(k) {
    if (k in this._cdraft) return this._cdraft[k];
    const g = this._config.gen_values;
    return g && g[k] !== undefined && g[k] !== null ? g[k] : this._genFallback(k);
  }
  _setCv(k, v) {
    const g = this._config.gen_values, base = g && g[k] !== undefined && g[k] !== null ? g[k] : this._genFallback(k);
    if (String(base) === String(v)) delete this._cdraft[k]; else this._cdraft[k] = v;
  }
  _cvChk(k, label) {
    return `<div class="row"><span title="${esc(this._t.cardOnly)}">${this._chk(!!this._cv(k), "cv", k, true, k in this._cdraft)}</span><span title="${esc(this._t.cardOnly)}">${esc(label)} <i class="cfgmark">*</i></span></div>`;
  }
  _cvNum(k, unit, cls = "") {
    const v = this._cv(k);
    return `<label class="box ${cls} ${k in this._cdraft ? "dirty" : ""}" title="${esc(this._t.cardOnly)}">
      <input type="number" inputmode="decimal" data-cv="${k}" value="${esc(v === undefined ? "" : v)}" step="0.01" min="45" max="65"><span class="u">${esc(unit)}</span></label>`;
  }

  _pGen() {
    const t = this._t;
    const mode = this._ioMode();
    const opts = this._st("select.io_mode")?.attributes.options || [];
    const md = this._dirty("select.io_mode");
    const r = (id, re, label) => {
      const o = opts.find((x) => re.test(x));
      return `<div class="row">${this._radio(mode === id, "io", o || "", !!o, md && mode === id)}<span>${esc(label)}</span></div>`;
    };
    const active = this._genKeys(mode);
    const num = (key, unit) => {
      const s = this._st(key);
      if (!s || active.includes(key)) return this._num(key, unit);
      const v = parseFloat(s.state);
      return `<div class="box na" title="${esc(t.modeOff)}">${isNaN(v) ? "--" : v}<span class="u">${esc(unit)}</span></div>`;
    };
    const volt = this._useVolt(), u = volt ? "V" : "%", sfx = volt ? "_voltage" : "";
    /* Acople AC: solarman guarda el registro entero en el atributo value (bit 6 = red, bit 7 = carga) y al escribir solo
       puede activar bits, nunca quitarlos; por eso no se escribe en el inversor: se parte de lo leído y se guarda en la tarjeta */
    const sw = (key, label) => this._swRow(key, label);
    return `<div class="pg gp">
      <div class="col">
        <div class="cap">${esc(t.genMode)}</div>
        ${r("gen", /gen/i, t.genInput)}
        <div class="cap sm">${esc(t.ratedPower)}</div>
        <div class="in">${num("number.generator_peak_shaving", "W")}</div>
        ${r("smart", /smart/i, t.smartOut)}
        <div class="cap sm">${esc(t.power)}</div>
        <div class="in">${num("number.generator_min_pv_power", "W")}</div>
        ${r("micro", /micro/i, t.microInput)}
        <div class="row onoff"><span>ON</span>${num(`number.smartload_on${sfx}`, u)}<span>OFF</span>${num(`number.smartload_off${sfx}`, u)}</div>
      </div>
      <div class="col rt">
        ${this._cvChk("ac_grid", t.acGrid)}
        ${this._cvChk("ac_load", t.acLoad)}
        ${sw("switch.generator_grid_side", t.genToGrid)}
        ${sw("switch.generator_on_grid", t.onGridOn)}
        ${this._st("switch.off_grid_immediately_off") ? sw("switch.off_grid_immediately_off", t.offGridOff) : this._cvChk("off_grid_off", t.offGridOff)}
        <div class="frz"><span>${esc(t.acFrz)}${this._st("number.ac_couple_frequency_high") ? "" : ' <i class="cfgmark">*</i>'}</span>${this._st("number.ac_couple_frequency_high") ? this._num("number.ac_couple_frequency_high", "Hz", "mid") : this._cvNum("ac_freq_high", "Hz", "mid")}</div>
        <div class="cfgnote">* ${esc(t.cardShort)}</div>
      </div>
    </div>`;
  }

  /* --- ajustes de red ---
     Bloqueados por defecto, como en el inversor: la casilla «Desbloquear ajustes» pide la contraseña (GS_PIN).
     Cada valor sale, por orden, de la entidad de HA que lo controla (GS_LIVE o number.grid_setting_<grupo>_<campo>)
     o de grid_values (configuración, solo visual). Desbloqueado, los que tienen entidad se pueden cambiar. */
  _gv(path) {
    const [g, k] = path.split(".");
    return this._config.grid_values?.[g]?.[k];
  }
  _gkey(path, live) {
    const keys = [live || GS_LIVE[path], `number.grid_setting_${path.replace(".", "_")}`].filter(Boolean);
    return keys.find((k) => this._st(k)) || null;
  }
  _gbox(path, dec, unit = "", cls = "", live = null) {
    const key = this._gkey(path, live);
    if (key && this._gsUnlocked) return this._num(key, unit, cls);
    const s = key && this._st(key);
    let v = s && !BAD.includes(s.state) ? s.state : this._gv(path);
    const n = v === null || v === undefined || v === "" ? NaN : Number(v);
    v = isNaN(n) ? "--" : `${n.toFixed(dec)}${unit}`;
    return `<div class="box lock ${cls}" title="${esc(this._gsUnlocked ? this._t.gsFixed : this._t.gsRO)}">${esc(v)}</div>`;
  }
  _gchk(group, label) {
    const key = `switch.grid_setting_${group}_enabled`;
    if (this._st(key) && this._gsUnlocked) return `<div class="row ctr">${this._swChk(key)}<span>${esc(label)}</span></div>`;
    const on = this._st(key) ? this._isOn(key) : !!this._gv(`${group}.enabled`);
    return `<div class="row ctr">${this._roChk(on, this._gsUnlocked ? this._t.gsFixed : this._t.gsRO)}<span>${esc(label)}</span></div>`;
  }
  _grad(on, label, act = "", p = "") {
    if (act && this._gsUnlocked) return `<div class="row">${this._radio(on, act, p, true, false)}<span>${esc(label)}</span></div>`;
    return `<div class="row"><span class="radio ro ${on ? "on" : ""}" title="${esc(this._gsUnlocked ? this._t.gsFixed : this._t.gsRO)}"></span><span>${esc(label)}</span></div>`;
  }
  /* ventana de contraseña dentro de la tarjeta */
  _pinBox() {
    if (!this._pin) return "";
    const t = this._t;
    return `<div class="pinov"><div class="pinbox">
      <b>${esc(t.gsPin)}</b>
      <input type="password" inputmode="numeric" autocomplete="off" maxlength="8" data-pin>
      <div class="pinbtns"><button class="sbtn" data-a="pinno">${ICON.x}</button><button class="sbtn" data-a="pinok">${ICON.ok}</button></div>
    </div></div>`;
  }

  _pGrid1() {
    const t = this._t;
    const fs = this._st("select.grid_frequency");
    const f = parseInt(fs && !BAD.includes(fs.state) ? this._v("select.grid_frequency") : this._gv("general.frequency"), 10);
    const fa = fs ? "gsfreq" : "";
    const type = Number(this._gv("general.type"));
    return `<div class="pg gs g1">
      <div class="row">${this._chk(!!this._gsUnlocked, "gsunlock", "")}<span>${esc(t.gsUnlock)}</span><span class="lockmsg ${this._gsUnlocked ? "open" : ""}">${esc(this._gsUnlocked ? t.gsUnlocked : t.gsLocked)}</span></div>
      <div class="row"><span>${esc(t.gsMode)}</span><div class="box lock mode" title="${esc(this._gsUnlocked ? t.gsFixed : t.gsRO)}">${esc(this._gv("general.mode") || "--")}</div><span>${esc(this._gv("general.mode_index") || "")}</span></div>
      <div class="two">
        <span>${esc(t.gsFreq)}</span>
        <div class="stack">${this._grad(f === 50, "50HZ", fa, "50")}${this._grad(f === 60, "60HZ", fa, "60")}</div>
        <div class="stack c"><span>${esc(t.gsVout)}</span>${this._gbox("general.output_voltage", 0, "V", "mid")}</div>
      </div>
      <div class="two ty">
        <span>${esc(t.gsType)}</span>
        <div class="stack">${t.gsTypes.map((x, i) => this._grad(type === i + 1, x)).join("")}</div>
      </div>
    </div>`;
  }

  _pGrid2() {
    const t = this._t, b = (k, d, u, live) => this._gbox(`connect.${k}`, d, u, "", live), l = (x) => `<span>${esc(x)}</span>`;
    return `<div class="pg gs g2">
      <div class="q">${l(t.gsNormal)}<i></i>${l(t.gsRamp)}${b("ramp", 0, "s")}
        ${l(t.gsLF)}${b("lf", 2, "Hz", "number.grid_frequency_protection_low")}${l(t.gsHF)}${b("hf", 2, "Hz", "number.grid_frequency_protection_high")}
        ${l(t.gsLV)}${b("lv", 1, "V", "number.grid_voltage_protection_low")}${l(t.gsHV)}${b("hv", 1, "V", "number.grid_voltage_protection_high")}</div>
      <div class="q ln"><span class="s2">${esc(t.gsRecon)}</span>${l(t.gsReRamp)}${b("re_ramp", 0, "s")}
        ${l(t.gsLF)}${b("re_lf", 2, "Hz")}${l(t.gsHF)}${b("re_hf", 2, "Hz")}
        ${l(t.gsLV)}${b("re_lv", 1, "V")}${l(t.gsHV)}${b("re_hv", 1, "V")}</div>
      <div class="q ln">${l(t.gsReTime)}${b("re_time", 0, "s")}${l("PF")}${b("pf", 3)}</div>
    </div>`;
  }

  _pGrid3() {
    const t = this._t;
    const side = (f, d, u) => [`h${f}3`, `h${f}2`, `h${f}1`, `l${f}1`, `l${f}2`, `l${f}3`].map((k) => `<span>${k.toUpperCase()}</span>${this._gbox(`protection.${k}`, d, u)}
      ${k.endsWith("3") ? "<i></i><i></i>" : `<i>--</i>${this._gbox(`protection.${k}_t`, 2, "s", "t")}`}`).join("");
    return `<div class="pg gs g3">
      <div class="row ov"><span>${esc(t.gsOv10)}</span>${this._gbox("protection.ov10", 1, "V")}</div>
      <div class="hl"><div class="sd">${side("v", 1, "V")}</div><div class="sd">${side("f", 2, "Hz")}</div></div>
    </div>`;
  }

  _pGrid4() {
    const t = this._t, l = (x) => `<span>${esc(x)}</span>`;
    const part = (p, title) => `<div class="q fr"><span class="s2">${esc(title)}</span>${l(t.gsDroop)}${this._gbox(`fw.${p}_droop`, 0, "%PE/Hz")}
      ${l(t.gsStart)}${this._gbox(`fw.${p}_start`, 2, "Hz")}${l(t.gsStop)}${this._gbox(`fw.${p}_stop`, 2, "Hz")}
      ${l(t.gsStartD)}${this._gbox(`fw.${p}_start_delay`, 2, "s")}${l(t.gsStopD)}${this._gbox(`fw.${p}_stop_delay`, 2, "s")}</div>`;
    return `<div class="pg gs g4">${this._gchk("fw", "F(W)")}${part("over", t.gsOver)}${part("under", t.gsUnder)}</div>`;
  }

  /* curvas de 4 puntos: [grupo, título, eje x, decimales, eje y, decimales, unidad y, con lock-in/out] */
  _curves(list) {
    return `<div class="pg gs g5">${list.map(([g, title, x, xd, y, yd, yu, lock]) => `<div class="cv">${this._gchk(g, title)}<div class="fr pt">
      ${lock ? `<i></i><div class="lk"><span>Lock-in/Pn</span>${this._gbox(`${g}.lock_in`, 1, "%")}</div><i></i><div class="lk"><span>Lock-out/Pn</span>${this._gbox(`${g}.lock_out`, 1, "%")}</div>` : `<div class="lk void"></div>`}
      ${[1, 2, 3, 4].map((n) => `<span>${x.toUpperCase()}${n}</span>${this._gbox(`${g}.${x}${n}`, xd, "%")}<span>${y.toUpperCase()}${n}</span>${this._gbox(`${g}.${y}${n}`, yd, yu)}`).join("")}
    </div></div>`).join("")}</div>`;
  }
  _pGrid5() { return this._curves([["vw", "V(W)", "v", 1, "p", 0, "%", false], ["vq", "V(Q)", "v", 1, "q", 1, "%", true]]); }
  _pGrid6() { return this._curves([["pq", "P(Q)", "p", 0, "q", 0, "%", false], ["ppf", "P(PF)", "p", 0, "pf", 3, "", true]]); }

  _pGrid7() {
    return `<div class="pg gs g5"><div class="cv">${this._gchk("lvrt", "L/HVRT")}<div class="fr lv">
      <span>HV1</span>${this._gbox("lvrt.hv1", 0, "%")}<span>LV1</span>${this._gbox("lvrt.lv1", 0, "%")}</div></div></div>`;
  }

  /* --- funciones avanzadas --- */
  _pAdv1() {
    const t = this._t;
    return `<div class="pg av a1">
      ${this._swRow("switch.solar_arc_fault", t.arcOn)}
      ${this._swRow("switch.clear_arc_fault", t.arcClear, "ind")}
      ${this._swRow("switch.system_selfcheck", t.selfcheck)}
      ${this._swRow("switch.drm", t.drm)}
      ${this._swRow("switch.signal_island_mode", t.island)}
      ${this._swRow("switch.bms_error_stop", t.bmsStop)}
      <div class="fld f1"><span>${esc(t.backupDelay)}</span>${this._num("number.backup_delay", "ms", "mid")}</div>
      ${this._swRow("switch.generator_peak_shaving", t.genPeak, "f2")}
      <div class="fld f3"><span>${esc(t.ctRatio)}</span>${this._num("number.ct_ratio", ":1", "mid")}</div>
      ${this._swRow("switch.cei_0_21_report", t.cei, "f4")}
    </div>`;
  }

  _pAdv2() {
    const t = this._t;
    const rad = (label) => `<div class="row">${this._radio(false, "", "", false)}<span class="dim">${esc(label)}</span></div>`;
    const sn = this._st("sensor.device")?.attributes["Modbus Address"];
    /* Medidor: select.meter comparte registro con el acople AC y al escribirlo lo pisa entero; por eso solo lectura (bit 0 = activo) */
    const m = this._st("select.meter");
    const mOk = !!m && !BAD.includes(m.state);
    const raw = m?.attributes.value;
    const mOn = mOk && (raw != null && !isNaN(Number(raw)) ? !!(Number(raw) & 1) : m.state !== "Disabled");
    return `<div class="pg av a2">
      <div class="up">
        <div class="c">${this._swRow("switch.parallel", t.parallel)}${rad(t.master)}${rad(t.slave)}</div>
        <div class="c mid"><span>${esc(t.modbusSn)}</span>${sn != null
          ? `<div class="box fixed" title="${esc(t.acRO)}">${esc(String(sn).padStart(2, "0"))}</div>` : `<div class="box na" ${this._na()}>--</div>`}</div>
        <div class="c">${["A", "B", "C"].map((x) => rad(t.phase(x))).join("")}</div>
      </div>
      <div class="dn">
        <div class="row">${mOk ? this._roChk(mOn) : this._chk(false, "", "", false)}<span title="${esc(mOk ? t.acRO : t.na)}">${esc(t.exMeter)}</span></div>
        <span class="ms">${esc(t.meterSel)}</span>
        ${this._swRow("switch.meter_phase_a", t.phase("A"), "ind")}
        <div class="ms"><div class="box na wide" ${this._na()}>--</div></div>
        ${this._swRow("switch.meter_phase_b", t.phase("B"), "ind")}<span></span>
        ${this._swRow("switch.meter_phase_c", t.phase("C"), "ind")}
        ${this._swRow("switch.grid_tie_meter_2", t.meter2)}
      </div>
    </div>`;
  }

  _pAdv3() {
    const t = this._t;
    const lim = (key, label) => `<div class="fld">${this._num(key, "W", "mid")}<span>${esc(label)}</span></div>`;
    return `<div class="pg av a3">
      <div class="up">
        <div class="row ats">${this._swChk("switch.ats")}<span class="${this._st("switch.ats") ? "" : "dim"}">ATS</span><div class="box na" ${this._na()}>--</div></div>
        ${lim("number.ac_output_power_limit", t.acLimit)}
        ${lim("number.export_surplus_power", t.expLimit)}
        ${lim("number.grid_peak_shaving", t.impLimit)}
      </div>
      <div class="dn">
        ${this._swRow("switch.low_noise_mode", t.lowNoise)}
        ${this._swRow("switch.low_power_mode", t.lowPower)}
        ${this._swRow("switch.mppt_multi_point_scanning", t.mpptScan)}
        <div class="pvs">${[1, 2, 3].map((n) => this._swRow(`switch.mppt_scanning_pv${n}`, t.pvEnable(n))).join("")}</div>
      </div>
    </div>`;
  }

  /* --- ajustes básicos --- */
  _pBasic() {
    const t = this._t;
    const key = "datetime.date_time";
    const ok = !!this._st(key) && !BAD.includes(this._st(key).state);
    const v = ok ? this._v(key) : dtLocal(new Date());
    const m = /^(\d{4})-(\d{2})-(\d{2}) (\d{2}):(\d{2})/.exec(v || "") || [];
    const dirty = this._dirty(key);
    const step = (part, val, wide) => `<div class="stp ${ok ? "" : "na"} ${dirty ? "dirty" : ""}" ${ok ? "" : this._na()}>
        <button class="pm" ${ok ? `data-a="dt" data-p="${part}:1"` : ""}>+</button>
        <span class="sv ${wide ? "w" : ""}">${esc(val ?? "--")}</span>
        <button class="pm" ${ok ? `data-a="dt" data-p="${part}:-1"` : ""}>−</button></div>`;
    const na = (label) => `<div class="row">${this._chk(false, "", "", false)}<span class="dim">${esc(label)}</span></div>`;
    return `<div class="pg bs">
      <div class="bs3">${na(t.timeSync)}${na(t.beep)}${na(t.autoDim)}</div>
      <div class="bs3 lbl"><span>${esc(t.year)}</span><span>${esc(t.month)}</span><span>${esc(t.day)}</span></div>
      <div class="bs3">${step("Y", m[1], true)}${step("M", m[2])}${step("D", m[3])}</div>
      <div class="bs3 lbl"><span></span><span>${esc(t.hour)}</span><span>${esc(t.minute)}</span></div>
      <div class="bs3">${na(t.h24)}${step("h", m[4])}${step("m", m[5])}</div>
      <div class="bs2">${na(t.factory)}${na(t.lock)}</div>
      ${ok ? "" : `<div class="warn">${esc(t.dtNA)}</div>`}
    </div>`;
  }

  _stepDate(part, k) {
    const key = "datetime.date_time";
    const m = /^(\d{4})-(\d{2})-(\d{2}) (\d{2}):(\d{2})/.exec(this._v(key) || "");
    if (!m) return;
    let [Y, M, D, h, mi] = m.slice(1).map(Number);
    if (part === "Y") Y += k;
    else if (part === "M") M = ((M - 1 + k + 12) % 12) + 1;
    else if (part === "D") { const n = new Date(Y, M, 0).getDate(); D = ((D - 1 + k + n) % n) + 1; }
    else if (part === "h") h = (h + k + 24) % 24;
    else if (part === "m") mi = (mi + k + 60) % 60;
    D = Math.min(D, new Date(Y, M, 0).getDate());
    this._setDraft(key, dtLocal(new Date(Y, M - 1, D, h, mi)));
  }

  /* --- info --- */
  _pInfo() {
    const t = this._t;
    const d = this._dev || {};
    const da = this._st("sensor.device")?.attributes || {};
    const s = (k) => { const x = this._st(k); return x ? `${x.state}${x.attributes.unit_of_measurement ? " " + x.attributes.unit_of_measurement : ""}` : "--"; };
    const rows = [
      [t.manufacturer, d.manufacturer], [t.model, String(this._config.model || "").trim() || d.model], [t.firmware, da["Control Board Firmware Version"] || d.sw_version],
      [t.serial, da["Serial Number"] || d.serial_number],
      [t.state, s("sensor.device_state")], [t.tempAC, s("sensor.temperature")], [t.tempDC, s("sensor.dc_temperature")],
      [t.tempBatt, s("sensor.battery_temperature")], [t.alarm, s("sensor.device_alarm")], [t.fault, s("sensor.device_fault")],
    ];
    return `<div class="pg info">${rows.map(([k, v]) => `<span>${esc(k)}</span><b>${esc(v ?? "--")}</b>`).join("")}</div>`;
  }

  /* ---------------------------------------------------------- pantalla solar */
  _mppt() {
    const n = parseInt(this._config.mppt, 10);
    if (n > 0) return Math.min(n, 4);
    let c = 0;
    for (let i = 1; i <= 4; i++) if (this._e(`sensor.pv${i}_power`) || this._e(`sensor.pv${i}_voltage`)) c = i;
    return c || 2;
  }

  _fmtState(key, dec) {
    const s = this._st(key);
    if (!s || BAD.includes(s.state)) return null;
    const v = parseFloat(s.state);
    return isNaN(v) ? s.state : v.toFixed(dec);
  }

  _renderSolar() {
    const t = this._t;
    const n = this._mppt();
    const f = (k, d, u) => { const v = this._fmtState(k, d); return v === null ? "--" : `${v}${u}`; };
    const cells = [];
    for (let i = 1; i <= n; i++) cells.push(`<span>PV${i}-V: ${f(`sensor.pv${i}_voltage`, 0, "V")}</span>`);
    for (let i = 1; i <= n; i++) cells.push(`<span>PV${i}-I: ${f(`sensor.pv${i}_current`, 1, "A")}</span>`);
    for (let i = 1; i <= n; i++) cells.push(`<span>P${i}: ${f(`sensor.pv${i}_power`, 0, "W")}</span>`);
    const today = this._fmtState("sensor.today_production", 1);
    const total = this._fmtState("sensor.total_production", 1);
    return `
      <div class="hdr"><span>${esc(t.solar)}</span><button class="hx" data-a="main">✕</button></div>
      <div class="solar">
        <div class="pw">${esc(t.powerLbl)}: ${f("sensor.pv_power", 0, "W")}</div>
        <div class="mppt n${n}">${cells.join("")}</div>
        <div class="tot">
          ${today !== null ? `<div>${esc(t.today)} = ${today} KWH</div>` : ""}
          ${total !== null ? `<div>${esc(t.total)} = ${total} KWH</div>` : ""}
        </div>
        <button class="energy-btn" data-a="energy" data-p="solar"><span>${esc(t.energy)}</span></button>
      </div>`;
  }

  /* ---------------------------------------------------------- pantalla batería */
  _renderBattInfo() {
    const t = this._t, c = this._config;
    const w = this._power("sensor.battery_power", c.x10_battery, c.invert_battery);
    const v = parseFloat(this._st("sensor.battery_voltage")?.state);
    const nom = isNaN(v) ? "" : v < 18 ? "-12V" : v < 36 ? "-24V" : v < 70 ? "-48V" : "-HV";
    const thr = c.flow_threshold ?? 10;
    const status = w === null ? "—" : Math.abs(w) < thr ? t.standby : w < 0 ? t.charge : t.discharge;
    const f = (k, d, u) => { const x = this._fmtState(k, d); return x === null ? null : `${x}${u}`; };
    const line = (label, val) => (val === null ? "" : `<div>${esc(label)}${val}</div>`);
    return `
      <div class="hdr"><span>${esc(t.battHdr)}${nom}</span><button class="hx" data-a="main">✕</button></div>
      <div class="solar battscr">
        <div class="bcol">
          <div>${esc(status)}</div>
          ${line("SOC: ", f("sensor.battery", 0, "%"))}
          ${line("U: ", f("sensor.battery_voltage", 2, "V"))}
          ${line("I: ", this._battCurrent(2))}
          ${line(`${t.powerLbl}: `, w === null ? null : `${Math.round(w)}W`)}
          ${line("Temp: ", f("sensor.battery_temperature", 1, "C"))}
        </div>
        <button class="energy-btn" data-a="bms"><span>Li-BMS</span></button>
      </div>`;
  }

  _battCurrent(dec) {
    const s = this._st("sensor.battery_current");
    if (!s || BAD.includes(s.state)) return null;
    let v = parseFloat(s.state);
    if (isNaN(v)) return null;
    if (this._config.x10_battery_current) v *= 10;
    return `${v.toFixed(dec)}A`;
  }

  _renderBms() {
    const t = this._t;
    const f = (keys, d, u) => { for (const k of keys) { const x = this._fmtState(k, d); if (x !== null) return `${x}${u}`; } return null; };
    const line = (label, val) => (val === null ? "" : `<div>${esc(label)}: ${val}</div>`);
    const type = this._st("select.battery_bms_type")?.state;
    const soc = f(["sensor.battery_bms_soc", "sensor.battery"], 0, "%"), soh = f(["sensor.battery_soh"], 0, "%");
    const alarm = this._st("sensor.battery_alarm")?.state;
    return `
      <div class="hdr"><span>Li-BMS</span><button class="hx" data-a="battinfo">✕</button></div>
      <div class="solar bmsscr">
        <div class="btype">${type && !BAD.includes(type) ? `LiBms: ${esc(type)}` : ""}</div>
        <div class="bmsgrid">
          <div class="bcol l">
            ${line(t.bVolt, f(["sensor.battery_bms_voltage", "sensor.battery_voltage"], 2, "V"))}
            ${line(t.bCurr, f(["sensor.battery_bms_current"], 1, "A") ?? this._battCurrent(1))}
            ${line(t.bTemp, f(["sensor.battery_temperature"], 1, "C"))}
            ${soc !== null || soh !== null ? `<div>${soc !== null ? `SOC: ${soc}` : ""}${soc !== null && soh !== null ? "&nbsp;&nbsp;" : ""}${soh !== null ? `SOH: ${soh}` : ""}</div>` : ""}
            ${alarm && !BAD.includes(alarm) ? `<div>${esc(t.alarms)}: ${esc(alarm)}</div>` : ""}
          </div>
          <div class="bcol l">
            ${line(t.bChgV, f(["sensor.battery_bms_charging_voltage"], 1, "V"))}
            ${line(t.bChgI, f(["sensor.battery_bms_charging_current", "sensor.battery_bms_max_charging_current"], 0, "A"))}
            ${line(t.bDisI, f(["sensor.battery_bms_discharging_current", "sensor.battery_bms_max_discharging_current"], 0, "A"))}
          </div>
        </div>
      </div>`;
  }

  /* ---------------------------------------------------------- pantalla consumo */
  /* toque en el círculo ON/OFF: temperaturas, estado de la red y potencias */
  _renderStatus() {
    const t = this._t, c = this._config, thr = c.flow_threshold ?? 10;
    const temp = (k) => { const x = this._fmtState(k, 1); return x === null ? "--" : `${x} °C`; };
    const gs = this._st("binary_sensor.grid");
    const known = !!gs && !BAD.includes(gs.state), off = known && gs.state === "off";
    const W = (w, pos, neg) => (w === null ? "--" : `${Math.round(Math.abs(w))} W${pos && Math.abs(w) >= thr ? ` (${w > 0 ? pos : neg})` : ""}`);
    const rows = [
      [t.tempAC, temp("sensor.temperature")], [t.tempDC, temp("sensor.dc_temperature")], [t.tempBatt, temp("sensor.battery_temperature")],
      [t.stGrid, !known ? "--" : off ? t.offgrid : t.stOn, !known ? "" : off ? "bad" : "good"],
      [t.stPv, W(this._power("sensor.pv_power"))],
      [t.stGridP, off ? "--" : W(this._power("sensor.grid_power", c.x10_grid, c.invert_grid), t.stBuy, t.stSell)],
      [t.stLoad, W(this._power("sensor.load_power", c.x10_load))],
      [t.stBatt, W(this._power("sensor.battery_power", c.x10_battery, c.invert_battery), t.discharge, t.charge)],
    ];
    return `
      <div class="hdr"><span>${esc(t.stTitle)}</span><button class="hx" data-a="main">✕</button></div>
      <div class="content"><div class="pg info status">${rows.map(([k, v, cls]) => `<span>${esc(k)}</span><b class="${cls || ""}">${esc(v)}</b>`).join("")}</div></div>`;
  }

  /* toque en el microinversor o el generador: potencia, energía, tensión y frecuencia (como en el inversor) */
  _renderXInfo(kind) {
    const t = this._t, base = this._xBase(kind) || (kind === "micro" ? "microinverter" : "generator");
    const f = (k, d, u) => { const x = this._fmtState(`sensor.${base}_${k}`, d); return x === null ? "--" : `${x}${u}`; };
    const w = this._power(`sensor.${base}_power`);
    const kwh = (k) => {
      const s = this._st(`sensor.${base}_${k}`);
      let v = s && !BAD.includes(s.state) ? parseFloat(s.state) : NaN;
      if (isNaN(v)) return "--";
      if (/^wh$/i.test(s.attributes.unit_of_measurement || "")) v /= 1000;
      return v >= 1000 ? `${(v / 1000).toFixed(2)} MWh` : `${v.toFixed(1)} KWH`;
    };
    return `
      <div class="hdr"><span>${esc(kind === "micro" ? t.xMicro : t.xGen)}</span><button class="hx" data-a="main">✕</button></div>
      <div class="solar xinfo">
        <div>${esc(t.powerLbl)}:${w === null ? "--" : `${Math.round(Math.abs(w))}W`}</div><div>${esc(t.today)}=${kwh("energy_today")}</div>
        <div></div><div>${esc(t.total)} =${kwh("energy")}</div>
        ${this._nph(base) > 1 ? [1, 2, 3].filter((n) => this._st(`sensor.${base}_l${n}_voltage`)).map((n) => `<div>L${n}: ${f(`l${n}_voltage`, 0, "V")}</div><div></div>`).join("")
          : `<div>L1: ${this._st(`sensor.${base}_voltage`) ? f("voltage", 0, "V") : f("l1_voltage", 0, "V")}</div><div></div>`}
        ${this._st(`sensor.${base}_frequency`) ? `<div>${esc(t.freq)}:${f("frequency", 1, "Hz")}</div><div></div>` : ""}
      </div>`;
  }

  /* fases que tiene HA para red, cargas, generador... (1 monofásico, 2 fase partida, 3 trifásico) */
  _nph(base) {
    return [1, 2, 3].filter((n) => this._st(`sensor.${base}_l${n}_voltage`) || this._st(`sensor.${base}_l${n}_power`)).length;
  }
  /* inversores trifásicos o de fase partida: una línea por fase (V, A si existe, W).
     En el perfil trifásico de ha-solarman la corriente de red por fase es la del CT interno. */
  _phases(base, x10, invert) {
    return `<div class="ph3">${[1, 2, 3].filter((n) => this._st(`sensor.${base}_l${n}_voltage`) || this._st(`sensor.${base}_l${n}_power`)).map((n) => {
      const v = this._fmtState(`sensor.${base}_l${n}_voltage`, 0);
      const a = this._fmtState(`sensor.${base}_l${n}_current`, 1) ?? (base === "grid" ? this._fmtState(`sensor.internal_ct${n}_current`, 1) : null);
      const w = this._power(`sensor.${base}_l${n}_power`, x10, invert);
      return `<div><b>L${n}</b> ${v === null ? "--" : v + "V"}${a !== null ? ` ${a}A` : ""}${w === null || w === undefined ? "" : ` ${Math.round(w)}W`}</div>`;
    }).join("")}</div>`;
  }

  _renderLoadInfo() {
    const t = this._t, c = this._config;
    const total = this._power("sensor.load_power", c.x10_load); // consumo total de cargas
    const W = (v) => (v === null || v === undefined ? "--" : `${Math.round(v)}W`);
    const volt = this._fmtState("sensor.load_l1_voltage", 0) ?? this._fmtState("sensor.output_l1_voltage", 0);
    const today = this._fmtState("sensor.today_load_consumption", 1);
    const tot = this._fmtState("sensor.total_load_consumption", 1);
    return `
      <div class="hdr"><span>${esc(t.load)}</span><button class="hx" data-a="main">✕</button></div>
      <div class="solar gridscr">
        <div class="gcol">
          <div>${esc(t.powerLbl)}: ${W(total)}</div>
          ${this._nph("load") > 1 ? this._phases("load", c.x10_load) : `<div>L: ${volt === null ? "--" : volt + "V"}</div>`}
        </div>
        <div class="gcol">
          ${today !== null ? `<div>${esc(t.today)} = ${today} KWH</div>` : ""}
          ${tot !== null ? `<div>${esc(t.total)} = ${tot} KWH</div>` : ""}
        </div>
        <button class="energy-btn" data-a="energy" data-p="load"><span>${esc(t.energy)}</span></button>
      </div>`;
  }

  /* ---------------------------------------------------------- pantalla red */
  _renderGrid() {
    const t = this._t;
    const c = this._config;
    const pw = (k) => this._power(k, c.x10_grid, c.invert_grid);
    const w = pw("sensor.grid_power");
    const ct = pw("sensor.external_ct1_power") ?? pw("sensor.external_power");
    const ld = this._power("sensor.load_power", c.x10_load); // LD = consumo de la casa
    const W = (v) => (v === null || v === undefined ? "--" : `${Math.round(v)}W`);
    const f = (k, d, u) => { const v = this._fmtState(k, d); return v === null ? "--" : `${v}${u}`; };
    const kwh = (k, d) => { const v = this._fmtState(k, d); return v === null ? null : `${v} KWH`; };
    const thr = c.flow_threshold ?? 10;
    const status = w === null || Math.abs(w) < thr ? "—" : w > 0 ? t.buy : t.sell;
    const block = (title, todayK, totalK) => {
      const td = kwh(todayK, 1), tt = kwh(totalK, 1);
      if (td === null && tt === null) return "";
      return `<div class="gh">${esc(title)}</div>
        ${td !== null ? `<div>${esc(t.today)} = ${td}</div>` : ""}${tt !== null ? `<div>${esc(t.total)} = ${tt}</div>` : ""}`;
    };
    return `
      <div class="hdr"><span>${esc(t.grid)}</span><button class="hx" data-a="main">✕</button></div>
      <div class="solar gridscr">
        <div class="gcol">
          <div class="gh">${esc(status)}</div>
          <div>${W(w)}</div>
          <div>${f("sensor.grid_frequency", 1, "Hz")}</div>
          ${this._nph("grid") > 1 ? this._phases("grid", c.x10_grid, c.invert_grid)
            : `<div class="gva"><span>${f("sensor.grid_l1_voltage", 0, "V")}</span><span>${f("sensor.grid_l1_current", 1, "A")}</span></div>`}
          ${ct !== null && ct !== undefined ? `<div>CT: ${W(ct)}</div>` : ""}
          ${ld !== null ? `<div>LD: ${W(ld)}</div>` : ""}
        </div>
        <div class="gcol">
          ${block(t.buy, "sensor.today_energy_import", "sensor.total_energy_import")}
          ${block(t.sell, "sensor.today_energy_export", "sensor.total_energy_export")}
        </div>
        <button class="energy-btn" data-a="energy" data-p="grid"><span>${esc(t.energy)}</span></button>
      </div>`;
  }

  /* ---------------------------------------------------------- gráfico de energía (solar / red) */
  _renderEnergy() {
    const t = this._t;
    const m = this._eMode || "day";
    const src = this._eSrc || "solar";
    const d = this._eDate || new Date();
    const p = (x) => String(x).padStart(2, "0");
    const dateLbl = m === "day" ? `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
      : m === "month" ? `${d.getFullYear()}-${p(d.getMonth() + 1)}` : m === "year" ? `${d.getFullYear()}` : "";
    const btn = (id, label) => `<button class="ebtn ${m === id ? "on" : ""}" data-a="emode" data-p="${id}">${esc(label)}</button>`;
    return `
      <div class="hdr"><span>${esc(src === "grid" ? t.gridTitle : src === "load" ? t.loadTitle : t.prodTitle)}: ${esc(t.modes[m])}</span><button class="hx" data-a="main">✕</button></div>
      <div class="ebody">
        <div class="chart">${this._chartSvg(dateLbl)}</div>
        <div class="enav">
          ${m !== "total" ? `<button class="sbtn" data-a="edate" data-p="1">${ICON.up}</button><button class="sbtn" data-a="edate" data-p="-1">${ICON.down}</button>` : ""}
        </div>
      </div>
      <div class="ebar">
        <button class="ebtn" data-a="${src === "load" ? "loadinfo" : src}">${esc(t.cancel)}</button>
        ${btn("day", t.modes.day)}${btn("month", t.modes.month)}${btn("year", t.modes.year)}${btn("total", t.modes.total)}
      </div>`;
  }

  /* e = { series:[{values, cls}], labels, ticks, unit, signed, summary } */
  _chartSvg(dateLbl) {
    const W = 600, H = 262, X0 = 70, X1 = 590, Y0 = 44, Y1 = 226;
    const e = this._eData;
    let body = "", maxLbl = "", sum = "";
    const signed = !!e?.signed;
    const Yz = signed ? (Y0 + Y1) / 2 : Y1; // línea del cero
    const levels = signed ? [100, 50, 0, -50, -100] : [20, 40, 60, 80, 100];
    const yOf = (pc) => signed ? Yz - (Y1 - Y0) / 2 * pc / 100 : Y1 - (Y1 - Y0) * pc / 100;
    const grid = levels.map((pc) => `<line x1="${X0}" x2="${X1 - 15}" y1="${yOf(pc)}" y2="${yOf(pc)}" class="gl"/><text x="${X0 - 6}" y="${yOf(pc) + 6}" class="yl">${pc}%</text>`).join("");
    if (!e || e.loading) body = `<text x="${(X0 + X1) / 2}" y="${(Y0 + Y1) / 2}" class="cmsg">${e?.loading ? "…" : ""}</text>`;
    else if (e.error) body = `<text x="${(X0 + X1) / 2}" y="${(Y0 + Y1) / 2}" class="cmsg">${esc(e.error)}</text>`;
    else {
      const all = e.series.flatMap((s) => s.values.map((v) => Math.abs(v || 0)));
      const peak = Math.max(0, ...all);
      const max = niceMax(peak);
      if (peak > 0) maxLbl = e.unit === "W" ? (max >= 1000 ? `${+(max / 1000).toFixed(2)}kW` : `${max}W`) : (max >= 1000 ? `${+(max / 1000).toFixed(2)}MWh` : `${+max.toFixed(2)}kWh`);
      sum = e.summary || "";
      const n = e.labels.length, ns = e.series.length;
      const slot = (X1 - 15 - X0) / Math.max(n, 1);
      const bw = Math.max(1, Math.min(slot * 0.7, 26)) / (ns > 1 ? ns : 1);
      const half = signed ? (Y1 - Y0) / 2 : (Y1 - Y0);
      body = e.series.map((s, si) => s.values.map((v, i) => {
        if (!v) return "";
        const h = half * Math.min(1, Math.abs(v) / max);
        const x = X0 + slot * i + (slot - bw * ns) / 2 + bw * si;
        const y = v > 0 ? Yz - h : Yz;
        const cls = s.cls || (signed && v > 0 ? "bar buy" : "bar");
        const val = e.unit === "W" ? `${Math.round(v)} W` : `${v.toFixed(2)} kWh`;
        return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}" class="${cls}"><title>${esc(e.labels[i])}${s.name ? " · " + esc(s.name) : ""}: ${val}</title></rect>`;
      }).join("")).join("");
      const step = Math.max(1, Math.ceil(e.ticks.length / 12));
      body += e.ticks.map((tk, i) => i % step ? "" :
        `<text x="${(X0 + slot * tk.i + slot / 2).toFixed(1)}" y="${Y1 + 22}" class="xl">${esc(tk.l)}</text>`).join("");
    }
    return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">
      <text x="4" y="${Y0 - 18}" class="ml">${esc(maxLbl)}</text>
      <text x="${X0 + 40}" y="${Y0 - 14}" class="dl">${esc(dateLbl)}</text>
      <text x="${X1 - 15}" y="${Y0 - 14}" class="sl">${sum}</text>
      ${grid}
      <line x1="${X0}" x2="${X0}" y1="${Y0 - 4}" y2="${Y1}" class="ax"/><line x1="${X0}" x2="${X1}" y1="${Yz}" y2="${Yz}" class="ax"/>
      ${body}
    </svg>`;
  }

  async _loadEnergy() {
    const t = this._t;
    const c = this._config;
    const m = this._eMode || "day";
    const src = this._eSrc || "solar";
    const ref = this._eDate || new Date();
    const req = (this._eReq = (this._eReq || 0) + 1);
    this._eData = { loading: true };
    if (this._screen === "energy") this._render();
    const stats = async (ids, start, end, period, types) => {
      const r = await this._hass.callWS({ type: "recorder/statistics_during_period", start_time: start.toISOString(),
        end_time: end.toISOString(), statistic_ids: ids, period, types });
      return r || {};
    };
    const ms = (x) => (typeof x === "number" ? x : Date.parse(x));
    const kwh = (v) => `${v.toFixed(1)} kWh`;
    /* suma de 'change' por tramos, probando la primera entidad con datos */
    const changes = async (ids, s, e, period, n, idx) => {
      const values = new Array(n).fill(0);
      for (const id of ids.filter(Boolean)) {
        const rows = ((await stats([id], s, e, period, ["change"]))[id] || []).filter((r) => r.change != null);
        if (!rows.some((r) => r.change > 0)) continue;
        for (const r of rows) { const i = idx(new Date(ms(r.start))); if (i >= 0 && i < n) values[i] += Math.max(0, r.change); }
        return values;
      }
      return values;
    };
    let data;
    try {
      if (m === "day") {
        const key = src === "grid" ? "sensor.grid_power" : src === "load" ? "sensor.load_power" : "sensor.pv_power";
        const power = this._e(key);
        if (!power) throw new Error(t.na);
        const scale = (src === "grid" ? (c.x10_grid ? 10 : 1) * (c.invert_grid ? -1 : 1) : src === "load" ? (c.x10_load ? 10 : 1) : 1)
          * ((this._st(key)?.attributes.unit_of_measurement || "W").toLowerCase() === "kw" ? 1000 : 1);
        const s = new Date(ref.getFullYear(), ref.getMonth(), ref.getDate()), e = new Date(s.getTime() + 86400000);
        let period = "5minute", rows = (await stats([power], s, e, period, ["mean"]))[power] || [];
        if (!rows.length) { period = "hour"; rows = (await stats([power], s, e, period, ["mean"]))[power] || []; }
        const n = period === "hour" ? 24 : 288, mins = period === "hour" ? 60 : 5;
        const values = new Array(n).fill(null), labels = [];
        for (let i = 0; i < n; i++) { const mm = i * mins; labels.push(`${String(Math.floor(mm / 60)).padStart(2, "0")}:${String(mm % 60).padStart(2, "0")}`); }
        let pos = 0, neg = 0;
        for (const r of rows) {
          const i = Math.floor((ms(r.start) - s.getTime()) / (mins * 60000));
          if (i < 0 || i >= n || r.mean == null) continue;
          let v = r.mean * scale;
          if (src !== "grid") v = Math.max(0, v);
          values[i] = v;
          if (v > 0) pos += v * mins / 60; else neg -= v * mins / 60;
        }
        const ticks = [];
        for (let h = 1; h < 24; h += 2) ticks.push({ i: h * 60 / mins, l: String(h) });
        const summary = !rows.length ? "" : src === "grid"
          ? `<tspan class="buy">${esc(t.buy)} ${kwh(pos / 1000)}</tspan> · <tspan>${esc(t.sell)} ${kwh(neg / 1000)}</tspan>`
          : `${esc(t.total)}: ${kwh(pos / 1000)}`;
        data = { series: [{ values }], labels, ticks, unit: "W", signed: src === "grid", summary };
      } else {
        let s, e, period, n, idx;
        if (m === "month") {
          s = new Date(ref.getFullYear(), ref.getMonth(), 1); e = new Date(ref.getFullYear(), ref.getMonth() + 1, 1);
          period = "day"; n = Math.round((e - s) / 86400000); idx = (d) => d.getDate() - 1;
        } else if (m === "year") {
          s = new Date(ref.getFullYear(), 0, 1); e = new Date(ref.getFullYear() + 1, 0, 1); period = "month"; n = 12; idx = (d) => d.getMonth();
        } else {
          s = new Date(2000, 0, 1); e = new Date(new Date().getFullYear() + 1, 0, 1); period = "month";
          const y1 = new Date().getFullYear();
          n = y1 - 2000 + 1; idx = (d) => d.getFullYear() - 2000;
        }
        const sets = src === "grid"
          ? [["sensor.total_energy_import", "sensor.today_energy_import"], ["sensor.total_energy_export", "sensor.today_energy_export"]]
          : src === "load" ? [["sensor.total_load_consumption", "sensor.today_load_consumption"]]
          : [["sensor.total_production", "sensor.today_production"]];
        if (!sets.some((ks) => ks.some((k) => this._e(k)))) throw new Error(t.na);
        const series = [];
        for (const ks of sets) series.push(await changes(ks.map((k) => this._e(k)), s, e, period, n, idx));
        let labels = series[0].map((_, i) => String(i + 1));
        if (m === "total") {
          // recortar años sin datos al principio
          let first = series[0].findIndex((_, i) => series.some((v) => v[i] > 0));
          if (first < 0) first = n - 1;
          for (let k = 0; k < series.length; k++) series[k] = series[k].slice(first);
          labels = series[0].map((_, i) => String(2000 + first + i));
        }
        const tot = series.map((v) => v.reduce((a, b) => a + b, 0));
        const summary = src === "grid"
          ? `<tspan class="buy">${esc(t.buy)} ${kwh(tot[0])}</tspan> · <tspan>${esc(t.sell)} ${kwh(tot[1])}</tspan>`
          : `${esc(t.total)}: ${kwh(tot[0])}`;
        data = {
          series: src === "grid" ? [{ values: series[0], cls: "bar buy", name: t.buy }, { values: series[1], cls: "bar", name: t.sell }] : [{ values: series[0] }],
          labels, ticks: labels.map((l, i) => ({ i, l })), unit: "kWh", summary,
        };
      }
    } catch (err) {
      data = { error: err.message || String(err) };
    }
    if (req !== this._eReq) return;
    this._eData = data;
    if (this._screen === "energy") this._render();
  }

  /* ---------------------------------------------------------- acciones */
  _action(a, p) {
    if (a === "menu") { this._screen = "menu"; this._render(); return; }
    if (a === "main") { this._screen = "main"; this._gsUnlocked = false; this._pin = false; this._render(); return; }
    if (a === "soon") { this._toast(this._t.soon); return; }
    if (a === "solar") { this._screen = "solar"; this._render(); return; }
    if (a === "grid" || a === "battinfo" || a === "bms" || a === "loadinfo" || a === "status" || a === "xmicro" || a === "xgen") { this._screen = a; this._render(); return; }
    if (a === "energy") { this._screen = "energy"; this._eSrc = p || "solar"; this._eMode = this._eMode || "day"; this._eDate = new Date(); this._render(); this._loadEnergy(); return; }
    if (a === "emode") { this._eMode = p; this._eDate = new Date(); this._loadEnergy(); return; }
    if (a === "edate") {
      const d = new Date(this._eDate || new Date()), k = Number(p), m = this._eMode;
      if (m === "day") d.setDate(d.getDate() + k); else if (m === "month") d.setMonth(d.getMonth() + k, 1); else if (m === "year") d.setFullYear(d.getFullYear() + k);
      if (d > new Date()) return;
      this._eDate = d; this._loadEnergy(); return;
    }
    if (a.startsWith("open:")) { this._screen = a.slice(5); this._page = 0; this._gsUnlocked = false; this._pin = false; this._render(); return; }
    if (a === "gsunlock") {
      if (this._gsUnlocked) { this._gsUnlocked = false; this._render(); return; }
      this._pin = true; this._render();
      const inp = this.shadowRoot.querySelector("[data-pin]");
      if (inp) { inp.focus(); inp.addEventListener("keydown", (ev) => { if (ev.key === "Enter") { ev.preventDefault(); this._action("pinok"); } else if (ev.key === "Escape") this._action("pinno"); }); }
      return;
    }
    if (a === "pinno") { this._pin = false; this._render(); return; }
    if (a === "pinok") {
      const v = this.shadowRoot.querySelector("[data-pin]")?.value || "";
      this._pin = false;
      if (v === GS_PIN) this._gsUnlocked = true; else this._toast(this._t.gsPinBad, true);
      this._render(); return;
    }
    if (a === "gsfreq") {
      const opts = this._st("select.grid_frequency")?.attributes.options || [];
      const o = opts.find((x) => parseInt(x, 10) === Number(p));
      if (o) this._setDraft("select.grid_frequency", o);
      this._render(); return;
    }
    if (a === "page") {
      const n = this._pages().length;
      this._page = (this._page + Number(p) + n) % n;
      this._render(); return;
    }
    if (a === "cancel") { this._draft = {}; this._cdraft = {}; this._touMask = null; this._gsUnlocked = false; this._pin = false; this._screen = "menu"; this._render(); return; }
    if (a === "save") { this._save(); return; }
    if (a === "sw") this._setDraft(p, this._isOn(p) ? "off" : "on");
    else if (a === "cv") this._setCv(p, !this._cv(p));
    else if (a === "dt") { const [part, k] = p.split(":"); this._stepDate(part, Number(k)); }
    else if (a === "wm") this._setDraft("select.work_mode", p);
    else if (a === "io") {
      this._setDraft("select.io_mode", p);
      // descarta cambios de campos que el nuevo modo no usa
      const keep = this._genKeys(this._ioMode());
      for (const m of ["gen", "smart", "micro"]) for (const k of this._genKeys(m)) if (!keep.includes(k) && this._dirty(k)) delete this._draft[this._e(k)];
    }
    else if (a === "ep") this._setDraft("select.energy_pattern", p);
    else if (a === "sig") {
      const cur = this._v("select.charging_signal") || "Normal";
      let g = cur === "Grid" || cur === "Both", n = cur === "Generator" || cur === "Both";
      if (p === "Grid") g = !g; else n = !n;
      this._setDraft("select.charging_signal", g && n ? "Both" : g ? "Grid" : n ? "Generator" : "Normal");
    } else if (a === "pc") {
      const [n, w] = p.split(":");
      const key = `select.program_${n}_charging`;
      const cur = this._v(key) || "Disabled";
      let g = cur === "Grid" || cur === "Both", n2 = cur === "Generator" || cur === "Both";
      if (w === "Grid") g = !g; else n2 = !n2;
      this._setDraft(key, g && n2 ? "Both" : g ? "Grid" : n2 ? "Generator" : "Disabled");
    } else if (a === "bm") {
      const ctlS = this._st("select.battery_control_mode");
      const lead = (ctlS?.attributes.options || []).find((o) => /lead/i.test(o));
      const li = (ctlS?.attributes.options || []).find((o) => /lithium/i.test(o));
      const op = this._v("select.battery_operation_mode");
      if (p === "li") { if (li) this._setDraft("select.battery_control_mode", li); if (op === "No Battery") this._setDraft("select.battery_operation_mode", "Capacity"); }
      else if (p === "v") { if (lead) this._setDraft("select.battery_control_mode", lead); this._setDraft("select.battery_operation_mode", "Voltage"); }
      else if (p === "pct") { if (lead) this._setDraft("select.battery_control_mode", lead); this._setDraft("select.battery_operation_mode", "Capacity"); }
      else if (p === "none") this._setDraft("select.battery_operation_mode", "No Battery");
    } else if (a === "tou") {
      const m = this._touState();
      if (m & 1) { this._touMask = null; this._setDraft("select.time_of_use", "Disabled"); }
      else this._setTou((m & 0xfe) ? (m | 1) : 0xff);
    } else if (a === "day") {
      const m = this._touState() || 1;
      this._setTou((m ^ (1 << Number(p))) | 1);
    }
    this._render();
  }

  /* Guarda cambios en la configuración de esta tarjeta dentro del panel (hace falta ser administrador y panel en modo UI).
     La tarjeta se busca comparando su configuración completa con la que tiene el panel guardado. */
  async _saveCardConfig(patch) {
    const stable = (o) => Array.isArray(o) ? `[${o.map(stable).join(",")}]`
      : o && typeof o === "object" ? `{${Object.keys(o).sort().map((k) => `${JSON.stringify(k)}:${stable(o[k])}`).join(",")}}` : JSON.stringify(o);
    const seg = decodeURIComponent(location.pathname.split("/")[1] || "");
    const url_path = !seg || seg === "lovelace" ? null : seg;
    const cfg = await this._hass.callWS({ type: "lovelace/config", url_path });
    const target = stable(this._raw);
    let n = 0;
    const walk = (o) => {
      if (Array.isArray(o)) { o.forEach(walk); return; }
      if (!o || typeof o !== "object") return;
      if (o.type === this._raw.type && stable(o) === target) { Object.assign(o, patch); n++; return; }
      Object.values(o).forEach(walk);
    };
    walk(cfg);
    if (!n) throw new Error(this._t.cfgNotFound);
    await this._hass.callWS({ type: "lovelace/config/save", url_path, config: cfg });
    this._raw = { ...this._raw, ...patch };
    this._config = { ...this._config, ...patch };
  }

  async _save() {
    const t = this._t;
    if (this._touMask !== null && !this._touOption(this._touMask)) { this._toast(t.touNA, true); return; }
    const entries = Object.entries(this._draft);
    const cfgOnly = !entries.length && Object.keys(this._cdraft).length;
    if (!entries.length && !cfgOnly) { this._toast(t.nothing); return; }
    this._toast(t.saving);
    let cfgErr = null;
    if (Object.keys(this._cdraft).length) {
      try {
        const gv = { ...(this._config.gen_values || {}), ...this._cdraft };
        for (const k of Object.keys(gv)) if (gv[k] === undefined) delete gv[k];
        await this._saveCardConfig({ gen_values: gv });
        this._cdraft = {};
      } catch (e) { cfgErr = e.message || String(e); }
    }
    if (cfgOnly) { this._render(); if (cfgErr) this._toast(`${t.error}: ${cfgErr}`, true); else this._toast(t.cardSaved); return; }
    // primero selects (modo de batería, etc.), luego el resto
    entries.sort((a, b) => (a[0].startsWith("select.") ? 0 : 1) - (b[0].startsWith("select.") ? 0 : 1));
    const errors = [];
    for (const [eid, v] of entries) {
      const d = eid.split(".")[0];
      try {
        if (d === "number") await this._hass.callService("number", "set_value", { entity_id: eid, value: Number(v) });
        else if (d === "select") await this._hass.callService("select", "select_option", { entity_id: eid, option: v });
        else if (d === "switch") await this._hass.callService("switch", v === "on" ? "turn_on" : "turn_off", { entity_id: eid });
        else if (d === "datetime") await this._hass.callService("datetime", "set_value", { entity_id: eid, datetime: `${v}:00` });
        else if (d === "time") await this._hass.callService("time", "set_value", { entity_id: eid, time: v.length === 5 ? `${v}:00` : v });
        this._pending[eid] = { v, t: Date.now() };
        delete this._draft[eid];
      } catch (e) {
        errors.push(`${this._hass.states[eid]?.attributes.friendly_name || eid}: ${e.message || e}`);
      }
    }
    this._touMask = null;
    this._render();
    if (cfgErr) errors.push(cfgErr);
    if (errors.length) this._toast(`${t.error}: ${errors.join(" · ")}`, true);
    else this._toast(`${t.saved} ✓`);
  }
}

/* ------------------------------------------------------------------ estilos */
const STYLE = `
:host { display:block; }
ha-card { overflow:hidden; border-radius:var(--ha-card-border-radius, 12px); position:relative; --dc-bg-solid:#f3f5f3; }
ha-card.transparent { background:transparent; box-shadow:none; border:none; --dc-bg-solid:var(--card-background-color, #1c1c1c); }
.screen { container-type:inline-size; aspect-ratio: 500 / 330; position:relative; font-family: Arial, Helvetica, sans-serif; user-select:none; -webkit-user-select:none; }
.screen.main { background:var(--dc-main-bg); color:#111; }
ha-card.transparent .screen.main { color:var(--primary-text-color); }
.screen.setup { background:var(--dc-setup-bg); color:#fff; display:flex; flex-direction:column; }
ha-card.transparent .screen.setup { color:var(--primary-text-color); }
.msg { padding:6cqw; font-size:4cqw; color:var(--primary-text-color); }
button { font:inherit; color:inherit; background:none; border:none; padding:0; cursor:pointer; -webkit-tap-highlight-color:transparent; }

/* principal */
.mainsvg { width:100%; height:100%; display:block; }
.mainsvg text { font-family: Arial, Helvetica, sans-serif; font-weight:700; text-anchor:middle; fill:currentColor; }
.clock { font-size:19px; }
.wday { font-size:19px; }
.gear, .gauge, .center { cursor:pointer; -webkit-touch-callout:none; touch-action:manipulation; }

/* solar */
.solar { flex:1; min-height:0; position:relative; padding:3.2cqw 4cqw 2.4cqw; font-weight:700; color:#e8eef8; font-size:4.2cqw; line-height:1.15; display:flex; flex-direction:column; gap:2.6cqw; }
ha-card.transparent .solar { color:var(--primary-text-color); }
.solar .pw { padding-left:15cqw; }
.mppt { display:grid; grid-template-columns: repeat(2, auto); justify-content:start; gap:2.6cqw 5cqw; }
.mppt.n3 { grid-template-columns: repeat(3, auto); font-size:3.9cqw; gap:2.6cqw 3.5cqw; }
.mppt.n4 { grid-template-columns: repeat(4, auto); font-size:3.3cqw; gap:2.6cqw 2.5cqw; }
.mppt.n1 { grid-template-columns: auto; }
.tot { padding-left:24cqw; padding-right:22cqw; display:flex; flex-direction:column; gap:2cqw; margin-top:auto; }
.energy-btn { position:absolute; right:-6cqw; bottom:-6cqw; width:24cqw; height:24cqw; border-radius:50%; border:0.5cqw solid #e8eef8;
  box-sizing:border-box; font-weight:700; font-size:3.5cqw; color:#e8eef8; display:block; padding:0; }
.energy-btn span { position:absolute; left:0; top:0; width:18cqw; height:18cqw; display:flex; align-items:center; justify-content:center; }
.energy-btn:active { background:rgba(255,255,255,.15); }
.screen.setup { overflow:hidden; }

/* gráfico */
.ebody { flex:1; display:flex; min-height:0; padding:1cqw 1cqw 0 1cqw; }
.chart { flex:1; min-width:0; }
.chart svg { width:100%; height:100%; display:block; }
.chart text { font-family:Arial, sans-serif; fill:#c9d6ea; font-size:17px; font-weight:700; }
.chart .yl { text-anchor:end; } .chart .ml { text-anchor:start; }
.chart .xl { text-anchor:middle; }
.chart .dl { text-anchor:start; font-size:21px; fill:#d7e2f2; }
.chart .sl { text-anchor:end; font-size:15px; fill:#9fe3a8; }
.chart .cmsg { text-anchor:middle; font-size:20px; }
.chart .gl { stroke:rgba(255,255,255,.75); stroke-width:1.2; }
.chart .ax { stroke:#8aa0bf; stroke-width:2.5; }
.chart .bar { fill:#2fbf4a; } .chart .bar.buy { fill:#ef6c3a; } .chart .buy { fill:#ffab7a; }
.gridscr { display:grid; grid-template-columns: 0.9fr 1.1fr; align-content:start; column-gap:1cqw; font-size:3.7cqw; padding-top:2.6cqw; }
.gcol { display:flex; flex-direction:column; gap:2cqw; align-items:center; text-align:center; }
.gcol + .gcol { align-items:flex-start; text-align:left; }
.gcol + .gcol .gh { align-self:center; margin-right:6cqw; }
.gcol .gh { margin-top:0.6cqw; }
.gva { display:flex; gap:8cqw; } .ph3 { font-size:3.3cqw; line-height:1.25; } .ph3 b { color:#9fe3ff; margin-right:1cqw; }
.gcol .sub2 { font-size:3.1cqw; font-weight:400; opacity:.9; }
.battscr .bcol { display:flex; flex-direction:column; gap:2.8cqw; align-items:center; width:48%; padding-top:1cqw; }
.bmsscr { font-size:3.5cqw; font-weight:400; gap:1.5cqw; }
.bmsscr .btype { text-align:right; padding-right:6cqw; min-height:4cqw; }
.bmsgrid { display:grid; grid-template-columns: 1fr 1.15fr; gap:3cqw; }
.bcol.l { display:flex; flex-direction:column; gap:3cqw; }
.enav { width:9cqw; display:flex; flex-direction:column; justify-content:center; gap:2cqw; }
.enav .sbtn { flex:none; height:9cqw; }
.ebar { display:flex; gap:2.5cqw; padding:1.5cqw 3cqw 2.5cqw; }
.ebtn { flex:1; height:9cqw; border-radius:1.2cqw; background:linear-gradient(180deg,#f4f6f8,#cdd5de); color:#1b2a44; font-weight:700; font-size:3.3cqw; border:0.3cqw solid #7d8ea6; }
.ebtn.on { background:linear-gradient(180deg,#bff0c6,#7fd28c); }
.arc-bg { fill:none; stroke:currentColor; stroke-width:13; }
.arc-fg path { fill:none; stroke-width:13; }
.lim { font-size:13px; font-weight:400 !important; }
.val { font-size:17px; fill:#33c44d; }
.unit { font-size:9px; font-weight:400 !important; }
.val.offg { font-size:14px; }
.xmark { stroke:#d32f2f; stroke-width:3.6; stroke-linecap:round; fill:none; }
.soc { font-size:17px; fill:#33c44d !important; }
.dots { fill:none; stroke:currentColor; stroke-width:2.1; stroke-dasharray:0.1 4.4; stroke-linecap:round; }
.arrow { fill:currentColor; }
.dot { fill:#2fbf4a; }
.xinfo { display:grid; grid-template-columns:1fr 1fr; grid-auto-rows:1fr; align-items:center; padding:2cqw 6cqw 6cqw; font-size:4cqw; font-weight:700; }
.xdev { cursor:pointer; }
.cfgmark { color:#ffd54f; font-style:normal; }
.cfgnote { color:#ffd54f; font-size:2.6cqw; text-align:center; }
.mainsvg .xval { font-size:13px; fill:#33c44d; }
.st { text-anchor:start !important; }
.sigtxt { font-size:9px; font-weight:400 !important; }
.sigline { fill:none; stroke:#d32f2f; stroke-width:1.5; stroke-dasharray:1.6 2.4; }
.lum .mainsvg .xval { fill:#3ddc5f; } .lum .sigline { stroke:#ff5a52; }
.ring { fill:none; stroke:#1f8a3a; stroke-width:3.5; }
.ring.off { stroke:#9a9a9a; }
.ontxt { font-size:17px; fill:#1f8a3a !important; }
.ontxt.off { fill:#c62828 !important; font-size:15px; }

/* cabecera menús */
.hdr { background:var(--dc-header-bg); height:12.5cqw; flex:none; display:flex; align-items:center; padding:0 3cqw; gap:2cqw;
  font-weight:700; font-size:5.6cqw; color:#eef3f8; text-shadow:0 0.2cqw 0.3cqw rgba(0,0,0,.35); border-bottom:0.5cqw solid rgba(255,255,255,.7); }
ha-card.transparent .hdr { color:var(--primary-text-color); text-shadow:none; }
.hdr span { flex:1; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.hx { font-size:5cqw; padding:0 1cqw; }
.dirty-n { font-size:2.6cqw; font-style:normal; background:#ffb300; color:#111; border-radius:2cqw; padding:0.4cqw 1.6cqw; text-shadow:none; }

/* menú */
.menu { flex:1; display:grid; grid-template-columns: 1fr 1.25fr 1.25fr; grid-template-rows: 1fr 1fr 0.85fr; gap:3cqw 3cqw; padding:5cqw 4cqw 5cqw 6cqw; }
.mbtn { border:0.45cqw solid #9fe3ff; border-radius:1.4cqw; background:rgba(16,24,120,.35); font-weight:700; font-size:3.9cqw; color:#fff; line-height:1.25; padding:1cqw; }
ha-card.transparent .mbtn { color:var(--primary-text-color); border-color:var(--primary-color); background:rgba(127,127,127,.08); }
.mbtn:active { background:rgba(255,255,255,.2); }
.m-batt { grid-column:1; grid-row:1 / 3; }
.m-work { grid-column:2 / 4; grid-row:1; }
.m-grid { grid-column:2; grid-row:2; } .m-gen { grid-column:3; grid-row:2; }
.m-basic { grid-column:1; grid-row:3; } .m-adv { grid-column:2; grid-row:3; } .m-info { grid-column:3; grid-row:3; }

/* cuerpo ajustes */
.body { flex:1; display:flex; min-height:0; }
.content { flex:1; padding:2.4cqw 1.5cqw 2cqw 3cqw; font-weight:700; font-size:3.5cqw; min-width:0; }
.side { width:12.5cqw; flex:none; display:flex; flex-direction:column; gap:1.2cqw; padding:1.2cqw 1.2cqw 1.5cqw 0; }
.nav, .nav2 { border:0.4cqw solid rgba(255,255,255,.85); border-radius:1.4cqw; padding:0.7cqw; display:flex; flex-direction:column; gap:0.7cqw; background:rgba(10,20,110,.25); }
.nav { flex:1.15; } .nav2 { flex:1; }
.sbtn { flex:1; border:0.35cqw solid rgba(255,255,255,.9); border-radius:1cqw; background:linear-gradient(180deg,#3a63d8,#1d3cae); display:flex; align-items:center; justify-content:center; min-height:0; }
.sbtn svg { width:70%; height:80%; }
.sbtn:active { filter:brightness(1.35); }
.plabel { font-size:2.5cqw; font-weight:700; text-align:center; line-height:1.15; padding:0.6cqw 0; border-bottom:0.3cqw solid rgba(255,255,255,.7); }

/* controles */
.row { display:flex; align-items:center; gap:1.6cqw; min-width:0; }
.row > span { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.box { display:inline-flex; align-items:center; justify-content:center; background:linear-gradient(180deg,#fbfdf6,#e3e9dc); color:#111;
  border:0.3cqw solid #6d7680; box-shadow:inset 0.2cqw 0.2cqw 0.4cqw rgba(0,0,0,.35); height:6.6cqw; min-width:13cqw; padding:0 1cqw; box-sizing:border-box; font-weight:400; font-size:3.4cqw; flex:none; }
.box.mid { min-width:16cqw; } .box.sm { min-width:10cqw; } .box.wide { min-width:22cqw; }
.box input, .box select { border:none; background:transparent; font:inherit; color:inherit; text-align:center; width:100%; min-width:0; padding:0; outline:none; -moz-appearance:textfield; }
.box input[type=number] { width:9cqw; }
.box.mid input[type=number] { width:11cqw; } .box.wide input[type=number] { width:14cqw; }
.box input::-webkit-outer-spin-button, .box input::-webkit-inner-spin-button { -webkit-appearance:none; margin:0; }
.box input[type=time] { width:11.5cqw; font-size:3.2cqw; }
.box input[type=time]::-webkit-calendar-picker-indicator { display:none; }
.box select { appearance:none; -webkit-appearance:none; text-align-last:center; }
.box .u { margin-left:0.3cqw; }
.box.dirty, .chk.dirty, .radio.dirty { outline:0.5cqw solid #ffb300; outline-offset:0.2cqw; }
.box.na { color:#888; background:#c8ccd0; }
.box.fixed { cursor:default; }
.chk { width:6.4cqw; height:6.4cqw; flex:none; background:linear-gradient(180deg,#e8ece6,#c9d0c6); border:0.3cqw solid #6d7680; box-shadow:inset 0.2cqw 0.2cqw 0.4cqw rgba(0,0,0,.3); display:flex; align-items:center; justify-content:center; color:#3a4a5a; }
.chk svg { width:90%; height:90%; }
.chk.na, .radio.na { opacity:.45; cursor:not-allowed; }
.radio { width:5cqw; height:5cqw; flex:none; border-radius:50%; background:radial-gradient(circle at 35% 35%,#fff,#cfd6dc); border:0.3cqw solid #556; }
.radio.on { background:radial-gradient(circle at 40% 40%,#444,#000); border-color:#ddd; }
.dim { opacity:.6; }
.sub { margin-bottom:1.5cqw; }

/* páginas */
.pg { height:100%; box-sizing:border-box; }
.b1 { display:grid; grid-template-columns: 0.85fr 1.25fr; grid-template-rows: 1fr auto; column-gap:2cqw; }
.b1 .col { display:flex; flex-direction:column; gap:2cqw; }
.b1 .kv { padding-top:5cqw; gap:2.8cqw; }
.b1 .kv .row { justify-content:space-between; }
.b1 .foot { grid-column:1 / 3; display:flex; justify-content:space-between; gap:2cqw; }
.b2 { display:flex; flex-direction:column; gap:3cqw; }
.grid2 { display:grid; grid-template-columns: 8cqw 1fr 1fr; gap:2.5cqw 2cqw; align-items:center; justify-items:start; }
.grid2.chks { grid-template-columns: 1fr 1fr; padding-left:2cqw; }
.b3 { display:grid; grid-template-columns: auto auto 1fr; gap:3.2cqw 4cqw; align-items:center; padding-top:2cqw; }
.bmsname { font-size:3.6cqw; }
.gs { font-size:3cqw; } .gs .box { height:5.4cqw; min-width:13.5cqw; font-size:3cqw; box-sizing:border-box; padding:0 0.6cqw; } .gs .chk { width:5.4cqw; height:5.4cqw; }
.box.lock { color:#333; background:#c9ccc2; cursor:default; white-space:nowrap; } .radio.ro { cursor:default; box-sizing:border-box; }
.gs i { font-style:normal; text-align:center; } .gs .q > span, .gs .sd > span, .gs .pt > span { white-space:nowrap; }
.g1 { display:flex; flex-direction:column; justify-content:space-between; font-size:3.4cqw; } .g1 .row:first-child { gap:1.2cqw; font-size:3.2cqw; } .g1 .row:first-child > span { overflow:visible; flex:none; } .g1 .lockmsg { color:#ffd54f; font-size:2.8cqw; } .g1 .lockmsg.open { color:#5df08a; } .g1 .box.mode { flex:1; }
.g1 .radio { width:4.4cqw; height:4.4cqw; } .g1 .two { display:grid; grid-template-columns: 25cqw 1fr auto; } .g1 .two.ty { grid-template-columns: 25cqw 1fr; }
.g1 .stack { display:flex; flex-direction:column; gap:1.3cqw; } .g1 .stack.c { align-items:center; } .g1 .stack.c .box { min-width:22cqw; }
.gs .q { display:grid; grid-template-columns: 1fr auto 1fr auto; gap:0.8cqw 1.2cqw; align-items:center; } .gs .s2 { grid-column:span 2; }
.g2 { display:flex; flex-direction:column; justify-content:space-between; font-size:2.8cqw; } .gs .ln { border-top:0.35cqw solid currentColor; padding-top:1.1cqw; margin-right:-0.5cqw; padding-right:0.5cqw; }
.g3 { display:flex; flex-direction:column; justify-content:space-between; gap:1cqw; } .g3 .ov { justify-content:flex-end; } .g3 .hl { flex:1; display:grid; grid-template-columns: 1fr 1fr; gap:2cqw; }
.g3 .sd { display:grid; grid-template-columns: auto auto 2cqw auto; gap:0.8cqw; align-items:center; justify-content:space-between; } .g3 .box.t { min-width:11cqw; }
.g4 { display:flex; flex-direction:column; justify-content:space-between; gap:1cqw; } .g4 .q { grid-template-columns: 1fr auto 1fr auto; font-size:2.8cqw; } .g4 .box { min-width:15cqw; }
.gs .ctr { justify-content:center; } .gs .fr { border:0.35cqw solid currentColor; border-radius:1.2cqw; padding:0.8cqw 1cqw; }
.g5 { display:grid; grid-template-columns: 1fr 1fr; gap:1.2cqw; } .g5 .cv { display:flex; flex-direction:column; gap:1.2cqw; min-width:0; } .g5 .fr { flex:1; } .g5 .box { min-width:0; width:12cqw; }
.g5 .pt { display:grid; grid-template-columns: auto auto auto auto; gap:0.6cqw; align-items:center; justify-content:space-between; font-size:2.7cqw; } .g5 .lk { display:flex; flex-direction:column; align-items:center; gap:0.5cqw; font-size:2.3cqw; width:12cqw; white-space:nowrap; } .g5 .lk.void { grid-column:1 / 5; height:8.5cqw; }
.g5 .lv { display:grid; grid-template-columns: auto 1fr; gap:2cqw 3cqw; align-items:center; align-content:space-evenly; }
.av { font-size:3.1cqw; } .av .row { gap:1.2cqw; } .av .row.ind { padding-left:4.5cqw; }
.av .chk { width:5.6cqw; height:5.6cqw; } .av .radio { width:4.4cqw; height:4.4cqw; } .av .box { height:5.8cqw; font-size:3.2cqw; box-sizing:border-box; }
.av .fld { display:flex; flex-direction:column; align-items:flex-start; justify-content:center; gap:0.6cqw; min-width:0; }
.a1 { display:grid; grid-template-columns: 1.1fr 1fr; grid-template-rows: repeat(6, 1fr); grid-auto-flow:column; column-gap:1.5cqw; align-items:center; }
.a1 .fld { padding-left:2cqw; } .a1 .f1 { grid-row:1 / 3; } .a1 .f2 { grid-row:3; } .a1 .f3 { grid-row:4 / 6; } .a1 .f4 { grid-row:6; }
.a2, .a3 { display:flex; flex-direction:column; gap:1.4cqw; }
.av .up { border-bottom:0.35cqw solid currentColor; padding-bottom:1.4cqw; margin:0 -1.5cqw 0 -3cqw; padding-left:3cqw; padding-right:1.5cqw; }
.a2 .up { display:grid; grid-template-columns: 1fr 1fr 1fr; gap:1cqw; } .a2 .c { display:flex; flex-direction:column; gap:1cqw; justify-content:space-between; } .a2 .c.mid { align-items:center; justify-content:flex-start; gap:2cqw; padding-top:0.8cqw; }
.a2 .dn { flex:1; display:grid; grid-template-columns: 1fr 1.05fr; align-items:center; column-gap:1cqw; } .a2 .ms { justify-self:center; }
.a3 .up { display:grid; grid-template-columns: 1.15fr 1fr; gap:1cqw 2cqw; align-items:center; } .a3 .fld { font-size:2.7cqw; } .a3 .ats .box { margin-left:3cqw; }
.a3 .dn { flex:1; display:flex; flex-direction:column; justify-content:space-between; } .a3 .pvs { display:grid; grid-template-columns: repeat(3, auto); justify-content:space-between; padding-left:6cqw; font-size:2.6cqw; } .a3 .pvs .row { gap:0.8cqw; }
.gp { display:grid; grid-template-columns: 37cqw 1fr; column-gap:0.8cqw; font-size:3.2cqw; }
.gp .col { display:flex; flex-direction:column; justify-content:space-between; min-width:0; }
.gp .cap { padding-left:9cqw; line-height:1.1; } .gp .cap.sm { font-size:2.6cqw; padding-left:6.6cqw; }
.gp .in { padding-left:4cqw; display:flex; }
.gp .box { height:5.6cqw; font-size:3.1cqw; min-width:14cqw; } .gp .radio { width:4.4cqw; height:4.4cqw; } .gp .chk { width:5.6cqw; height:5.6cqw; }
.gp .onoff { gap:1cqw; font-size:2.7cqw; } .gp .onoff .box { min-width:11.5cqw; } .gp .onoff .box input[type=number] { width:6.5cqw; }
.row > .chk { overflow:visible; } .chk.ro { cursor:default; box-sizing:border-box; }
.gp .rt { font-size:2.85cqw; } .gp .rt .row { gap:1.2cqw; } .gp .frz { display:flex; flex-direction:column; align-items:center; gap:1cqw; }
.w1 { display:grid; grid-template-columns: 1fr 1fr; gap:1.6cqw 1.5cqw; align-items:center; font-size:3.2cqw; }
.w1 .row.r { justify-content:flex-start; } .w1 .row { gap:1.2cqw; } .w1 .row > span { white-space:normal; line-height:1.08; overflow:visible; }
.w1 .span2 { grid-column:1 / 3; }
.w2 { display:grid; grid-template-columns: 6.6cqw 6.6cqw 1fr 1fr 1fr 1fr; gap:0.9cqw 1.2cqw; align-items:center; justify-items:center; font-size:2.7cqw; }
.w2 .box { min-width:0; width:100%; height:5.5cqw; font-size:3cqw; }
.w2 .box input[type=number] { width:100%; }
.w2 .box input[type=time] { width:100%; font-size:3cqw; }
.w2 .chk { width:5.5cqw; height:5.5cqw; }
.w2 .th { font-size:2.6cqw; text-align:center; line-height:1.1; }
.w2 .th.tou { grid-column: 3 / 7; display:flex; align-items:center; gap:1.5cqw; font-size:3.2cqw; justify-content:center; }
.w2 .th.r2 { grid-row: span 2; align-self:end; }
.w2 .th.span2 { grid-column: span 2; }
.w3 { display:flex; flex-wrap:wrap; gap:2cqw; align-content:flex-start; padding-top:4cqw; }
.day { display:flex; flex-direction:column; align-items:center; gap:1cqw; width:9cqw; }
.warn { width:100%; margin-top:4cqw; color:#ffd54f; font-size:3cqw; }
.info { display:grid; grid-template-columns: auto 1fr; gap:1.4cqw 3cqw; font-size:3.1cqw; align-content:start; }
.info.status { font-size:3.8cqw; gap:0 5cqw; align-content:space-evenly; } .info.status .good { color:#5df08a; font-weight:700; } .info.status .bad { color:#ff6b62; font-weight:700; }
ha-card.transparent:not(.lum) .info.status .good { color:#1f8a3a; } ha-card.transparent:not(.lum) .info.status .bad { color:#c62828; }
.info b { font-weight:400; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.bs { display:flex; flex-direction:column; gap:1.3cqw; }
.bs .warn { margin-top:0; font-size:2.5cqw; line-height:1.2; }
.bs3 { display:grid; grid-template-columns: 1fr 1fr 1fr; gap:2cqw; align-items:center; }
.bs2 { display:grid; grid-template-columns: 1fr 1.3fr; gap:2cqw; margin-top:0.8cqw; }
.bs .lbl { text-align:center; font-size:4cqw; }
.bs .row { gap:1cqw; } .bs .row span { font-size:3cqw; }
.stp { display:flex; align-items:center; gap:0.8cqw; border:0.35cqw solid rgba(255,255,255,.85); border-radius:1cqw; padding:0.7cqw; justify-self:center; background:rgba(10,20,110,.25); }
.stp .pm { width:5.6cqw; height:6cqw; background:linear-gradient(180deg,#eef1f3,#c3cad2); color:#111; font-weight:700; font-size:4cqw; border-radius:0.6cqw; }
.stp .sv { min-width:8cqw; height:6cqw; display:flex; align-items:center; justify-content:center; background:linear-gradient(180deg,#fbfdf6,#e3e9dc); color:#111; font-weight:400; font-size:3.6cqw; }
.stp .sv.w { min-width:11cqw; }
.stp.dirty { outline:0.5cqw solid #ffb300; outline-offset:0.2cqw; }
.stp.na { opacity:.55; } .stp.na .pm { cursor:not-allowed; }

/* modo oscuro: .lum = trazos luminosos (también transparente con tema oscuro), .dark = fondos oscuros */
.lum .ring { stroke:#3ddc5f; } .lum .ring.off { stroke:#a9b1ba; }
.lum .ontxt { fill:#3ddc5f !important; } .lum .ontxt.off { fill:#ff5a52 !important; }
.lum .soc { fill:#3ddc5f !important; } .lum .dot { fill:#3ddc5f; } .lum .xmark { stroke:#ff5a52; }
.dark { color-scheme:dark; }
.dark .arc-bg { stroke:rgba(255,255,255,.2); }
.dark .screen.main, .dark .screen.setup { color:#eef2f7; }
.dark .mbtn { border-color:var(--dc-accent); background:rgba(255,255,255,.06); color:#eef2f7; }
.dark .nav, .dark .nav2, .dark .stp { border-color:var(--dc-accent); background:rgba(0,0,0,.25); }
.dark .sbtn { border-color:var(--dc-accent); background:var(--dc-btn); }
.dark .plabel { border-bottom-color:var(--dc-accent); }
.dark .box, .dark .stp .sv { background:#0b0f15; color:#f2f5f9; border-color:#75849a; }
.dark .box option { background:#0b0f15; color:#f2f5f9; }
.dark .box.lock { background:#2a2f37; color:#d5dbe3; }
.dark .box.na { background:#2a2f37; color:#a3acb8; }
.dark .chk { background:#0b0f15; border-color:#75849a; color:#3ddc5f; }
.dark .radio { background:#0b0f15; border-color:#9aa8bb; }
.dark .radio.on { background:radial-gradient(circle, #3ddc5f 0 45%, #0b0f15 52%); border-color:#3ddc5f; }
.dark .stp .pm { background:var(--dc-btn); color:#fff; }
.dark .ebtn { background:var(--dc-btn); color:#fff; border-color:var(--dc-accent); }
.dark .ebtn.on { background:#3ddc5f; color:#07210e; }
.dark .energy-btn { border-color:var(--dc-accent); }

/* contraseña de Ajustes de red */
.pinov { position:absolute; inset:0; display:flex; align-items:center; justify-content:center; background:rgba(0,0,0,.45); z-index:5; }
.pinbox { display:flex; flex-direction:column; align-items:center; gap:2.4cqw; padding:3cqw 5cqw; border-radius:1.6cqw;
  background:var(--dc-setup-bg); border:0.45cqw solid #9fe3ff; color:#fff; font-size:3.6cqw; }
.pinbox input { width:28cqw; height:7cqw; font-size:4.4cqw; text-align:center; letter-spacing:1.5cqw; border-radius:0.8cqw;
  border:0.35cqw solid #75849a; background:#fbfdf6; color:#111; }
.pinbtns { display:flex; gap:3cqw; } .pinbtns .sbtn { width:11cqw; height:9cqw; }
.dark .pinbox { border-color:var(--dc-accent); } .dark .pinbox input { background:#0b0f15; color:#f2f5f9; }

/* aviso */
.toast { position:absolute; left:50%; bottom:3%; transform:translate(-50%, 150%); background:rgba(20,30,40,.92); color:#fff; padding:1.2% 3%;
  border-radius:999px; font:600 13px Arial, sans-serif; opacity:0; transition:all .25s; pointer-events:none; max-width:90%; text-align:center; }
.toast.show { transform:translate(-50%,0); opacity:1; }
.toast.err { background:#b71c1c; }
`;

/* ------------------------------------------------------------------ resolución de entidades */
/* Alias por si la integración no usa los mismos nombres que ha-solarman (sufijo del entity_id tras el prefijo) */
const ALIASES = {
  "sensor.battery": ["battery_soc", "battery_state_of_charge", "soc", "battery_level", "bms_soc"],
  "sensor.battery_power": ["total_battery_power", "battery_output_power", "bat_power", "battery_charge_power"],
  "sensor.grid_power": ["total_grid_power", "grid_active_power", "grid_ct_power", "grid_l1_power", "external_power", "grid_external_power"],
  "sensor.load_power": ["total_load_power", "load_active_power", "load_l1_power", "essential_power", "consumption_power"],
  "sensor.pv_power": ["total_pv_power", "pv_total_power", "solar_power", "dc_power", "total_dc_power", "pv_input_power"],
};

function resolveMap(h, config) {
  const devId = config.device_id;
  const dev = devId ? h.devices?.[devId] : null;
  const prefix = config.prefix || (dev ? slug(dev.name_by_user || dev.name) : "");
  const byTk = {}, bySuffix = {};
  // con prefijo se miran los estados: las entidades YAML sin unique_id no están en el registro
  const list = devId ? Object.values(h.entities || {}) : Object.keys(h.states || {}).map((entity_id) => ({ entity_id }));
  for (const ent of list) {
    const [domain, obj] = ent.entity_id.split(".");
    let suffix = null;
    if (devId) {
      if (ent.device_id !== devId) continue;
      if (ent.translation_key != null) { const k = `${domain}.${ent.translation_key}`; if (!byTk[k]) byTk[k] = ent.entity_id; }
      suffix = prefix && obj === prefix ? "" : prefix && obj.startsWith(prefix + "_") ? obj.slice(prefix.length + 1) : obj;
    } else if (prefix) {
      if (obj === prefix) suffix = "";
      else if (obj.startsWith(prefix + "_")) suffix = obj.slice(prefix.length + 1);
    }
    if (suffix === null) continue;
    const k = `${domain}.${suffix}`;
    if (!bySuffix[k]) bySuffix[k] = ent.entity_id;
  }
  const map = { ...bySuffix, ...byTk };
  for (const [k, list] of Object.entries(ALIASES)) {
    if (map[k]) continue;
    const d = k.split(".")[0];
    for (const a of list) { const e = byTk[`${d}.${a}`] || bySuffix[`${d}.${a}`]; if (e) { map[k] = e; break; } }
  }
  for (const [k, v] of Object.entries(config.entities || {})) if (v) map[k] = v;
  return { map, dev };
}

const NOT_INVERTER = ["template", "energy", "utility_meter", "integration", "statistics", "min_max", "filter", "derivative",
  "group", "powercalc", "unifi", "mqtt_statestream", "history_stats", "threshold", "trend"];

/* integraciones con pinta de inversor (solarman primero) */
function detectIntegrations(h) {
  const score = {};
  for (const ent of Object.values(h?.entities || {})) {
    if (!ent.device_id || !ent.platform || NOT_INVERTER.includes(ent.platform)) continue;
    const obj = ent.entity_id.split(".")[1] || "";
    if (/(battery|pv|grid|load|solar).*power|power.*(battery|pv|grid|load)/.test(obj)) score[ent.platform] = (score[ent.platform] || 0) + 1;
  }
  return Object.keys(score).sort((a, b) => (b === "solarman") - (a === "solarman") || score[b] - score[a]);
}

/* datos que usa la tarjeta, por grupos (para sustituir entidades a mano) */
const KEY_GROUPS = {
  main: ["sensor.pv_power", "sensor.grid_power", "sensor.load_power", "sensor.battery_power", "sensor.battery", "switch.", "binary_sensor.grid"],
  battery: ["select.battery_control_mode", "select.battery_operation_mode", "number.battery_capacity",
    "number.battery_max_charging_current", "number.battery_max_discharging_current", "switch.battery_wake_up",
    "number.battery_generator_charging_start", "number.battery_grid_charging_start",
    "number.battery_generator_charging_start_voltage", "number.battery_grid_charging_start_voltage",
    "number.battery_generator_charging_current", "number.battery_grid_charging_current",
    "switch.battery_generator_charging", "switch.battery_grid_charging", "select.charging_signal", "select.battery_bms_type",
    "number.battery_shutdown_soc", "number.battery_low_soc", "number.battery_restart_soc",
    "number.battery_shutdown_voltage", "number.battery_low_voltage", "number.battery_restart_voltage"],
  work: ["select.work_mode", "number.pv_power", "switch.export_surplus", "number.export_surplus_power", "number.zero_export_power",
    "select.energy_pattern", "switch.grid_peak_shaving", "number.grid_peak_shaving", "select.time_of_use",
    ...[1, 2, 3, 4, 5, 6].flatMap((n) => [`time.program_${n}_time`, `number.program_${n}_power`, `number.program_${n}_soc`,
      `number.program_${n}_voltage`, `select.program_${n}_charging`])],
  gen: ["select.io_mode", "number.generator_peak_shaving", "number.generator_min_pv_power", "number.smartload_on", "number.smartload_off",
    "number.smartload_on_voltage", "number.smartload_off_voltage", "select.ac_coupling", "switch.generator_grid_side", "switch.generator_on_grid",
    "switch.off_grid_immediately_off", "number.ac_couple_frequency_high",
    ...["generator", "microinverter"].flatMap((b) => ["power", "energy_today", "energy", "voltage", "frequency", "l1_voltage", "l2_voltage", "l3_voltage"].map((k) => `sensor.${b}_${k}`))],
  adv: ["switch.solar_arc_fault", "switch.clear_arc_fault", "switch.system_selfcheck", "switch.drm", "switch.signal_island_mode", "switch.bms_error_stop",
    "number.backup_delay", "switch.generator_peak_shaving", "number.ct_ratio", "switch.cei_0_21_report", "switch.parallel", "select.meter",
    "switch.meter_phase_a", "switch.meter_phase_b", "switch.meter_phase_c", "switch.grid_tie_meter_2", "switch.ats", "number.ac_output_power_limit",
    "switch.low_noise_mode", "switch.low_power_mode", "switch.mppt_multi_point_scanning",
    "switch.mppt_scanning_pv1", "switch.mppt_scanning_pv2", "switch.mppt_scanning_pv3"],
  phases: ["sensor.grid_frequency", ...["grid", "load"].flatMap((b) => [1, 2, 3].flatMap((n) =>
    [`sensor.${b}_l${n}_voltage`, `sensor.${b}_l${n}_power`, ...(b === "grid" ? [`sensor.grid_l${n}_current`, `sensor.internal_ct${n}_current`] : [])]))],
};

/* ------------------------------------------------------------------ editor visual */
class DeyeCardEditor extends HTMLElement {
  setConfig(config) { this._config = config; this._render(); }
  set hass(h) { this._hass = h; this._render(); }

  get _es() { return autoLang(this._hass) === "es"; }

  _integration() {
    if (this._config.integration) return this._config.integration;
    if (this._config.prefix && !this._config.device_id) return "_none";
    if (this._config.device_id) {
      const e = Object.values(this._hass.entities || {}).find((x) => x.device_id === this._config.device_id && x.platform);
      if (e) return e.platform;
    }
    return detectIntegrations(this._hass)[0] || "_none";
  }

  _schema(integ) {
    const es = this._es;
    const opts = [...new Set([...detectIntegrations(this._hass), ...(integ !== "_none" ? [integ] : [])])]
      .map((p) => ({ value: p, label: p === "solarman" ? "Solarman (ha-solarman)" : p }));
    opts.push({ value: "_none", label: es ? "Sin dispositivo (prefijo de entidades / Modbus YAML)" : "No device (entity prefix / Modbus YAML)" });
    const ent = (k) => ({ name: k, selector: { entity: { filter: { domain: k.split(".")[0] } } } });
    const exp = (name, title, keys) => ({ type: "expandable", flatten: true, name, title, schema: keys.map(ent) });
    return [
      { name: "integration", selector: { select: { mode: "dropdown", options: opts } } },
      integ === "_none"
        ? { name: "prefix", selector: { text: {} } }
        : { name: "device_id", selector: { device: { filter: [{ integration: integ }] } } },
      { type: "grid", name: "", schema: [
        { name: "language", selector: { select: { mode: "dropdown", options: [
          { value: "auto", label: "Auto" }, { value: "es", label: "Español" }, { value: "en", label: "English" }] } } },
        { name: "inverter_power", selector: { select: { mode: "dropdown", options:
          [3, 3.6, 4, 5, 6, 8, 10, 12, 15, 16, 20, 25, 30, 40, 50].map((k) => ({ value: String(k), label: `${k} kW` })) } } },
        { name: "mppt", selector: { select: { mode: "dropdown", options: [{ value: "auto", label: "Auto" },
          ...[1, 2, 3, 4].map((k) => ({ value: String(k), label: String(k) }))] } } },
      ] },
      { name: "model", selector: { text: {} } },
      { name: "max_solar_power", selector: { number: { min: 0, max: 100000, step: 1, mode: "box", unit_of_measurement: "W" } } },
      { type: "expandable", flatten: true, name: "g_x10", title: es ? "Multiplicadores ×10" : "×10 multipliers", schema: [
        { type: "grid", name: "", schema: [
          { name: "x10_grid", selector: { boolean: {} } },
          { name: "x10_load", selector: { boolean: {} } },
          { name: "x10_battery", selector: { boolean: {} } },
          { name: "x10_battery_current", selector: { boolean: {} } },
        ] },
      ] },
      { type: "expandable", flatten: true, name: "g_look", title: es ? "Fondo y personalización" : "Background & look", schema: [
        { name: "background", selector: { select: { mode: "dropdown", options: [
          { value: "default", label: es ? "Degradado Deye" : "Deye gradient" },
          ...Object.entries(DARK_THEMES).map(([value, d]) => ({ value, label: es ? d.es : d.en })),
          { value: "transparent", label: es ? "Transparente" : "Transparent" }] } } },
        { name: "main_background", selector: { text: {} } },
        { name: "setup_background", selector: { text: {} } },
      ] },
      { type: "expandable", flatten: true, name: "g_grid", title: es ? "Ajustes de red (solo visual)" : "Grid setting (display only)", schema: [
        { name: "grid_values", selector: { object: {} } },
      ] },
      { type: "expandable", name: "entities", title: es ? "Entidades (avanzado)" : "Entities (advanced)", schema: [
        exp("g_main", es ? "Pantalla principal" : "Main screen", KEY_GROUPS.main),
        exp("g_batt", es ? "Ajustes de batería" : "Battery settings", KEY_GROUPS.battery),
        exp("g_work", es ? "Modo de trabajo" : "Work mode", KEY_GROUPS.work),
        exp("g_gen", es ? "Uso puerto Gen" : "Gen port use", KEY_GROUPS.gen),
        exp("g_adv", es ? "Funciones avanzadas" : "Advanced functions", KEY_GROUPS.adv),
        exp("g_ph", es ? "Red y cargas por fase" : "Grid and load per phase", KEY_GROUPS.phases),
      ] },
    ];
  }

  _render() {
    if (!this._hass || !this._config) return;
    const es = this._es;
    const integ = this._integration();
    if (!this._form) {
      this._form = document.createElement("ha-form");
      this._form.addEventListener("value-changed", (ev) => this._changed(ev.detail.value));
      this.appendChild(this._form);
    }
    const auto = resolveMap(this._hass, { ...this._config, entities: {} }).map;
    const L = es ? {
      integration: "Integración", device_id: "Inversor", prefix: "Prefijo de las entidades (p. ej. deye)", language: "Idioma",
      inverter_power: "Potencia del inversor", mppt: "Nº de MPPT", model: "Modelo del inversor", max_solar_power: "Máx. solar (Modo de trabajo 1)", grid_values: "Valores de Ajustes de red", background: "Fondo", main_background: "Fondo pantalla principal (CSS, opcional)",
      setup_background: "Fondo menús (CSS, opcional)", x10_grid: "Grid power ×10", x10_load: "Load power ×10", x10_battery: "Battery power ×10", x10_battery_current: "Battery current ×10",
      "switch.": "switch (encendido del inversor)",
    } : {
      integration: "Integration", device_id: "Inverter", prefix: "Entity prefix (e.g. deye)", language: "Language",
      inverter_power: "Inverter power", mppt: "MPPT count", model: "Inverter model", max_solar_power: "Max Solar Power (Work Mode 1)", grid_values: "Grid Setting values", background: "Background", main_background: "Main screen background (CSS, optional)",
      setup_background: "Menu background (CSS, optional)", x10_grid: "Grid power ×10", x10_load: "Load power ×10", x10_battery: "Battery power ×10", x10_battery_current: "Battery current ×10",
      "switch.": "switch (inverter on/off)",
    };
    this._form.hass = this._hass;
    this._form.data = { language: "auto", background: "default", inverter_power: "6", mppt: "auto", ...this._config, integration: integ };
    this._form.schema = this._schema(integ);
    this._form.computeLabel = (s) => L[s.name] || s.name;
    this._form.computeHelper = (s) => {
      if (s.name === "grid_values") return es ? "Copia aquí los valores de tu inversor (formato en el README). Solo informativo: no cambia nada en el inversor." : "Copy your inverter's values here (format in the README). Display only: nothing changes in the inverter.";
      if (s.name === "model") return es ? "Ejemplo: SG05LP1. Se muestra en Info. equipo; vacío = el que da Home Assistant." : "Example: SG05LP1. Shown in Device Info; empty = the one Home Assistant provides.";
      if (s.name === "max_solar_power") return es ? "Solo informativo: este valor no cambia el ajuste del inversor." : "Display only: this value does not change the inverter setting.";
      if (!s.name || !/^(sensor|number|select|switch|time|binary_sensor)\./.test(s.name)) return undefined;
      const a = auto[s.name];
      return a ? `auto: ${a}` : (es ? "no encontrada" : "not found");
    };
  }

  _changed(value) {
    const cfg = { ...this._config, ...value };
    const prevInteg = this._integration();
    if (cfg.integration !== prevInteg) {
      if (cfg.integration === "_none") delete cfg.device_id;
      else {
        delete cfg.prefix;
        const e = Object.values(this._hass.entities || {}).find((x) => x.platform === cfg.integration && x.device_id);
        cfg.device_id = e ? e.device_id : "";
      }
    }
    if (cfg.entities) {
      const clean = Object.fromEntries(Object.entries(cfg.entities).filter(([, v]) => v));
      if (Object.keys(clean).length) cfg.entities = clean; else delete cfg.entities;
    }
    for (const k of ["main_background", "setup_background", "prefix"]) if (cfg[k] === "") delete cfg[k];
    this._config = cfg;
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: cfg }, bubbles: true, composed: true }));
  }
}

if (!customElements.get("deye-inverter-card")) {
  customElements.define("deye-inverter-card", DeyeCard);
  customElements.define("deye-inverter-card-editor", DeyeCardEditor);
  window.customCards = window.customCards || [];
  window.customCards.push({
    type: "deye-inverter-card",
    name: "Deye Inverter Card",
    description: "Replica of the Deye hybrid inverter touchscreen: animated energy flow, charts and settings menus.",
    preview: true,
    documentationURL: "https://github.com/Xusespro/deye-inverter-card",
  });
  console.info(`%c DEYE-INVERTER-CARD %c v${DEYE_CARD_VERSION} `, "background:#1f8a3a;color:#fff;font-weight:700", "background:#1530b8;color:#fff");
}
