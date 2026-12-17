// Recovery is visible, never implied: peak 70-99% is a NEAR
// MISS, a harbour bell tolls, the ghost marks where Captain
// Quill thinks you are, and standing in a shadow pool cools
// suspicion on a countdown ring she can watch shrink.
export function nearMiss(peak) { return peak >= 70 && peak < 100; }
export function coolingRate(lightState) {
  return lightState === 'shadow' ? -16
    : lightState === 'dark' ? -9 : -2;
}
export function secondsToCool(from, to, lightState) {
  const rate = -coolingRate(lightState);
  return Math.max(0, (from - to) / rate);
}
export function recoveryLine(peak, lightState) {
  const secs = secondsToCool(peak, 14, lightState);
  return 'hide in shadow ' + secs.toFixed(0) + 's · she cools ' +
    Math.round(peak) + '% to 14% · lose $22 of dusk';
}
export function ghostOfLastSeen(state) {
  return state.lastSeen
    ? { x: state.lastSeen.x, y: state.lastSeen.y,
        label: 'SHE THINKS YOU ARE HERE' }
    : null;
}
