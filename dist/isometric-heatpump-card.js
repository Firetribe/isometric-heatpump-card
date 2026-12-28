/**
 * Isometric Heat Pump Card
 * A heat pump's hydraulic scheme as a small isometric scene for Home Assistant.
 *
 * Visual language inspired by the Home Flow Card (https://github.com/flixlix/flixlix-cards, MIT).
 * Icons: Material Design Icons (https://pictogrammers.com, Apache 2.0).
 */
const VERSION = "0.4.0";
const TAG = "isometric-heatpump-card";

/* ------------------------------------------------------------------ entities */

/**
 * What the card reads. `lux` is the Luxtronik key the luxtronik2 integration puts on its entities
 * as the attribute `Luxtronik_Key`; with it an entity is found whatever its entity ID is.
 */
const ENTITIES = {
  power: { domains: ["sensor"], deviceClass: "power" },
  status: { domains: ["sensor"], lux: "calculations.ID_WEB_WP_BZ_akt" },
  outdoor: { domains: ["sensor"], lux: "calculations.ID_WEB_Temperatur_TA" },
  flow: { domains: ["sensor"], lux: "calculations.ID_WEB_Temperatur_TVL" },
  return: { domains: ["sensor"], lux: "calculations.ID_WEB_Temperatur_TRL" },
  buffer: { domains: ["sensor"], lux: "calculations.ID_WEB_Temperatur_TRL_ext" },
  buffer_target: { domains: ["sensor", "number"], lux: "calculations.ID_WEB_Sollwert_TRL_HZ" },
  heating_flow: { domains: ["sensor"] },
  room: { domains: ["sensor"] },
  dhw: { domains: ["sensor"], lux: "calculations.ID_WEB_Temperatur_TBW" },
  dhw_target: { domains: ["number", "sensor"], lux: "parameters.ID_Soll_BWS_akt" },
  compressor: { domains: ["binary_sensor"], lux: "calculations.ID_WEB_VD1out" },
  fan: { domains: ["binary_sensor"], lux: "calculations.ID_WEB_VBOout" },
  defrost: { domains: ["binary_sensor"], lux: "calculations.ID_WEB_AVout" },
  primary_pump: { domains: ["binary_sensor"], lux: "calculations.ID_WEB_ZUPout" },
  heating_pump: { domains: ["binary_sensor"], lux: "calculations.ID_WEB_HUPout" },
  dhw_pump: { domains: ["binary_sensor"], lux: "calculations.ID_WEB_BUPout" },
  heating_rod: { domains: ["binary_sensor"], lux: "calculations.ID_WEB_ZW1out" },
  dhw_rod: { domains: ["binary_sensor", "switch"] },
};

/**
 * Further values, shown beside the scene in a panel view. `key` is the integration's translation
 * key, for sensors that share their Luxtronik key with others.
 */
const DETAILS = {
  efficiency: {
    cop_30d: { key: "cop_30d", digits: 2 },
    scop: { key: "scop", digits: 2 },
    scop_heating: { key: "scop_heating", digits: 2 },
    scop_dhw: { key: "scop_dhw", digits: 2 },
  },
  heat: {
    heat_heating: { lux: "calculations.ID_WEB_WMZ_Heizung", digits: 0 },
    heat_dhw: { lux: "calculations.ID_WEB_WMZ_Brauchwasser", digits: 0 },
  },
  operation: {
    status_time: { lux: "calculations.ID_WEB_HauptMenuStatus_Zeit", duration: true },
    compressor_hours: { lux: "calculations.ID_WEB_Zaehler_BetrZeitVD1", digits: 0 },
    compressor_starts: { lux: "calculations.ID_WEB_Zaehler_BetrZeitImpVD1", digits: 0, unit: "" },
    rod_hours: { lux: "calculations.ID_WEB_Zaehler_BetrZeitZWE1", digits: 0 },
  },
  readings: {
    outdoor_average: { lux: "calculations.ID_WEB_Mitteltemperatur", digits: 1 },
    heat_source: { lux: "calculations.ID_WEB_Temperatur_TWE", digits: 1 },
    hot_gas: { lux: "calculations.ID_WEB_Temperatur_THG", digits: 1 },
    high_pressure: { lux: "calculations.ID_WEB_LIN_HD", digits: 1 },
    low_pressure: { lux: "calculations.ID_WEB_LIN_ND", digits: 1 },
  },
};
const FINDABLE = { ...ENTITIES };
for (const group of Object.values(DETAILS)) {
  for (const [name, wanted] of Object.entries(group)) FINDABLE[name] = { domains: ["sensor"], ...wanted };
}

const TEXT = {
  en: {
    details: {
      efficiency: "Efficiency", cop_30d: "COP, 30 days", scop: "Seasonal COP", scop_heating: "Seasonal COP, heating", scop_dhw: "Seasonal COP, hot water",
      heat: "Heat produced", heat_heating: "Heating", heat_dhw: "Hot water",
      operation: "Operation", status_time: "In this state for", compressor_hours: "Compressor hours", compressor_starts: "Compressor starts", rod_hours: "Heating rod hours",
      readings: "Readings", outdoor_average: "Outdoor, 24 h average", heat_source: "Heat source inlet", hot_gas: "Hot gas", high_pressure: "High pressure", low_pressure: "Low pressure",
    },
    unit: "Heat pump", outdoor: "outdoor", room: "Room", flow: "Flow", return: "Return", buffer: "Buffer tank",
    heating: "Heating circuit", dhw: "Hot water", missing: "Entity not found",
    form: {
      title: "Title", buffer: "Buffer tank connection", animate: "Animate the flow", details: "Further values (true, false or a list)", low_power: "Fewer frames per second (older tablets)", entities: "Entities",
      series: "In series, in the heating return", parallel: "In parallel, as a separator",
      power: "Electrical power", status: "Operating status", outdoor: "Outdoor temperature",
      flow: "Flow temperature", return: "Return temperature", buffer_target: "Buffer / return target",
      buffer_temp: "Buffer / external return temperature", heating_flow: "Heating circuit flow temperature",
      room: "Room temperature", dhw: "Hot water temperature", dhw_target: "Hot water target",
      compressor: "Compressor", fan: "Fan", defrost: "Defrost", primary_pump: "Heat pump's own pump",
      heating_pump: "Heating circuit pump", dhw_pump: "Hot water pump / valve",
      heating_rod: "Heating rod (indoor unit)", dhw_rod: "Heating rod (hot water tank)",
    },
  },
  de: {
    details: {
      efficiency: "Effizienz", cop_30d: "Arbeitszahl 30 Tage", scop: "Jahresarbeitszahl", scop_heating: "JAZ Heizung", scop_dhw: "JAZ Warmwasser",
      heat: "Erzeugte Wärme", heat_heating: "Heizung", heat_dhw: "Warmwasser",
      operation: "Betrieb", status_time: "In diesem Zustand seit", compressor_hours: "Verdichterstunden", compressor_starts: "Verdichterstarts", rod_hours: "Heizstabstunden",
      readings: "Messwerte", outdoor_average: "Außen, Mittel 24 h", heat_source: "Wärmequelle Eingang", hot_gas: "Heißgas", high_pressure: "Hochdruck", low_pressure: "Niederdruck",
    },
    unit: "Wärmepumpe", outdoor: "außen", room: "Raum", flow: "Vorlauf", return: "Rücklauf", buffer: "Pufferspeicher",
    heating: "Heizkreis", dhw: "Warmwasser", missing: "Entität nicht gefunden",
    form: {
      title: "Titel", buffer: "Anbindung des Pufferspeichers", animate: "Durchfluss animieren", details: "Weitere Werte (true, false oder eine Liste)", low_power: "Weniger Bilder pro Sekunde (ältere Tablets)", entities: "Entitäten",
      series: "In Reihe, im Heizungsrücklauf", parallel: "Parallel, als Trennspeicher",
      power: "Elektrische Leistung", status: "Betriebsstatus", outdoor: "Außentemperatur",
      flow: "Vorlauftemperatur", return: "Rücklauftemperatur", buffer_target: "Sollwert Puffer / Rücklauf",
      buffer_temp: "Temperatur Puffer / Rücklauf extern", heating_flow: "Vorlauftemperatur Heizkreis",
      room: "Raumtemperatur", dhw: "Warmwassertemperatur", dhw_target: "Sollwert Warmwasser",
      compressor: "Verdichter", fan: "Ventilator", defrost: "Abtauen", primary_pump: "Pumpe der Wärmepumpe",
      heating_pump: "Heizkreispumpe", dhw_pump: "Warmwasserpumpe / Ventil",
      heating_rod: "Heizstab (Innengerät)", dhw_rod: "Heizstab (Warmwasserspeicher)",
    },
  },
};
const textFor = (hass) => TEXT[(hass?.locale?.language ?? hass?.language ?? "en").slice(0, 2)] ?? TEXT.en;

const ICONS = {
  fan: "M12,11A1,1 0 0,0 11,12A1,1 0 0,0 12,13A1,1 0 0,0 13,12A1,1 0 0,0 12,11M12.5,2C17,2 17.11,5.57 14.75,6.75C13.76,7.24 13.32,8.29 13.13,9.22C13.61,9.42 14.03,9.73 14.35,10.13C18.05,8.13 22.03,8.92 22.03,12.5C22.03,17 18.46,17.1 17.28,14.73C16.78,13.74 15.72,13.3 14.79,13.11C14.59,13.59 14.28,14 13.88,14.34C15.87,18.03 15.08,22 11.5,22C7,22 6.91,18.42 9.27,17.24C10.25,16.75 10.69,15.71 10.89,14.79C10.4,14.59 9.97,14.27 9.65,13.87C5.96,15.85 2,15.07 2,11.5C2,7 5.56,6.89 6.74,9.26C7.24,10.25 8.29,10.68 9.22,10.87C9.41,10.39 9.73,9.97 10.14,9.65C8.15,5.96 8.94,2 12.5,2Z",
  snowflake: "M20.79,13.95L18.46,14.57L16.46,13.44V10.56L18.46,9.43L20.79,10.05L21.31,8.12L19.54,7.65L20,5.88L18.07,5.36L17.45,7.69L15.45,8.82L13,7.38V5.12L14.71,3.41L13.29,2L12,3.29L10.71,2L9.29,3.41L11,5.12V7.38L8.5,8.82L6.5,7.69L5.92,5.36L4,5.88L4.47,7.65L2.7,8.12L3.22,10.05L5.55,9.43L7.55,10.56V13.45L5.55,14.58L3.22,13.96L2.7,15.89L4.47,16.36L4,18.12L5.93,18.64L6.55,16.31L8.55,15.18L11,16.62V18.88L9.29,20.59L10.71,22L12,20.71L13.29,22L14.7,20.59L13,18.88V16.62L15.5,15.17L17.5,16.3L18.12,18.63L20,18.12L19.53,16.35L21.3,15.88L20.79,13.95M9.5,10.56L12,9.11L14.5,10.56V13.44L12,14.89L9.5,13.44V10.56Z",
  flash: "M7,2V13H10V22L17,10H13L17,2H7Z",
  pump: "M2 21V15H3.5C3.18 14.06 3 13.05 3 12C3 7.03 7.03 3 12 3H22V9H20.5C20.82 9.94 21 10.95 21 12C21 16.97 16.97 21 12 21H2M5 12C5 13.28 5.34 14.47 5.94 15.5L9.4 13.5C9.15 13.06 9 12.55 9 12C9 11.35 9.21 10.75 9.56 10.26L6.3 7.93C5.5 9.08 5 10.5 5 12M12 19C14.59 19 16.85 17.59 18.06 15.5L14.6 13.5C14.08 14.4 13.11 15 12 15L11.71 15L11.33 18.97L12 19M12 9C13.21 9 14.26 9.72 14.73 10.76L18.37 9.1C17.27 6.68 14.83 5 12 5V9M12 11C11.45 11 11 11.45 11 12C11 12.55 11.45 13 12 13C12.55 13 13 12.55 13 12C13 11.45 12.55 11 12 11Z",
};

/* ------------------------------------------------------------------ geometry */

// House space as in the Home Flow Card: x to the lower right, y to the lower left, z up.
const COS_30 = Math.cos(Math.PI / 6);
const UNIT = 10;
const r2 = (n) => Math.round(n * 100) / 100;
const project = ([x, y, z]) => [(x - y) * COS_30 * UNIT, (x + y) * 0.5 * UNIT - z * UNIT];
const pt = (p) => project(p).map(r2).join(" ");

const toward = (a, b, d) => {
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  return [a[0] + ((b[0] - a[0]) * d) / length, a[1] + ((b[1] - a[1]) * d) / length];
};

/** An SVG path through 3D points, its bends rounded on screen. */
const pipe = (points, radius = 3.5) => {
  const s = points.map(project);
  let d = `M${s[0].map(r2).join(" ")}`;
  for (let i = 1; i < s.length - 1; i += 1) {
    const [a, b, c] = [s[i - 1], s[i], s[i + 1]];
    const reach = Math.min(radius, Math.hypot(b[0] - a[0], b[1] - a[1]) / 2, Math.hypot(c[0] - b[0], c[1] - b[1]) / 2);
    d += `L${toward(b, a, reach).map(r2).join(" ")}Q${b.map(r2).join(" ")} ${toward(b, c, reach).map(r2).join(" ")}`;
  }
  return `${d}L${s[s.length - 1].map(r2).join(" ")}`;
};

/**
 * What the scene has drawn so far, in order: outlines that hide what lies behind them, and pipes.
 * The pulses move in a layer of their own above the scene, so they leave out what is hidden.
 */
let drawn = [];

const face = (fill, ...points) => {
  drawn.push({ outline: points.map(project) });
  return `<polygon points="${points.map(pt).join(" ")}" style="fill:${fill.startsWith("url") ? fill : `var(--hp-${fill})`};stroke:${fill.startsWith("url") ? "none" : `var(--hp-${fill})`}" stroke-width="0.4" stroke-linejoin="round"/>`;
};

const box = ([x, y, z], [w, d, h], fills = ["box-top", "box-front", "box-side"]) =>
  face(fills[2], [x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]) +
  face(fills[1], [x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]) +
  face(fills[0], [x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]);

/** An upright cylinder; a circle on the floor projects to an ellipse with level axes. */
const cylinder = ([x, y, z], radius, height) => {
  const rx = r2(radius * Math.SQRT2 * COS_30 * UNIT);
  const ry = r2(radius * Math.SQRT2 * 0.5 * UNIT);
  const [cx, bottom] = project([x, y, z]).map(r2);
  const top = r2(bottom - height * UNIT);
  const arc = (y0, from) => Array.from({ length: 13 }, (_, i) => {
    const a = from + (i / 12) * Math.PI;
    return [cx + Math.cos(a) * rx, y0 + Math.sin(a) * ry];
  });
  drawn.push({ outline: [...arc(bottom, 0), ...arc(top, Math.PI)] });
  return `<path d="M${cx - rx} ${top}V${bottom}A${rx} ${ry} 0 0 0 ${cx + rx} ${bottom}V${top}Z" fill="url(#hp-tank)"/>
    <ellipse cx="${cx}" cy="${top}" rx="${rx}" ry="${ry}" style="fill:var(--hp-box-top)"/>
    <ellipse cx="${cx}" cy="${top}" rx="${r2(rx * 0.86)}" ry="${r2(ry * 0.86)}" style="fill:none;stroke:var(--hp-box-side)" stroke-width="0.8"/>`;
};

/** Icon on a face that looks along y ("front") or along x ("side"). */
const icon = (path, at, size, side = "front", cls = "") => {
  const [e, f] = project(at).map(r2);
  const along = side === "front" ? COS_30 * UNIT : -COS_30 * UNIT;
  return `<g transform="matrix(${r2(along)},${0.5 * UNIT},0,${UNIT},${e},${f})"><g class="${cls}"><path d="${path}" transform="scale(${size / 24}) translate(-12 -12)"/></g></g>`;
};

/* --------------------------------------------------------------------- scene */

const ROOM = { x: 16, y: 6, wall: 6.4 };
const UNIT_BOX = { x: -6.4, y: 4.5, z: 0.5, w: 3.4, d: 1.3, h: 2.6 };
const INDOOR = { x: 1.7, z: 1.9, w: 2.9, d: 1.1, h: 3.4 };
const VALVE = { x: 5.9, z: 4.2, s: 0.8 };
const BUFFER = { x: 7.6, y: 1.7, r: 1.05, h: 2.7 };
const DHW = { x: 13.1, y: 2.1, r: 1.45, h: 5 };
const FLOOR = { x0: 1.4, x1: 11.2, y0: 6, y1: 12 };
const G = 0.08; // pipes lie just off the wall or the floor
const TEE = [5.4, 3.7, G];
const COIL = { top: 4.2, bottom: 0.8, turns: 4 };

const underfloor = () => {
  const points = [];
  const columns = 8;
  for (let i = 0; i < columns; i += 1) {
    const x = 10.4 - i * 1.15;
    points.push([x, i % 2 ? 11.6 : 7.9, G], [x, i % 2 ? 7.9 : 11.6, G]);
  }
  return points;
};
const LOOP = underfloor();
const LOOP_END = LOOP[LOOP.length - 1];

const coil = () => {
  const steps = COIL.turns * 28;
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    // starts and ends at the tank's left, where the pipes come in
    const angle = Math.PI * 0.75 - t * Math.PI * 2 * COIL.turns;
    const p = project([
      DHW.x + Math.cos(angle) * DHW.r * 0.74,
      DHW.y + Math.sin(angle) * DHW.r * 0.74,
      COIL.top - (COIL.top - COIL.bottom) * t,
    ]);
    return `${i ? "L" : "M"}${p.map(r2).join(" ")}`;
  }).join("");
};

/**
 * The pipes, each in the direction its water flows. `on` names the flow that moves it, `heat`
 * whether it carries flow ("hot") or return ("cold") water, or cools along the way.
 */
const pipes = (bufferMode) => {
  const vx = VALVE.x + VALVE.s / 2;
  const by = BUFFER.y;
  const floorIn = [10.4, 7.9, G];
  const list = {
    outSupply: { on: "primary", heat: "hot", d: pipe([[-3, 5.3, 1.9], [-0.4, 5.3, 1.9]]) },
    outReturn: { on: "primary", heat: "cold", d: pipe([[-0.4, 5.3, 1.1], [-3, 5.3, 1.1]]) },
    supplyIn: { on: "primary", heat: "hot", d: pipe([[G, 5.3, 1.9], [G, 5.3, 4.4], [G, 0.5, 4.4], [INDOOR.x, 0.5, 4.4]]) },
    toValve: { on: "primary", heat: "hot", d: pipe([[INDOOR.x + INDOOR.w, 0.3, 4.6], [VALVE.x, 0.3, 4.6]]) },
    toDhw: { on: "dhw", heat: "hot", d: pipe([[VALVE.x + VALVE.s, 0.3, 4.6], [10.6, 0.3, 4.6], [10.6, DHW.y, 4.2], [DHW.x - DHW.r * 0.9, DHW.y, 4.2]]) },
    coil: { on: "dhw", heat: "coil", d: coil() },
    fromDhw: { on: "dhw", heat: "cold", d: pipe([[DHW.x - DHW.r * 0.7, DHW.y + DHW.r * 0.7, 0.8], [11.2, 3.7, 0.8], [11.2, 3.7, G], TEE]) },
    toUnit: { on: "primary", heat: "cold", d: pipe([TEE, [1.3, 3.7, G], [1.3, 5.3, G], [G, 5.3, G], [G, 5.3, 1.1]]) },
    loop: { on: "circuit", heat: "loop", d: pipe(LOOP, 4) },
  };
  if (bufferMode === "parallel") {
    Object.assign(list, {
      toHeating: { on: "charge", heat: "hot", d: pipe([[vx, 0.3, VALVE.z], [vx, 0.3, 3.4], [vx + 0.5, by, 3.4], [BUFFER.x - 0.5, by, 3.4], [BUFFER.x - 0.5, by, BUFFER.h]]) },
      toLoop: { on: "circuit", heat: "hot", d: pipe([[BUFFER.x + 0.5, by, BUFFER.h], [BUFFER.x + 0.5, by, 3.4], [10.4, by, 3.4], [10.4, by, G], floorIn]) },
      toBuffer: { on: "circuit", heat: "cold", d: pipe([LOOP_END, [LOOP_END[0], 7, G], [8.6, 7, G], [8.6, by + 0.6, G]]) },
      fromBuffer: { on: "charge", heat: "cold", d: pipe([[BUFFER.x - 0.6, by + 0.8, G], [BUFFER.x - 0.6, 3.7, G], TEE]) },
    });
  } else {
    Object.assign(list, {
      toLoop: { on: "circuit", heat: "hot", d: pipe([[vx, 0.3, VALVE.z], [vx, 0.3, 3.5], [10.4, 0.3, 3.5], [10.4, 0.3, G], floorIn]) },
      toBuffer: { on: "circuit", heat: "cold", d: pipe([LOOP_END, [LOOP_END[0], 7, G], [9.4, 7, G], [9.4, by, G], [9.4, by, 3.3], [BUFFER.x + 0.5, by, 3.3], [BUFFER.x + 0.5, by, BUFFER.h]]) },
      fromBuffer: { on: "circuit", heat: "cold", d: pipe([[BUFFER.x - 0.5, by, BUFFER.h], [BUFFER.x - 0.5, by, 3.3], [5.4, by, 3.3], [5.4, by, G], TEE]) },
    });
  }
  return list;
};

const pipeSvg = (name, { on, heat, d }) => {
  drawn.push({ on, heat, d });
  return `<g class="pipe ${heat}" data-on="${on}" data-pipe="${name}"><path class="track" d="${d}"/><path class="flow" d="${d}"/></g>`;
};

const inside = ([x, y], outline) => {
  let hit = false;
  for (let i = 0, j = outline.length - 1; i < outline.length; j = i, i += 1) {
    const [[xi, yi], [xj, yj]] = [outline[i], outline[j]];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit;
  }
  return hit;
};

/** The corners of a path made of M, L and Q, its curves as short lines. */
const flatten = (d) => {
  const points = [];
  for (const [, command, numbers] of d.matchAll(/([MLQ])([^MLQ]*)/g)) {
    const n = numbers.trim().split(/\s+/).map(Number);
    if (command !== "Q") {
      points.push(n);
      continue;
    }
    const [x0, y0] = points[points.length - 1];
    for (let i = 1; i <= 6; i += 1) {
      const t = i / 6;
      const mix = (a, b, c) => (1 - t) ** 2 * a + 2 * t * (1 - t) * b + t * t * c;
      points.push([mix(x0, n[0], n[2]), mix(y0, n[1], n[3])]);
    }
  }
  return points;
};

const PULSE = 70; // length of one dash and its gap
const CAP = 1; // the round end of a pulse, kept clear of the edge that hides it

/** The stretches of a pipe that no outline hides, each with its distance from the pipe's start. */
const visibleRuns = (d, outlines) => {
  const points = flatten(d);
  const near = (p) => outlines.some((o) => inside(p, o));
  const runs = [];
  let run;
  let length = 0;
  for (let i = 1; i < points.length; i += 1) {
    const [a, b] = [points[i - 1], points[i]];
    const size = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const steps = Math.max(1, Math.ceil(size / 0.5));
    for (let k = i === 1 ? 0 : 1; k <= steps; k += 1) {
      const t = k / steps;
      const p = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
      if (near(p)) {
        if (run) run.cut = true;
        run = undefined;
        continue;
      }
      if (!run) runs.push((run = { from: length + size * t, begins: length + size * t > 0, points: [] }));
      // only the corners and the ends matter, not every step between them
      if (run.points.length > 1 && !run.corner) run.points.pop();
      run.points.push(p);
      run.corner = k === steps;
    }
    length += size;
  }
  const trim = (list) => {
    let left = CAP;
    while (list.length > 1) {
      const [a, b] = list;
      const size = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (size > left) {
        list[0] = toward(a, b, left);
        return list;
      }
      left -= size;
      list.shift();
    }
    return [];
  };
  return runs
    .map(({ from, begins, cut, points: list }) => {
      let kept = begins ? trim([...list]) : list;
      if (cut) kept = trim([...kept].reverse()).reverse();
      return { from: begins ? from + CAP : from, points: kept };
    })
    .filter((one) => one.points.length > 1);
};

/** The moving layer: nothing but the pulses, so that a frame costs no more than drawing them. */
const pulsesSvg = () =>
  drawn
    .map(({ on, heat, d }, i) => {
      if (!d) return "";
      const outlines = drawn.slice(i + 1).flatMap(({ outline }) => (outline ? [outline] : []));
      const paths = visibleRuns(d, outlines)
        .map(({ from, points }) => `<path class="pulse" style="--from:${r2(from % PULSE)}px" d="M${points.map((p) => p.map(r2).join(" ")).join("L")}"/>`)
        .join("");
      return `<g class="pipe ${heat}" data-on="${on}">${paths}</g>`;
    })
    .join("");

const gradientStops = (from, to) =>
  `<stop offset="0" style="stop-color:var(--hp-${from})"/><stop offset="1" style="stop-color:var(--hp-${to})"/>`;

const DEFS = () => {
  const [, coilTop] = project([DHW.x, DHW.y, COIL.top]);
  const [, coilBottom] = project([DHW.x, DHW.y, COIL.bottom]);
  const [lx0, ly0] = project([10.4, 9.7, 0]);
  const [lx1, ly1] = project([LOOP_END[0], 9.7, 0]);
  return `<defs>
    <linearGradient id="hp-tank">${`<stop offset="0" style="stop-color:var(--hp-box-front)"/><stop offset="0.35" style="stop-color:var(--hp-box-top)"/><stop offset="1" style="stop-color:var(--hp-tank-shade)"/>`}</linearGradient>
    <linearGradient id="hp-wall-back" x1="0" y1="0" x2="0" y2="1">${gradientStops("wall-top", "wall")}</linearGradient>
    <linearGradient id="hp-wall-left" x1="0" y1="0" x2="0" y2="1">${gradientStops("gable-top", "gable")}</linearGradient>
    <linearGradient id="hp-coil" gradientUnits="userSpaceOnUse" x1="0" y1="${r2(coilTop)}" x2="0" y2="${r2(coilBottom)}">${gradientStops("hot-now", "cold-now")}</linearGradient>
    <linearGradient id="hp-loop" gradientUnits="userSpaceOnUse" x1="${r2(lx0)}" y1="${r2(ly0)}" x2="${r2(lx1)}" y2="${r2(ly1)}">${gradientStops("hot-now", "cold-now")}</linearGradient>
    <radialGradient id="hp-ground"><stop offset="0" style="stop-color:var(--hp-ground)"/><stop offset="0.7" style="stop-color:var(--hp-ground);stop-opacity:0.6"/><stop offset="1" style="stop-color:var(--hp-ground);stop-opacity:0"/></radialGradient>
    <filter id="hp-blur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7"/></filter>
    <filter id="hp-soft" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="2.2"/></filter>
  </defs>`;
};

const shadow = (points, filter = "hp-soft", opacity = 0.7) =>
  `<polygon points="${points.map(pt).join(" ")}" style="fill:var(--hp-shadow)" filter="url(#${filter})" opacity="${opacity}"/>`;

const FAN_SIZE = 1.75;
const FAN_AT = [UNIT_BOX.x + UNIT_BOX.w * 0.4, UNIT_BOX.y + UNIT_BOX.d + 0.01, UNIT_BOX.z + UNIT_BOX.h / 2];

const sceneSvg = (bufferMode) => {
  drawn = [];
  const p = pipes(bufferMode);
  const draw = (...names) => names.filter((n) => p[n]).map((n) => pipeSvg(n, p[n])).join("");
  const { x, y, wall } = ROOM;
  const u = UNIT_BOX;
  const grille = Array.from({ length: 32 }, (_, i) => {
    const a = (i / 32) * Math.PI * 2;
    return [FAN_AT[0] + Math.cos(a) * 1.02, FAN_AT[1], FAN_AT[2] + Math.sin(a) * 1.02];
  });
  const slats = Array.from({ length: 6 }, (_, i) => {
    const z = u.z + 0.5 + i * 0.32;
    return `M${pt([u.x + u.w * 0.78, u.y + u.d, z])}L${pt([u.x + u.w * 0.95, u.y + u.d, z])}`;
  }).join("");
  const i = INDOOR;
  const v = VALVE;
  const vf = (dx, dz) => pt([v.x + v.s / 2 + dx, 0.71, v.z + v.s / 2 + dz]);
  const [gx, gy] = project([5, 6, 0]);
  return `${DEFS()}
    <ellipse cx="${r2(gx)}" cy="${r2(gy + 12)}" rx="235" ry="135" fill="url(#hp-ground)"/>
    ${shadow([[0, 0, 0], [x + 2.5, 0, 0], [x + 2.5, y + 1, 0], [FLOOR.x1 + 2, y + 1, 0], [FLOOR.x1 + 2, FLOOR.y1 + 0.6, 0], [FLOOR.x0, FLOOR.y1 + 0.6, 0], [0, y, 0]], "hp-blur", 0.5)}

    <g class="node" data-node="unit">
      ${shadow([[u.x, u.y, 0], [u.x + u.w + 0.8, u.y, 0], [u.x + u.w + 0.8, u.y + u.d + 0.3, 0], [u.x, u.y + u.d + 0.3, 0]])}
      ${box([u.x + 0.3, u.y + 0.2, 0], [0.3, u.d - 0.4, u.z], ["box-side", "foot", "foot"])}
      ${box([u.x + u.w - 0.6, u.y + 0.2, 0], [0.3, u.d - 0.4, u.z], ["box-side", "foot", "foot"])}
      ${box([u.x, u.y, u.z], [u.w, u.d, u.h])}
      ${face("grille", ...grille)}
      <g class="frost">${icon(ICONS.snowflake, FAN_AT, 1.5)}</g>
      <path d="${slats}" style="stroke:var(--hp-grille)" stroke-width="1" stroke-linecap="round"/>
    </g>
    ${draw("outSupply", "outReturn")}

    ${box([0, 0, -0.35], [x, y, 0.35], ["floor", "slab-front", "slab-side"])}
    ${face("url(#hp-wall-left)", [0, 0, 0], [0, y, 0], [0, y, wall], [0, 0, wall])}
    ${face("url(#hp-wall-back)", [0, 0, 0], [x, 0, 0], [x, 0, wall], [0, 0, wall])}
    ${face("wall-cut", [-0.4, -0.4, wall], [x, -0.4, wall], [x, 0, wall], [0, 0, wall], [0, y, wall], [-0.4, y, wall])}
    ${face("gable", [-0.4, y, -0.35], [0, y, -0.35], [0, y, wall], [-0.4, y, wall])}
    ${face("gable", [x, -0.4, -0.35], [x, 0, -0.35], [x, 0, wall], [x, -0.4, wall])}
    ${box([FLOOR.x0, FLOOR.y0, -0.35], [FLOOR.x1 - FLOOR.x0, FLOOR.y1 - FLOOR.y0, 0.35], ["living", "slab-front", "slab-side"])}

    ${draw("supplyIn")}
    ${bufferMode === "parallel" ? draw("toValve", "toDhw") : draw("toValve", "toLoop", "toDhw")}

    <g class="node" data-node="indoor">
      ${box([i.x, 0, i.z], [i.w, i.d, i.h])}
      ${face("box-side", [i.x + i.w * 0.68, i.d + 0.01, i.z + 0.1], [i.x + i.w * 0.7, i.d + 0.01, i.z + 0.1], [i.x + i.w * 0.7, i.d + 0.01, i.z + i.h - 0.1], [i.x + i.w * 0.68, i.d + 0.01, i.z + i.h - 0.1])}
      ${face("display", [i.x + i.w * 0.76, i.d + 0.01, i.z + 2.5], [i.x + i.w * 0.94, i.d + 0.01, i.z + 2.5], [i.x + i.w * 0.94, i.d + 0.01, i.z + 2.85], [i.x + i.w * 0.76, i.d + 0.01, i.z + 2.85])}
      <g class="icon pump">${icon(ICONS.pump, [i.x + i.w * 0.34, i.d + 0.02, i.z + 1], 1.05)}</g>
      <g class="icon rod" data-rod="heating_rod">${icon(ICONS.flash, [i.x + i.w * 0.34, i.d + 0.02, i.z + 2.35], 1.05)}</g>
    </g>
    <g class="node valve">
      ${box([v.x, 0, v.z], [v.s, 0.7, v.s])}
      <path class="way" d="M${vf(-0.25, 0)}L${vf(0, 0)}"/>
      <path class="way to-dhw" d="M${vf(0, 0)}L${vf(0.27, 0)}"/>
      <path class="way to-heating" d="M${vf(0, 0)}L${vf(0, -0.27)}"/>
    </g>

    ${draw("fromDhw", "toUnit")}
    ${bufferMode === "parallel" ? draw("fromBuffer") : ""}
    <g class="node" data-node="buffer">
      ${shadow([[BUFFER.x - 1, BUFFER.y - 0.6, 0], [BUFFER.x + 1.9, BUFFER.y - 0.6, 0], [BUFFER.x + 1.9, BUFFER.y + 1.1, 0], [BUFFER.x - 1, BUFFER.y + 1.2, 0]])}
      ${cylinder([BUFFER.x, BUFFER.y, 0], BUFFER.r, BUFFER.h)}
    </g>
    ${bufferMode === "parallel" ? draw("toHeating", "toLoop", "toBuffer") : draw("fromBuffer", "toBuffer")}
    <circle class="tee" cx="${project(TEE)[0].toFixed(2)}" cy="${project(TEE)[1].toFixed(2)}" r="1.7"/>

    <g class="node" data-node="dhw">
      ${shadow([[DHW.x - 1.4, DHW.y - 1, 0], [DHW.x + 2.4, DHW.y - 1, 0], [DHW.x + 2.4, DHW.y + 1.4, 0], [DHW.x - 1.4, DHW.y + 1.7, 0]])}
      ${cylinder([DHW.x, DHW.y, 0], DHW.r, DHW.h)}
      ${draw("coil")}
      <g class="icon rod" data-rod="dhw_rod">${icon(ICONS.flash, [DHW.x + 0.9, DHW.y + 1.35, 0.55], 0.9)}</g>
    </g>
    <g class="node" data-node="heating">${draw("loop")}</g>`;
};

/** Where each label points, how far its leader goes (up is negative), and which way it hangs. */
const LABELS = {
  unit: { at: [UNIT_BOX.x + 1.7, UNIT_BOX.y + 0.7, UNIT_BOX.z + UNIT_BOX.h], to: -24 },
  flow: { at: [INDOOR.x + 1.6, 0.5, INDOOR.z + INDOOR.h], to: -30 },
  dhw: { at: [DHW.x, DHW.y, DHW.h], to: -44 },
  return: { at: [-2.6, 5.3, 1.1], to: 20, left: true },
  buffer: { at: [BUFFER.x + 0.55, BUFFER.y + 0.9, 1.1], to: 60 },
  heating: { at: [4.65, 11.6, G], to: 27 },
};
const VIEW = { x: -132, y: -112, width: 282, height: 264 };
const VIEW_BOX = `${VIEW.x} ${VIEW.y} ${VIEW.width} ${VIEW.height}`;
const percent = (x, y) => `left:${((x - VIEW.x) / VIEW.width) * 100}%;top:${((y - VIEW.y) / VIEW.height) * 100}%`;

/** The fan as an element of its own: the browser can turn it without drawing it again. */
const fanHtml = () =>
  `<div class="rotor" style="${percent(...project(FAN_AT))};width:${((FAN_SIZE * UNIT) / VIEW.width) * 100}%"><svg class="fan" viewBox="0 0 24 24"><path d="${ICONS.fan}"/></svg></div>`;

/* --------------------------------------------------------------------- state */

const RUNNING = new Set(["heating", "hot_water", "defrost", "cooling", "swimming_pool_solar"]);
const usable = (stateObj) => stateObj && stateObj.state !== "unavailable" && stateObj.state !== "unknown";

/**
 * Which water moves, from the pumps where the heat pump reports them and its status otherwise.
 * In series the valve sends the water either to the hot water tank or round the heating circuit.
 * A parallel buffer separates the two sides, so the heating circuit runs on by itself.
 */
const flowsOf = (read, bufferMode) => {
  const is = (key) => {
    const s = read(key);
    return usable(s) ? s.state === "on" : undefined;
  };
  const status = usable(read("status")) ? read("status").state : undefined;
  const running = is("compressor") ?? RUNNING.has(status);
  const dhw = is("dhw_pump") ?? status === "hot_water";
  const defrost = (is("defrost") ?? false) || status === "defrost";
  const reversed = defrost || status === "cooling";
  const own = is("primary_pump") ?? running;
  const heatingPump = is("heating_pump") ?? (running && !dhw);
  const parallel = bufferMode === "parallel";
  const primary = parallel ? own || dhw : own || dhw || heatingPump;
  return {
    primary,
    dhw,
    charge: primary && !dhw,
    circuit: parallel ? heatingPump : primary && !dhw,
    fan: is("fan") ?? (running && !defrost),
    running,
    defrost,
    reversed,
  };
};

/* ---------------------------------------------------------------------- card */

const STYLE = `
  :host {
    display: block;
    --hp-hot: var(--hp-color-flow, #e8743b);
    --hp-cold: var(--hp-color-return, #4a90d9);
    --hp-surface: color-mix(in srgb, var(--primary-text-color, #212121) 7%, var(--card-background-color, #fff));
    --hp-wall-top: var(--hp-surface);
    --hp-wall: color-mix(in srgb, #000 3%, var(--hp-surface));
    --hp-gable-top: color-mix(in srgb, #000 5%, var(--hp-surface));
    --hp-gable: color-mix(in srgb, #000 9%, var(--hp-surface));
    --hp-wall-cut: color-mix(in srgb, #fff 45%, var(--hp-surface));
    --hp-floor: color-mix(in srgb, #000 6%, var(--hp-surface));
    --hp-living: color-mix(in srgb, #fff 35%, var(--hp-surface));
    --hp-slab-front: color-mix(in srgb, #000 11%, var(--hp-surface));
    --hp-slab-side: color-mix(in srgb, #000 16%, var(--hp-surface));
    --hp-box-top: color-mix(in srgb, #fff 75%, var(--hp-surface));
    --hp-box-front: color-mix(in srgb, #fff 45%, var(--hp-surface));
    --hp-box-side: color-mix(in srgb, #000 6%, var(--hp-surface));
    --hp-tank-shade: color-mix(in srgb, #000 10%, var(--hp-surface));
    --hp-foot: color-mix(in srgb, #000 22%, var(--hp-surface));
    --hp-grille: color-mix(in srgb, #000 10%, var(--hp-surface));
    --hp-display: color-mix(in srgb, #000 24%, var(--hp-surface));
    --hp-icon: var(--secondary-text-color, #8a8e96);
    --hp-track: color-mix(in srgb, var(--primary-text-color, #212121) 24%, var(--hp-surface));
    --hp-ground: var(--hp-surface);
    --hp-shadow: rgba(60, 65, 80, 0.22);
    --hp-leader: var(--secondary-text-color, #727272);
  }
  :host([dark]) {
    --hp-surface: color-mix(in srgb, var(--primary-text-color, #e1e1e1) 16%, var(--card-background-color, #1c1c1c));
    --hp-box-top: color-mix(in srgb, #fff 26%, var(--hp-surface));
    --hp-box-front: color-mix(in srgb, #fff 14%, var(--hp-surface));
    --hp-wall-cut: color-mix(in srgb, #fff 16%, var(--hp-surface));
    --hp-living: color-mix(in srgb, #fff 7%, var(--hp-surface));
    --hp-ground: color-mix(in srgb, var(--primary-text-color, #e1e1e1) 6%, var(--card-background-color, #1c1c1c));
    --hp-shadow: rgba(0, 0, 0, 0.5);
  }
  ha-card { overflow: hidden; }
  .content { padding: 12px 16px 16px; }
  .details { position: relative; z-index: 1; columns: 220px; column-gap: 32px; margin-top: 16px; }
  .details:empty { display: none; }
  .group { break-inside: avoid; padding-bottom: 16px; }
  .group:last-child { padding-bottom: 0; }
  .group h3 { margin: 0 0 4px; font-size: 14px; font-weight: 500; line-height: 20px; color: var(--secondary-text-color); }
  .row { display: flex; justify-content: space-between; gap: 12px; padding: 5px 0; line-height: 20px; cursor: pointer; color: var(--primary-text-color); }
  .row + .row { border-top: 1px solid var(--divider-color, rgba(128, 128, 128, 0.25)); }
  .row span:first-child { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .row span:last-child { flex: none; font-weight: 600; font-variant-numeric: tabular-nums; }
  .row:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; border-radius: 4px; }
  /* alone in a panel view: as large as the screen allows, the values beside the scene or below it */
  @media (min-width: 601px) {
    :host([panel]) ha-card {
      box-sizing: border-box; display: flex; flex-direction: column; container: hp-card / size;
      height: calc(100vh - var(--hp-top, 56px) - var(--safe-area-inset-bottom, 0px));
      height: calc(100dvh - var(--hp-top, 56px) - var(--safe-area-inset-bottom, 0px));
    }
    :host([panel]) .content { flex: 1; min-height: 0; box-sizing: border-box; display: flex; gap: 24px; padding: 16px 24px; }
    :host([panel]) .scene { flex: 1; min-width: 0; min-height: 0; container-type: size; display: grid; place-items: center; }
    :host([panel]) .stage { width: min(100cqw, 100cqh * ${VIEW.width / VIEW.height}); }
    :host([panel]) .details {
      flex: 0 0 clamp(230px, 27%, 380px); margin: 0; overflow-y: auto; columns: auto; display: flex; flex-direction: column; justify-content: safe center;
    }
    @container hp-card (max-aspect-ratio: 1/1) {
      :host([panel]) .content { flex-direction: column; }
      :host([panel]) .details { flex: 0 1 auto; max-height: 42%; display: block; columns: 260px; }
    }
  }
  .stage { position: relative; --hp-hot-now: var(--hp-hot); --hp-cold-now: var(--hp-cold); }
  /* defrosting and cooling: the water leaves the heat pump colder than it comes back */
  .stage.reversed { --hp-hot-now: var(--hp-cold); --hp-cold-now: var(--hp-hot); }
  .layer { position: absolute; inset: 0; pointer-events: none; }
  .moving { will-change: transform; }
  .rotor { position: absolute; aspect-ratio: 1; transform: translate(-50%, -50%) matrix(${r2(COS_30)}, 0.5, 0, 1, 0, 0); }
  svg { display: block; width: 100%; height: auto; overflow: visible; }
  .track, .flow, .pulse { fill: none; stroke-linecap: round; stroke-linejoin: round; }
  .track { stroke: var(--hp-track); stroke-width: calc(var(--wire, 1) * 1.1px); }
  .hot { --c: var(--hp-hot-now); }
  .cold { --c: var(--hp-cold-now); }
  .coil { --c: url(#hp-coil); }
  .loop { --c: url(#hp-loop); }
  .flow { stroke: var(--c); stroke-width: calc(var(--wire, 1) * 1.5px); opacity: 0; transition: opacity 0.6s ease; }
  .pulse {
    stroke: var(--c); stroke-width: calc(var(--wire, 1) * 2.1px); stroke-dasharray: 22 48; stroke-dashoffset: var(--from); opacity: 0;
    transition: opacity 0.6s ease;
  }
  .pipe.on .flow { opacity: 0.45; }
  .pipe.on .pulse { opacity: 1; animation: pulse 3.2s linear infinite; }
  .idle .pipe.on .pulse { stroke-dasharray: 9 61; animation-duration: 6.5s; }
  /* about 12 frames a second; between them the browser has nothing to draw */
  .low .pipe.on .pulse { animation-timing-function: steps(38); }
  .low.idle .pipe.on .pulse { animation-timing-function: steps(52); }
  .still .pulse { display: none; }
  .still .pipe.on .flow { opacity: 1; }
  @keyframes pulse { to { stroke-dashoffset: calc(var(--from) - ${PULSE}px); } }
  .tee { fill: var(--hp-track); transition: fill 0.6s ease; }
  .primary .tee { fill: var(--hp-cold-now); }
  .icon { fill: var(--hp-icon); transition: fill 0.6s ease; }
  .primary .pump { fill: var(--primary-text-color); }
  .rod { opacity: 0.45; transition: fill 0.6s ease, opacity 0.6s ease; }
  .rod.on { opacity: 1; fill: var(--warning-color, #ffa600); }
  .rod[data-rod="dhw_rod"]:not(.on) { opacity: 0; }
  .frost { fill: var(--hp-cold); opacity: 0; transition: opacity 0.6s ease; }
  .defrost .frost { opacity: 1; }
  .defrost .fan { opacity: 0; }
  .fan { fill: var(--hp-icon); animation: spin 1.1s linear infinite paused; will-change: transform; }
  .low .fan { animation-timing-function: steps(13); }
  .spinning .fan { animation-play-state: running; }
  .still .fan { animation: none; }
  @keyframes spin { to { transform: rotate(360deg); } }
  .way { stroke: var(--hp-track); stroke-width: 1.8; stroke-linecap: round; transition: stroke 0.6s ease; }
  .primary .way:not(.to-dhw):not(.to-heating), .dhw .way.to-dhw, .charge .way.to-heating { stroke: var(--hp-hot-now); }
  .leader path { stroke: var(--hp-leader); stroke-width: 0.8; }
  .leader circle { fill: var(--hp-leader); }
  .node[role], .label { cursor: pointer; }
  .labels { position: absolute; inset: 0; pointer-events: none; }
  .label {
    position: absolute; white-space: nowrap; line-height: 1.05; color: var(--primary-text-color);
    pointer-events: auto; --gap: calc(var(--u, 1px) * 4);
    transform: translate(calc(var(--u, 1px) * -9), calc(-100% - var(--gap)));
  }
  .label.down { transform: translate(calc(var(--u, 1px) * -9), var(--gap)); }
  .label.down.left { transform: translate(calc(-100% - var(--u, 1px) * 3), 0); }
  .label:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; border-radius: 4px; }
  .value { font-size: calc(var(--u, 1px) * 16); font-weight: 700; letter-spacing: -0.02em; line-height: 1; font-variant-numeric: tabular-nums; }
  .suffix { font-size: 0.58em; margin-left: 0.18em; letter-spacing: 0; }
  .status, .name { font-size: calc(var(--u, 1px) * 9); font-weight: 500; color: var(--secondary-text-color); }
  .status { white-space: pre-line; line-height: 1.2; margin: calc(var(--u, 1px) * 1.5) 0; color: var(--primary-text-color); }
  .status:empty, .value:empty { display: none; }
  .missing { color: var(--error-color, #db4437); }
  @media (prefers-reduced-motion: reduce) {
    .pulse { display: none; }
    .pipe.on .flow { opacity: 1; }
    .fan { animation: none; }
  }
`;

const escapeHtml = (text) =>
  String(text).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

class IsometricHeatpumpCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._found = {};
  }

  setConfig(config) {
    const mode = config.buffer ?? "parallel";
    if (!["series", "parallel"].includes(mode)) {
      throw new Error(`buffer: "${mode}" is not one of series, parallel`);
    }
    const unknown = Object.keys(config.entities ?? {}).filter((key) => !(key in ENTITIES));
    if (unknown.length) {
      throw new Error(`Unknown entities: ${unknown.join(", ")}. Known: ${Object.keys(ENTITIES).join(", ")}`);
    }
    if (![undefined, null, true, false].includes(config.details) && !Array.isArray(config.details)) {
      throw new Error("details: must be true, false or a list");
    }
    this._config = { ...config, buffer: mode, entities: config.entities ?? {} };
    this._found = {};
    this._searched = 0;
    this._built = false;
    if (this._hass) this.hass = this._hass;
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._config || !hass) return;
    this._discover();
    if (!this._built) this._build();
    this._update();
  }

  /** Set by Home Assistant: "panel" when the card is alone in a panel view. */
  set layout(layout) {
    this._layout = layout;
    this.toggleAttribute("panel", layout === "panel");
    if (this._built) {
      this._place();
      this._update();
    }
  }

  get layout() {
    return this._layout;
  }

  /** Finds the Luxtronik entities that the config leaves out, once they are there. */
  _discover() {
    const missing = Object.entries(FINDABLE).filter(
      ([key, { lux, key: translation }]) => (lux || translation) && !(key in this._config.entities) && !this._hass.states[this._found[key]]
    );
    // while Home Assistant starts, entities get their key later: look again, but not on every update
    if (!missing.length || Date.now() - (this._searched ?? 0) < 10000) return;
    this._searched = Date.now();
    for (const [key] of missing) delete this._found[key];
    for (const stateObj of Object.values(this._hass.states)) {
      const lux = stateObj.attributes?.Luxtronik_Key;
      if (typeof lux !== "string") continue;
      const domain = stateObj.entity_id.split(".")[0];
      const name = lux.split(" ").pop();
      const translation = this._hass.entities?.[stateObj.entity_id]?.translation_key;
      for (const [key, wanted] of missing) {
        const same = wanted.key ? wanted.key === translation : wanted.lux === name;
        if (same && wanted.domains.includes(domain)) this._found[key] ??= stateObj.entity_id;
      }
    }
  }

  _id(key) {
    const configured = this._config.entities[key];
    return key in this._config.entities ? configured || undefined : this._found[key];
  }

  _read(key) {
    const id = this._id(key);
    return id ? this._hass.states[id] : undefined;
  }

  _build() {
    this._built = true;
    const names = Object.keys(LABELS);
    const leaders = names
      .map((name) => {
        const [x, y] = project(LABELS[name].at).map(r2);
        return `<g class="leader" data-label="${name}"><path d="M${x} ${y}v${LABELS[name].to}"/><circle cx="${x}" cy="${y}" r="1.6"/></g>`;
      })
      .join("");
    const labels = names
      .map((name) => {
        const { at, to, left } = LABELS[name];
        const [x, y] = project(at);
        const style = percent(x, y + to);
        return `<div class="label ${to > 0 ? "down" : ""} ${left ? "left" : ""}" data-label="${name}" role="button" tabindex="0" style="${style}"><div class="value"></div><div class="status"></div><div class="name"></div></div>`;
      })
      .join("");
    this.shadowRoot.innerHTML = `<style>${STYLE}</style>
      <ha-card><div class="content"><div class="scene"><div class="stage">
        <svg viewBox="${VIEW_BOX}" aria-hidden="true">${sceneSvg(this._config.buffer)}</svg>
        <div class="layer moving" aria-hidden="true"><svg viewBox="${VIEW_BOX}">${pulsesSvg()}</svg></div>
        <div class="layer" aria-hidden="true">${fanHtml()}<svg viewBox="${VIEW_BOX}">${leaders}</svg></div>
        <div class="labels">${labels}</div>
      </div></div><div class="details"></div></div></ha-card>`;
    if (this._config.title) this.shadowRoot.querySelector("ha-card").header = this._config.title;
    const stage = this.shadowRoot.querySelector(".stage");
    const open = (event) => {
      const target = event.target.closest?.(".label, .row");
      const id = target && (target.dataset.entity ?? this._labelEntity?.[target.dataset.label]);
      if (id) {
        event.preventDefault();
        this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: id }, bubbles: true, composed: true }));
      }
    };
    const content = this.shadowRoot.querySelector(".content");
    content.addEventListener("click", open);
    content.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") open(event);
    });
    this._resize?.disconnect();
    this._resize = new ResizeObserver(([entry]) => this._fit(entry.contentRect.width));
    this._resize.observe(stage);
  }

  /** In a panel view the card is as high as what the page's header leaves free. */
  _place() {
    if (this._layout !== "panel" || !this.isConnected) return;
    const top = Math.max(0, Math.round(this.getBoundingClientRect().top + window.scrollY));
    this.style.setProperty("--hp-top", `${top}px`);
  }

  /** Labels grow with the scene, but stay readable on a narrow card and stop growing on a wide one. */
  _fit(width) {
    if (!width) return;
    this._place();
    const scene = width / VIEW.width;
    const unit = Math.min(Math.max(scene, 1.22), this._layout === "panel" ? 2.4 : 1.9, scene * 1.3);
    const stage = this.shadowRoot.querySelector(".stage");
    stage.style.setProperty("--u", `${unit}px`);
    stage.style.setProperty("--wire", unit / scene);
  }

  connectedCallback() {
    this._onResize ??= () => this._place();
    window.addEventListener("resize", this._onResize);
    this._place();
    if (this._resize && this._built) this._resize.observe(this.shadowRoot.querySelector(".stage"));
  }

  disconnectedCallback() {
    window.removeEventListener("resize", this._onResize);
    this._resize?.disconnect();
  }

  _number(value, digits) {
    const { language, number_format: format } = this._hass.locale ?? {};
    const locale = { comma_decimal: "en-US", decimal_comma: "de", space_comma: "fr", quote_decimal: "de-CH" }[format] ?? language ?? "en";
    return new Intl.NumberFormat(locale, {
      maximumFractionDigits: digits,
      minimumFractionDigits: digits,
      useGrouping: format !== "none",
    }).format(value);
  }

  /** A reading as number and unit, or undefined when there is none. */
  _figure(key) {
    const stateObj = this._read(key);
    const value = usable(stateObj) ? Number.parseFloat(stateObj.state) : Number.NaN;
    if (!Number.isFinite(value)) return undefined;
    const unit = stateObj.attributes.unit_of_measurement ?? "";
    if (stateObj.attributes.device_class === "power" || /^k?W$/.test(unit)) {
      const watts = unit === "kW" ? value * 1000 : value;
      return watts >= 1000
        ? { text: this._number(watts / 1000, 2), unit: "kW" }
        : { text: this._number(watts, 0), unit: "W" };
    }
    return { text: this._number(value, 1), unit };
  }

  _labels() {
    const t = textFor(this._hass);
    const names = this._config.names ?? {};
    const plain = (figure) => (figure ? `${figure.text} ${figure.unit}` : "");
    const status = this._read("status");
    const word = usable(status) ? (this._hass.formatEntityState?.(status) ?? status.state) : "";
    const target = (key) => (this._figure(key) ? `→ ${plain(this._figure(key))}` : "");
    const prefixed = (key) => (this._figure(key) ? `${t[key]} ${plain(this._figure(key))}` : "");
    const label = (name, key, statusText, fallback) => ({
      name: names[name] ?? t[name],
      id: this._id(key) ?? this._id(fallback),
      configured: Boolean(this._id(key)),
      figure: this._figure(key),
      status: statusText,
    });
    const heating = this._id("heating_flow")
      ? label("heating", "heating_flow", prefixed("room"))
      : label("heating", "room", "", "heating_pump");
    return {
      unit: label("unit", "power", [word, prefixed("outdoor")].filter(Boolean).join("\n"), "status"),
      flow: label("flow", "flow", ""),
      return: label("return", "return", ""),
      buffer: label("buffer", "buffer", target("buffer_target")),
      heating,
      dhw: label("dhw", "dhw", target("dhw_target")),
    };
  }

  /** The values Luxtronik offers, as groups of rows; what the heat pump does not report is left out. */
  _foundDetails() {
    const t = textFor(this._hass).details;
    return Object.entries(DETAILS)
      .map(([group, wanted]) => ({
        title: t[group],
        rows: Object.entries(wanted).flatMap(([name, { digits, unit, duration }]) => {
          const stateObj = this._hass.states[this._found[name]];
          const value = usable(stateObj) ? Number.parseFloat(stateObj.state) : Number.NaN;
          if (!Number.isFinite(value)) return [];
          const minutes = Math.floor(value / 60);
          const text = duration
            ? `${minutes >= 60 ? `${Math.floor(minutes / 60)} h ` : ""}${minutes % 60} min`
            : `${this._number(value, digits)} ${unit ?? stateObj.attributes.unit_of_measurement ?? ""}`.trim();
          return [{ id: stateObj.entity_id, name: t[name], text }];
        }),
      }))
      .filter(({ rows }) => rows.length);
  }

  _details() {
    const wanted = this._config.details ?? this._layout === "panel";
    if (!wanted) return [];
    if (wanted === true) return this._foundDetails();
    const row = (item) => {
      const { entity: id, name } = typeof item === "string" ? { entity: item } : item ?? {};
      const stateObj = this._hass.states[id];
      return {
        id,
        name: name ?? stateObj?.attributes.friendly_name ?? id ?? "",
        text: stateObj
          ? this._hass.formatEntityState?.(stateObj) ?? `${stateObj.state} ${stateObj.attributes.unit_of_measurement ?? ""}`.trim()
          : textFor(this._hass).missing,
        missing: !stateObj,
      };
    };
    const groups = [];
    let loose; // entities listed without a group of their own
    for (const item of wanted) {
      if (item === "auto") groups.push(...this._foundDetails());
      else if (item?.entities) groups.push({ title: item.title, rows: item.entities.map(row) });
      else {
        if (!loose) groups.push((loose = { rows: [] }));
        loose.rows.push(row(item));
        continue;
      }
      loose = undefined;
    }
    return groups;
  }

  _updateDetails() {
    const html = this._details()
      .map(({ title, rows }) => `<div class="group">${title ? `<h3>${escapeHtml(title)}</h3>` : ""}${rows
        .map(({ id, name, text, missing }) => `<div class="row" role="button" tabindex="0" data-entity="${escapeHtml(id ?? "")}"><span>${escapeHtml(name)}</span><span class="${missing ? "missing" : ""}">${escapeHtml(text)}</span></div>`)
        .join("")}</div>`)
      .join("");
    const node = this.shadowRoot.querySelector(".details");
    if (node._html !== html) node.innerHTML = node._html = html;
  }

  _update() {
    this._updateDetails();
    const root = this.shadowRoot;
    this.toggleAttribute("dark", Boolean(this._hass.themes?.darkMode));
    const flows = flowsOf((key) => this._read(key), this._config.buffer);
    const stage = root.querySelector(".stage");
    for (const name of ["primary", "dhw", "charge", "circuit", "defrost", "reversed"]) {
      stage.classList.toggle(name, flows[name]);
    }
    stage.classList.toggle("spinning", flows.fan);
    stage.classList.toggle("idle", !flows.running);
    stage.classList.toggle("still", this._config.animate === false);
    stage.classList.toggle("low", this._config.low_power === true);
    root.querySelectorAll(".pipe").forEach((el) => el.classList.toggle("on", flows[el.dataset.on]));
    root.querySelectorAll(".rod").forEach((el) => el.classList.toggle("on", this._read(el.dataset.rod)?.state === "on"));

    const labels = this._labels();
    const t = textFor(this._hass);
    this._labelEntity = {};
    for (const [name, label] of Object.entries(labels)) {
      const shown = Boolean(label.id) || name === "unit";
      const el = root.querySelector(`.label[data-label="${name}"]`);
      root.querySelector(`.leader[data-label="${name}"]`).style.display = shown ? "" : "none";
      el.style.display = shown ? "" : "none";
      if (!shown) continue;
      this._labelEntity[name] = label.id;
      const missing = label.id && !this._hass.states[label.id];
      const value = label.figure
        ? `${escapeHtml(label.figure.text)}<span class="suffix">${escapeHtml(label.figure.unit)}</span>`
        : label.configured ? "—" : "";
      const set = (selector, html) => {
        const node = el.querySelector(selector);
        if (node._html !== html) node.innerHTML = node._html = html;
      };
      set(".value", value);
      set(".status", missing ? `<span class="missing">${escapeHtml(t.missing)}</span>` : escapeHtml(label.status ?? ""));
      set(".name", escapeHtml(label.name));
    }
  }

  getCardSize() {
    return 7;
  }

  getGridOptions() {
    return { columns: 12, rows: "auto", min_columns: 6 };
  }

  static getStubConfig() {
    return { buffer: "parallel" };
  }

  static getConfigForm() {
    const entity = (name) => ({
      name,
      selector: { entity: { filter: ENTITIES[name].domains.map((domain) => ({ domain, ...(ENTITIES[name].deviceClass && { device_class: ENTITIES[name].deviceClass }) })) } },
    });
    // The form is asked for before a language is known, so take the page's.
    const t = textFor({ language: document.documentElement.lang || navigator.language }).form;
    return {
      schema: [
        { name: "title", selector: { text: {} } },
        { name: "buffer", selector: { select: { mode: "dropdown", options: ["parallel", "series"].map((value) => ({ value, label: t[value] })) } } },
        { name: "animate", default: true, selector: { boolean: {} } },
        { name: "low_power", default: false, selector: { boolean: {} } },
        { name: "details", selector: { object: {} } },
        { name: "entities", type: "expandable", icon: "mdi:heat-pump-outline", schema: Object.keys(ENTITIES).map(entity) },
      ],
      computeLabel: (schema) => {
        // the buffer's temperature and its connection share the name "buffer"
        if (schema.name === "buffer" && schema.selector?.entity) return t.buffer_temp;
        return t[schema.name] ?? schema.name;
      },
    };
  }
}

if (!customElements.get(TAG)) {
  customElements.define(TAG, IsometricHeatpumpCard);
  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG,
    name: "Isometric Heat Pump Card",
    description: "A heat pump's hydraulic scheme as an isometric scene: outdoor unit, valve, buffer, hot water tank and heating circuit with live flows.",
    preview: true,
    documentationURL: "https://github.com/Firetribe/isometric-heatpump-card",
  });
  console.info(`%c ${TAG} %c ${VERSION} `, "color:#fff;background:#e8743b", "color:#e8743b;background:#fff");
}
