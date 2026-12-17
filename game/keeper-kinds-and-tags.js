// Nine lamp-keeper kinds. Each keeper carries state IN the
// world: suspicion arc over the head, state icon, and a name
// tag anchored to the keeper with a leader line.
export const KEEPER_KINDS = [
  { name: 'CAPTAIN MARA QUILL', role: 'Master of Lamps',
    speed: 1.0, cone: 150, tell: 'names the thief in 2.4s' },
  { name: 'Old Fenwick', role: 'dozes by the brazier',
    speed: 0.55, cone: 110, tell: 'wakes in 4.0s' },
  { name: 'Sister Brine', role: 'walks the cart row',
    speed: 0.8, cone: 130, tell: 'turns at every cart' },
  { name: 'Tomas Reel', role: 'crank-keeper',
    speed: 0.7, cone: 120, tell: 'speeds the beam 20%' },
  { name: 'Widow Ash', role: 'mirror-polisher',
    speed: 0.75, cone: 140, tell: 'sees bent light' },
  { name: 'Pell the Moth', role: 'follows bright pools',
    speed: 0.9, cone: 115, tell: 'chases lamp glare' },
  { name: 'Brother Cobalt', role: 'shadow-counter',
    speed: 0.65, cone: 125, tell: 'checks dark pools' },
  { name: 'Nix Harrow', role: 'bell-ringer',
    speed: 0.85, cone: 135, tell: 'alarm bell +10%' },
  { name: 'The Lamplighter', role: 'relights cut lamps',
    speed: 0.95, cone: 145, tell: 'relight in 6s' },
];
export function keeperTag(k) {
  const state = k.suspicion >= 100 ? 'CAUGHT YOU'
    : k.suspicion >= 70 ? 'SUSPICIOUS ' + Math.round(k.suspicion) + '%'
    : k.suspicion >= 30 ? 'WARY ' + Math.round(k.suspicion) + '%'
    : k.dozing ? 'dozing · wakes ' + k.wakeIn.toFixed(1) + 's'
    : 'calm · looks away ' + k.lookAwayIn.toFixed(0) + 's';
  return k.kind.name + ' · ' + state;
}
export function stateIcon(k) {
  if (k.suspicion >= 70) return '!';
  if (k.suspicion >= 30) return '?';
  if (k.dozing) return 'Z';
  return '·';
}
