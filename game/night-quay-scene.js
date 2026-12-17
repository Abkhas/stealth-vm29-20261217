// The night quay: deep teal stone, amber beams, orange cones,
// indigo shadow pools. Rich props with readable roofs so the
// cover frame is a place, not a diagram: fish carts, oil
// barrels, rope coils, a tide bell, the lens vault, EXIT boat.
export const PROPS = [
  { kind: 'fish cart', label: 'FISH', roof: '#b8452e' },
  { kind: 'oil barrels', label: 'OIL', roof: '#31556e' },
  { kind: 'rope coils', label: 'ROPE', roof: '#8a6a35' },
  { kind: 'sail loft', label: 'SAILS', roof: '#5d4a7a' },
  { kind: 'lens vault', label: 'LENS $640', roof: '#c99327' },
  { kind: 'tide bell', label: 'BELL', roof: '#2e6e5e' },
  { kind: 'net racks', label: 'NETS', roof: '#44586e' },
  { kind: 'exit boat', label: 'EXIT', roof: '#1f7a4d' },
];
export function makeBlocks(level) {
  const blocks = [];
  const rows = [150, 300, 440];
  for (let i = 0; i < level.carts + 4; i++) {
    blocks.push({
      x: 120 + (i * 173 + level.quay * 31) % 780,
      y: rows[i % 3] + ((i * 47) % 40) - 20,
      w: 74, h: 46,
      prop: PROPS[i % PROPS.length],
    });
  }
  return blocks;
}
export function makeBeams(level) {
  const beams = [];
  const spots = [[512, 92], [120, 560], [904, 560], [512, 560]];
  for (let i = 0; i < level.beams; i++) {
    beams.push({ x: spots[i][0], y: spots[i][1],
      phase: i * 2.1, period: level.beamPeriod + i * 3,
      dir: i % 2 ? -1 : 1, reach: 560, halfWidth: 0.30,
      on: true });
  }
  return beams;
}
export const PALETTE = {
  stone: '#14333d', stoneLine: '#1d4552', water: '#0b2233',
  beam: 'rgba(255,176,32,0.55)', beamEdge: '#ffb020',
  cone: 'rgba(255,84,32,0.50)', shadow: 'rgba(24,32,96,0.85)',
  ink: '#f4ead2', accent: '#ffb020', danger: '#ff5420',
};
