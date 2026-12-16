# The Marigold Caravan — stake 240 on a clean plate, or the Saffron Jackal snatches the last 5

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Abkhas/marigold-caravan-spot-20261217/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Abkhas/marigold-caravan-spot-20261217/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)

**Stake 240 marigolds on a clean plate — or the Saffron Jackal
snatches the last 5.** A bright noon desert festival painted twice
on every plate. The caravan binds **3,168 plates** — 24 caravan
stops × 11 festival days × 12 bell hours — and the Jackal re-paints
the second twin in **14 places**: **44,352 differences** across
**168 kinds** (21 catalogued festival objects × 8 ways he meddles:
repainted, spirited away, mirrored, grown/shrunk, shifted along,
miscounted, tilted, pattern-swapped — honest stripes traded for
dots). The cover counter is computed from the generator data at
runtime and reads **44,352 / 44,352 DIFFERENCES PROVEN**. Every
plate signature is unique, six meddle families are dealt twice and
two once per plate (the singled pair rotating, so each family
totals exactly 5,544), meddle centres sit at least 74px apart, and
there are zero filler differences: the pale sky, dunes and sand are
identical on both twins, so every visible change is a catalogued,
clickable meddle. Objects are painted large — a 5×4 grid of bold
silhouettes (festival camel, striped tent, date palm, brass
lantern, mint teapot, flying carpet, hand drum, peacock, sun disc,
caravan arch, oasis fountain, date basket, silk parasol, painted
elephant, crescent banner, water jar, oud lute, spice sacks,
marigold kite, stone well, caravan cart) with no sky-void and no
clutter band.

Every hunt is a priced decision. Before the plate you **stake** 0,
90 or 240 marigolds: a clean plate (no wrong click, Jackal
snatches at most one) refunds the stake doubled and grows your
**chain multiplier** (×1..×4); a sloppy plate forfeits the stake
and breaks the chain. The **forecast card** names tomorrow's meddle
family, so the stake is placed with eyes open. Finds pay 68
marigolds × streak × chain plus the stop bonus; the **sun lens**
(88) circles one row, the **caravan crew** (40) names a kind and
its row and buys 25 seconds, the **bell of bells** (173) freezes
the Saffron Jackal for 40 seconds, and guessing is free — but a
wrong click costs 52 marigolds, 8 seconds, the streak and the
stake's clean status, so blind guessing is negative-EV. The Jackal
races his snatch timer and takes spirited-away kinds first;
snatched kinds are struck through in the caravan log. You choose
the next stop from the board: Dawn Halt (Jackal every 30s), Noon
Bazaar (20s, finds +35%, tools +25%) or Jackal Hour (14s, finds
+70%, tools +60%). Kinds bite back: mirrored kinds pay half without
the lens, pattern-swapped kinds pay three-quarters, repainted
kinds punish cold guesses double, shifted kinds move their click
ring, resized kinds pay bonus seconds, miscounted kinds change
their sparkle count from 3 to 6. Proving all 168 kinds on the kind
chart pays 1,080 marigolds back into the economy.

Every count is derived and audited in code — `node
tools/verify.mjs` regenerates all 3,168 plates and proves 44,352
differences, 168 kinds, 3,168 unique signatures, kind counts
223–305, each family exactly 5,544 times, minimum spacing 74px and
zero fillers: `plates=3168 differences=44352 kinds=168
perPlate=14` — VERIFY OK. The kind chart regenerates the real
per-kind counts on screen.

Play: serve the folder and open `game/index.html` in desktop
Chrome. Click either twin to name a meddle · W stake · 1 sun lens ·
2 caravan crew · 3 bell of bells · 4 guess free · B stop board ·
L kind chart · H hunt · N next plate.

MIT licensed. Original art, names and code; no assets, no network.
