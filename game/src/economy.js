// The caravan economy: stake, forecast, priced tools, the jackal
// race and the three stop moods. Blind guessing is negative-EV.
export const STAKES = [0, 90, 240];
export const FIND_PAY = 68;          // marigolds per find, x streak x chain
export const WRONG_COST = 52;        // marigolds lost per wrong click
export const WRONG_SECONDS = 8;      // seconds lost per wrong click
export const TOOLS = [
  { key: "1", id: "lens",  name: "SUN LENS",      price: 88,
    note: "circles one row" },
  { key: "2", id: "crew",  name: "CARAVAN CREW",  price: 40,
    note: "names a kind +25s" },
  { key: "3", id: "bell",  name: "BELL OF BELLS", price: 173,
    note: "freezes Jackal 40s" },
  { key: "4", id: "guess", name: "GUESS FREE",    price: 0,
    note: "wrong -52, -8s" },
];
export const MOODS = [
  { id: "dawn", name: "Dawn Halt", jackalEvery: 30,
    findBonus: 0, toolMarkup: 0, note: "cool sand, honest prices" },
  { id: "noon", name: "Noon Bazaar", jackalEvery: 20,
    findBonus: 0.35, toolMarkup: 0.25, note: "finds +35%, tools +25%" },
  { id: "jackalhour", name: "Jackal Hour", jackalEvery: 14,
    findBonus: 0.7, toolMarkup: 0.6, note: "finds +70%, tools +60%" },
];
export const CHART_PRIZE = 1080; // marigolds for proving all 168 kinds
export function toolPrice(tool, mood) {
  return Math.round(tool.price * (1 + mood.toolMarkup));
}
export function findPay(mood, streak, chain, meddleId, lensUsed) {
  let pay = FIND_PAY * (1 + mood.findBonus) * streak * chain;
  if (meddleId === "mirrored" && !lensUsed) pay *= 0.5;
  if (meddleId === "patterned" && !lensUsed) pay *= 0.75;
  return Math.round(pay);
}
// A clean plate (no wrong click, Jackal snatches at most one) refunds
// the stake doubled and grows the chain; sloppy forfeits both.
export function settleStake(stake, wrongClicks, snatched, chain) {
  const clean = wrongClicks === 0 && snatched <= 1;
  return clean
    ? { clean, refund: stake * 2, chain: Math.min(4, chain + 1) }
    : { clean, refund: 0, chain: 1 };
}
export function wrongClickCost(meddleId) {
  // Repainted kinds punish a cold guess at double price.
  return meddleId === "repainted" ? WRONG_COST * 2 : WRONG_COST;
}
