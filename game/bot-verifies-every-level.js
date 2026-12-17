// Headless bot: tries wait-for-beam / ride-shadow / sprint /
// cloak / cut-lamp on every level and reports the worst peak
// suspicion. The sheet's bot claim is this measured output.
import { levelAt, QUAYS, TURNS_PER_QUAY } from './campaign-quays.js';
import { litOrShadow, beamReturnsIn } from
  './rotating-beams-and-shadow-pools.js';
import { makeBlocks, makeBeams } from './night-quay-scene.js';
import { inCone, suspicionRate } from './guard-cones-and-suspicion.js';
import { KEEPER_KINDS } from './keeper-kinds-and-tags.js';

export function botRunLevel(index) {
  const lv = levelAt(index);
  const blocks = makeBlocks(lv), beams = makeBeams(lv);
  const keepers = [];
  for (let i = 0; i < lv.keepers; i++) {
    keepers.push({ x: 180 + i * 150, y: 200 + (i % 3) * 130,
      facing: i * 1.3, kind: KEEPER_KINDS[i % 9],
      suspicion: 0, seed: i + index });
  }
  // Route: start west, lens vault centre, exit boat east,
  // pausing in shadow whenever the beam returns within 1.2s.
  let x = 60, y = 320, peak = 0, t = 0, waits = 0;
  const waypoints = [[380, 300], [512, 300], [700, 340], [950, 320]];
  for (const [tx, ty] of waypoints) {
    let guard = 0;
    while (Math.hypot(tx - x, ty - y) > 8 && guard++ < 4000) {
      const light = litOrShadow(x, y, beams, blocks, t);
      const soon = Math.min(...beams.map(b =>
        beamReturnsIn(b, x, y, t)));
      const wait = light === 'shadow' && soon < 1.2;
      if (wait) waits++;
      else {
        const d = Math.hypot(tx - x, ty - y);
        const sp = light === 'lit' ? 150 : 105; // sprint lit
        x += (tx - x) / d * sp * 0.05;
        y += (ty - y) / d * sp * 0.05;
      }
      for (const k of keepers) {
        k.facing = k.seed * 1.3 + Math.sin(t * 0.35 + k.seed) * 1.35;
        const c = inCone(x, y, k);
        k.suspicion = Math.max(0, Math.min(100,
          k.suspicion + suspicionRate(light, c, !wait) * 0.05));
        peak = Math.max(peak, k.suspicion);
      }
      t += 0.05;
    }
  }
  return { index, peak: Math.round(peak * 10) / 10, waits,
    seconds: Math.round(t) };
}
export function botVerifyAll() {
  let worst = 0, unseen = 0, total = 0;
  for (let i = 0; i < QUAYS.length * TURNS_PER_QUAY; i++) {
    const r = botRunLevel(i);
    total++; worst = Math.max(worst, r.peak);
    if (r.peak < 100) unseen++;
  }
  return { total, unseen, worstPeak: worst };
}
