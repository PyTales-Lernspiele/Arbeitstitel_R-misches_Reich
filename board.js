import {evidence} from './story.js';

const claims = {
  way: {
    question: 'Gingen die drei Maße direkt vom Schiff zur Mühle?',
    next: 'Den Weg des Korns prüfen',
    finding: 'Drei Maße kamen auf direktem Weg bei Sabinas Mühle an.',
    ship: {required: 'handoff', partners: ['counts', 'sealShip', 'tracks']},
    store: {required: 'delivery', partners: ['counts', 'sherd', 'tracks']},
  },
  order: {
    question: 'Gab es für Sabinas Korn einen zweiten Auftrag?',
    next: 'Den Auftrag prüfen',
    finding: 'Der Aufseher bestellte Brot für die Frühschicht. Der Ersatz für Sabinas Korn steht aus.',
    ship: {required: 'orderShip', partners: ['counts', 'handoff', 'cord']},
    store: {required: 'orderOven', partners: ['counts', 'delivery', 'cord']},
  },
  vessels: {
    question: 'Fasst das Schiffsmaß weniger als das Speichermaß?',
    next: 'Die Gefäße vergleichen',
    finding: 'Beide Gefäße fassen gestrichen gleich viel.',
    comparison: {required: 'rim', partners: ['counts', 'level', 'portion']},
  },
};

function proofFor(claim, route) {
  const rule = claims[claim];
  return rule.comparison || rule[route];
}

function supportingPair(claim, picks, route) {
  const proof = proofFor(claim, route);
  if (picks.length !== 2 || !proof || !picks.includes(proof.required)) return [];
  const partner = proof.partners.find(id => picks.includes(id));
  return partner ? [partner, proof.required] : [];
}

function assess(claim, picks, route) {
  if (picks.length < 2) return 'short';
  if (picks.length > 2) return 'many';
  if (supportingPair(claim, picks, route).length) return claim === 'vessels' ? 'refuted' : 'proved';
  if (claim === 'vessels') return picks.includes('rim') ? 'gap' : 'missing-rim';
  if (picks.includes('portion')) return 'fill';
  if (picks.includes('tracks') && (picks.includes('cord') || picks.includes('sherd'))) return 'lead';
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
    case 'proved': {
      const [partner] = supportingPair(claim, picks, route);
      if (claim === 'order') {
        const reasons = {
          counts: 'Auf beiden Zähltafeln steht Sabinas Name. Ihren Weizen sollte die Backstube für zwei Bestellungen verwenden.',
          cord: 'Die drei Knoten kennst du vom Brotkorb. Wer das Brot bestellt hat und wessen Korn dafür bestimmt war, steht im Auftrag.',
          handoff: 'Tertius bringt dich bis zu Sabinas Mahlstein. Erst der Eintrag unter dem Lohn erklärt, für wen das Brot bestimmt war.',
          delivery: 'Prima bestätigt die Ankunft der drei Maße. Das Zeichen am Korb passt zum Auftrag für die kleine Brotreihe.',
        };
        return ['Der zweite Auftrag ist belegt', reasons[partner] + ' Der Aufseher schuldet Sabina noch den Ersatz für das Korn.'];
      }
      const reasons = {
        counts: 'Felix zählte an der Planke, Naso innen am Tor. Die Fahrt der drei Maße vom Schiff direkt zum Mahlstein erklärt den Unterschied.',
        tracks: 'Die Rillen zeigen, wo ein Karren abbog. Die Aussage zur Fahrt bestätigt, dass er drei Maße aus Sabinas Lieferung an die Mühle brachte.',
        sealShip: 'Felix besiegelt zwölf gestrichene Maße an Bord. Tertius hat drei davon an der Planke übernommen und in Ostia abgeladen.',
        sherd: 'Drei Striche und das Wort „Mühle“ auf der Scherbe. Erst Primas Empfangszeichen bestätigt, dass die Lieferung dort ankam.',
      };
      return ['Der Weg ist belegt', reasons[partner]];
    }
    case 'fill': {
      const rebuttals = {
        sealShip: 'Felix hat ausdrücklich besiegelt, dass er alle zwölf Maße bis zum Rand füllte und glatt abstrich.',
        handoff: 'Tertius sah, wie Felix die drei Maße für seinen Wagen am Rand abstrich.',
        delivery: 'Prima saß beim Aufladen auf dem Wagen und sah drei gestrichene Maße.',
      };
      const observation = rebuttals[picks.find(id => Object.hasOwn(rebuttals, id))];
      return observation
        ? ['Ein Einwand gegen deine Rechnung', observation + ' Das widerspricht der Vermutung, bei jeder Füllung habe ein Viertel gefehlt. Prüfe nun die Fahrt und die Bestellung getrennt.']
        : ['Neun im Versuch, neun am Tor', 'Die Rechnung geht auf. Die Füllhöhen vom Morgen hast du damit noch nicht belegt. Wer beim Messen dabei war, könnte deine Vermutung prüfen.'];
    }
    case 'refuted':
      if (picks.includes('portion')) return ['Gleich groß, verschieden gefüllt',
        'Am Kai reichte das Korn in beiden Maßen bis zum Rand. Im Versuch hast du jedes Mal ein Viertel weggelassen. So kommst du auf neun, obwohl die Gefäße gleich groß sind. Ob am Morgen jemand so gemessen hat, bleibt zu prüfen.'];
      return ['Die Maßhypothese ist widerlegt',
        'Du hast das Korn aus dem einen gestrichenen Maß in das andere geschüttet. Es reichte wieder genau an den Rand. Unterschiedlich große Gefäße erklären die drei fehlenden Maße also nicht. Wie hoch am Morgen gefüllt wurde, ist eine eigene Frage.'];
    case 'missing-rim':
      return found.includes('rim')
        ? ['Vergleiche deine Gegenbeobachtung', 'Du hast beide Gefäße am Messtisch untersucht. Verbinde diesen Eintrag mit den zwei Zählungen oder mit einer schon gemachten Randprobe.']
        : ['Eine Gegenprobe am Kai', 'Am Messtisch auf dem Kai stehen die beiden benutzten Maße. Fülle das eine bis zum Rand und schütte es in das andere. Was geschieht an der Lippe?'];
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
      if (picks.includes(proofFor(claim, route).required)) {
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
  heading.append(element('p','board-kicker','Portus · Vor der Abrechnung'), title);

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
    const choice = control('', 'board-claim', () => chooseClaim(id));
    choice.dataset.claim = id;
    choice.append(key, element('span','board-question',info.question), status);
    buttons.append(choice);
    claimsUI.set(id, {choice, status});
  }
  questions.append(element('h2','','Welche Frage prüfst du?'),buttons);
  const table = element('section','board-table');
  const cards = element('div','board-cards');
  const checks = new Map();
  function chooseClaim(id) {
    if (board.claim !== id) update({...board, claim:id, picks:board.links[id], feedback:null});
  }
  for (const id of found) {
    const record = evidence[id];
    const card = element('label','board-card');
    const check = element('input');
    check.type = 'checkbox';
    check.value = id;
    check.setAttribute('aria-label', record.title);
    check.setAttribute('aria-describedby', 'board-text-' + id);
    check.addEventListener('change', () => {
      const picks = check.checked ? [...board.picks,id] : board.picks.filter(key => key !== id);
      update({...board,picks,feedback:null});
    });
    const copy = element('span','board-card-copy');
    const detail = element('span','board-text',record.text);
    detail.id = 'board-text-' + id;
    copy.append(element('small','board-origin',record.where),element('strong','board-name',record.title),detail);
    card.append(check,copy);
    cards.append(card);
    checks.set(id,check);
  }
  const combine = element('div','board-combine');
  const selection = element('div','board-selection');
  selection.setAttribute('aria-label','Gewählte Belege');
  selection.setAttribute('role','group');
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
    element('p','board-instructions','Wähle zwei Einträge aus deiner Wachstafel und prüfe sie zusammen.'),cards,combine);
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
  function showSelection() {
    selection.replaceChildren();
    for (const id of board.picks) {
      const remove = control(evidence[id].title,'board-slot',() => {
        const check = checks.get(id);
        check.click();
        check.focus();
      });
      remove.setAttribute('aria-label',evidence[id].title + ' abwählen');
      const cross = element('span','','×');
      cross.setAttribute('aria-hidden','true');
      remove.append(cross);
      selection.append(remove);
    }
    for (let i = board.picks.length; i < 2; i++) {
      selection.append(element('span','board-slot board-blank', i === 0 ? 'Erster Beleg' : 'Zweiter Beleg'));
    }
  }
  function offerNextStep() {
    const {claim,feedback} = board;
    const missing = claim !== 'vessels' && !found.includes(proofFor(claim,route).required);
    const tested = board.picks.length === 2;
    if (tested && missing) {
      const gap = claim === 'way'
        ? 'Auf deiner Tafel fehlt eine bestätigte Übergabe am Mahlstein.'
        : 'Dir fehlt eine bestätigte Bestellung für das Brot.';
      response.append(element('p','board-open',gap + ' Lass diesen Punkt in der Abrechnung offen. Du kannst für das einstehen, was du sicher weißt.'));
    }
    if (feedback === 'many' || feedback === 'short' || (feedback === 'missing-rim' && !found.includes('rim'))) return;
    if (!missing && feedback !== 'proved' && feedback !== 'refuted') {
      const retry = control('Andere Belege wählen','secondary board-retry',() => {
        update({...board,picks:[],feedback:null});
        checks.get(found[0]).focus();
      });
      response.append(retry);
      return;
    }
    const next = Object.keys(claims).find(id => id !== claim && !board.links[id].length
      && (id === 'vessels' || found.includes(proofFor(id,route).required)));
    if (!next) return;
    response.append(control(claims[next].next,'secondary board-next',() => {
      chooseClaim(next);
      const button = claimsUI.get(next).choice;
      button.focus({preventScroll:true});
      workspace.scrollIntoView({block:'start'});
    }));
  }
  function sync() {
    for (const [id,{choice,status}] of claimsUI) {
      choice.setAttribute('aria-pressed',String(id === board.claim));
      status.textContent = board.links[id].length ? (id === 'vessels' ? 'Widerlegt' : 'Belegt') : '';
    }
    for (const [id,check] of checks) check.checked = board.picks.includes(id);
    showSelection();
    response.replaceChildren();
    const text = feedbackText(board,found,route);
    response.hidden = !text;
    if (text) {
      response.dataset.kind = board.feedback;
      response.append(element('h2','',text[0]),element('p','',text[1]));
      offerNextStep();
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
