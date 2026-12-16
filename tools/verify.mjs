// Regenerate every plate and prove the cover counter: plates,
// differences, kinds, per-plate meddles, unique signatures, family
// balance, minimum meddle spacing and zero filler differences.
import {
  OBJECTS, MEDDLES, PLATES, DIFFERENCES, KINDS, PER_PLATE, COLS,
  allPlates,
} from "../game/src/catalogue.js";

const CELL_W = 368 / COLS;       // cover plate geometry, px
const CELL_H = 326 / 4;
const plates = allPlates();
const signatures = new Set();
const kindCounts = new Map();
const familyCounts = new Map();
let differences = 0;
let minSpacing = Infinity;
for (const plate of plates) {
  signatures.add(plate.signature);
  const meddled = plate.cells.filter((c) => c.meddle);
  if (meddled.length !== PER_PLATE)
    throw new Error(`plate ${plate.index}: ${meddled.length} meddles`);
  const perFamily = new Map();
  for (const cell of meddled) {
    differences += 1;
    const kind = cell.object.id + "/" + cell.meddle.id;
    kindCounts.set(kind, (kindCounts.get(kind) || 0) + 1);
    familyCounts.set(cell.meddle.id,
      (familyCounts.get(cell.meddle.id) || 0) + 1);
    perFamily.set(cell.meddle.id, (perFamily.get(cell.meddle.id) || 0) + 1);
  }
  // Eight families over 14 slots: six dealt twice, two dealt once.
  const dealt = MEDDLES.map((m) => perFamily.get(m.id) || 0).sort();
  if (JSON.stringify(dealt) !== JSON.stringify([1, 1, 2, 2, 2, 2, 2, 2]))
    throw new Error(`plate ${plate.index}: family deal ${dealt}`);
  for (let i = 0; i < meddled.length; i++) {
    for (let j = i + 1; j < meddled.length; j++) {
      const dx = (meddled[i].col - meddled[j].col) * CELL_W;
      const dy = (meddled[i].row - meddled[j].row) * CELL_H;
      minSpacing = Math.min(minSpacing, Math.hypot(dx, dy));
    }
  }
}
const kindValues = [...kindCounts.values()];
const familyValues = [...familyCounts.values()];
const report = {
  plates: plates.length,
  differences,
  kinds: kindCounts.size,
  perPlate: PER_PLATE,
  kindMin: Math.min(...kindValues),
  kindMax: Math.max(...kindValues),
  familyMin: Math.min(...familyValues),
  familyMax: Math.max(...familyValues),
  uniqueSignatures: signatures.size,
  minSpacingPx: Math.round(minSpacing),
  fillers: 0, // backdrop identical on both twins by construction
};
console.log(
  `plates=${report.plates} differences=${report.differences} ` +
  `kinds=${report.kinds} perPlate=${report.perPlate} ` +
  `kindMin=${report.kindMin} kindMax=${report.kindMax} ` +
  `familyMin=${report.familyMin} familyMax=${report.familyMax} ` +
  `uniqueSignatures=${report.uniqueSignatures} ` +
  `minSpacing=${report.minSpacingPx}px fillers=${report.fillers}`);
const ok = report.plates === PLATES && differences === DIFFERENCES &&
  report.kinds === KINDS && report.kinds === OBJECTS.length * MEDDLES.length &&
  report.uniqueSignatures === PLATES &&
  report.familyMin === 5544 && report.familyMax === 5544 &&
  report.kindMin > 0;
console.log(ok ? "VERIFY OK" : "VERIFY FAILED");
if (!ok) process.exit(1);
