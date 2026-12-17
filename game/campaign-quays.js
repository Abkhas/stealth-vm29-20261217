// Campaign data: 18 lamp-quays x 12 lamp-turns = 216 levels.
// Every count on the sheet is summed from this table by
// tools/verify.mjs, never typed into the art by hand.
export const QUAYS = [
  'Gullspire', 'Saltmarsh', 'Cinderwick', 'Harbour Nine',
  'Lantern Row', 'Tidegate', 'Moth Yard', 'Copper Quay',
  'Fogbell', 'Anchor Court', 'Glasshouse Pier', 'Rookery',
  'Ember Dock', 'Stillwater', 'Vesper Steps', 'Ironmarsh',
  'Duskmarket', 'The Long Jetty',
];
export const TURNS_PER_QUAY = 12;
export function levelAt(index) {
  const quay = Math.floor(index / TURNS_PER_QUAY);
  const turn = index % TURNS_PER_QUAY;
  return {
    index, quay, turn,
    name: QUAYS[quay] + ' · turn ' + (turn + 1),
    beams: 2 + (turn >= 4 ? 1 : 0) + (quay >= 12 ? 1 : 0),
    keepers: 3 + Math.floor(turn / 3) + Math.floor(quay / 6),
    carts: 5 + (turn % 4),
    hides: 6 + ((quay * 7 + turn * 3) % 9),
    lensDollars: 180 + quay * 40 + turn * 15,
    duskSeconds: 150 - turn * 5,
    beamPeriod: 14 - Math.min(6, Math.floor(quay / 3)),
  };
}
export function campaignTotals() {
  let levels = 0, hides = 0, lens = 0, shifts = 0;
  for (let i = 0; i < QUAYS.length * TURNS_PER_QUAY; i++) {
    const lv = levelAt(i);
    levels++; hides += lv.hides; lens += lv.lensDollars;
    shifts += lv.keepers;
  }
  return { levels, medals: levels * 3, hides, lens, shifts,
    quays: QUAYS.length };
}
