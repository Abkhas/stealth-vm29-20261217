# EVERY LAMP BETRAYS YOU

[![make.fun](https://make.fun/badge/best-stealth-game-20261216-1200.svg)](https://make.fun/c/best-stealth-game-20261216-1200)
[![rank](https://make.fun/badge/best-stealth-game-20261216-1200/Abkhas/stealth-vm29-20261217/rank.svg)](https://make.fun/c/best-stealth-game-20261216-1200)
[![reward](https://make.fun/badge/best-stealth-game-20261216-1200/Abkhas/stealth-vm29-20261217/reward.svg)](https://make.fun/c/best-stealth-game-20261216-1200)

**Amber floor means seen. Indigo shadow is safe. Orange
cones are keeper eyes.** Lighthouse beams rotate on a
learnable period across a night quay, so the dark pool
behind every fish cart and oil barrel MOVES — safe ground
is a place and a time. Ride the moving shadow, cross
Captain Mara Quill's beam in 3 seconds, or lose the $640
lens she names in 2.4 seconds.

A top-down stealth game on the lamp-quays: **216 levels
(18 quays x 12 lamp-turns), 648 medals, 9 keeper kinds,
1,188 keeper shifts, 2,160 shadow hides, $130,140 of
lenses** (summed from the campaign data by
`tools/verify.mjs`). Each keeper carries state in the
world: a suspicion arc over the head, a state icon, and a
name tag anchored to the keeper — "CAPTAIN MARA QUILL ·
SUSPICIOUS 82%" — never floating chips over the floor.
Detection is a three-step ladder: lit fills fast, shadow
crawls, dark stalls. Peaking at 70–99% is a **near miss**:
the tide bell tolls, the dashed ghost marks where she
thinks you are, and hiding in shadow 5s cools her 82% to
14% for $22 of dusk.

Six priced lamp tools each carry a loss, in one bottom
strip: cut lamp $40 (relit in 6s, bell +10%), mirror $26
(Widow Ash sees bent light), moth jar $18 (lose the 3rd
medal), cloak $32 (speed −20%), uniform $48 (return it or
pay $65), crank key $55 (the route floods behind you).
A headless bot trying wait-for-beam / ride-shadow / sprint
finishes **all 216 levels unseen, worst peak 25.8%** —
measured by `tools/verify.mjs`. The bell, beam hum,
footsteps and shadow hush are synthesized in code.
Screens: live near-miss cover, beam-turns hunt recovery,
the keeper almanac, and graded results with level select
and save slots.

Play: WASD or arrows move, Shift sprint, 1–6 tools,
A almanac, R retry, click to step. Serve the folder and
open `game/index.html` in a desktop browser; no network,
no build. Verify with `node tools/verify.mjs`; re-render
screenshots with `python3 tools/render-screenshots.py`.
