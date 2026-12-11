import {scenePresentation} from './visual.js';

const records = {
  counts: 'Die Zwölf an Bord und die Neun im Speicher.',
  way: 'Die beiden Zahlen und der Weg der drei Maße.',
  order: 'Die beiden Zahlen und der zweite Auftrag.',
  both: 'Die beiden Zahlen, der Weg und der zweite Auftrag.',
};

const guesses = {
  open: 'Ich lasse die Frage nach der Absicht offen.',
  mistake: 'Eine ausgelassene Buchung könnte den Streit ausgelöst haben.',
  cart: 'Ich vermute, dass der Rest auf dem Mühlenweg weiterfuhr.',
};

const commitments = {
  sabina: 'Ich bürge für die drei Maße aus Nasos Reserve. Mein Schreiblohn steht dafür ein, dass meine Mutter heute den Ofen füllen kann.',
  crew: 'Ich gebe die Barke frei und lasse den Lohn der Leute unangetastet. Zu Hause backen wir heute mit neun Maßen für unsere Kundschaft.',
};

function availableRecords(state) {
  const links = state.board?.links;
  const way = Boolean(links?.way?.length);
  const order = Boolean(links?.order?.length);
  return ['counts', ...(way ? ['way'] : []), ...(order ? ['order'] : []), ...(way && order ? ['both'] : [])];
}

function mayGuessCart(record, state) {
  return ['counts', 'order'].includes(record) && state.found.some(id => ['tracks', 'sherd'].includes(id));
}

export function normalizeVerdict(raw, state) {
  const record = availableRecords(state).includes(raw?.record) ? raw.record : 'counts';
  const guess = raw?.guess === 'mistake' || (raw?.guess === 'cart' && mayGuessCart(record, state)) ? raw.guess : 'open';
  const stand = ['sabina', 'crew'].includes(raw?.stand) ? raw.stand : '';
  return {record, guess, stand};
}

function node(tag, className, value) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (value) el.textContent = value;
  return el;
}

function action(label, className, handler) {
  const button = node('button', className, label);
  button.type = 'button';
  button.addEventListener('click', handler);
  return button;
}

function choiceGroup(legend, name, options, current, onPick) {
  const group = node('fieldset', 'settlement-group');
  group.append(node('legend', '', legend));
  for (const [value, text] of options) {
    const label = node('label', 'settlement-choice');
    const radio = node('input');
    radio.type = 'radio';
    radio.name = name;
    radio.value = value;
    radio.checked = current === value;
    radio.addEventListener('change', () => onPick(name, value));
    label.append(radio, node('span', '', text));
    group.append(label);
  }
  return group;
}

export function renderVerdict(container, {state, onChange, onSign, onBoard}) {
  let draft = normalizeVerdict(state.verdict, state);
  const page = node('section', 'settlement');
  const head = node('header', 'settlement-heading');
  const title = node('h1', '', 'Dein Wort am Anleger');
  title.tabIndex = -1;
  head.append(node('p', 'scene-place', 'Portus · Vor der Abfahrt'), title,
    node('p', 'settlement-intro', 'Der Bootsmann steht mit einem Fuß auf der Planke. Naso legt den Griffel zwischen euch. „Was davon soll ich in meine Rechnung übernehmen, ' + state.name + '?“'));
  const form = node('form', 'settlement-form');
  const groups = node('div', 'settlement-groups');
  const sign = node('button', 'primary', 'Die Abrechnung unterschreiben');
  sign.type = 'submit';
  sign.dataset.action = 'sign';
  sign.disabled = !draft.stand;
  const board = action('Zur Beweistafel', 'secondary', onBoard);
  const available = availableRecords(state);
  const guessGroup = choiceGroup('Was vermute ich?', 'guess', Object.entries(guesses), draft.guess, update);
  const cartRadio = guessGroup.querySelector('[value=cart]');
  const openRadio = guessGroup.querySelector('[value=open]');
  const updateCart = () => {
    const allowed = mayGuessCart(draft.record, state);
    cartRadio.disabled = !allowed;
    cartRadio.parentElement.hidden = !allowed;
    if (draft.guess === 'open') openRadio.checked = true;
  };

  function update(key, value) {
    draft = normalizeVerdict({...draft, [key]: value}, state);
    updateCart();
    sign.disabled = !draft.stand;
    onChange({...draft});
  }

  updateCart();
  const recordGroup = choiceGroup('Was bezeuge ich?', 'record',
    available.map(key => [key, records[key]]), draft.record, update);
  const standGroup = choiceGroup('Für wen stehe ich ein?', 'stand', Object.entries(commitments), draft.stand, update);
  groups.append(recordGroup, guessGroup, standGroup);
  if (available.length === 1) recordGroup.append(node('p', 'settlement-note', 'Du kannst weitere Beobachtungen auf der Beweistafel verknüpfen oder mit den beiden Zahlen abschließen.'));
  const actions = node('div', 'settlement-actions');
  actions.append(board, sign);
  form.append(groups, actions);
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (draft.stand) onSign({...draft});
  });
  page.append(head, form);
  container.replaceChildren(page);
}

const endingTitles = {
  counts: {sabina:'Dein Lohn für drei Maße', crew:'Eine offene Zeile'},
  way: {sabina:'Drei Maße für den Abend', crew:'Die freie Planke'},
  order: {sabina:'Ein Auftrag auf Kredit', crew:'Das Geld auf der Lohnbank'},
  both: {sabina:'Zwei Rechnungen am Ofen', crew:'Die letzte Leine'},
};

function account(state, record) {
  const lines = [
    'Felix meldet zwölf Modii Weizen beim Entladen für Sabina. Naso quittiert neun an der Schwelle des Speichers.',
  ];
  if (record === 'way' || record === 'both') {
    lines.push(state.route === 'ship'
      ? 'Tertius bezeugt mit seinem Zeichen die Übergabe der drei übrigen Maße. Er fuhr sie vor dem Speichertor von Felix’ Planke direkt zu Sabinas Mühlstein.'
      : 'Primas Aussage und ihr Empfangseintrag belegen die drei übrigen Maße. Sie fuhr mit ihnen von Felix’ Planke am Speichertor vorbei bis zu Sabinas Mühlstein.');
  }
  if (record === 'order' || record === 'both') {
    lines.push(state.route === 'ship'
      ? 'Der Aufseher hat auf der Lohntafel seinen Auftrag besiegelt. Er bestellte für die Frühschicht Brot aus Sabinas Korn und schuldet ihr dafür Ersatz.'
      : 'Sabinas Auftrag trägt das Zeichen des Aufsehers. Dasselbe Zeichen hing am Abholkorb. Er bestellte für die Frühschicht Brot aus Sabinas Korn. Der Ersatz ist offen.');
  }
  return lines;
}

export function renderEnding(container, {state, onReplay, onJournal}) {
  const {record, guess, stand} = normalizeVerdict(state.verdict, state);
  if (!stand) return;
  const forSabina = stand === 'sabina';
  const hasOrder = record === 'order' || record === 'both';
  container.replaceChildren();
  const paragraphs = forSabina ? [
    'Naso zieht deinen nächsten Schreiblohn als Pfand ein und öffnet die Reserve. Du hältst den Sack, während er dreimal das Maß abstreicht. Bei der letzten Handvoll fährt die Barke schon ohne euch.',
    hasOrder
      ? 'Am Abend hängt die Forderung an den Aufseher neben Sabinas Ofen. Bis er zahlt, wartet dein Lohn. Deine Mutter schiebt den letzten Laib über die Theke. Die Frau an der Tür hatte schon den leeren Korb umgedreht.'
      : 'Am Abend steht deine Mutter vor ihrer vollen Auslage. „Und was bringst du heute heim?“ Du zeigst ihr die leere Hand. Sie legt ein warmes Endstück hinein. Die letzte Kundin bekommt noch ihren Laib.',
  ] : [
    'Du gibst die Leine frei. Für den Fehlbetrag wird niemandem der Lohn abgezogen. Das Wasser unter der Planke glättet sich hinter dem Heck. Zum ersten Mal heute hörst du die Münzen, die jemand in einem Beutel zusammenschiebt.',
    hasOrder
      ? 'Sabina legt die Forderung bis morgen in die Truhe. Für ihre Stammkunden reichen die neun Maße heute nur bis zum vorletzten Brett. Sie geht mit dir zur wartenden Nachbarin, um ihr die kleinere Lieferung selbst zu sagen.'
      : 'Von den neun Maßen backt Sabina für ihre Stammkunden. Das letzte Brett bleibt leer. Du gehst zur Nachbarin, die dort sonst ihren Laib holt. Ihr vereinbart, dass ihr morgen als Erste ein Stück vom frischen Brot zusteht.',
  ];
  if (state.flags.includes('damaPrivate')) {
    paragraphs.unshift('Dama steht noch am Tau, als du Naso deine Tafel vorliest. Keinmal fällt sein Name. Als du die Abschrift zusammenklappst, fängt er wieder an, mit den anderen zu reden.');
  } else if (state.flags.includes('savedLoaf')) {
    paragraphs.push('Den Laib mit der dunklen Unterseite hebt Sabina für euch beide auf. An der Kruste erkennst du, wo dein Schieber ihn erwischt hat.');
  }
  const column = scenePresentation(container, {
    place:'Portus und Ostia · Am Abend', title:endingTitles[record][stand],
    art:forSabina ? 8 : 5,
    alt:forSabina ? 'In der Backstube prüfen zwei Frauen die Laibe für den Abend.' : 'Eine beladene Barke fährt im Abendlicht über den Tiber.',
    paragraphs,
  });

  const receipt = node('section', 'settlement-receipt');
  receipt.id = 'rechnung';
  receipt.setAttribute('aria-labelledby', 'receipt-heading');
  const h2 = node('h2', '', 'Abschrift der Abrechnung');
  h2.id = 'receipt-heading';
  receipt.append(h2, node('h3', '', 'Bezeugt'));
  for (const line of account(state, record)) receipt.append(node('p', '', line));
  receipt.append(node('h3', '', 'Vermutung'), node('p', '', guesses[guess]), node('h3', '', 'Vereinbart'),
    node('p', '', forSabina ? 'Drei Maße aus der Reserve gehen heute an Sabina. Dafür bürge ich mit meinem Schreiblohn.' : 'Die Barke fährt. Der Lohn für die Hafenarbeit wird ausgezahlt. Für unseren Verkauf bleiben heute neun Maße.'),
    node('p', 'settlement-signature', 'Unterzeichnet von ' + state.name));
  const buttons = node('div', 'settlement-actions');
  const replay = action('Einen anderen Weg spielen', 'primary', onReplay);
  replay.dataset.action = 'replay';
  buttons.append(action('Meine Wachstafel lesen', 'secondary', onJournal), replay);
  column.append(receipt, buttons);
}
