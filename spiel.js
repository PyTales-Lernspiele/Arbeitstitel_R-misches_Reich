import {renderCover, scenePresentation} from './visual.js';
import {scenes, evidence} from './story.js';
import {renderHarbor, renderMeasure} from './activities.js';
import {renderBoard} from './board.js';
import {renderVerdict, renderEnding, normalizeVerdict} from './settlement.js';
import {newCase, otherRoute, restoreCase, recordChoice, available, saveKey, legacyKey} from './state.js';

const game = document.querySelector('#game');
const panel = document.querySelector('#panel');
const journal = document.querySelector('#journal');

function read(key) {
  try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
}

let state = restoreCase(read(saveKey));
let cover = !state;

function persist() {
  try {
    localStorage.setItem(saveKey, JSON.stringify(state));
  } catch {
    const message = document.querySelector('#save-warning');
    if (message) message.hidden = false;
  }
}

function el(tag, text, cls) {
  const item = document.createElement(tag);
  if (text) item.textContent = text;
  if (cls) item.className = cls;
  return item;
}

function control(label, action, cls, handler) {
  const b = el('button',label,cls);
  b.type = 'button';
  b.dataset.action = action;
  b.addEventListener('click',handler);
  return b;
}

function personal(text) {
  const value = typeof text === 'function' ? text(state) : text;
  return value.replaceAll('{name}',() => state.name);
}

function go(screen) {
  state.screen = screen;
  persist();
  draw(true);
}

function start(name) {
  state = newCase(name);
  cover = false;
  go('opening');
}

function find(id) {
  if (!state.found.includes(id)) {
    state.found.push(id);
    persist();
  }
}

function openPanel(title, ...content) {
  panel.querySelector('#panelTitle').textContent = title;
  panel.querySelector('#panelBody').replaceChildren(...content);
  if (!panel.open) panel.showModal();
  panel.scrollTop = 0;
  panel.querySelector('.close').focus();
}

function countTablet() {
  const tablet = el('figure',null,'count-tablet');
  tablet.setAttribute('aria-label','Sabinas Weizen in Modii');
  for (const [label, count] of [['Felix · Schiff',12],['Naso · Speicher',9]]) {
    const leaf = el('div',null,'wax');
    const marks = el('span',null,'tallies');
    marks.setAttribute('aria-hidden','true');
    for (let i = 0; i < count; i++) {
      const stroke = el('i');
      stroke.style.animationDelay = i * 55 + 'ms';
      marks.append(stroke);
    }
    leaf.append(el('span',label),marks,el('strong',count + ' Modii'));
    tablet.append(leaf);
  }
  return tablet;
}

function showJournal() {
  if (!state) return;
  const list = el('ol',null,'tablet-entries');
  for (const id of state.found) {
    const clue = evidence[id];
    const row = el('li');
    row.append(el('small',clue.where),el('h3',clue.title),el('p',clue.text));
    list.append(row);
  }
  const entries = [countTablet(),list];
  if (state.shown.length) {
    const interview = scenes[state.route + '2'].interview;
    const notes = el('details',null,'tablet-path');
    notes.append(el('summary', 'Deine Nachfragen bei ' + interview.person));
    for (const id of state.shown) {
      notes.append(el('strong',evidence[id].title),el('p',interview.replies[id]));
    }
    entries.push(notes);
  }
  if (state.history.length) {
    const details = el('details',null,'tablet-path');
    details.append(el('summary','Die Entscheidungen auf deinem Weg'));
    const path = el('ol');
    for (const {key,pick} of state.history) {
      const row = el('li');
      const choice = scenes[key].choices[pick];
      row.append(el('strong',choice.label),el('p',personal(choice.result)));
      path.append(row);
    }
    details.append(path);
    entries.push(details);
  }
  openPanel('Wachstafel von ' + state.name,...entries);
}

function askReset() {
  const options = [];
  if (state.screen === 'ending') {
    const label = state.route === 'ship' ? 'Mit Prima durch den Speicher' : 'Mit Felix an Bord';
    options.push(el('p','Für den anderen Weg nimmst du deinen Namen, die Funde am Kai und deine Maßprobe mit. Die Aussagen und die Abrechnung dieses Wegs werden gelöscht.'),
      control(label,'other-route','primary',() => {
        state = otherRoute(state);
        cover = false;
        panel.close();
        go(state.screen);
      }));
  }
  openPanel('Eine neue Wachstafel beginnen?',
    ...options,
    el('p','Wenn du neu beginnst, ersetzt die nächste Ermittlung den Spielstand von ' + state.name + '.'),
    control('Spielstand ersetzen und ganz neu beginnen','reset','secondary',() => {
      try { localStorage.removeItem(saveKey); } catch { /* The in-memory case can still be closed. */ }
      state = null;
      cover = true;
      panel.close();
      draw(true);
    }));
}

function drawCover() {
  renderCover(game,{saved:state, start, resume:() => {cover = false; draw(true);}});
  if (state) {
    const block = game.querySelector('.cover-copy');
    block.append(control('Neu beginnen','restart','cover-reset',askReset));
  }
  const old = read(legacyKey);
  if (Array.isArray(old?.history) && old.history.length) {
    const archive = el('details',null,'legacy-game');
    archive.append(el('summary','Dein Spielweg aus der früheren Fassung'),
      el('p','Dein früherer Spielstand enthält ' + old.history.length + ' Entscheidungen. Mit einer neuen Wachstafel beginnt die Ermittlung am Kai. Dein bisheriger Spielweg bleibt hier lesbar.'));
    const list = el('ol');
    archive.addEventListener('toggle',async () => {
      if (!archive.open || list.childElementCount) return;
      const {oldChoices} = await import('./legacy.js');
      for (const item of old.history) {
        const label = oldChoices[item?.scene]?.[item?.pick];
        if (typeof label === 'string') list.append(el('li',label));
      }
    });
    archive.append(list);
    game.append(archive);
  }
}

function opening() {
  const article = scenePresentation(game,{
    place:'Portus · Am Vormittag',title:'Zwei Tafeln, eine Lieferung',art:1,
    alt:'Die Schreiberin betrachtet die Wachstafel am Kai. Daneben steht ein mit Weizen gefüllter Modius.',
    paragraphs:[
      'Aus deiner Tasche fällt eine Brotkruste. Du hebst sie auf und steckst sie zurück. Deine Mutter hat sie dir mitgegeben, noch warm. „' + state.name + ', bring mir den Weizen, bevor ich den Ofen ein zweites Mal heize.“',
      'Felix hält dir seine Wachstafel hin. Zwölf Striche unter Sabinas Namen, einer für jeden Modius Weizen. „Hab jedes Maß am Schiffsrand selbst abgegeben.“ Naso schiebt seine Tafel daneben. Neun. „Und jedes, das durch mein Tor kam, hab ich hier.“',
      'Das Flussboot nimmt den Rest der Ladung nach Rom mit. „Bis zum Nachmittag“, sagt der Bootsmann. Naso bezahlt dich fürs Schreiben. Heute sollst du die Abrechnung gegenzeichnen, und ausgerechnet darauf steht der Name deiner Mutter. Du legst die Tafeln nebeneinander und ritzt beide Zahlen in dein eigenes Wachs.',
    ],
  });
  article.append(countTablet(),control('Den Kai untersuchen','harbor','primary',() => go('harbor')));
}

function routes() {
  const article = scenePresentation(game,{
    place:'Portus · Vor der Abfahrt',title:'Wessen Spur folgst du?',art:0,
    alt:'Säcke und Körbe mit Weizen liegen vor dem vertäuten Segelschiff am Kai von Portus.',
    paragraphs:[
      'Felix klettert die Planke hinauf. Vom Speicher her hebt Naso die Hand. Prima, die mit deiner Mutter backt, hat noch einen Platz auf ihrem Wagen nach Ostia. Für beide Wege reicht der Nachmittag nicht.',
    ],
  });
  for (const [route,label,detail] of [
    ['ship','Mit Felix zur Schiffsbesatzung','An Deck beginnen und die Träger vor der Abfahrt finden.'],
    ['store','Mit Naso durch den Speicher','Die Annahme prüfen und mit Prima zu Sabinas Ofen fahren.'],
  ]) {
    const b = control(label,route,'choice route-choice',() => {
      state.route = route;
      go(route + '1');
    });
    b.dataset.route = route;
    b.append(el('span',detail));
    article.append(b);
  }
  article.append(control('Noch einmal am Kai nachsehen','back-to-quay','secondary',() => go('harbor')));
}

function decision(choice, pick) {
  const button = control(choice.label,'choose',choice.needs ? 'primary joint-choice' : 'choice',() => {
    recordChoice(state,pick);
    persist();
    draw(true);
  });
  return button;
}

function interviewPanel(scene) {
  const interview = scene.interview;
  const box = el('details',null,'interview');
  box.append(el('summary',interview.title),el('p',interview.prompt));
  const prompts = el('div',null,'prompts');
  const answer = el('div',null,'answer');
  answer.setAttribute('role','status');
  answer.setAttribute('aria-atomic','true');
  const extraPick = scene.choices.findIndex(choice => choice.needs);
  const extra = decision(scene.choices[extraPick],extraPick);
  function show(id) {
    for (const btn of prompts.children) {
      btn.setAttribute('aria-pressed',String(btn.dataset.clue === id));
    }
    answer.textContent = interview.replies[id] || '';
    extra.hidden = !available(state,scene.choices[extraPick]);
  }
  for (const id of state.found) {
    if (!Object.hasOwn(interview.replies,id)) continue;
    const ask = control(evidence[id].title,'ask','secondary',() => {
      state.shown = state.shown.filter(key => key !== id);
      state.shown.push(id);
      persist();
      show(id);
      answer.scrollIntoView({block:'nearest'});
    });
    ask.dataset.clue = id;
    prompts.append(ask);
  }
  box.append(prompts,answer,extra);
  box.open = state.shown.length > 0;
  show(state.shown.at(-1));
  return box;
}

function routeScene() {
  const scene = scenes[state.screen];
  const article = scenePresentation(game,{...scene,paragraphs:scene.paragraphs.map(personal)});
  if (scene.interview) article.append(interviewPanel(scene));
  scene.choices.forEach((choice,pick) => {
    if (!choice.needs) article.append(decision(choice,pick));
  });
}

function result() {
  const {key,pick} = state.history.at(-1);
  const scene = scenes[key];
  const choice = scene.choices[pick];
  const article = scenePresentation(game,{
    place:scene.place, title:choice.label, paragraphs:[personal(choice.result)],
    art:scene.resultArt ?? scene.art, alt:scene.resultAlt ?? scene.alt,
  });
  for (const id of choice.gives || []) {
    article.append(el('p','Auf deiner Wachstafel · ' + evidence[id].title,'new-evidence'));
  }
  article.append(control(choice.to === 'board' ? 'Die Beweistafel ausbreiten' : 'Weitergehen','continue','primary',() => go(choice.to)));
}

function returnFromQuay(firstDestination) {
  const next = state.excursion ? 'board' : firstDestination;
  state.excursion = false;
  go(next);
}

function fieldwork() {
  const back = state.excursion ? 'Zurück zur Beweistafel' : null;
  if (state.screen === 'harbor') {
    renderHarbor(game,{found:state.found,onFind:find,onContinue:() => returnFromQuay('measure'),label:back || 'Die Hohlmaße ausprobieren'});
  } else {
    renderMeasure(game,{experiment:state.experiment,onFind:find,onChange:value => {
      state.experiment = value;
      persist();
    },onContinue:() => returnFromQuay('routes'),label:back || 'Einen Ermittlungsweg wählen'});
  }
}

function revisit(screen) {
  state.excursion = true;
  go(screen);
}

function board() {
  renderBoard(game,{state,onChange:value => {state.board = value; persist();},
    onFinish:() => go('verdict'),onHarbor:() => revisit('harbor'),onMeasure:() => revisit('measure')});
}

function verdict() {
  renderVerdict(game,{state,onBoard:() => go('board'),
    onChange:value => {state.verdict = value; persist();},
    onSign:value => {
      state.verdict = normalizeVerdict(value,state);
      if (state.verdict.stand) go('ending');
    }});
}

function draw(focus = false) {
  game.replaceChildren();
  journal.disabled = !state;
  if (cover) drawCover();
  else if (state.screen === 'opening') opening();
  else if (state.screen === 'routes') routes();
  else if (state.screen === 'result') result();
  else if (scenes[state.screen]) routeScene();
  else if (state.screen === 'board') board();
  else if (state.screen === 'verdict') verdict();
  else if (state.screen === 'ending') renderEnding(game,{state,onReplay:askReset,onJournal:showJournal});
  else fieldwork();
  if (focus) {
    window.scrollTo(0,0);
    (game.querySelector('h1') || game).setAttribute('tabindex','-1');
    (game.querySelector('h1') || game).focus({preventScroll:true});
  }
}

journal.addEventListener('click',showJournal);
panel.querySelector('.close').addEventListener('click',() => panel.close());
document.querySelector('#home').addEventListener('click',() => {
  cover = true;
  draw(true);
});
// Returning with the browser's Back button can restore a frozen page from cache.
window.addEventListener('pageshow',event => {
  if (!event.persisted) return;
  state = restoreCase(read(saveKey));
  cover = !state || cover;
  draw();
});
draw();
