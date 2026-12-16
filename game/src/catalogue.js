// The Marigold Caravan catalogue: 21 desert-festival objects, 8 ways
// the Saffron Jackal meddles with the second twin, and the seeded
// plate generator. 24 caravan stops x 11 festival days x 12 bell
// hours = 3,168 plates; every plate hides 14 meddles, so 44,352
// differences across 168 kinds.
export const OBJECTS = [
  { id: "camel",    name: "Festival camel",  main: "#d98a2b", alt: "#7b2fbf" },
  { id: "tent",     name: "Striped tent",    main: "#c21807", alt: "#14665a" },
  { id: "palm",     name: "Date palm",       main: "#2a9d3f", alt: "#e5639e" },
  { id: "lantern",  name: "Brass lantern",   main: "#f2b705", alt: "#1d7fd1" },
  { id: "teapot",   name: "Mint teapot",     main: "#1d7fd1", alt: "#e63946" },
  { id: "carpet",   name: "Flying carpet",   main: "#7b2fbf", alt: "#f4841f" },
  { id: "drum",     name: "Hand drum",       main: "#c21807", alt: "#14665a" },
  { id: "peacock",  name: "Peacock",         main: "#14665a", alt: "#e5639e" },
  { id: "sundisc",  name: "Sun disc",        main: "#f4841f", alt: "#26436b" },
  { id: "arch",     name: "Caravan arch",    main: "#b5651d", alt: "#2a9d8f" },
  { id: "fountain", name: "Oasis fountain",  main: "#2196c9", alt: "#f2b705" },
  { id: "basket",   name: "Date basket",     main: "#a0522d", alt: "#2a9d3f" },
  { id: "parasol",  name: "Silk parasol",    main: "#e5639e", alt: "#f2b705" },
  { id: "elephant", name: "Painted elephant", main: "#7a86a8", alt: "#e63946" },
  { id: "banner",   name: "Crescent banner", main: "#2a9d8f", alt: "#c21807" },
  { id: "jar",      name: "Water jar",       main: "#26436b", alt: "#f4841f" },
  { id: "lute",     name: "Oud lute",        main: "#8b4513", alt: "#1d7fd1" },
  { id: "spice",    name: "Spice sacks",     main: "#e4572e", alt: "#7b2fbf" },
  { id: "kite",     name: "Marigold kite",   main: "#f2b705", alt: "#c21807" },
  { id: "well",     name: "Stone well",      main: "#6b7c8d", alt: "#e5639e" },
  { id: "cart",     name: "Caravan cart",    main: "#14665a", alt: "#f4841f" },
];
export const MEDDLES = [
  { id: "repainted",  name: "repainted",     rule: "cold guess costs double" },
  { id: "spirited",   name: "spirited away", rule: "Jackal snatches these first" },
  { id: "mirrored",   name: "mirrored",      rule: "half pay without the lens" },
  { id: "resized",    name: "grown/shrunk",  rule: "find pays +6s" },
  { id: "shifted",    name: "shifted along", rule: "click ring creeps" },
  { id: "miscounted", name: "miscounted",    rule: "sparkles 3 become 6" },
  { id: "tilted",     name: "tilted",        rule: "leaning 24 degrees" },
  { id: "patterned",  name: "pattern-swapped", rule: "stripes become dots" },
];
export const STOPS = 24, FEST_DAYS = 11, BELL_HOURS = 12;
// The twenty-four named halts of the caravan road, west to east.
// Every plate belongs to exactly one halt, and the hunt footer
// names it, so a player can say where a plate was painted.
export const STOP_NAMES = [
  "Amber Gate",
  "Bazaar of Bells",
  "Cistern Row",
  "Date-Palm Court",
  "Ember Market",
  "Fig-Tree Halt",
  "Golden Dune",
  "Henna Quarter",
  "Ivory Well",
  "Jackal Crossing",
  "Kite Field",
  "Lantern Arcade",
  "Marigold Steps",
  "Nomad Circle",
  "Oasis Terrace",
  "Peacock Yard",
  "Quilt Bazaar",
  "Rosewater Lane",
  "Saffron Square",
  "Tea-House Bend",
  "Umber Arch",
  "Velvet Dune",
  "Windmill Rise",
  "Yellow Tent Row",
];
export function stopName(stop) {
  return STOP_NAMES[(stop - 1) % STOP_NAMES.length];
}
export const PLATES = STOPS * FEST_DAYS * BELL_HOURS; // 3,168
export const PER_PLATE = 14;
export const DIFFERENCES = PLATES * PER_PLATE; // 44,352
export const KINDS = OBJECTS.length * MEDDLES.length; // 168
export const COLS = 5, ROWS = 4, SLOTS = COLS * ROWS; // 20 shown
// Deterministic PRNG so every plate regenerates identically anywhere.
export function rng(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function shuffled(list, rand) {
  const out = list.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
// One plate: 20 of the 21 objects on the 5x4 festival grid, 14 of
// them meddled. Eight families over 14 slots: six families are dealt
// twice and two once, the singled-out pair rotating by plate index
// so every family totals exactly 5,544 over the caravan.
export function makePlate(index) {
  const rand = rng(0x9a121601 + index * 2654435761);
  const shown = shuffled(OBJECTS.map((_, i) => i), rand).slice(0, SLOTS);
  const slotOrder = shuffled(shown.map((_, i) => i), rand);
  const meddledSlots = slotOrder.slice(0, PER_PLATE);
  const singles = [index % 8, (index + 3) % 8];
  const deck = [];
  for (let f = 0; f < MEDDLES.length; f++) {
    deck.push(f);
    if (!singles.includes(f)) deck.push(f);
  }
  const families = shuffled(deck, rand); // 14 cards
  const meddleBySlot = new Map();
  meddledSlots.forEach((slot, k) => meddleBySlot.set(slot, families[k]));
  const cells = shown.map((objIdx, slot) => ({
    slot,
    col: slot % COLS,
    row: Math.floor(slot / COLS),
    object: OBJECTS[objIdx],
    meddle: meddleBySlot.has(slot) ? MEDDLES[meddleBySlot.get(slot)] : null,
  }));
  const signature = cells
    .map((c) => c.object.id + ":" + (c.meddle ? c.meddle.id : "clean"))
    .join("|");
  return {
    index,
    stop: (index % STOPS) + 1,
    festDay: (Math.floor(index / STOPS) % FEST_DAYS) + 1,
    bellHour: (Math.floor(index / (STOPS * FEST_DAYS)) % BELL_HOURS) + 1,
    cells,
    signature,
  };
}
export function allPlates() {
  return Array.from({ length: PLATES }, (_, i) => makePlate(i));
}
// Per-kind census over the whole caravan, for the chart screen.
export function kindCensus() {
  const counts = new Map();
  for (const plate of allPlates()) {
    for (const cell of plate.cells) {
      if (!cell.meddle) continue;
      const key = cell.object.id + "/" + cell.meddle.id;
      counts.set(key, (counts.get(key) || 0) + 1);
    }
  }
  return counts;
}
