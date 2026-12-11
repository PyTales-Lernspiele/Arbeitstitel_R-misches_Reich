import {evidence} from './story.js';

const claims = {
  way: {
    question: 'Gingen die drei Maße vor dem Speichertor zur Mühle ab?',
    finding: 'Drei Maße kamen auf direktem Weg bei Sabinas Mühle an.',
  },
  order: {
    question: 'Gab es für Sabinas Korn einen zweiten Auftrag?',
    finding: 'Der Aufseher bestellte Brot für die Frühschicht. Der Ersatz für Sabinas Korn steht aus.',
  },
  vessels: {
    question: 'Fasst das Schiffsmaß weniger als das Speichermaß?',
    finding: 'Beide Gefäße fassen gestrichen gleich viel.',
  },
};

function hasPair(picks, first, second) {
  return picks.includes(first) && picks.includes(second);
}

function supportingPair(claim, picks, route) {
  if (claim === 'vessels') {
    for (const other of ['counts', 'level']) {
      if (hasPair(picks, other, 'rim')) return [other, 'rim'];
    }
    return [];
  }
  const sources = claim === 'way' ? {ship: 'handoff', store: 'delivery'}
    : {ship: 'orderShip', store: 'orderOven'};
  const witness = sources[route];
  return witness && hasPair(picks, 'counts', witness) ? ['counts', witness] : [];
}

function assess(claim, picks, route) {
  if (picks.length < 2) return 'short';
  if (picks.length > 2) return 'many';
  if (supportingPair(claim, picks, route).length) return claim === 'vessels' ? 'refuted' : 'proved';
  if (claim === 'vessels') return picks.includes('rim') ? 'gap' : 'missing-rim';
  if (hasPair(picks, 'cord', 'tracks') || hasPair(picks, 'sherd', 'tracks')) return 'lead';
  return 'gap';
}

export function normalizeBoard(raw, found, route) {
  const available = new Set(Array.isArray(found) ? found : []);
  const keep = ids => Array.isArray(ids)
    ? [...new Set(ids.filter(id => typeof id === 'string' && Object.hasOwn(evidence, id) && available.has(id)))]
    : [];
  const claim = Object.hasOwn(claims, raw?.claim) ? raw.claim : 'way';
  const picks = keep(raw?.picks);
  const links = {};
  for (const key of Object.keys(claims)) {
    // A previous connection survives only with the observations that supported it.
    links[key] = supportingPair(key, keep(raw?.links?.[key]), route);
  }
  const feedback = raw?.feedback === assess(claim, picks, route) ? raw.feedback : null;
  return {claim, picks, links, feedback};
}

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function control(label, className, handle) {
  const node = element('button', className, label);
  node.type = 'button';
  node.addEventListener('click', handle);
  return node;
}

function feedbackText(board, found, route) {
  const {claim, picks, feedback} = board;
  switch (feedback) {
    case 'proved':
      if (claim === 'order') {
        return ['Der zweite Auftrag ist belegt', claims.order.finding +
          ' Auf den Zähltäfelchen steht Sabina als Empfängerin. Auf dem geprüften Auftrag stehen die Frühschicht und der offene Ersatz.'];
      }
      return ['Der Weg ist belegt', claims.way.finding +
        ' Die beiden Zahlen passen zur bezeugten Fahrt. Felix zählte an der Planke, Naso innen am Tor.'];
    case 'refuted':
      return ['Die Maßhypothese ist widerlegt',
        'Du hast das Korn aus dem einen gestrichenen Maß in das andere geschüttet. Es reichte wieder genau an den Rand. Unterschiedlich große Gefäße erklären die drei fehlenden Maße also nicht. Wie hoch am Morgen gefüllt wurde, ist eine eigene Frage.'];
    case 'missing-rim':
      return found.includes('rim')
        ? ['Vergleiche deine Gegenbeobachtung', 'Du hast beide Gefäße am Messtisch untersucht. Verbinde diesen Eintrag mit den zwei Zählungen oder mit einer schon gemachten Randprobe.']
        : ['Eine Gegenprobe am Kai', 'Zwei Zahlen sagen nichts über die Größe der Gefäße. Am Messtisch auf dem Kai stehen die beiden benutzten Maße. Fülle das eine bis zum Rand und schütte es in das andere. Was geschieht an der Lippe?'];
    case 'lead':
      if (claim === 'way' && picks.includes('sherd')) {
        return ['Eine begründete Vermutung', 'Die Rillen führen zum Mühlenweg. Auf der Scherbe stehen drei Striche und „Mühle“. Zusammen sprechen sie für eine Fahrt dorthin. Die Ankunft am Mühlstein bezeugen sie noch nicht.'];
      }
      if (picks.includes('cord')) {
        return ['Eine begründete Vermutung', 'Der rote Faden erinnert dich an den Brotkorb der Frühschicht. Vor dem Speicher zweigt eine Fahrspur ab. Das könnte zusammengehören. Weder Faden noch Rillen nennen den Auftraggeber oder bestätigen eine Übergabe.'];
      }
      return ['Die Spur bleibt offen', 'Die Scherbe nennt ein Ziel, und die Radspuren weisen in diese Richtung. Wer das Korn bestellte und wer dafür aufkommt, steht auf keinem dieser beiden Belege.'];
    case 'short':
      return ['Was gehört zusammen?', 'Wähle genau zwei Beobachtungen aus deiner Wachstafel, deren Zusammenhang du prüfen willst.'];
    case 'many':
      return ['Welche zwei gehören zusammen?', 'Lass genau die zwei Einträge liegen, mit denen du diese Behauptung prüfen möchtest. Entferne die Häkchen an den übrigen.'];
    case 'gap':
      if (claim === 'vessels') return ['Die Verbindung hat eine Lücke',
        'Dein Vergleich am Messtisch beantwortet die Frage nach dem Gefäß. Lege daneben die ursprünglichen Zählungen oder deine Randprobe, um den Widerspruch festzuhalten.'];
      if (!picks.includes('counts') && supportingPair(claim, ['counts', ...picks], route).length) {
        return ['Welche Lieferung ist gemeint?', 'Lege neben diesen Beleg den Eintrag mit den ursprünglichen Zahlen. Dann lässt sich die Beobachtung derselben strittigen Lieferung zuordnen.'];
      }
      return claim === 'way'
        ? ['Die Übergabe bleibt offen', 'Welche dieser Beobachtungen zeigt, dass gerade drei Maße aus Sabinas Partie vor dem Tor abzweigten und ihre Mühle erreichten? Eine Zahl oder ein Ziel für sich reicht dafür nicht.']
        : ['Wer steht für das Korn ein?', 'Auf welchen deiner Belege sind Bestellung, Empfänger und ausstehender Ersatz zurückzuführen? Mit dieser Verbindung allein lässt sich der Preis noch niemandem zurechnen.'];
    default:
      return null;
  }
}

export function renderBoard(container, {state, onChange, onFinish, onHarbor, onMeasure}) {
  const found = state.found.filter(id => Object.hasOwn(evidence, id));
  const route = state.route;
  let board = normalizeBoard(state.board, found, route);
  const section = element('section', 'board-page');
  const heading = element('header', 'board-heading');
  const title = element('h1', '', 'Die Beweistafel');
  title.tabIndex = -1;
  heading.append(element('p','board-kicker','Portus · Vor der Abrechnung'), title,
    element('p','','Vor dir liegen die Einträge deiner Wachstafel. Welche Beobachtungen tragen denselben Schluss?'));

  const workspace = element('div', 'board-workspace');
  const questions = element('aside','board-claims');
  const buttons = element('div', 'board-claim-list');
  const claimsUI = new Map();
  const glyphs = {
    way: '<path d="M3 9h12l-2 7H6L3 6H1m14 4 5-4"/><circle cx="7" cy="18" r="2"/><circle cx="13" cy="18" r="2"/>',
    order: '<path d="M4 5h14v14H4zM7 9h8m-8 3h7m-7 3h4"/>',
    vessels: '<ellipse cx="11" cy="7" rx="8" ry="3"/><path d="m3 7 1 11q6 4 14 0l1-11"/>',
  };
  for (const [id, info] of Object.entries(claims)) {
    const key = element('span', 'board-glyph');
    key.innerHTML = '<svg width="20" height="20" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round">' + glyphs[id] + '</svg>';
    key.setAttribute('aria-hidden','true');
    const status = element('small','board-saved');
    const choice = control('', 'board-claim', () => {
      if (board.claim === id) return;
      update({...board, claim:id, picks:[], feedback:null});
    });
    choice.dataset.claim = id;
    choice.append(key, element('span','board-question',info.question), status);
    buttons.append(choice);
    claimsUI.set(id, {choice, status});
  }
  questions.append(element('h2','','Welche Frage prüfst du?'),buttons);
  const table = element('section','board-table');
  const cards = element('div','board-cards');
  const checks = new Map();
  for (const id of found) {
    const record = evidence[id];
    const card = element('label','board-card');
    const check = element('input');
    check.type = 'checkbox';
    check.value = id;
    check.setAttribute('aria-label', record.title);
    check.addEventListener('change', () => {
      const picks = check.checked ? [...board.picks,id] : board.picks.filter(key => key !== id);
      update({...board,picks,feedback:null});
    });
    const copy = element('span','board-card-copy');
    copy.append(element('small','board-origin',record.where),element('strong','board-name',record.title),
      element('span','board-text',record.text));
    card.append(check,copy);
    cards.append(card);
    checks.set(id,check);
  }
  const combine = element('div','board-combine');
  const selection = element('span','board-selection');
  const test = control('Belegpaar prüfen','primary board-check', () => {
    const feedback = assess(board.claim,board.picks,route);
    const links = {...board.links};
    if (feedback === 'proved' || feedback === 'refuted') {
      links[board.claim] = supportingPair(board.claim,board.picks,route);
    }
    update({...board,links,feedback});
    response.scrollIntoView({block:'nearest'});
  });
  combine.append(selection,test);
  table.append(element('h2','','Deine Beobachtungen'),
    element('p','board-instructions','Wähle genau zwei Einträge für eine Verbindung.'),cards,combine);
  workspace.append(questions,table);
  const response = element('div','board-feedback');
  response.setAttribute('role','status');
  response.setAttribute('aria-atomic','true');
  const records = element('section','board-records');
  const footer = element('nav','board-footer');
  footer.setAttribute('aria-label','Weitere Schritte');
  const tools = element('div','board-tool-links');
  const kai = control('Zurück zum Hafenbild','secondary board-kai',onHarbor);
  const lab = control('Zum Maßversuch','secondary board-lab',onMeasure);
  const finish = control('Zur Abrechnung','primary board-finish',onFinish);
  tools.append(kai,lab);
  footer.append(tools,finish);
  section.append(heading,workspace,response,records,footer);
  container.replaceChildren(section);

  function update(draft) {
    board = normalizeBoard(draft,found,route);
    onChange(board);
    sync();
  }
  function sync() {
    for (const [id,{choice,status}] of claimsUI) {
      choice.setAttribute('aria-pressed',String(id === board.claim));
      status.textContent = board.links[id].length ? (id === 'vessels' ? 'Widerlegt' : 'Belegt') : '';
    }
    for (const [id,check] of checks) check.checked = board.picks.includes(id);
    selection.textContent = board.picks.length + ' ' + (board.picks.length === 1 ? 'Eintrag gewählt' : 'Einträge gewählt');
    response.replaceChildren();
    const text = feedbackText(board,found,route);
    response.hidden = !text;
    if (text) {
      response.dataset.kind = board.feedback;
      response.append(element('h2','',text[0]),element('p','',text[1]));
    }
    const seekRim = board.feedback === 'missing-rim' && !found.includes('rim');
    if (seekRim) {
      kai.textContent = 'Den Messtisch am Kai untersuchen';
      response.append(kai);
    } else {
      kai.textContent = 'Zurück zum Hafenbild';
      tools.prepend(kai);
    }
    records.replaceChildren();
    const list = element('ul');
    for (const [id,pair] of Object.entries(board.links)) {
      if (!pair.length) continue;
      const row = element('li');
      const thread = element('div','board-thread');
      const knot = element('span','board-knot','⟷');
      knot.setAttribute('aria-hidden','true');
      thread.append(element('span','',evidence[pair[0]].title),knot,element('span','',evidence[pair[1]].title));
      row.append(element('strong','board-record-title',claims[id].finding),thread);
      list.append(row);
    }
    records.hidden = !list.childElementCount;
    if (list.childElementCount) records.append(element('h2','','Festgehaltene Verbindungen'),list);
  }
  sync();
}
