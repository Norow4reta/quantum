/* Second beginner pass: a legend under every formula, «why this lesson and how to use it» at the start,
   reminders to read a paper's retelling before the lesson, links to the paper behind a step,
   and the language of each original paper. Content: learn.{ru,en,uk}.js (FLEG, APPLY, GLOSS additions). */
const E2T = {
  ru: { leg: 'Что здесь что', use: 'Когда применять', why: 'Зачем этот урок', can: 'После урока ты сможешь', where: 'Где это встречается',
    pre: 'Перед уроком полезно прочитать пересказ статьи', preSub: 'Пересказ на русском, читается за пару минут. Оригинал читать не обязательно.', open: 'Открыть пересказ', later: 'Позже',
    stepPaper: 'Об этом шаге есть статья:', retell: 'пересказ', orig: 'Оригинал на', origTail: 'Ниже — подробный пересказ на русском.',
    langs: { de: 'немецком', fr: 'французском', en: 'английском' } },
  en: { leg: 'What the symbols mean', use: 'When to use it', why: 'Why this lesson', can: 'After the lesson you will be able to', where: 'Where you meet it',
    pre: 'Before the lesson it helps to read the retelling of', preSub: 'The retelling is in English and takes a couple of minutes. You don\'t need to read the original.', open: 'Open the retelling', later: 'Later',
    stepPaper: 'There is a paper about this step:', retell: 'retelling', orig: 'Original in', origTail: 'Below is a detailed retelling in English.',
    langs: { de: 'German', fr: 'French', en: 'English' } },
  uk: { leg: 'Що тут що', use: 'Коли застосовувати', why: 'Навіщо цей урок', can: 'Після уроку ти зможеш', where: 'Де це трапляється',
    pre: 'Перед уроком корисно прочитати переказ статті', preSub: 'Переказ українською, читається за кілька хвилин. Оригінал читати не обов\'язково.', open: 'Відкрити переказ', later: 'Пізніше',
    stepPaper: 'Про цей крок є стаття:', retell: 'переказ', orig: 'Оригінал', origTail: 'Нижче — детальний переказ українською.',
    langs: { de: 'німецькою', fr: 'французькою', en: 'англійською' } }
};
const E2 = () => E2T[LANG] || E2T.ru;

/* which paper to read before a lesson, and which papers belong to which step (indexes in the lesson's papers) */
const PREREAD = { crisis: 1, duality: 0, slits: 0, uncertainty: 0, schrodinger: 1, tunneling: 0, measurement: 0, spin: 0, entanglement: 0, strings: 3, superstrings: 2 };
const STEPPAPER = {
  crisis: { 1: [0], 2: [1], 3: [2] }, duality: { 0: [0], 2: [1], 3: [2, 3] }, slits: { 1: [0, 1], 3: [2], 5: [3] },
  uncertainty: { 0: [0], 2: [1, 2], 6: [3] }, schrodinger: { 0: [0], 1: [1] }, tunneling: { 2: [0, 1], 4: [0] },
  measurement: { 2: [0], 3: [2, 3], 5: [4], 6: [1] }, spin: { 0: [0, 4], 1: [1], 3: [3], 5: [2] },
  entanglement: { 1: [0], 2: [1, 2], 3: [3, 4, 5, 6] }, strings: { 4: [0, 1], 6: [2], 7: [3, 4], 8: [5, 6] },
  superstrings: { 1: [2], 2: [0, 1, 3], 4: [4], 5: [5], 6: [6] }
};
/* language of the original text */
const PLANG = {
  '10.1002/andp.19013090310': 'de', '10.1002/andp.19053220607': 'de', '10.1051/anphys/192510030022': 'fr', '10.1007/BF01397280': 'de', '10.1007/BF01391200': 'de',
  '10.1002/andp.19263840404': 'de', '10.1007/BF01397477': 'de', '10.1007/BF01343196': 'de', '10.1007/BF01491891': 'de', '10.1007/BF01326983': 'de', '10.1007/BF01558878': 'de'
};
const L2 = k => (window[k] && (window[k][LANG] || window[k].ru)) || {};

function openPaper(doi) {
  closeModal(); tab = 'papers'; renderTab();
  const a = document.querySelector(`#lb .paper[data-doi="${doi}"]`); if (!a) return;
  const d = a.querySelector('details'); if (d) d.open = true;
  a.scrollIntoView({ behavior: 'smooth', block: 'start' }); a.classList.add('flash'); setTimeout(() => a.classList.remove('flash'), 1600);
}
const ETAL = { ru: ' и др.', en: ' et al.', uk: ' та ін.' };
const paperRef = p => { const first = p.au.split(',')[0].replace(/ et al\.$/, ''); const more = p.au.includes(',') || / et al\.$/.test(p.au); return `<b>${p.t}</b> <span class="qmeta">(${first}${more ? (ETAL[LANG] || ETAL.ru) : ''}, ${p.y})</span>`; };

renderStep = (orig => function () {
  orig.apply(this, arguments);
  const T = E2(), n = Math.min(P.step[cur.id] || 0, cur.steps.length - 1), wrap = $('#lb .stepwrap'); if (!wrap) return;
  // 1. legends under formulas
  const legs = ((L2('FLEG')[cur.id] || {})[n]) || [];
  wrap.querySelectorAll('.txt p.f').forEach((pf, i) => {
    const L = legs[i]; if (!L) return;
    const box = document.createElement('div'); box.className = 'fleg';
    box.innerHTML = `<div class="flh">${T.leg}</div><dl>${L.s.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>${L.u ? `<p class="flu"><b>${T.use}:</b> ${L.u}</p>` : ''}`;
    pf.after(box);
  });
  // 2. step 0: why this lesson + pre-read reminder
  if (n === 0) {
    const A = L2('APPLY')[cur.id];
    if (A) {
      const c = document.createElement('div'); c.className = 'applycard';
      c.innerHTML = `<h3>${T.why}</h3><p>${A.why}</p><div class="apcols"><div><h4>${T.can}</h4><ul>${A.can.map(x => `<li>${x}</li>`).join('')}</ul></div><div><h4>${T.where}</h4><ul>${A.where.map(x => `<li>${x}</li>`).join('')}</ul></div></div>`;
      wrap.querySelector('.say').after(c);
    }
    P.pr = P.pr || {};
    const pi = PREREAD[cur.id], pp = cur.papers && cur.papers[pi];
    if (pp && !P.pr[cur.id]) {
      const r = document.createElement('div'); r.className = 'preread';
      r.innerHTML = `<div><b>${T.pre}</b> ${paperRef(pp)}<p class="qmeta">${T.preSub}</p></div><div class="prbtn"><button class="btn pri" data-pr="open">${T.open}</button><button class="btn" data-pr="later">${T.later}</button></div>`;
      r.onclick = e => { const b = e.target.closest('[data-pr]'); if (!b) return; P.pr[cur.id] = 1; save(); if (b.dataset.pr === 'open') openPaper(pp.doi); else r.remove(); };
      (wrap.querySelector('.applycard') || wrap.querySelector('.say')).after(r);
    }
  }
  // 3. paper behind this step
  const idx = (STEPPAPER[cur.id] || {})[n];
  if (idx && cur.papers) {
    const ps = idx.map(i => cur.papers[i]).filter(Boolean);
    if (ps.length) {
      const l = document.createElement('div'); l.className = 'steppaper';
      l.innerHTML = `${T.stepPaper} ${ps.map(p => `<button class="lnkb" data-doi="${p.doi}">${paperRef(p)} → ${T.retell}</button>`).join('; ')}`;
      l.onclick = e => { const b = e.target.closest('[data-doi]'); if (b) openPaper(b.dataset.doi); };
      const txt = wrap.querySelector('.txt'); txt.after(l);
    }
  }
  glossify(wrap);
})(renderStep);

/* paper cards: anchor for scrolling + the language of the original */
paperCard = (orig => function (p) {
  const T = E2(), lg = PLANG[p.doi] || 'en';
  let html = orig(p).replace('<article class="paper">', `<article class="paper" data-doi="${p.doi}">`);
  const note = `<p class="plang">${T.orig} ${T.langs[lg]}. ${T.origTail}</p>`;
  return html.replace('<details>', note + '<details>');
})(paperCard);
