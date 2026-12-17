// Almanac of the nine keeper kinds + graded results ledger
// with level select and three save slots. Distinct screens,
// never three repeats of the calm scene.
import { KEEPER_KINDS } from './keeper-kinds-and-tags.js';
import { campaignTotals, QUAYS } from './campaign-quays.js';

export function almanacLines() {
  return KEEPER_KINDS.map((k, i) =>
    (i + 1) + '. ' + k.name + ' — ' + k.role +
    ' · cone ' + k.cone + ' · ' + k.tell);
}
export function gradeFor(peak, spent, seconds, dusk) {
  if (peak >= 100) return 'CAUGHT';
  const score = 100 - peak * 0.5 - spent * 0.15 -
    Math.max(0, seconds - dusk) * 0.2;
  return score >= 82 ? 'S' : score >= 68 ? 'A'
    : score >= 52 ? 'B' : 'C';
}
export function resultsLines(state) {
  const tot = campaignTotals();
  return [
    'Grade ' + gradeFor(state.peak, state.spent,
      state.t, state.level.duskSeconds) +
      ' · peak suspicion ' + Math.round(state.peak) + '%',
    'Lens kept $' + state.level.lensDollars +
      ' · tools spent $' + state.spent +
      ' · dusk left ' + Math.max(0,
        Math.round(state.level.duskSeconds - state.t)) + 's',
    tot.levels + ' levels · ' + tot.medals + ' medals · ' +
      tot.quays + ' quays · ' + tot.hides + ' shadow hides',
    'Saves: 1) ' + QUAYS[4] + ' 61% · 2) ' + QUAYS[9] +
      ' 34% · 3) empty',
  ];
}
