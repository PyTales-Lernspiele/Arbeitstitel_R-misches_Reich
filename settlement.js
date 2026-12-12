import {scenePresentation} from './visual.js';

const records = {
  counts: 'Die Zwölf an Bord und die Neun im Speicher.',
  way: 'Die beiden Zahlen und der Weg der drei Maße.',
  order: 'Die beiden Zahlen und der zweite Auftrag.',
  both: 'Die beiden Zahlen, der Weg und der zweite Auftrag.',
};

const guesses = {
  open: 'Ob jemand das mit Absicht getan hat, lasse ich offen.',
  mistake: 'Vielleicht hat jemand vergessen, etwas einzutragen.',
  cart: 'Ich vermute, dass der Rest auf dem Mühlenweg weiterfuhr.',
  quarter: 'Vielleicht fehlte an Bord bei jeder Füllung ein Viertel.',
};

const commitments = {
  sabina: 'Ich setze meinen Schreiblohn als Pfand ein. Dafür gibt Naso meiner Mutter heute drei Maße aus seiner Reserve.',
  crew: 'Ich lasse die Barke ablegen. Die Leute behalten ihren ganzen Lohn. Für unsere Kundschaft backen wir heute mit neun Maßen.',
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

function mayGuessQuarter(state) {
  return state.found.includes('portion') && !state.found.some(id => ['sealShip', 'handoff', 'delivery'].includes(id));
}

function privateEvidence(available, record) {
  const omitWay = available.includes('way') && ['counts', 'order'].includes(record);
  const omitOrder = available.includes('order') && ['counts', 'way'].includes(record);
  if (omitWay && omitOrder) return 'Den Weg der drei Maße und den zweiten Auftrag behältst du für dich. In Nasos Rechnung bleibt die Lücke zwischen zwölf und neun offen.';
  if (omitWay) return 'Den Beleg für die Fahrt zur Mühle behältst du für dich. So bleibt in der Rechnung offen, wohin die drei Maße gelangt sind.';
  if (omitOrder) return 'Den zweiten Auftrag behältst du für dich. In der Rechnung fehlt dann, wer Sabina das Korn ersetzen muss.';
  return '';
}

export function normalizeVerdict(raw, state) {
  const record = availableRecords(state).includes(raw?.record) ? raw.record : 'counts';
  const allowed = raw?.guess === 'mistake' || (raw?.guess === 'cart' && mayGuessCart(record, state))
    || (raw?.guess === 'quarter' && mayGuessQuarter(state));
  const guess = allowed ? raw.guess : 'open';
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
  const board = action('Zur Beweistafel', 'secondary', onBoard);
  const available = availableRecords(state);
  const possibleGuesses = Object.entries(guesses).filter(([id]) => id !== 'quarter' || mayGuessQuarter(state));
  const guessGroup = choiceGroup('Was vermute ich?', 'guess', possibleGuesses, draft.guess, update);
  const cartRadio = guessGroup.querySelector('[value=cart]');
  const openRadio = guessGroup.querySelector('[value=open]');
  const recordGroup = choiceGroup('Was bezeuge ich?', 'record',
    available.map(key => [key, records[key]]), draft.record, update);
  const reminder = node('div', 'settlement-reminder');
  const message = node('p');
  message.setAttribute('role', 'status');
  const revise = action('Aussage ändern', 'secondary', () => {
    recordGroup.querySelector(':checked').focus();
    recordGroup.scrollIntoView({block: 'center'});
  });
  reminder.append(message, revise);

  function refreshChoices() {
    const allowed = mayGuessCart(draft.record, state);
    cartRadio.disabled = !allowed;
    cartRadio.parentElement.hidden = !allowed;
    if (draft.guess === 'open') openRadio.checked = true;
    const note = privateEvidence(available, draft.record);
    reminder.hidden = !note;
    if (message.textContent !== note) message.textContent = note;
    sign.disabled = !draft.stand;
  }

  function update(key, value) {
    draft = normalizeVerdict({...draft, [key]: value}, state);
    refreshChoices();
    onChange({...draft});
  }

  refreshChoices();
  const standGroup = choiceGroup('Für wen stehe ich ein?', 'stand', Object.entries(commitments), draft.stand, update);
  groups.append(recordGroup, guessGroup, standGroup);
  if (available.length === 1) recordGroup.append(node('p', 'settlement-note', 'Du kannst weitere Beobachtungen auf der Beweistafel verknüpfen oder mit den beiden Zahlen abschließen.'));
  const actions = node('div', 'settlement-actions');
  actions.append(board, sign);
  form.append(groups, reminder, actions);
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (draft.stand) onSign({...draft});
  });
  page.append(head, form);
  container.replaceChildren(page);
}

// Naso answers only what the player reads aloud, even when the private
// tablet could settle another part of the case.
const endings = {
  counts: {
    quay: '„Wessen Namen soll ich neben die fehlenden drei schreiben?“ Naso wartet. Du schiebst ihm die Tafel zurück. „Lass die Zeile frei.“',
    sabina: {
      title: 'Dein Lohn für drei Maße',
      evening: 'Die letzte Kundin bekommt ihren Laib. Als deine Mutter nach deinem Lohn fragt, legst du ihr die harte Brotkruste vom Morgen in die Hand. „Mehr hab ich heute nicht.“ Sie setzt sich neben dich und bricht die Kruste entzwei.',
    },
    crew: {
      title: 'Eine offene Zeile',
      evening: 'Am Abend wartet eine Nachbarin vor dem leeren Brett. „Und morgen?“ Du drehst die Tafel um. Auf die Rückseite schreibst du ihren Namen für den ersten Laib. Sie schaut dir dabei zu, bis zum letzten Buchstaben.',
    },
  },
  way: {
    quay: 'Du zeichnest mit dem Griffel eine Gabelung ins Wachs. „Neun durch dein Tor, drei direkt zur Mühle.“ Naso fährt beide Wege mit dem Finger nach. „Zwölf“, sagt er. „Also stimmt auch Felix’ Zahl.“',
    sabina: {
      title: 'Drei Maße für den Abend',
      evening: 'Am Abend ist das letzte Brot verkauft. Sabina sieht die Gabelung auf deiner Tafel. „Und wer ersetzt dir jetzt deinen Lohn?“ Du lässt unter dem Weg zur Mühle Platz für einen Namen. „Dafür brauche ich morgen eine zweite Rechnung.“',
    },
    crew: {
      title: 'Die freie Planke',
      evening: 'Die letzte Kundin bekommt heute nur einen halben Laib. Sie zahlt die Hälfte. Sabina zeichnet mit dem Finger dieselben zwei Wege ins Mehl. „Und wo steht, wer das Korn bezahlt?“ In deiner Abschrift fehlt diese Zeile.',
    },
  },
  order: {
    quay: '„Der Aufseher hat das Brot für die Frühschicht bestellt. Er schuldet Sabina Korn.“ Naso schreibt den Namen auf. „Wie viel genau?“ Du hältst seinen Griffel an. „Der Auftrag allein sagt uns das nicht.“',
    sabina: {
      title: 'Ein Auftrag auf Kredit',
      evening: 'Für jede Kundin ist Brot da. Sabina steckt die Abschrift in ihre Truhe. „Morgen gehen wir zu zweit zum Aufseher. Wir zählen mit ihm nach.“ Zum ersten Mal heute hörst du sie von morgen reden.',
    },
    crew: {
      title: 'Das Geld auf der Lohnbank',
      evening: 'Das letzte Brett in der Backstube bleibt leer. Die Nachbarin klopft schon an die Tür. „Ich sag es ihr“, bietest du an. „Wir beide“, sagt Sabina. „Und morgen gehen wir zum Aufseher und klären die Menge.“',
    },
  },
  both: {
    quay: 'Naso will die Zwölf aus dem Wachs streichen. „Warte!“ Du schreibst die Neun daneben. „Die übrigen drei gingen vor deinem Tor direkt zur Mühle. Daraus hat Mutter für die Frühschicht gebacken.“ Naso dreht den Griffel um. „Dann schuldet der Aufseher Sabina drei Maße.“',
    sabina: {
      title: 'Zwei Rechnungen am Ofen',
      evening: 'Der letzte Laib geht über die Theke. Sabina legt zwei Tafeln nebeneinander. Auf der einen steht die Schuld des Aufsehers. Auf der anderen erkennt sie deinen Namen. „Sobald er das Korn bringt, holen wir deinen Lohn zurück.“',
    },
    crew: {
      title: 'Die letzte Leine',
      evening: 'Am Abend reicht das Brot nur bis zur vorletzten Kundin. Sabina holt die Nachbarin an den Tisch. „Der Aufseher schuldet uns drei Maße Weizen“, erklärt sie. „Und wir dir morgen das erste Brot.“ Darunter setzt deine Mutter ihr eigenes Zeichen.',
    },
  },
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
  const resolution = endings[record];
  const ending = resolution[stand];
  container.replaceChildren();
  const paragraphs = [resolution.quay];
  if (guess === 'quarter') {
    paragraphs.push('Du zeichnest in den Staub, wie hoch das Korn im Versuch stand. „Zwölfmal so viel ergäbe genau neun.“ Naso kniet sich daneben. „Gute Rechnung. Hast du gesehen, wie sie es eingefüllt haben?“ Du schüttelst den Kopf. Er lässt die Zeichnung im Staub.');
  }
  if (state.flags.includes('damaPrivate')) {
    paragraphs.push('Dama steht noch am Tau. Beim Vorlesen hast du seinen Namen für dich behalten. Jetzt hörst du ihn wieder mit den anderen reden.');
  }
  if (state.flags.includes('queueWitness')) {
    paragraphs.push('Hinter dir quietscht ein Rad. Tertius zeigt dir im Vorbeifahren seine Münze. Er hat seinen Platz in der Schlange behalten.');
  }
  paragraphs.push(forSabina
    ? 'Naso behält deinen Schreiblohn als Pfand. Du hältst den Sack für die drei Maße aus der Reserve auf. Als das letzte Korn hineinfällt, legt die Barke ab.'
    : 'Du löst die Leine. Die Barke legt ab und jeder behält seinen vollen Lohn. Für den Laden deiner Mutter bleiben neun Maße.');
  if (state.flags.includes('ovenWitness')) {
    paragraphs.push('In der Backstube klopft Prima auf die dunkle Unterseite des Laibs. „Morgen machen wir’s wieder so. Ich lese vor, du hältst den Schieber. Abgemacht?“');
  } else if (state.flags.includes('savedLoaf')) {
    paragraphs.push('Zurück in der Backstube suchst du den Laib mit der dunklen Unterseite. „Der war als Erster weg“, sagt Sabina.');
  }
  paragraphs.push(ending.evening);
  if (record !== 'counts' || !forSabina) {
    paragraphs.push('Beim Aufräumen findest du die Brotkruste vom Morgen in deiner Tasche. Du brichst sie entzwei. Das größere Stück schiebst du deiner Mutter zu.');
  }
  const column = scenePresentation(container, {
    place:'Portus und Ostia · Am Abend', title:ending.title,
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
