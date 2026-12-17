// The core verb: lighthouse beams ROTATE on a learnable
// period. Amber beam = lit floor, you are visible. The dark
// blue pool behind every cart and crate MOVES as the beam
// turns, so safe ground is a place AND a time. Riding a
// moving shadow is the route; crossing amber is the risk.
export function beamAngle(beam, t) {
  return beam.phase + (t / beam.period) * Math.PI * 2 * beam.dir;
}
export function inBeam(x, y, beam, t) {
  const dx = x - beam.x, dy = y - beam.y;
  const dist = Math.hypot(dx, dy);
  if (dist > beam.reach || dist < 14) return false;
  let d = Math.atan2(dy, dx) - beamAngle(beam, t);
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return Math.abs(d) < beam.halfWidth;
}
// Shadow pool cast by a cover block away from a lamp: a quad
// stretched opposite the lamp. Point-in-quad test.
export function shadowQuad(block, lamp) {
  const dx = block.x - lamp.x, dy = block.y - lamp.y;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len, uy = dy / len;
  const stretch = 70;
  const px = -uy * block.w / 2, py = ux * block.w / 2;
  return [
    [block.x + px, block.y + py],
    [block.x - px, block.y - py],
    [block.x - px + ux * stretch, block.y - py + uy * stretch],
    [block.x + px + ux * stretch, block.y + py + uy * stretch],
  ];
}
export function inQuad(x, y, quad) {
  let inside = false;
  for (let i = 0, j = quad.length - 1; i < quad.length; j = i++) {
    const [xi, yi] = quad[i], [xj, yj] = quad[j];
    if ((yi > y) !== (yj > y) &&
        x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
export function litOrShadow(x, y, beams, blocks, t) {
  let lit = false;
  for (const b of beams) if (b.on && inBeam(x, y, b, t)) lit = true;
  if (!lit) return 'dark';
  for (const block of blocks)
    for (const b of beams)
      if (b.on && inQuad(x, y, shadowQuad(block, b))) return 'shadow';
  return 'lit';
}
export function beamReturnsIn(beam, x, y, t) {
  // Seconds until the beam edge next sweeps this point.
  const target = Math.atan2(y - beam.y, x - beam.x);
  let d = target - beamAngle(beam, t);
  const step = Math.PI * 2 * beam.dir / beam.period;
  let secs = d / step;
  while (secs < 0) secs += beam.period;
  while (secs >= beam.period) secs -= beam.period;
  return secs;
}
