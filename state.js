import {scenes} from './story.js';
import {normalizeBoard} from './board.js';
import {normalizeVerdict} from './settlement.js';

export const saveKey = 'pytales:modius:ermittlung:v1';
export const legacyKey = 'pytales:Der fehlende Modius';
const quayClues = ['tracks', 'cord', 'rim', 'level', 'portion'];

export function newCase(name) {
  return {
    version: 1, name: name.trim().slice(0, 32) || 'Livia',
    screen: 'opening', route: null, history: [], found: ['counts'], flags: [], shown: [],
    excursion: false, experiment: {a: 16, b: 16, last: null},
    board: normalizeBoard(null, ['counts'], null),
    verdict: {record: 'counts', guess: 'open', stand: ''},
  };
}

export function otherRoute(previous) {
  const state = newCase(previous.name);
  state.found.push(...previous.found.filter(id => quayClues.includes(id)));
  state.experiment = previous.experiment;
  state.route = previous.route === 'ship' ? 'store' : 'ship';
  state.screen = state.route + '1';
  return state;
}

export function available(state, choice) {
  return !choice.needs || choice.needs.some(id => state.shown.includes(id));
}

export function recordChoice(state, pick) {
  const key = state.screen;
  const choice = scenes[key].choices[pick];
  if (!available(state, choice)) return;
  state.history.push({key, pick});
  for (const id of choice.gives || []) {
    if (!state.found.includes(id)) state.found.push(id);
  }
  if (choice.flag) state.flags.push(choice.flag);
  state.screen = 'result';
}

function restoreExperiment(raw) {
  const fills = [12,16,20];
  const a = fills.includes(raw?.a) ? raw.a : 16;
  const b = fills.includes(raw?.b) ? raw.b : 16;
  const last = raw?.last;
  return {a, b, last: Array.isArray(last) && last.length === 2 && last[0] === a && last[1] === b ? [a,b] : null};
}

// Rebuild witness knowledge from the choices actually made on this route.
// Saved clue lists alone cannot introduce a witness, a seal or an order.
export function restoreCase(raw) {
  if (!raw || raw.version !== 1 || typeof raw.name !== 'string' || !Array.isArray(raw.history)
    || !Array.isArray(raw.found) || ![null,'ship','store'].includes(raw.route)) return null;
  const state = newCase(raw.name);
  state.route = raw.route;
  state.found.push(...new Set(raw.found.filter(id => quayClues.includes(id))));
  state.experiment = restoreExperiment(raw.experiment);
  let next = raw.route ? raw.route + '1' : null;
  const restoreInterview = () => {
    const interview = scenes[next]?.interview;
    if (!interview || !Array.isArray(raw.shown)) return;
    state.shown = [...new Set(raw.shown.filter(id =>
      state.found.includes(id) && Object.hasOwn(interview.replies, id)
    ))];
  };
  for (const item of raw.history) {
    if (!scenes[next] || next !== item?.key || !Number.isInteger(item.pick)) return null;
    restoreInterview();
    const choice = scenes[next].choices[item.pick];
    if (!choice || !available(state, choice)) return null;
    state.screen = next;
    recordChoice(state, item.pick);
    next = choice.to;
  }
  const screen = raw.screen;
  if (screen === next) restoreInterview();
  const onQuay = ['harbor','measure'].includes(screen);
  if (!raw.route) {
    if (!['opening','harbor','measure','routes'].includes(screen)) return null;
  } else if (screen === 'result') {
    if (!state.history.length) return null;
  } else if (next === 'board') {
    if (!['board','verdict','ending'].includes(screen) && !(onQuay && raw.excursion === true)) return null;
  } else if (next !== screen) return null;
  state.screen = screen;
  state.excursion = Boolean(raw.route && next === 'board' && onQuay);
  if (next === 'board') {
    state.board = normalizeBoard(raw.board, state.found, state.route);
    state.verdict = normalizeVerdict(raw.verdict,state);
    if (screen === 'ending' && !state.verdict.stand) state.screen = 'verdict';
  }
  return state;
}
