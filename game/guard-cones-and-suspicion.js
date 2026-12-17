// Guard vision cones: saturated orange on the night quay.
// A keeper only fills suspicion fast when you are LIT; in a
// shadow pool the fill crawls, in plain dark it stalls.
// That three-step ladder is the priced decision every second.
export function inCone(px, py, k) {
  const dx = px - k.x, dy = py - k.y;
  const dist = Math.hypot(dx, dy);
  if (dist > k.kind.cone) return 0;
  let d = Math.atan2(dy, dx) - k.facing;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  if (Math.abs(d) > 0.62) return 0;
  return 1 - dist / k.kind.cone; // 1 close, 0 at cone tip
}
export function suspicionRate(lightState, coneStrength, moving) {
  if (coneStrength <= 0) return -9; // unseen: cools
  const base = lightState === 'lit' ? 46
    : lightState === 'shadow' ? 7 : 16;
  return base * (0.45 + coneStrength) * (moving ? 1.25 : 0.8);
}
export function patrolStep(k, dt, t) {
  // Learnable patrol: waypoint loop with a pause-and-look at
  // each end, so patience is rewarded and timing is readable.
  const wp = k.waypoints[k.wpIndex];
  const dx = wp[0] - k.x, dy = wp[1] - k.y;
  const dist = Math.hypot(dx, dy);
  if (k.pauseLeft > 0) {
    k.pauseLeft -= dt;
    k.facing = k.pauseFacing +
      Math.sin(t * 0.9 + k.seed) * 0.55;
    k.lookAwayIn = Math.max(0, k.pauseLeft);
    return;
  }
  if (dist < 6) {
    k.wpIndex = (k.wpIndex + 1) % k.waypoints.length;
    k.pauseLeft = 1.6 + (k.seed % 3) * 0.7;
    k.pauseFacing = k.facing;
    return;
  }
  const sp = 34 * k.kind.speed * dt;
  k.x += dx / dist * sp; k.y += dy / dist * sp;
  k.facing = Math.atan2(dy, dx);
  k.lookAwayIn = dist / (34 * k.kind.speed);
}
