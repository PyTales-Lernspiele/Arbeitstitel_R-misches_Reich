'use strict';

const game = document.querySelector('#game');
const panel = document.querySelector('#panel');
const saveKey = 'pytales:' + story.title;
let history = [];
let view = 'cover';

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function button(label, style, action) {
  const node = element('button', label, style);
  node.type = 'button';
  node.addEventListener('click', action);
  return node;
}

function heading(tag, text) {
  const title = element(tag, text);
  title.tabIndex = -1;
  return title;
}

function currentKey() {
  const last = history.at(-1);
  if (!last || view === 'result') return last?.scene || 'start';
  return story.scenes[last.scene].choices[last.pick].target;
}

function persist() {
  try { localStorage.setItem(saveKey, JSON.stringify({history, view})); } catch { /* Play continues without storage. */ }
}

function restore() {
  try {
    const saved = JSON.parse(localStorage.getItem(saveKey));
    if (!saved || !['scene', 'result', 'ending'].includes(saved.view) || !Array.isArray(saved.history)) return;
    let key = 'start';
    for (const item of saved.history) {
      if (item.scene !== key || !Number.isInteger(item.pick)) return;
      const choice = story.scenes[key]?.choices[item.pick];
      if (!choice) return;
      key = choice.target;
    }
    if (saved.view === 'result' && !saved.history.length) return;
    if (saved.view === 'ending' && !story.endings[key]) return;
    if (saved.view === 'scene' && !story.scenes[key]) return;
    history = saved.history;
    view = saved.view;
  } catch { /* Missing or obsolete save. */ }
}

function openPanel(title, content) {
  panel.querySelector('h2').textContent = title;
  panel.querySelector('#panelBody').replaceChildren(...content);
  panel.showModal();
}

function showSources() {
  const entries = story.sources.map(([publisher,title,url,note]) => {
    const row = element('li');
    const link = element('a', publisher + ' · ' + title);
    link.href = url;
    row.append(link, element('p', note));
    return row;
  });
  const list = element('ul');
  list.append(...entries);
  openPanel('Quellen & Spielwelt', [element('p', story.role), element('p','Die Figuren und ihre Gespräche sind erfunden. Die eigens illustrierten Szenen sind Rekonstruktionen.'),list]);
}

function journal() {
  const list = element('ol');
  for (const item of history) {
    const scene = story.scenes[item.scene];
    const choice = scene.choices[item.pick];
    const row = element('li');
    row.append(element('strong',scene.place + ' · ' + choice.label), element('p',choice.result));
    list.append(row);
  }
  if (!history.length) return element('p','Deine erste Entscheidung steht noch aus.');
  return list;
}

function plate(index) {
  const figure = element('figure', '', 'plate');
  const img = element('img');
  img.src = 'bilder/szene-' + index + '.webp';
  img.alt = story.images[index];
  img.width = 512;
  img.height = 512;
  figure.append(img);
  return figure;
}

function go(next) {
  view = next;
  persist();
  render(true);
}

function toolbar(chapter) {
  const bar = element('div','','toolbar');
  const progress = element('div','','progress');
  progress.setAttribute('aria-label','Kapitel ' + chapter + ' von 6');
  for (let i=1; i<=6; i++) progress.append(element('span','',i<=chapter?'on':''));
  bar.append(progress,button('Dein Spielweg','quiet',()=>openPanel('Dein Spielweg',[journal()])));
  return bar;
}

function recall(scene) {
  const before = view === 'result' ? history.slice(0,-1) : history;
  for (const item of before.slice().reverse()) {
    const memory = scene.recalls[item.scene + ':' + item.pick];
    if (memory) return memory;
  }
}

function render(focus = false) {
  game.replaceChildren();
  const layout = element('div','','layout');
  const body = element('article');
  let art = 0;
  let title;
  if (view === 'cover') {
    layout.classList.add('hero');
    title = heading('h1',story.title);
    body.append(element('p',story.period,'kicker'),title,element('p',story.subtitle,'subtitle'),
      element('p',story.intro,'copy'),element('p',story.role,'role'),button('Spiel beginnen →','primary',()=>go('scene')));
  } else if (view === 'ending') {
    art = 5;
    const ending = story.endings[currentKey()];
    title = heading('h2', ending.title);
    body.append(element('p',story.title + ' · Epilog','kicker'),title,element('p',ending.text,'copy'));
    for (const item of history) {
      const echo = story.afterword?.[item.scene + ':' + item.pick];
      if (echo) body.append(element('p',echo,'context'));
    }
    const log = element('details');
    log.append(element('summary','Deinen Weg nachlesen'),journal());
    body.append(log,button('Anderen Weg spielen →','primary',()=>{history=[]; go('scene');}));
  } else {
    const key = currentKey();
    const scene = story.scenes[key];
    game.append(toolbar(scene.chapter));
    art = scene.art;
    title = heading('h2',scene.title);
    body.append(element('p','Kapitel ' + scene.chapter + ' / 6 · ' + scene.place,'kicker'),title);
    const memory = recall(scene);
    if (memory) body.append(element('p',memory,'context'));
    body.append(element('p',scene.text,'copy'));
    if (view === 'scene') {
      scene.choices.forEach((choice,pick)=>{
        const option = button(choice.label,'choice',()=>{history.push({scene:key,pick});go('result');});
        const arrow = element('span','→','arrow');
        arrow.setAttribute('aria-hidden','true');
        option.append(arrow);
        body.append(option);
      });
    } else {
      const chosen = scene.choices[history.at(-1).pick];
      const result = element('div','','result');
      result.append(element('strong',chosen.label),element('p',chosen.result));
      const isEnd = Boolean(story.endings[chosen.target]);
      body.append(result,button(isEnd?'Zum Epilog →':'Weiter →','primary',()=>go(isEnd?'ending':'scene')));
    }
    const note = element('details');
    note.append(element('summary','Historischer Hintergrund'),element('p',scene.note));
    body.append(note);
  }
  layout.append(plate(art),body);
  game.append(layout);
  if (focus) {
    window.scrollTo(0,0);
    const target = view === 'result' ? body.querySelector('.result') : title;
    target.tabIndex = -1;
    target.focus({preventScroll:true});
  }
}

document.querySelector('#sources').addEventListener('click',showSources);
panel.querySelector('.close').addEventListener('click',()=>panel.close());
restore();
render();
