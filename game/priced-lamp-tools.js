// Six priced tools, each with a named loss. One bottom strip
// on the cover: number, tool, price, what it costs you later.
export const TOOLS = [
  { key: '1', name: 'cut the lamp', price: 40,
    gain: 'beam dark 6s', loss: 'relit in 6s, bell +10%' },
  { key: '2', name: 'mirror shard', price: 26,
    gain: 'bend beam aside 4s', loss: 'Widow Ash sees bent light' },
  { key: '3', name: 'moth jar', price: 18,
    gain: 'keepers watch moths 5s', loss: 'lose the 3rd medal' },
  { key: '4', name: 'oilskin cloak', price: 32,
    gain: 'shadow anywhere 5s', loss: 'speed -20% while worn' },
  { key: '5', name: 'borrowed uniform', price: 48,
    gain: 'walk lit, calm 8s', loss: 'return it or pay $65' },
  { key: '6', name: 'crank key', price: 55,
    gain: 'freeze all beams 5s', loss: 'route floods behind you' },
];
export function toolStripLine() {
  return TOOLS.map(t => t.key + ' ' + t.name + ' $' + t.price)
    .join(' · ');
}
export function applyTool(state, tool) {
  if (state.purse < tool.price) return 'cannot afford ' + tool.name;
  state.purse -= tool.price;
  state.spent += tool.price;
  if (tool.key === '1') state.lampCutUntil = state.t + 6;
  if (tool.key === '2') state.bentUntil = state.t + 4;
  if (tool.key === '3') { state.mothUntil = state.t + 5;
    state.medalsLost = Math.max(state.medalsLost, 1); }
  if (tool.key === '4') state.cloakUntil = state.t + 5;
  if (tool.key === '5') state.uniformUntil = state.t + 8;
  if (tool.key === '6') state.frozenUntil = state.t + 5;
  return tool.name + ': ' + tool.gain + ' (' + tool.loss + ')';
}
