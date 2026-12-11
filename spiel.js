import {renderCover, scenePresentation} from './visual.js';
import {scenes, evidence} from './story.js';
import {renderHarbor, renderMeasure} from './activities.js';
import {renderBoard} from './board.js';
import {renderVerdict, renderEnding, normalizeVerdict} from './settlement.js';
import {newCase, restoreCase, recordChoice, saveKey, legacyKey} from './state.js';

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
  panel.querySelector('.close').focus();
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
  const entries = [el('p','Deine Beobachtungen und die Aussagen, die du festgehalten hast.'),list];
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
  openPanel('Eine neue Wachstafel beginnen?',
    el('p','Wenn du neu beginnst, ersetzt die nächste Ermittlung den Spielstand von ' + state.name + '.'),
    control('Spielstand ersetzen','reset','primary',() => {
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
    alt:'Mit dem Griffel in der Hand steht eine Schreiberin neben einem Getreidemaß am Kai.',
    paragraphs:[
      'Aus deiner Tasche fällt eine Brotkruste. Du hebst sie auf und steckst sie zurück. Deine Mutter hat sie dir mitgegeben, noch warm. „' + state.name + ', bring mir den Weizen, bevor ich den Ofen ein zweites Mal heize.“',
      'Felix hält dir seine Wachstafel hin. Unter Sabinas Namen stehen zwölf Striche. „Hab jedes Maß am Schiffsrand selbst abgegeben.“ Naso schiebt seine Tafel daneben. Neun. „Und jedes, das durch mein Tor kam, hab ich hier.“ Du kennst ihre Hände gut genug, um die Schrift auch ohne Namen zu erkennen.',
      'Das Flussboot nimmt den Rest der Ladung nach Rom mit. „Bis zum Nachmittag“, sagt der Bootsmann. Naso bezahlt dich fürs Schreiben. Heute sollst du die Abrechnung gegenzeichnen, und ausgerechnet darauf steht der Name deiner Mutter. Du legst die Tafeln nebeneinander und ritzt beide Zahlen in dein eigenes Wachs.',
    ],
  });
  article.append(control('Den Kai untersuchen','harbor','primary',() => go('harbor')));
}

function routes() {
  const article = scenePresentation(game,{
    place:'Portus · Vor der Abfahrt',title:'Wessen Spur folgst du?',art:0,
    alt:'Träger stehen zwischen dem Segelschiff und dem steinernen Kai von Portus.',
    paragraphs:[
      'Felix klettert die Planke hinauf. Vom Speicher her hebt Naso die Hand. Auf Primas Wagen ist noch ein Platz frei für die Fahrt zu deiner Mutter nach Ostia. Für beide Wege reicht der Nachmittag nicht.',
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
}

function routeScene() {
  const scene = scenes[state.screen];
  const article = scenePresentation(game,{...scene,paragraphs:scene.paragraphs.map(personal)});
  scene.choices.forEach((choice,pick) => article.append(control(choice.label,'choose','choice',() => {
    recordChoice(state,pick);
    persist();
    draw(true);
  })));
}

function result() {
  const {key,pick} = state.history.at(-1);
  const scene = scenes[key];
  const choice = scene.choices[pick];
  const article = scenePresentation(game,{...scene,title:choice.label,paragraphs:[personal(choice.result)]});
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
