const scenery = [
  {
    label: 'Der Kai', place: 'Portus', art: 0,
    intro: 'Zwischen Seeschiff und Flussboot wartet Felix auf deine Unterschrift.',
    detail: 'Ein Mann legt schon die erste Windung des Taus auf den Poller. Noch hält sie. Hier treffen die Leute zusammen, die eine Ladung oft nur für ein paar Schritte in den Händen haben.'
  },
  {
    label: 'Der Speicher', place: 'Portus', art: 2,
    intro: 'Hinter Nasos Schwelle beginnt eine neue Rechnung.',
    detail: 'Im schattigen Gang verklingen die Rufe vom Kai. Naso zählt am Eingang. Jedes Mal, wenn du für ihn schreibst, schiebt er die Tafel auf dieselbe trockene Stelle neben der Tür.'
  },
  {
    label: 'Die Backstube', place: 'Ostia', art: 3,
    intro: 'Deine Mutter Sabina hat den Ofen schon angeheizt.',
    detail: 'Wer mit einem Korb am Ofen vorbeigeht, muss sich seitwärts drehen. Hier bist du groß geworden. Du kannst im Dunkeln nach dem Brotschieber greifen, ohne seine glühende Kante zu berühren.'
  }
];

function el(tag, cls, value) {
  const item = document.createElement(tag);
  if (cls) item.className = cls;
  if (value) item.textContent = value;
  return item;
}

const arrow = () => {
  const span = el('span', 'action-arrow', '→');
  span.setAttribute('aria-hidden', 'true');
  return span;
};

export function renderCover(container, {start, saved, resume}) {
  container.replaceChildren();
  const cover = el('section', 'cover');
  const backdrop = el('img', 'cover-art');
  backdrop.alt = 'Im Morgenlicht liegt ein Segelschiff vor den Speichern von Portus. Zwei Männer sprechen hinter den Kornkörben am Kai.';
  backdrop.src = 'bilder/portus.webp';
  backdrop.fetchPriority = 'high';
  const inner = el('div', 'cover-inner');
  const content = el('div', 'cover-copy');
  const eyebrow = el('p', 'cover-kicker', 'Historischer Hafenkrimi');
  const title = el('h1', 'cover-title');
  title.append(document.createTextNode('Der fehlende'), el('em', '', 'Modius'));
  const location = el('p', 'cover-location');
  location.append(el('span', '', 'Portus & Ostia'), el('i', 'location-diamond'), el('span', '', 'um 150 n. Chr.'));
  const pitch = el('p', 'cover-pitch', 'Zwölf Maße Weizen am Kai, neun im Speicher. Deine Mutter wartet auf das Korn. Wie viel kannst du beweisen, bevor das Flussboot ablegt?');
  content.append(eyebrow, title, location, pitch);
  if (saved && resume) {
    const back = el('button', 'primary cover-submit', 'Ermittlung fortsetzen');
    back.type = 'button';
    back.append(arrow());
    back.addEventListener('click', resume);
    content.append(back);
  } else {
    const form = el('form', 'cover-form');
    const label = el('label', '', 'Dein Name auf der Wachstafel');
    label.htmlFor = 'player-name';
    const controls = el('div', 'start-controls');
    const field = el('input', 'name-field');
    field.id = 'player-name';
    field.name = 'name';
    field.type = 'text';
    field.autocomplete = 'off';
    field.spellcheck = false;
    field.value = 'Livia';
    field.maxLength = 32;
    const enter = el('button', 'primary cover-submit', 'Ermittlung beginnen');
    enter.type = 'submit';
    enter.append(arrow());
    controls.append(field, enter);
    form.append(label, controls);
    form.addEventListener('submit', event => {
      event.preventDefault();
      start(field.value.trim() || 'Livia');
    });
    content.append(form);
  }
  inner.append(content);
  cover.append(backdrop, inner);

  const places = el('section', 'places');
  const placesHeading = el('div', 'section-heading');
  const heading = el('h2', '', 'Die Schauplätze');
  placesHeading.append(heading);
  const identity = el('p', 'place-context', 'Du bist die erwachsene Tochter der freigelassenen Bäckerin Sabina. Für den Lagerpächter Naso führst du die Wachstafel.');
  placesHeading.append(identity);
  const locations = el('div', 'place-grid');
  for (const site of scenery) {
    const card = el('details', 'place-card');
    const head = el('summary');
    const image = el('img', 'place-picture');
    image.src = 'bilder/szene-' + site.art + '.webp';
    image.alt = '';
    image.width = image.height = 512;
    const body = el('span', 'place-info');
    body.append(el('span', 'place-town', site.place), el('span', 'place-name', site.label), el('span', 'place-summary', site.intro));
    const plus = el('span', 'place-open');
    plus.setAttribute('aria-hidden', 'true');
    head.append(image, body, plus);
    card.append(head, el('p', 'place-detail', site.detail));
    locations.append(card);
  }
  places.append(placesHeading, locations);
  container.append(cover, places);
}

/** Builds the shared illustrated scene and returns its prose column for actions. */
export function scenePresentation(container, {place, title, art, alt, paragraphs = []}) {
  const shell = el('section', 'scene-spread');
  const frame = el('figure', 'scene-plate');
  const image = el('img');
  const src = typeof art === 'number' ? 'bilder/szene-' + art + '.webp' : art;
  image.alt = alt || '';
  if (src) image.src = src;
  frame.append(image);
  const page = el('article', 'scene-text');
  if (place) page.append(el('p', 'scene-place', place));
  const heading = el('h1', '', title);
  heading.tabIndex = -1;
  page.append(heading);
  for (const p of Array.isArray(paragraphs) ? paragraphs : [paragraphs]) {
    if (p) page.append(el('p', 'scene-prose', p));
  }
  if (src) shell.append(frame);
  else shell.classList.add('no-art');
  shell.append(page);
  container.append(shell);
  return page;
}
