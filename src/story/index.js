import ep1 from './ep1.js';
import ep2 from './ep2.js';
import ep3 from './ep3.js';
import ep4 from './ep4.js';
import ep5 from './ep5.js';
import ep6 from './ep6.js';
import ep7 from './ep7.js';
import ep8 from './ep8.js';
import ep9 from './ep9.js';
import ep10 from './ep10.js';

export const EPISODES = [ep1, ep2, ep3, ep4, ep5, ep6, ep7, ep8, ep9, ep10];

// Build the full ordered list of steps for one warrior's route through an episode.
// The shared closing (song line, plant, zoom-out) is appended as the final step.
export function stepsFor(ep, charId) {
  const route = ep.routes[charId] || ep.routes.john;
  return [...route, { k: 'end', p: ep.closing }];
}

export function maxLightFor(ep, charId) {
  return stepsFor(ep, charId).reduce((sum, s) => {
    if (s.k === 'battle') return sum + 100;
    if (s.k === 'choice') return sum + Math.max(...s.options.map((o) => o.light || 0));
    return sum;
  }, 0);
}
