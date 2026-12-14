/* Beginner layer (after a learner's review): «In plain words» box under each lesson step,
   a glossary of terms with hover cards, fuller paper retellings and cheat sheets split into formulas, ideas and constants.
   Content lives in plain.{ru,en,uk}.js (PLAIN, GLOSS) and papers.{ru,en,uk}.js (PX). Loaded after units.js. */
const EZT = {
  ru: { plain: 'Проще говоря', hide: 'свернуть', gloss: 'Словарик', bg: 'Предыстория', simple: 'Простыми словами', next: 'Что было дальше', more: 'Подробный пересказ',
    all: 'Всё', forms: 'Формулы', ideas: 'Понятия', consts: 'Постоянные', constsLead: 'Физические постоянные, которые встречаются в курсе. Значения по данным CODATA; где написано «точно», значение закреплено определением СИ с 2019 года.',
    exact: 'точно', glossH: 'Словарик терминов', glossLead: 'Короткие объяснения слов, которые встречаются в уроках. В тексте уроков эти слова подчёркнуты: наведи или нажми, чтобы прочитать.' },
  en: { plain: 'In plain words', hide: 'collapse', gloss: 'Glossary', bg: 'Background', simple: 'In simple words', next: 'What happened next', more: 'Detailed retelling',
    all: 'All', forms: 'Formulas', ideas: 'Ideas', consts: 'Constants', constsLead: 'Physical constants used in the course. Values from CODATA; "exact" means the value has been fixed by the SI definition since 2019.',
    exact: 'exact', glossH: 'Glossary of terms', glossLead: 'Short explanations of words used in the lessons. In the lesson text these words are underlined: hover or tap to read.' },
  uk: { plain: 'Простіше кажучи', hide: 'згорнути', gloss: 'Словничок', bg: 'Передісторія', simple: 'Простими словами', next: 'Що було далі', more: 'Детальний переказ',
    all: 'Усе', forms: 'Формули', ideas: 'Поняття', consts: 'Сталі', constsLead: 'Фізичні сталі, що трапляються в курсі. Значення за даними CODATA; де написано «точно», значення закріплене означенням СІ з 2019 року.',
    exact: 'точно', glossH: 'Словничок термінів', glossLead: 'Короткі пояснення слів, що трапляються в уроках. У тексті уроків ці слова підкреслені: наведи або натисни, щоб прочитати.' }
};
const EZ = () => EZT[LANG] || EZT.ru;
const pick3 = o => (o && (o[LANG] || o.ru)) || null;

/* ---------- «In plain words» under each step ---------- */
renderStep = (orig => function () {
  orig.apply(this, arguments);
  const n = Math.min(P.step[cur.id] || 0, cur.steps.length - 1);
  const L = (window.PLAIN && (PLAIN[LANG] || PLAIN.ru)) || {}, txt = (L[cur.id] || (PLAIN.ru[cur.id]) || [])[n];
  const box = $('#lb .stepwrap .txt');
  if (box && txt) {
    const d = document.createElement('details'); d.className = 'plain'; d.open = !P.plainOff;
    d.innerHTML = `<summary><span>${EZ().plain}</span></summary><div class="pbody">${txt}</div>`;
    d.addEventListener('toggle', () => { P.plainOff = !d.open; save(); });
    box.before(d);
  }
})(renderStep);

/* ---------- glossary ---------- */
let GL_CACHE = null, GL_LANG = null;
function glossList() {
  if (GL_LANG === LANG && GL_CACHE) return GL_CACHE;
  const src = (window.GLOSS && (GLOSS[LANG] || GLOSS.ru)) || [];
  GL_CACHE = src.map(g => ({ ...g, rx: new RegExp('(?<![\\p{L}\\p{N}])(?:' + g.re + ')(?![\\p{L}])', 'iu') })); GL_LANG = LANG;
  return GL_CACHE;
}
const GL_SKIP = 'BUTTON,SELECT,OPTION,TEXTAREA,INPUT,SCRIPT,STYLE,LABEL,CODE,SUB,SUP,svg,.unit,.gl,.wid,.f,.bub,.cp,.task,summary,h1,h2,h3';
function glossify(root) {
  if (!root) return;
  const used = new Set(), list = glossList();
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => (n.data.trim().length > 2 && !(n.parentElement && n.parentElement.closest(GL_SKIP))) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
  const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
  for (let node of nodes) {
    for (const g of list) {
      if (used.size >= 9) break;
      if (used.has(g.id)) continue;
      const m = g.rx.exec(node.data); if (!m) continue;
      used.add(g.id);
      const after = node.splitText(m.index); const rest = after.splitText(m[0].length);
      const el = document.createElement('span'); el.className = 'gl'; el.tabIndex = 0; el.dataset.g = g.id; el.textContent = after.data;
      after.replaceWith(el); node = rest;
    }
  }
}
function glossById(id) { return glossList().find(g => g.id === id); }
function showGloss(el) {
  const g = glossById(el.dataset.g); if (!g) return;
  utip.innerHTML = `<b>${g.t}</b><span>${g.d}</span>`;
  utip.classList.add('on'); utipFor = el;
  const r = el.getBoundingClientRect(), w = utip.offsetWidth, h = utip.offsetHeight;
  let x = r.left + r.width / 2 - w / 2; x = Math.max(8, Math.min(x, innerWidth - w - 8));
  let y = r.bottom + 8; if (y + h > innerHeight - 8) y = r.top - h - 8;
  utip.style.left = (x + scrollX) + 'px'; utip.style.top = (y + scrollY) + 'px';
}
document.addEventListener('pointerover', e => { const el = e.target.closest && e.target.closest('.gl'); if (el && e.pointerType === 'mouse' && el !== utipFor) showGloss(el); });
document.addEventListener('pointerout', e => { const el = e.target.closest && e.target.closest('.gl'); if (el && !el.contains(e.relatedTarget)) hideTip(); });
document.addEventListener('focusin', e => { if (e.target.classList && e.target.classList.contains('gl')) showGloss(e.target); });
document.addEventListener('focusout', e => { if (e.target.classList && e.target.classList.contains('gl')) hideTip(); });
document.addEventListener('click', e => {
  const el = e.target.closest && e.target.closest('.gl');
  if (el) { if (utipFor === el) hideTip(); else showGloss(el); return; }
  if (utipFor && utipFor.classList && utipFor.classList.contains('gl')) hideTip();
});
addEventListener('scroll', () => { if (utipFor && utipFor.classList.contains('gl')) showGloss(utipFor); }, { passive: true });

/* ---------- fuller paper retellings ---------- */
paperCard = (orig => function (p) {
  let html = orig(p);
  const x = window.PX && ((PX[LANG] || {})[p.doi] || (PX.ru || {})[p.doi]);
  if (!x) return html;
  const T = EZ();
  const top = `${x.bg ? `<h4>${T.bg}</h4><p>${x.bg}</p>` : ''}${x.plain ? `<h4>${T.simple}</h4><p>${x.plain}</p>` : ''}`;
  const tail = x.next ? `<h4>${T.next}</h4><p>${x.next}</p>` : '';
  if (html.includes('<details>')) {
    html = html.replace(/<details><summary>[^<]*<\/summary><dl>/, `<details><summary>${T.more}</summary><div class="pmore">${top}</div><dl>`).replace('</dl></details>', `</dl><div class="pmore">${tail}</div></details>`);
  } else {
    html = html.replace('<div class="links">', `<details><summary>${T.more}</summary><div class="pmore">${top}${tail}</div></details><div class="links">`);
  }
  return html;
})(paperCard);

/* ---------- cheat sheets: filter by formulas / ideas / constants, plus a constants table and the glossary ---------- */
const CNAMES = {
  h: ['постоянная Планка', 'Planck constant', 'стала Планка', 1], hbar: ['приведённая постоянная Планка, h/2π', 'reduced Planck constant, h/2π', 'зведена стала Планка, h/2π', 1],
  c: ['скорость света в вакууме', 'speed of light in vacuum', 'швидкість світла у вакуумі', 1], e: ['элементарный заряд', 'elementary charge', 'елементарний заряд', 1],
  me: ['масса электрона', 'electron mass', 'маса електрона', 0], mp: ['масса протона', 'proton mass', 'маса протона', 0], mn: ['масса нейтрона', 'neutron mass', 'маса нейтрона', 0],
  kB: ['постоянная Больцмана', 'Boltzmann constant', 'стала Больцмана', 1], G: ['гравитационная постоянная', 'gravitational constant', 'гравітаційна стала', 0],
  eV: ['электронвольт в джоулях', 'electronvolt in joules', 'електронвольт у джоулях', 1], NA: ['число Авогадро', 'Avogadro constant', 'число Авогадро', 1], b: ['постоянная Вина', 'Wien constant', 'стала Віна', 0]
};
const isFormula = body => /[=∝≥≤≈≳]/.test(body.replace(/<[^>]+>/g, ''));
renderCheats = (orig => function () {
  orig();
  const T = EZ(), li = LANG === 'en' ? 1 : LANG === 'uk' ? 2 : 0;
  const ch = $('#ch'), bub = ch.querySelector('.say');
  const bar = document.createElement('div'); bar.className = 'chfilter'; bar.setAttribute('role', 'tablist');
  bar.innerHTML = [['all', T.all], ['forms', T.forms], ['ideas', T.ideas], ['consts', T.consts], ['gloss', T.gloss]].map(([k, n], i) => `<button class="chip${i ? '' : ' on'}" role="tab" aria-selected="${!i}" data-cf="${k}">${n}</button>`).join('');
  bub.after(bar);
  ch.querySelectorAll('.sheet .it').forEach(it => { it.dataset.kind = isFormula(it.querySelector('div').innerHTML) ? 'forms' : 'ideas'; });
  const cs = document.createElement('section'); cs.className = 'chsec'; cs.dataset.sec = 'consts';
  cs.innerHTML = `<h2 class="sec">${T.consts}</h2><p class="qmeta">${T.constsLead}</p><div class="ctab">${Object.entries(CONST).map(([k, [v, u]]) => `<div class="cst"><b>${k}</b><span class="cn">${CNAMES[k] ? CNAMES[k][li] : ''}</span><span>${sci(v, 6)} ${lu(' ' + u).trim()}${CNAMES[k] && CNAMES[k][3] ? ` · ${T.exact}` : ''}</span></div>`).join('')}</div>`;
  const gs = document.createElement('section'); gs.className = 'chsec'; gs.dataset.sec = 'gloss';
  gs.innerHTML = `<h2 class="sec">${T.glossH}</h2><p class="qmeta">${T.glossLead}</p><dl class="glist">${glossList().slice().sort((a, b) => a.t.localeCompare(b.t, LANG)).map(g => `<div><dt>${g.t}</dt><dd>${g.d}</dd></div>`).join('')}</dl>`;
  ch.append(cs, gs);
  const apply = k => {
    bar.querySelectorAll('[data-cf]').forEach(b => { const on = b.dataset.cf === k; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
    ch.querySelector('.cheats').hidden = k === 'consts' || k === 'gloss';
    ch.querySelectorAll('.sheet .it').forEach(it => { it.hidden = !(k === 'all' || it.dataset.kind === k); });
    ch.querySelectorAll('.sheet').forEach(s => { s.hidden = (k === 'forms' || k === 'ideas') && !s.querySelector('.it:not([hidden])'); });
    cs.hidden = !(k === 'all' || k === 'consts'); gs.hidden = !(k === 'all' || k === 'gloss');
  };
  bar.onclick = e => { const b = e.target.closest('[data-cf]'); if (b) apply(b.dataset.cf); };
  apply('all');
})(renderCheats);

/* a stale hover card must not survive a re-render */
renderTab = (orig => function () { hideTip(); return orig.apply(this, arguments); })(renderTab);
setView = (orig => function (v) { hideTip(); return orig.apply(this, arguments); })(setView);
