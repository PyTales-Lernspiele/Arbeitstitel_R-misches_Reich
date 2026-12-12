// The same controls work on the picture, with a keyboard and by touch.
const harborSpots = [
  {
    id: 'cord', title: 'Die Planke', x: 18.5, y: 62.5, heading: 'Drei Knoten',
    note: 'Ein kurzer roter Wollfaden hängt in einem Splitter der Ladeplanke. An einem Ende ist er ausgefranst. Die drei Knoten sitzen so dicht, dass sie unter deinen Daumennagel passen. Dieselben drei Knoten hast du gestern gelöst, als du der Frühschicht ihren Brotkorb geöffnet hast.',
  },
  {
    id: 'tracks', title: 'Der Fahrweg', x: 64, y: 49, heading: 'Ein Abzweig vor dem Tor',
    note: 'Die Räder haben tiefe Rinnen gezogen. Dazwischen stecken Weizenkörner im Staub. Eine Spur läuft bis ins offene Tor. Eine zweite biegt schon davor nach rechts ab. Du folgst ihr ein Stück an der Außenmauer entlang. Das ist der Weg zur Mühle.',
  },
  {
    id: 'rim', title: 'Der Messtisch', x: 88, y: 52.5, heading: 'Rand an Rand',
    note: 'Auf dem Tisch stehen das Maß vom Schiff und das aus dem Speicher. Du füllst eines bis zum Rand mit Weizen und streichst darüber. Im anderen steht das umgeschüttete Korn genau an der Lippe. Wie voll die Maße heute früh waren, hat der Tisch für sich behalten.',
  },
];

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function control(className, label, action) {
  const button = el('button', className, label);
  button.type = 'button';
  button.addEventListener('click', action);
  return button;
}

function activityHeader(place, title, copy) {
  const head = el('header', 'activity-heading');
  const h1 = el('h1', '', title);
  h1.tabIndex = -1;
  head.append(el('p', 'activity-location', place), h1, el('p', 'activity-intro', copy));
  return head;
}

export function renderHarbor(container, {found = [], onFind, onContinue, label}) {
  const known = new Set(found);
  const section = el('section', 'activity-page');
  const heading = activityHeader('Portus · Vor dem Speicher', 'Spuren am Kai',
    'Felix hält die Zwölf in die Höhe. Naso tippt auf seine Neun. Zwischen ihnen liegt der Weg, den das Korn genommen hat. Wo siehst du genauer hin?');
  const spread = el('div', 'activity-harbor');
  const figure = el('figure', 'activity-harbor-frame');
  const map = el('div', 'activity-harbor-map');
  const img = el('img');
  img.src = new URL('./bilder/kaispuren.webp', import.meta.url).href;
  img.width = 1450;
  img.height = 967;
  img.alt = 'Die Ladeplanke führt vom Schiff auf den Kai. Vor dem offenen Speichertor verzweigen sich Radspuren. Rechts stehen zwei Hohlmaße auf einem Tisch.';
  map.append(img);
  const caption = el('figcaption', 'activity-caption', 'Hafen von Portus · Spielrekonstruktion');
  figure.append(map, caption);

  const notes = el('div', 'activity-fieldnotes');
  const spotList = el('div', 'activity-spot-list');
  const entry = el('div', 'activity-entry');
  entry.setAttribute('role', 'status');
  entry.setAttribute('aria-atomic', 'true');
  const progress = el('p', 'activity-progress');
  const next = control('primary activity-next', label || 'Den Kai verlassen', onContinue);
  const refs = new Map();

  function refresh(spot) {
    for (const [id, buttons] of refs) {
      buttons.forEach(b => {
        b.setAttribute('aria-pressed', String(id === spot?.id));
        b.classList.toggle('is-found', known.has(id));
        b.title = known.has(id) ? 'Eintrag erneut lesen' : 'Stelle untersuchen';
      });
    }
    const count = harborSpots.filter(s => known.has(s.id)).length;
    progress.textContent = count + ' von 3 Stellen untersucht';
    next.disabled = count < 1;
    const tag = el('p', 'activity-mini', spot ? 'In dein Wachs geritzt' : 'Deine Beobachtung');
    entry.replaceChildren(tag, el('h2', '', spot?.heading || 'Wo setzt du an?'),
      el('p', '', spot?.note || 'Wähle eine Stelle im Hafenbild oder ihren Namen in der Liste. Schon nach der ersten Beobachtung kannst du weitergehen.'));
    entry.classList.remove('activity-inscribe');
    if (spot) {
      void entry.offsetWidth;
      entry.classList.add('activity-inscribe');
    }
  }

  harborSpots.forEach((spot, index) => {
    const inspect = () => {
      if (!known.has(spot.id)) {
        known.add(spot.id);
        onFind(spot.id);
      }
      refresh(spot);
      if (window.matchMedia('(max-width: 720px)').matches) {
        entry.scrollIntoView({block: 'nearest'});
      }
    };
    const number = String(index + 1);
    const pin = control('activity-pin', number, inspect);
    pin.style.left = spot.x + '%';
    pin.style.top = spot.y + '%';
    pin.setAttribute('aria-label', number + ' · ' + spot.title + ' im Bild untersuchen');
    map.append(pin);
    const row = control('activity-spot', '', inspect);
    const marker = el('span', 'activity-key', number);
    marker.setAttribute('aria-hidden', 'true');
    const tick = el('span', 'activity-tick', '✓');
    tick.setAttribute('aria-hidden', 'true');
    row.append(marker, el('span', '', spot.title), tick);
    spotList.append(row);
    refs.set(spot.id, [pin, row]);
  });
  const reviewed = [...found].reverse().map(id => harborSpots.find(s => s.id === id)).find(Boolean);
  refresh(reviewed);
  notes.append(progress, spotList, entry, next);
  spread.append(figure, notes);
  section.append(heading, spread);
  container.replaceChildren(section);
}

const fills = [
  {value: 12, title: 'Unter Rand'},
  {value: 16, title: 'Gestrichen'},
  {value: 20, title: 'Gehäuft'},
];

function validFill(value, fallback) {
  return fills.some(fill => fill.value === value) ? value : fallback;
}

// A schematic section through a model modius and the taller receiving vessel.
// Both measuring rims are identical. The peaked top belongs only to a heaped fill.
function measureDrawing(id, fill, poured) {
  const top = fill === 12 ? 67 : 49;
  const grainTop = fill === 20 ? 'Q90 12 137 49' : 'Q90 ' + (top + 2) + ' 137 ' + top;
  const height = poured * 3.2;
  const ticks = Array.from({length: 6}, (_, i) => {
    const y = 143 - i * 12.8;
    return '<path d="M209 ' + y + ' h7"/><text x="220" y="' + (y + 3) + '">' + (i*4) + '</text>';
  }).join('');
  return `<svg class="activity-vessel" viewBox="0 0 260 170" aria-hidden="true">
    <defs>
      <linearGradient id="metal-${id}"><stop stop-color="#745137"/><stop offset=".18" stop-color="#9f835a"/><stop offset=".54" stop-color="#e0c58f"/><stop offset=".82" stop-color="#94734a"/><stop offset="1" stop-color="#604b36"/></linearGradient>
      <pattern id="corn-${id}" width="7" height="6" patternUnits="userSpaceOnUse"><rect width="7" height="6" fill="#d5aa62"/><path d="m1 4 2-1 m2-2 1 1" stroke="#996e36" stroke-width="1"/></pattern>
    </defs>
    <g class="activity-scale"><path d="M18 146h222 M32 130h111" stroke="#a09070"/>
      <path d="M151 77v66q26 7 53 0V77" fill="#ede3cd" stroke="#7d7359" stroke-width="1.8"/>
      <ellipse cx="177.5" cy="77" rx="26.5" ry="3" fill="#d8cbb1" stroke="#7d7359"/>
      <g class="activity-received"><path d="M153 ${143-height}q24 2 49 0V142q-24 6-49 0Z" fill="url(#corn-${id})" opacity="${poured ? 1 : 0}"/></g>
      <g stroke="#85775c" fill="#574c38" font-family="system-ui,sans-serif" font-size="10">${ticks}</g>
    </g>
    <g class="activity-source">
      <path d="M43 49q46 9 94 0l-3 72q-43 13-88 0Z" fill="url(#metal-${id})" stroke="#594d37" stroke-width="2"/>
      <ellipse cx="90" cy="49" rx="47" ry="7" fill="#736047" stroke="#514331" stroke-width="2"/>
      <path d="M52 56q38 8 77 0l-3 62q-36 8-71 0Z" fill="#e1d6b8" stroke="#826c4d"/>
      <g class="activity-source-grain"><path d="M${fill === 12 ? 54 : 43} ${top} ${grainTop} L126 118q-36 8-71 0Z" fill="url(#corn-${id})"/><path d="M${fill === 12 ? 54 : 43} ${top} ${grainTop}" fill="none" stroke="#916d37" stroke-width="1.5"/></g>
      <path d="M43 49q46 12 94 0M46 118q43 12 88 0M47 122q44 12 87 0" fill="none" stroke="#675639" stroke-width="1.6"/>
      <path d="M45 61l7 1m-6 10 7 1m-7 11 7 1m-6 11 7 1" fill="none" stroke="#66563c"/>
    </g>
    <path class="activity-stream" d="M156 33q18 14 21 47" fill="none" stroke="#b4853c" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 6"/>
  </svg>`;
}

function compareText(a, b) {
  if (a === 16 && b === 16) return {
    title: 'Zwei gestrichene Maße',
    note: 'Die Randprobe steht jetzt auf deiner Wachstafel. Beide Maße fassen je 16 Sextarii. So lieferst du zwölf volle Modii ab. Wie viel müsstest du jedes Mal weglassen, um auf neun zu kommen?',
  };
  const title = a === b ? 'Gleich viel in beiden Gefäßen' : Math.abs(a - b) + ' Sextarii Unterschied';
  if (a === 12 || b === 12) {
    const side = a === b ? 'Auf beiden Seiten' : a === 12 ? 'Links' : 'Rechts';
    return {
      title,
      note: side + ' hast du genau neun Modii abgeliefert! Fehlt jedes Mal ein Viertel, fehlen nach zwölf Füllungen drei ganze Maße. Du notierst die Rechnung im Wachs. Wer hat heute Morgen beim Füllen zugesehen?',
    };
  }
  return {title, note: 'Ein gehäuftes Maß trägt hier ein Viertel mehr Korn. Nach zwölf Füllungen hast du drei volle Maße zu viel. Probiere eine kleinere Portion, um auf neun zu kommen.'};
}

function tally(side, fill) {
  const modii = 12 * fill / 16;
  const row = el('div', 'activity-tally');
  const total = el('strong', '', modii + ' Modii');
  const scale = el('span', 'activity-tally-scale');
  scale.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 15; i++) {
    const slot = el('span', i < modii ? 'is-full' : '');
    slot.style.setProperty('--step', i);
    scale.append(slot);
  }
  row.append(el('span', '', side + ' · 12 × ' + fill + ' Sextarii'), total, scale);
  return row;
}

export function renderMeasure(container, {experiment = {}, onChange, onFind, onContinue, label}) {
  let a = validFill(experiment?.a, 16);
  let b = validFill(experiment?.b, 16);
  let last = Array.isArray(experiment?.last) && experiment.last.length === 2
    && experiment.last[0] === a && experiment.last[1] === b ? [a, b] : null;
  const section = el('section', 'activity-page activity-lab');
  const heading = activityHeader('Portus · Am Messtisch', 'Eine Handbreit Korn',
    'Kannst du mit zwölf Füllungen genau neun volle Modii abliefern? Wähle für jedes Gefäß eine Füllhöhe und schütte das Korn um.');
  const form = el('div', 'activity-lab-body');
  const stations = el('div', 'activity-stations');
  const help = el('p', 'activity-model-note', 'Ein Modius fasst gestrichen 16 Sextarii. Die beiden anderen Füllmengen sind für diesen Versuch festgelegt.');
  const source = el('a', '', 'Quelle zum Modius');
  source.href = './sources.html#mass';
  help.append(' ', source);
  const actions = el('div', 'activity-actions');
  const results = el('div', 'activity-lab-result');
  results.setAttribute('role', 'status');
  results.setAttribute('aria-atomic','true');
  const title = el('h2');
  const description = el('p');
  const comparison = el('div', 'activity-comparison');
  const hint = el('p', 'activity-hint', 'Für die Randprobe wähle zweimal „Gestrichen“.');
  results.append(title, comparison, description, hint);
  const charts = [];
  let running = false;
  function showResult() {
    const text = last ? compareText(...last) : {
      title: 'Deine Rechnung',
      note: 'Beide Gefäße sind gleich groß. Die Messbecher zeigen die Menge einer Füllung in Sextarii. Hier siehst du nach dem Umschütten, wie viel bei zwölf gleichen Füllungen zusammenkommt.',
    };
    comparison.replaceChildren();
    if (last) comparison.append(tally('Links', a), tally('Rechts', b));
    hint.hidden = a === 16 && b === 16 && Boolean(last);
    title.textContent = text.title;
    description.textContent = text.note;
  }
  function drawCharts() {
    charts.forEach(({box, id, reading}, i) => {
      const current = i ? b : a;
      const amount = last ? last[i] : 0;
      box.innerHTML = measureDrawing(id, current, amount);
      box.classList.toggle('was-poured', Boolean(last));
      reading.textContent = amount + ' Sextarii im Messbecher';
    });
  }
  const save = () => onChange({a, b, last: last ? [...last] : null});
  for (const [i, id] of ['a','b'].entries()) {
    const field = el('fieldset', 'activity-station');
    const legend = el('legend', '', i ? 'Rechtes ' : 'Linkes ');
    legend.append(el('span', '', 'Hohlmaß'));
    const box = el('div', 'activity-chart');
    const reading = el('p', 'activity-reading');
    const radios = el('div', 'activity-fills');
    for (const {value, title: fillLabel} of fills) {
      const l = el('label', 'activity-fill');
      const radio = el('input');
      radio.type = 'radio';
      radio.name = 'fill-' + id;
      radio.value = String(value);
      radio.checked = (i ? b : a) === value;
      radio.addEventListener('change', () => {
        if (i) b = value;
        else a = value;
        last = null;
        save(); drawCharts(); showResult();
        pour.textContent = 'Korn umschütten';
      });
      l.append(radio, el('span', '', fillLabel));
      radios.append(l);
    }
    charts.push({box, id, reading});
    field.append(legend,box,reading,radios);
    stations.append(field);
  }
  const pour = control('primary activity-pour', last ? 'Noch einmal umschütten' : 'Korn umschütten', () => {
    if (running) return;
    running = true;
    last = [a,b];
    save();
    if (a === 16 && b === 16) onFind('level');
    if (a === 12 || b === 12) onFind('portion');
    drawCharts();
    // Start from the chosen fills even when repeating a comparison.
    section.classList.remove('is-pouring');
    void section.offsetWidth;
    section.classList.add('is-pouring');
    stations.querySelectorAll('fieldset').forEach(f => f.disabled = true);
    pour.setAttribute('aria-disabled','true');
    showResult();
    const scrollAtPour = window.scrollY;
    const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 820;
    window.setTimeout(() => {
      running = false;
      section.classList.remove('is-pouring');
      stations.querySelectorAll('fieldset').forEach(f => f.disabled = false);
      pour.removeAttribute('aria-disabled');
      pour.textContent = 'Noch einmal umschütten';
      if (section.isConnected && window.scrollY === scrollAtPour) results.scrollIntoView({block: 'nearest'});
    }, duration);
  });
  actions.append(pour, help);
  drawCharts(); showResult();
  const bench = el('div', 'activity-bench');
  const report = el('div', 'activity-report');
  bench.append(stations, actions);
  report.append(results, control('secondary activity-next', label || 'Die Spur weiterverfolgen', onContinue));
  form.append(bench, report);
  section.append(heading, form);
  container.replaceChildren(section);
}
