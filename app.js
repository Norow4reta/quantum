{
/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const BASE = window.COURSE, BASE_LINES = window.LINES;
let LANG = 'ru', COURSE, BY, REAL, LINES, U, W;
function applyLang(l) {
  LANG = UI[l] ? l : 'ru'; U = UI[LANG]; W = U.w;
  const tr = LANG === 'ru' ? null : (window.TR || {})[LANG];
  COURSE = BASE.map(m => {
    const o = tr && tr.courses[m.id]; if (!o) return m;
    return Object.assign({}, m, { title: o.title || m.title, sub: o.sub || m.sub,
      steps: m.steps && m.steps.map((s, i) => Object.assign({}, s, o.steps && o.steps[i])),
      quiz: m.quiz && m.quiz.map((q, i) => Object.assign({}, q, o.quiz && o.quiz[i])),
      papers: m.papers && m.papers.map((p, i) => Object.assign({}, p, { s: (o.papers && o.papers[i]) || p.s })) });
  });
  BY = Object.fromEntries(COURSE.map(m => [m.id, m]));
  REAL = COURSE.filter(m => !m.soon);
  LINES = (tr && tr.lines) || BASE_LINES;
  document.documentElement.lang = LANG; document.title = U.title;
  document.querySelectorAll('[data-i]').forEach(e => { e.innerHTML = U[e.dataset.i]; });
  const sel = document.getElementById('lang'); if (sel) sel.value = LANG;
}
try { LANG = localStorage.getItem('qlab.lang') || ((navigator.language || '').slice(0, 2) === 'uk' ? 'uk' : (navigator.language || '').startsWith('ru') ? 'ru' : 'en'); } catch (e) {}
applyLang(LANG);

/* ---------- Kurisu avatar (original stylized drawing) ---------- */
function kurisu(mood = 'neutral') {
  const eye = (cx) => `
   <g class="v-eo"><ellipse cx="${cx}" cy="105" rx="7.5" ry="9.5" fill="#4a3a86"/><ellipse cx="${cx}" cy="108" rx="4.5" ry="5" fill="#2b1f55"/><circle cx="${cx - 2.6}" cy="101" r="2.6" fill="#fff"/><path d="M${cx - 10} 98 Q${cx} 90 ${cx + 10} 98" stroke="#3a1d17" stroke-width="3" fill="none" stroke-linecap="round"/></g>
   <g class="v-eh"><path d="M${cx - 7.5} 104 A7.5 7.5 0 0 0 ${cx + 7.5} 104Z" fill="#4a3a86"/><circle cx="${cx - 2}" cy="106" r="1.8" fill="#fff"/><path d="M${cx - 10} 104 L${cx + 10} 103" stroke="#3a1d17" stroke-width="3" stroke-linecap="round"/></g>
   <g class="v-ec"><path d="M${cx - 9} 106 Q${cx} 98 ${cx + 9} 106" stroke="#3a1d17" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
  return `<svg class="kur" data-mood="${mood}" viewBox="0 0 200 220" role="img" aria-label="${U.who}">
  <path d="M42 84 C30 140 26 190 34 220 L166 220 C174 190 170 140 158 84 C150 28 50 28 42 84Z" fill="#9c3a2b"/>
  <path d="M89 138 L89 166 L111 166 L111 138Z" fill="#efcab4"/>
  <path d="M28 220 C32 182 60 163 100 161 C140 163 168 182 172 220Z" fill="#f4f4f7"/>
  <path d="M84 162 L100 192 L116 162Z" fill="#fff"/>
  <path d="M70 166 L93 204 L84 220 L52 220 C56 196 60 178 70 166Z" fill="#e3e3ea"/>
  <path d="M130 166 L107 204 L116 220 L148 220 C144 196 140 178 130 166Z" fill="#e3e3ea"/>
  <path d="M96 175 L104 175 L107 208 L100 216 L93 208Z" fill="#c4302a"/><path d="M95 167 L105 167 L104 176 L96 176Z" fill="#9e2420"/>
  <path d="M56 92 C56 130 76 152 100 154 C124 152 144 130 144 92 C144 60 124 48 100 48 C76 48 56 60 56 92Z" fill="#f8dccb"/>
  <g class="v-bl"><ellipse cx="74" cy="122" rx="9" ry="4.5" fill="#f07c7c" opacity=".45"/><ellipse cx="126" cy="122" rx="9" ry="4.5" fill="#f07c7c" opacity=".45"/></g>
  ${eye(81)}${eye(119)}
  <g class="v-bn"><path d="M72 87 Q81 83 90 86" stroke="#7a2c20" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M110 86 Q119 83 128 87" stroke="#7a2c20" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>
  <g class="v-bu"><path d="M72 84 Q81 78 90 83" stroke="#7a2c20" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M110 85 Q119 84 128 88" stroke="#7a2c20" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>
  <g class="v-ba"><path d="M72 84 L90 90" stroke="#7a2c20" stroke-width="2.8" stroke-linecap="round"/><path d="M110 90 L128 84" stroke="#7a2c20" stroke-width="2.8" stroke-linecap="round"/></g>
  <path d="M100 112 L98 121 L101 121" stroke="#d9a891" stroke-width="1.6" fill="none" stroke-linecap="round"/>
  <path class="v-mn" d="M94 133 Q100 135 106 133" stroke="#9a4a3e" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  <path class="v-ms" d="M92 133 Q101 137 109 129" stroke="#9a4a3e" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  <path class="v-mh" d="M91 130 Q100 141 109 130Z" fill="#b6483c"/>
  <path class="v-mf" d="M93 135 Q100 130 107 135" stroke="#9a4a3e" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  <ellipse class="v-mo" cx="100" cy="134" rx="4" ry="5" fill="#b6483c"/>
  <path d="M52 98 C48 56 72 34 102 36 C132 36 154 58 148 100 C143 82 135 72 128 66 C126 78 120 86 111 91 C113 79 112 70 108 63 C101 76 92 86 79 91 C83 81 83 72 82 66 C72 74 61 85 52 98Z" fill="#a8412f"/>
  <path d="M55 90 C48 122 52 152 44 178 C58 162 63 132 63 100Z" fill="#a8412f"/>
  <path d="M145 90 C152 122 148 152 156 178 C142 162 137 132 137 100Z" fill="#a8412f"/>
  <path d="M74 50 C88 42 112 42 128 50" stroke="#d07a5c" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>
  </svg>`;
}
function setMood(root, mood) { const s = root.querySelector('svg.kur'); if (s) s.dataset.mood = mood; }

/* ---------- progress (localStorage) ---------- */
const KEY = 'qlab.v1';
let P = { done: {}, step: {} };
try { const raw = localStorage.getItem(KEY); if (raw) P = Object.assign(P, JSON.parse(raw)); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {} };
const isDone = id => !!P.done[id];
const isOpen = m => !m.soon && m.req.every(isDone);
const state = m => m.soon ? 'soon' : P.done[m.id] === 'skip' ? 'skip' : isDone(m.id) ? 'done' : isOpen(m) ? 'open' : 'lock';
function ancestors(id, acc = new Set()) { for (const r of BY[id].req) { if (!acc.has(r)) { acc.add(r); ancestors(r, acc); } } return acc; }

/* ---------- header meter (world-line style) ---------- */
function meter() {
  const n = REAL.filter(m => isDone(m.id)).length;
  const v = (n / REAL.length).toFixed(6);
  $('#nix').innerHTML = [...v].map(c => `<span>${c}</span>`).join('');
  $('#stDone').textContent = n;
  $('#stTotal').textContent = REAL.length;
  $('#stPapers').textContent = REAL.reduce((s, m) => s + m.papers.length, 0);
}

/* ---------- map ---------- */
let ROWH = 136;
const LOCK = '<svg width="22" height="24" viewBox="0 0 22 24" aria-hidden="true"><rect x="3" y="10" width="16" height="12" rx="2" fill="currentColor"/><path d="M7 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>';
function renderMap() {
  const map = $('#map');
  ROWH = map.clientWidth < 560 ? 168 : 136;
  const rows = Math.max(...COURSE.map(m => m.row)) + 1;
  map.style.height = (rows * ROWH + 40) + 'px';
  map.innerHTML = `<svg class="links"></svg>` + COURSE.map(m => {
    const st = state(m);
    const lab = U.st[st];
    return `<button class="node ${st}" data-id="${m.id}" style="left:${m.x}%;top:${m.row * ROWH + 44}px" aria-label="${m.title}, ${lab}">
      <span class="c">${st === 'lock' ? LOCK : m.glyph}</span><span class="t">${m.title}</span><span class="s">${st === 'soon' ? U.soonSub : m.sub}</span></button>`;
  }).join('');
  drawLinks();
  meter();
}
function drawLinks() {
  const map = $('#map'), svg = map.querySelector('svg.links'); if (!svg) return;
  const W = map.clientWidth;
  let d = '';
  const out = [];
  for (const m of COURSE) for (const r of m.req) {
    const a = BY[r], x1 = a.x / 100 * W, y1 = a.row * ROWH + 44, x2 = m.x / 100 * W, y2 = m.row * ROWH + 44;
    const lit = isDone(r) && !m.soon;
    out.push(`<path d="M${x1} ${y1} C${x1} ${(y1 + y2) / 2} ${x2} ${(y1 + y2) / 2} ${x2} ${y2}" fill="none" stroke="${lit ? '#21b6cc' : '#3a4253'}" stroke-width="${lit ? 3 : 2}" ${m.soon ? 'stroke-dasharray="4 6"' : ''}/>`);
  }
  svg.innerHTML = out.join('');
}
let mapW = 0;
const mapRO = new ResizeObserver(() => { const w = $('#map').clientWidth; if (w !== mapW) { mapW = w; renderMap(); } }); mapRO.observe($('#map'));
$('#map').addEventListener('click', e => {
  const b = e.target.closest('.node'); if (!b) return;
  const m = BY[b.dataset.id], st = state(m);
  if (st === 'soon') return heroSay(LINES.soon, 'annoyed');
  if (st === 'lock') return lockedModal(m);
  location.hash = m.id;
});
function heroSay(t, mood = 'neutral') { $('#heroSay').textContent = t; setMood($('#heroAv'), mood); }
function nextLesson() { return REAL.find(m => state(m) === 'open'); }

/* ---------- modal ---------- */
const modal = $('#modal'), mbox = $('#mbox');
function openModal(html) { mbox.innerHTML = html; modal.classList.add('on'); const f = mbox.querySelector('button'); if (f) f.focus(); }
function closeModal() { modal.classList.remove('on'); }
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

function lockedModal(m) {
  const need = [...ancestors(m.id)].filter(id => !isDone(id)).map(id => BY[id].title);
  openModal(`<div class="say"><div class="av">${kurisu('annoyed')}</div><div class="bub">${LINES.locked}</div></div>
   <h2>${m.title}</h2><p>${U.lockedNeed} <b>${need.join(', ')}</b>.</p>
   <p>${U.lockedSkip}</p>
   <div class="nav"><button class="btn" data-x="close">${U.notNow}</button><button class="btn pri" data-x="skip">${U.startSkip}</button></div>`);
  mbox.onclick = e => {
    const x = e.target.closest('[data-x]')?.dataset.x;
    if (x === 'close') closeModal();
    if (x === 'skip') skipTest(m);
  };
}
function skipTest(m) {
  const ids = [m.id, ...[...ancestors(m.id)].filter(id => !isDone(id))];
  const per = ids.length === 1 ? 4 : ids.length <= 3 ? 2 : 2;
  const qs = shuffle(ids.flatMap(id => shuffle(BY[id].quiz).slice(0, per)));
  runQuiz(mbox, qs, {
    title: U.skipTitle + m.title,
    need: Math.ceil(qs.length * 0.8),
    onEnd: (ok, html) => {
      if (ok) { ids.forEach(id => { if (!P.done[id]) P.done[id] = 'skip'; }); save(); renderMap(); }
      return `<div class="say"><div class="av">${kurisu(ok ? 'surprised' : 'annoyed')}</div><div class="bub">${ok ? LINES.skipPass : LINES.skipFail}</div></div>${html}
        <div class="nav"><button class="btn" data-x="close">${U.close}</button>${ok ? `<button class="btn pri" data-x="go">${U.openBlock}</button>` : ''}</div>`;
    }
  });
  mbox.onclick = e => {
    const x = e.target.closest('[data-x]')?.dataset.x;
    if (x === 'close') closeModal();
    if (x === 'go') { closeModal(); location.hash = m.id; }
  };
}

/* ---------- quiz engine ---------- */
function runQuiz(root, qs, { title, need, onEnd }) {
  let i = 0, score = 0;
  const show = () => {
    if (i >= qs.length) {
      const ok = score >= need;
      root.innerHTML = onEnd(ok, `<h2>${title}</h2><div class="score">${score} / ${qs.length}</div><p class="qmeta">${U.need}${need}</p>`);
      return;
    }
    const q = qs[i];
    const order = shuffle(q.a.map((t, k) => k));
    root.innerHTML = `<h2>${title}</h2><p class="qmeta">${U.qOf.replace('{i}', i + 1).replace('{n}', qs.length).replace('{s}', score)}</p>
      <div class="q"><div class="say" style="margin-top:12px"><div class="av">${kurisu('neutral')}</div><div class="bub" id="qsay">${U.think}</div></div>
      <h3>${q.q}</h3><div class="opts">${order.map(k => `<button class="opt" data-k="${k}">${q.a[k]}</button>`).join('')}</div><div id="qfb"></div></div>`;
    root.querySelector('.opts').onclick = e => {
      const b = e.target.closest('.opt'); if (!b) return;
      const k = +b.dataset.k, right = k === q.c;
      if (right) score++;
      root.querySelectorAll('.opt').forEach(o => { o.disabled = true; if (+o.dataset.k === q.c) o.classList.add('ok'); });
      if (!right) b.classList.add('no');
      $('#qsay', root).textContent = pick(right ? LINES.right : LINES.wrong);
      setMood(root.querySelector('.q'), right ? 'smug' : 'annoyed');
      $('#qfb', root).innerHTML = `<div class="why">${q.why}</div><div class="nav"><span></span><button class="btn pri" id="qn">${i + 1 < qs.length ? U.nextQ : U.result}</button></div>`;
      $('#qn', root).onclick = () => { i++; show(); };
      $('#qn', root).focus();
    };
  };
  show();
}

/* ---------- lesson view ---------- */
let cur = null, tab = 'learn', stop = null;
function openLesson(id) {
  const m = BY[id];
  if (!m || m.soon) return goHome();
  if (state(m) === 'lock') { goHome(); return lockedModal(m); }
  cur = m; tab = 'learn';
  document.body.classList.add('inlesson');
  $('#lt').textContent = m.title;
  $('#tabP').textContent = U.tabPapers.replace('{n}', m.papers.length);
  renderTab(); window.scrollTo(0, 0);
}
function goHome() {
  if (stop) { stop(); stop = null; }
  cur = null; document.body.classList.remove('inlesson');
  renderMap();
  const n = nextLesson();
  if (!n) heroSay(LINES.done, 'happy'); else heroSay(pick(LINES.hello), pick(['neutral', 'smug']));
}
document.querySelectorAll('.tab').forEach(t => t.onclick = () => { tab = t.dataset.t; renderTab(); });
$('#back').onclick = () => { location.hash = 'map'; };
function renderTab() {
  if (stop) { stop(); stop = null; }
  document.querySelectorAll('.tab').forEach(t => t.setAttribute('aria-selected', t.dataset.t === tab));
  const lb = $('#lb');
  if (tab === 'learn') renderStep();
  if (tab === 'papers') lb.innerHTML = `<div class="say"><div class="av">${kurisu('smug')}</div><div class="bub">${U.papersIntro}</div></div>
    <div class="papers">${cur.papers.map(p => `<article class="paper"><h3>${p.t}</h3><div class="meta">${p.au} · ${p.j} · ${p.y}</div><p>${p.s}</p>
      <div class="links"><a href="https://doi.org/${p.doi}" target="_blank" rel="noopener">DOI ${p.doi}</a>${p.arxiv ? `<a href="https://arxiv.org/abs/${p.arxiv}" target="_blank" rel="noopener">arXiv:${p.arxiv}</a>` : ''}</div></article>`).join('')}</div>`;
  if (tab === 'quiz') {
    runQuiz(lb, shuffle(cur.quiz), {
      title: U.check + cur.title, need: Math.ceil(cur.quiz.length * 0.75),
      onEnd: (ok, html) => {
        if (ok) { P.done[cur.id] = 'done'; save(); meter(); }
        const nxt = ok ? COURSE.filter(m => m.req.includes(cur.id) && isOpen(m)) : [];
        return `<div class="say"><div class="av">${kurisu(ok ? 'happy' : 'annoyed')}</div><div class="bub">${ok ? (nextLesson() ? LINES.pass : LINES.done) : LINES.fail}</div></div>${html}
          ${nxt.length ? `<p>${U.unlocked}<b>${nxt.map(m => m.title).join(', ')}</b></p>` : ''}
          <div class="nav"><button class="btn" id="again">${ok ? U.again : U.retry}</button>
          ${nxt.length ? `<button class="btn pri" id="nx" data-id="${nxt[0].id}">${U.nextBlock}</button>` : `<button class="btn pri" id="tomap">${U.toMap}</button>`}</div>`;
      }
    });
    lb.onclick = e => {
      if (e.target.id === 'again') renderTab();
      if (e.target.id === 'tomap') location.hash = 'map';
      if (e.target.id === 'nx') location.hash = e.target.dataset.id;
    };
  } else lb.onclick = null;
}
function renderStep() {
  const m = cur, n = Math.min(P.step[m.id] || 0, m.steps.length - 1), s = m.steps[n];
  const lb = $('#lb');
  lb.innerHTML = `<div class="dots">${m.steps.map((_, k) => `<span class="${k <= n ? 'on' : ''}"></span>`).join('')}</div>
   <div class="say" style="margin-top:18px"><div class="av">${kurisu(s.m)}</div><div class="bub"><b class="n">${U.who}</b>${s.k}</div></div>
   <div class="txt">${s.h}</div><div id="wslot"></div>
   <div class="nav"><button class="btn" id="prev" ${n === 0 ? 'disabled' : ''}>${U.prev}</button>
   <button class="btn pri" id="next">${n + 1 < m.steps.length ? U.next : U.toQuiz}</button></div>`;
  if (s.w) stop = WIDGETS[s.w]($('#wslot'));
  $('#prev').onclick = () => { P.step[m.id] = n - 1; save(); renderTab(); };
  $('#next').onclick = () => {
    if (n + 1 < m.steps.length) { P.step[m.id] = n + 1; save(); renderTab(); window.scrollTo({ top: 0 }); }
    else { tab = 'quiz'; renderTab(); }
  };
}

/* ---------- routing ---------- */
function route() { meter(); const h = location.hash.slice(1); if (h && BY[h]) openLesson(h); else goHome(); }
window.addEventListener('hashchange', route);
$('#go').onclick = () => { const n = nextLesson(); location.hash = n ? n.id : REAL[REAL.length - 1].id; };
$('#reset').onclick = e => {
  const b = e.currentTarget;
  if (b.dataset.arm) { P = { done: {}, step: {} }; save(); b.textContent = U.reset; delete b.dataset.arm; location.hash = 'map'; goHome(); return; }
  b.dataset.arm = 1; b.textContent = U.resetSure;
  setTimeout(() => { if (b.dataset.arm) { delete b.dataset.arm; b.textContent = U.reset; } }, 4000);
};
$('#heroAv').innerHTML = kurisu('smug');
$('#lang').onchange = e => {
  try { localStorage.setItem('qlab.lang', e.target.value); } catch (er) {}
  applyLang(e.target.value);
  if (cur) { const t = tab; openLesson(cur.id); tab = t; renderTab(); } else goHome();
};

/* ============================================================
   WIDGETS — интерактивные блоки. Каждый получает контейнер
   и возвращает функцию остановки анимации.
   ============================================================ */
const probe = document.createElement('i'); probe.style.display = 'none'; document.body.appendChild(probe);
function col(v) { probe.style.color = v; return getComputedStyle(probe).color; }
function frame(slot, title, hint, ctrls, outs = true) {
  slot.innerHTML = `<div class="wid"><div class="wh">${title}<span>${hint}</span></div><canvas></canvas><div class="ctrl">${ctrls}</div>${outs ? '<div class="out"></div>' : ''}</div>`;
  const cv = slot.querySelector('canvas');
  const g = { cv, c: cv.getContext('2d'), w: 0, h: 0, out: slot.querySelector('.out'), q: s => slot.querySelector(s) };
  const fit = () => { const r = cv.getBoundingClientRect(), d = devicePixelRatio || 1; cv.width = r.width * d; cv.height = r.height * d; g.c.setTransform(d, 0, 0, d, 0, 0); g.w = r.width; g.h = r.height; };
  fit(); g.ro = new ResizeObserver(fit); g.ro.observe(cv);
  return g;
}
const sl = (id, label, min, max, step, val) => `<label>${label} <b id="${id}v"></b><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}"></label>`;
function loop(fn) { let on = true, id; const t0 = performance.now(); const f = t => { if (!on) return; fn((t - t0) / 1000); id = requestAnimationFrame(f); }; id = requestAnimationFrame(f); return () => { on = false; cancelAnimationFrame(id); }; }
const sci = (x, d = 2) => { if (x === 0) return '0'; const e = Math.floor(Math.log10(Math.abs(x))); const m = x / 10 ** e; return `${m.toFixed(d).replace('.', U.dec)}·10${String(e).replace('-', '⁻').replace(/\d/g, c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c])}`; };
const fx = (x, d = 2) => x.toFixed(d).replace('.', U.dec);
function wlColor(nm) {
  if (nm < 380) return '#b48cff'; if (nm > 780) return '#7a3b3b';
  let r = 0, g = 0, b = 0;
  if (nm < 440) { r = (440 - nm) / 60; b = 1; } else if (nm < 490) { g = (nm - 440) / 50; b = 1; } else if (nm < 510) { g = 1; b = (510 - nm) / 20; }
  else if (nm < 580) { r = (nm - 510) / 70; g = 1; } else if (nm < 645) { r = 1; g = (645 - nm) / 65; } else r = 1;
  return `rgb(${r * 255 | 0},${g * 255 | 0},${b * 255 | 0})`;
}
const FIELD = '#1a1e27', GRID = '#2c3342', TXT = '#c9cfdb', CYAN = '#21b6cc', RED = '#e0574a';

const WIDGETS = {
/* ---- photoelectric effect ---- */
photo(slot) {
  const g = frame(slot, W.photo, W.photoH,
    sl('pf', W.freq, 3, 15, 0.1, 7) + sl('pi', W.bright, 1, 10, 1, 4) +
    `<label>${W.metal}<select id="pm">${[['2.1', W.cs], ['2.3', W.na], ['4.3', W.zn], ['4.7', W.cu]].map(([v, n]) => `<option value="${v}" ${v === '2.3' ? 'selected' : ''}>${n} (A ≈ ${fx(+v, 1)} ${W.ev})</option>`).join('')}</select></label>`);
  let ph = [], el = [], acc = 0, count = 0;
  const v = () => ({ f: +g.q('#pf').value, I: +g.q('#pi').value, A: +g.q('#pm').value });
  const upd = () => {
    const { f, I, A } = v(), E = 4.1357e-15 * f * 1e14, nm = 3000 / f, K = E - A;
    g.q('#pfv').textContent = fx(f, 1); g.q('#piv').textContent = I;
    g.out.innerHTML = `<span class="k">λ = <b>${Math.round(nm)} ${W.nm}</b> ${nm < 380 ? W.uv : nm > 780 ? W.ir : W.vis}</span><span class="k">${W.phE} <b>${fx(E)} ${W.ev}</b></span><span class="k">${W.work} <b>${fx(A, 1)} ${W.ev}</b></span>
      <span class="k">${K > 0 ? `${W.kmax} <b>${fx(K)} ${W.ev}</b>` : W.noE}</span><span class="k">${W.knocked} <b>${count}</b></span>`;
  };
  slot.querySelectorAll('input,select').forEach(i => i.oninput = () => { count = 0; upd(); });
  upd();
  let last = 0;
  const stopL = loop(t => {
    const dt = Math.min(0.05, t - last); last = t;
    const { f, I, A } = v(), E = 4.1357e-15 * f * 1e14, K = E - A, { c, w, h } = g, px = w * 0.62, colr = wlColor(3000 / f);
    acc += dt * I * 3;
    while (acc > 1) { acc--; ph.push({ x: 60, y: 60 + Math.random() * 40, tx: px, ty: h * 0.3 + Math.random() * h * 0.45 }); }
    c.fillStyle = FIELD; c.fillRect(0, 0, w, h);
    // lamp
    c.fillStyle = '#3a4253'; c.fillRect(20, 50, 40, 60); c.fillStyle = colr; c.globalAlpha = 0.25 + I / 15; c.beginPath(); c.arc(60, 80, 18, -Math.PI / 2, Math.PI / 2); c.fill(); c.globalAlpha = 1;
    // plate
    c.fillStyle = '#8a93a6'; c.fillRect(px, h * 0.22, 12, h * 0.6); c.fillStyle = TXT; c.font = '13px Manrope'; c.fillText(W.metalL, px - 8, h * 0.22 - 8);
    // photons
    c.fillStyle = colr;
    ph = ph.filter(p => {
      const dx = p.tx - p.x, dy = p.ty - p.y, d = Math.hypot(dx, dy), s = 380 * dt;
      if (d < s) { if (K > 0) { el.push({ x: px + 12, y: p.ty, vx: 40 + Math.sqrt(K) * 120, vy: (Math.random() - 0.5) * 60 }); count++; upd(); } return false; }
      p.x += dx / d * s; p.y += dy / d * s;
      c.beginPath(); c.arc(p.x, p.y, 3, 0, 7); c.fill();
      return true;
    });
    // electrons
    c.fillStyle = CYAN;
    el = el.filter(e => { e.x += e.vx * dt; e.y += e.vy * dt; c.beginPath(); c.arc(e.x, e.y, 3.5, 0, 7); c.fill(); return e.x < w + 10; });
    c.fillStyle = TXT; c.fillText('e⁻', w - 30, h * 0.2);
  });
  return () => { stopL(); g.ro.disconnect(); };
},

/* ---- de Broglie wavelength ---- */
broglie(slot) {
  const objs = [9.109e-31, 1.673e-27, 1.196e-24, 1e-9, 0.145, 60].map((m, i) => [W.objs[i], m]);
  const g = frame(slot, W.db, W.dbH,
    `<label>${W.obj}<select id="bo">${objs.map((o, i) => `<option value="${i}">${o[0]}</option>`).join('')}</select></label>` + sl('bv', W.speed, 0, 7, 0.05, 6));
  const refs = [1e-35, 1e-15, 1e-10, 1e-7, 5e-7, 1e-4, 1].map((x, i) => [x, W.refs[i]]);
  const draw = () => {
    const [name, m] = objs[+g.q('#bo').value], v = 10 ** +g.q('#bv').value, lam = 6.626e-34 / (m * v);
    g.q('#bvv').textContent = (v >= 1000 ? sci(v, 1) : fx(v, 1)) + ' ' + W.ms;
    const { c, w, h } = g, lo = -40, hi = 2, X = e => 24 + (e - lo) / (hi - lo) * (w - 48);
    c.fillStyle = FIELD; c.fillRect(0, 0, w, h);
    c.strokeStyle = GRID; c.lineWidth = 2; c.beginPath(); c.moveTo(24, h * 0.55); c.lineTo(w - 24, h * 0.55); c.stroke();
    c.font = '12px Manrope'; c.textAlign = 'center';
    refs.forEach(([x, t], i) => { const px = X(Math.log10(x)); c.fillStyle = '#7d879b'; c.fillRect(px - 1, h * 0.55 - 8, 2, 16); c.fillStyle = TXT; c.save(); c.translate(px, h * 0.55 + 22 + (i % 2) * 16); c.fillText(t, 0, 0); c.restore(); });
    for (let e = lo; e <= hi; e += 10) { c.fillStyle = '#7d879b'; c.fillText('10' + (e < 0 ? '⁻' : '') + String(Math.abs(e)).replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]) + ' ' + W.m, X(e), h - 12); }
    const px = Math.max(24, Math.min(w - 24, X(Math.log10(lam))));
    // wave glyph
    c.strokeStyle = CYAN; c.lineWidth = 2.5; c.beginPath();
    for (let i = -40; i <= 40; i++) c.lineTo(px + i, h * 0.32 + Math.sin(i / 4) * 10 * Math.exp(-(i * i) / 600));
    c.stroke(); c.fillStyle = RED; c.beginPath(); c.moveTo(px, h * 0.55 - 12); c.lineTo(px - 7, h * 0.55 - 24); c.lineTo(px + 7, h * 0.55 - 24); c.fill();
    c.fillStyle = '#fff'; c.font = '700 15px Manrope'; c.fillText('λ = ' + sci(lam) + ' ' + W.m, Math.max(90, Math.min(w - 90, px)), h * 0.14);
    const verdict = lam > 1e-11 ? W.dbA : lam > 1e-13 ? W.dbB : W.dbC;
    g.out.innerHTML = `<span class="k">${name}: λ = <b>${sci(lam)} ${W.m}</b></span><span class="k">${verdict}</span>${v > 3e7 ? `<span class="k">${W.dbRel}</span>` : ''}`;
  };
  slot.querySelectorAll('input,select').forEach(i => i.oninput = draw);
  g.ro.disconnect(); g.ro = new ResizeObserver(() => { const r = g.cv.getBoundingClientRect(), d = devicePixelRatio || 1; g.cv.width = r.width * d; g.cv.height = r.height * d; g.c.setTransform(d, 0, 0, d, 0, 0); g.w = r.width; g.h = r.height; draw(); }); g.ro.observe(g.cv);
  draw();
  return () => g.ro.disconnect();
},

/* ---- double slit ---- */
slits(slot) {
  const g = frame(slot, W.ds, W.dsH,
    sl('sd', W.dsD, 1, 6, 0.1, 3) + sl('sl', W.dsL, 0.5, 1.5, 0.05, 1) +
    `<label class="chk"><input type="checkbox" id="sdet"> ${W.dsDet}</label>
     <div class="row"><button class="btn" id="s1">+1</button><button class="btn" id="s100">+100</button><button class="btn pri" id="sauto">${W.stream}</button><button class="btn" id="sclr">${W.clear}</button></div>`);
  let hits = [], auto = false;
  const P = x => { const d = +g.q('#sd').value, l = +g.q('#sl').value, B = Math.PI * 1.1 / l * 1.0, A = Math.PI * d / l * 1.1, u = B * x, env = u === 0 ? 1 : (Math.sin(u) / u) ** 2; return g.q('#sdet').checked ? env : env * Math.cos(A * x) ** 2; };
  const fire = n => { for (let k = 0; k < n; k++) { let x; do { x = Math.random() * 2 - 1; } while (Math.random() > P(x)); hits.push([x, Math.random()]); } };
  const clr = () => { hits = []; };
  g.q('#s1').onclick = () => fire(1); g.q('#s100').onclick = () => fire(100); g.q('#sclr').onclick = clr;
  g.q('#sauto').onclick = e => { auto = !auto; e.target.textContent = auto ? W.stop : W.stream; };
  slot.querySelectorAll('input').forEach(i => i.oninput = () => { clr(); lab(); });
  const lab = () => { g.q('#sdv').textContent = fx(+g.q('#sd').value, 1); g.q('#slv').textContent = fx(+g.q('#sl').value); };
  lab(); fire(150);
  const stopL = loop(() => {
    if (auto) fire(4);
    const { c, w, h } = g, sx = 70, scrTop = 12, scrH = h * 0.5, hisTop = scrH + 26, hisH = h - hisTop - 10, W = w - sx - 16, X = x => sx + (x + 1) / 2 * W;
    c.fillStyle = FIELD; c.fillRect(0, 0, w, h);
    // slit wall icon
    c.fillStyle = '#8a93a6'; c.fillRect(30, 12, 8, h - 24); c.fillStyle = FIELD; c.fillRect(30, h / 2 - 22, 8, 10); c.fillRect(30, h / 2 + 12, 8, 10);
    if (g.q('#sdet').checked) { c.fillStyle = RED; c.beginPath(); c.arc(50, h / 2 - 17, 5, 0, 7); c.arc(50, h / 2 + 17, 5, 0, 7); c.fill(); }
    // screen
    c.fillStyle = '#0e1117'; c.fillRect(sx, scrTop, W, scrH);
    c.fillStyle = 'rgba(120,235,250,.85)';
    for (const [x, y] of hits) c.fillRect(X(x) - 1, scrTop + y * scrH - 1, 2, 2);
    // histogram
    const B = 80, bins = new Array(B).fill(0);
    hits.forEach(([x]) => bins[Math.min(B - 1, ((x + 1) / 2 * B) | 0)]++);
    const mx = Math.max(1, ...bins);
    c.fillStyle = 'rgba(33,182,204,.5)';
    bins.forEach((b, i) => { const bh = b / mx * hisH; c.fillRect(sx + i * W / B, hisTop + hisH - bh, W / B - 1, bh); });
    // theory curve
    let ps = []; let pm = 0; for (let i = 0; i <= 300; i++) { const x = -1 + i / 150; const p = P(x); ps.push(p); pm = Math.max(pm, p); }
    c.strokeStyle = RED; c.lineWidth = 2; c.beginPath(); ps.forEach((p, i) => c.lineTo(sx + i / 300 * W, hisTop + hisH - p / pm * hisH)); c.stroke();
    c.fillStyle = TXT; c.font = '12px Manrope'; c.fillText(W.screen, sx + 4, scrTop + 14); c.fillText(W.hist, sx + 4, hisTop - 6);
    g.out.innerHTML = `<span class="k">${W.electrons} <b>${hits.length}</b></span><span class="k">${g.q('#sdet').checked ? W.dsKnown : W.dsUnk}</span>`;
    if (hits.length > 6000) hits.splice(0, hits.length - 6000);
  });
  return () => { stopL(); g.ro.disconnect(); };
},

/* ---- wave packet / uncertainty ---- */
packet(slot) {
  const g = frame(slot, W.wp, W.wpH,
    sl('ps', W.wpS, 0.15, 2.5, 0.01, 0.6) + `<label class="chk"><input type="checkbox" id="pc" checked> ${W.wpC}</label>`);
  const k0 = 7;
  const draw = () => {
    const s = +g.q('#ps').value, sx = 1 / (2 * s);
    g.q('#psv').textContent = fx(s);
    const { c, w, h } = g, split = w * 0.64, mid = h * 0.5;
    c.fillStyle = FIELD; c.fillRect(0, 0, w, h);
    c.strokeStyle = GRID; c.beginPath(); c.moveTo(10, mid); c.lineTo(split - 10, mid); c.moveTo(split + 10, h - 30); c.lineTo(w - 10, h - 30); c.stroke();
    const L = 8, X = x => 10 + (x + L) / (2 * L) * (split - 20), A = h * 0.38;
    if (g.q('#pc').checked) {
      c.lineWidth = 1;
      [-2, -1, 0, 1, 2].forEach(j => { const k = k0 + j * s, a = Math.exp(-(j * j) / 2); c.strokeStyle = `rgba(160,170,190,${0.15 + 0.3 * a})`; c.beginPath(); for (let i = 0; i <= 400; i++) { const x = -L + i / 200 * L; c.lineTo(X(x), mid - Math.cos(k * x) * A * 0.35 * a); } c.stroke(); });
    }
    c.lineWidth = 2.2; c.strokeStyle = CYAN; c.beginPath();
    for (let i = 0; i <= 800; i++) { const x = -L + i / 400 * L; c.lineTo(X(x), mid - Math.exp(-(x * x) / (4 * sx * sx)) * Math.cos(k0 * x) * A); } c.stroke();
    c.strokeStyle = RED; c.setLineDash([5, 4]); c.beginPath();
    for (let i = 0; i <= 400; i++) { const x = -L + i / 200 * L; c.lineTo(X(x), mid - Math.exp(-(x * x) / (4 * sx * sx)) * A); } c.stroke(); c.setLineDash([]);
    // momentum
    const K = k => split + 10 + (k - (k0 - 8)) / 16 * (w - split - 20);
    c.fillStyle = 'rgba(224,87,74,.35)'; c.strokeStyle = RED; c.lineWidth = 2; c.beginPath(); c.moveTo(K(k0 - 8), h - 30);
    for (let i = 0; i <= 200; i++) { const k = k0 - 8 + i / 200 * 16; c.lineTo(K(k), h - 30 - Math.exp(-((k - k0) ** 2) / (2 * s * s)) * (h - 70) * Math.min(1, 0.6 / s + 0.25)); }
    c.lineTo(K(k0 + 8), h - 30); c.fill(); c.stroke();
    c.fillStyle = TXT; c.font = '12px Manrope'; c.fillText('ψ(x)', 14, 18); c.fillText(W.wpP, split + 14, 18);
    g.out.innerHTML = `<span class="k">Δx = <b>${fx(sx)}</b></span><span class="k">Δk = <b>${fx(s)}</b></span><span class="k">Δx·Δk = <b>${fx(0.5)}</b> ${W.wpMin}</span>`;
  };
  slot.querySelectorAll('input').forEach(i => i.oninput = draw);
  g.ro.disconnect(); g.ro = new ResizeObserver(() => { const r = g.cv.getBoundingClientRect(), d = devicePixelRatio || 1; g.cv.width = r.width * d; g.cv.height = r.height * d; g.c.setTransform(d, 0, 0, d, 0, 0); g.w = r.width; g.h = r.height; draw(); }); g.ro.observe(g.cv);
  draw();
  return () => g.ro.disconnect();
},

/* ---- particle in a box ---- */
box(slot) {
  const g = frame(slot, W.box, W.boxH,
    `<div class="row" id="bn">${[1, 2, 3, 4, 5].map(n => `<button class="btn" data-n="${n}">n = ${n}</button>`).join('')}</div>
     <label class="chk"><input type="checkbox" id="bsup"> ${W.sup}</label>`);
  let n = 1;
  const mark = () => g.q('#bn').querySelectorAll('button').forEach(b => b.classList.toggle('pri', +b.dataset.n === n && !g.q('#bsup').checked));
  g.q('#bn').onclick = e => { const b = e.target.closest('button'); if (!b) return; n = +b.dataset.n; g.q('#bsup').checked = false; mark(); };
  g.q('#bsup').oninput = mark; mark();
  const stopL = loop(t => {
    const { c, w, h } = g, bw = w * 0.68, x0 = 24, top = 20, bot = h - 24, mid = (top + bot) / 2, A = (bot - top) * 0.32, sup = g.q('#bsup').checked;
    c.fillStyle = FIELD; c.fillRect(0, 0, w, h);
    c.fillStyle = '#8a93a6'; c.fillRect(x0 - 8, top, 8, bot - top); c.fillRect(x0 + bw, top, 8, bot - top);
    c.strokeStyle = GRID; c.beginPath(); c.moveTo(x0, mid); c.lineTo(x0 + bw, mid); c.stroke();
    const N = 300, re = [], pr = [];
    for (let i = 0; i <= N; i++) {
      const u = i / N;
      if (sup) {
        const w1 = 1, w2 = 4, s = 0.9; // E ∝ n²
        const a = Math.sin(Math.PI * u), b = Math.sin(2 * Math.PI * u);
        const r = (a * Math.cos(w1 * t * s) + b * Math.cos(w2 * t * s)) / Math.SQRT2, im = -(a * Math.sin(w1 * t * s) + b * Math.sin(w2 * t * s)) / Math.SQRT2;
        re.push(r); pr.push(r * r + im * im);
      } else { const p = Math.sin(n * Math.PI * u); re.push(p * Math.cos(t * n * n * 0.9)); pr.push(p * p); }
    }
    c.fillStyle = 'rgba(224,87,74,.3)'; c.strokeStyle = RED; c.lineWidth = 2; c.beginPath(); c.moveTo(x0, mid);
    pr.forEach((p, i) => c.lineTo(x0 + i / N * bw, mid - p * A * (sup ? 0.75 : 1))); c.lineTo(x0 + bw, mid); c.fill(); c.stroke();
    c.strokeStyle = CYAN; c.lineWidth = 2.2; c.beginPath(); re.forEach((p, i) => c.lineTo(x0 + i / N * bw, mid - p * A)); c.stroke();
    // energy ladder
    const lx = x0 + bw + 30, lw = w - lx - 14;
    c.font = '12px Manrope'; c.fillStyle = TXT; c.fillText(W.energy, lx, top + 2);
    for (let k = 1; k <= 5; k++) {
      const y = bot - (k * k) / 25 * (bot - top - 20);
      const on = sup ? k <= 2 : k === n;
      c.strokeStyle = on ? CYAN : '#4a5366'; c.lineWidth = on ? 3 : 1.5; c.beginPath(); c.moveTo(lx, y); c.lineTo(lx + lw * 0.6, y); c.stroke();
      c.fillStyle = on ? '#fff' : '#7d879b'; c.fillText(`E${'₁₂₃₄₅'[k - 1]} = ${k * k}E₁`, lx + lw * 0.62, y + 4);
    }
  });
  const upd = () => { g.out.innerHTML = g.q('#bsup').checked ? `<span class="k">${W.supT}</span>` : `<span class="k">${W.level} <b>${n}</b></span><span class="k">${W.nodes} <b>${n - 1}</b></span><span class="k">E = <b>${n * n}</b>·E₁, ${W.still}</span>`; };
  slot.addEventListener('click', upd); slot.addEventListener('input', upd); upd();
  return () => { stopL(); g.ro.disconnect(); };
},

/* ---- tunneling ---- */
tunnel(slot) {
  const g = frame(slot, W.tun, W.tunH,
    sl('tv', W.tV, 1, 10, 0.1, 5) + sl('te', W.tE, 0.05, 0.95, 0.01, 0.5) + sl('ta', W.tA, 0.05, 1.5, 0.01, 0.4) +
    `<div class="row"><button class="btn pri" id="tgo">${W.tGo}</button></div>`);
  const me = 9.109e-31, hb = 1.0546e-34, eV = 1.602e-19;
  let shot = null;
  const calc = () => {
    const V = +g.q('#tv').value, E = V * +g.q('#te').value, a = +g.q('#ta').value * 1e-9;
    const k = Math.sqrt(2 * me * (V - E) * eV) / hb, sh = Math.sinh(k * a);
    const T = 1 / (1 + (V * V * sh * sh) / (4 * E * (V - E)));
    return { V, E, a, k, T, kin: Math.sqrt(2 * me * E * eV) / hb };
  };
  const upd = () => {
    const { V, E, a, k, T } = calc();
    g.q('#tvv').textContent = fx(V, 1) + ' ' + W.ev; g.q('#tev').textContent = fx(E) + ' ' + W.ev; g.q('#tav').textContent = fx(a * 1e9) + ' ' + W.nm;
    g.out.innerHTML = `<span class="k">${W.tT} <b>${T > 1e-4 ? fx(T * 100, 2) + '%' : sci(T * 100) + '%'}</b></span><span class="k">${W.tCl} <b>0%</b></span><span class="k">${W.tLen} <b>${fx(1e9 / k, 3)} ${W.nm}</b></span>${shot !== null ? `<span class="k">${W.passed} <b>${shot} ${W.of} 1000</b></span>` : ''}`;
  };
  slot.querySelectorAll('input').forEach(i => i.oninput = () => { shot = null; upd(); });
  g.q('#tgo').onclick = () => { const { T } = calc(); shot = 0; for (let i = 0; i < 1000; i++) if (Math.random() < T) shot++; upd(); };
  upd();
  const stopL = loop(t => {
    const { c, w, h } = g, { E, V, a, k, T, kin } = calc();
    c.fillStyle = FIELD; c.fillRect(0, 0, w, h);
    const span = 3e-9 + a, X = x => 10 + (x + 1.5e-9) / span * (w - 20), base = h - 30, vy = v => base - v / 10 * (h - 70);
    // barrier
    c.fillStyle = 'rgba(138,147,166,.35)'; c.fillRect(X(0), vy(V), X(a) - X(0), base - vy(V));
    c.strokeStyle = '#8a93a6'; c.lineWidth = 2; c.beginPath(); c.moveTo(X(-1.5e-9), base); c.lineTo(X(0), base); c.lineTo(X(0), vy(V)); c.lineTo(X(a), vy(V)); c.lineTo(X(a), base); c.lineTo(X(a + 1.5e-9), base); c.stroke();
    c.setLineDash([5, 5]); c.strokeStyle = '#ffb36b'; c.beginPath(); c.moveTo(X(-1.5e-9), vy(E)); c.lineTo(X(a + 1.5e-9), vy(E)); c.stroke(); c.setLineDash([]);
    c.fillStyle = '#ffb36b'; c.font = '12px Manrope'; c.fillText('E', 14, vy(E) - 6); c.fillStyle = TXT; c.fillText('V', X(a) + 6, vy(V) + 4);
    // wave
    const amp = 32, y0 = vy(E), kd = Math.min(kin, 2.2e10);
    c.strokeStyle = CYAN; c.lineWidth = 2.2; c.beginPath();
    for (let i = 0; i <= 600; i++) {
      const x = -1.5e-9 + i / 600 * span; let y;
      if (x < 0) y = Math.cos(kd * x - t * 4) * amp;
      else if (x <= a) { const env = Math.exp(-k * x) + (Math.sqrt(T) - Math.exp(-k * a)) * (x / a); y = Math.cos(-t * 4) * amp * Math.max(env, 0); }
      else y = Math.cos(kd * (x - a) - t * 4) * amp * Math.sqrt(T);
      c.lineTo(X(x), y0 - y);
    }
    c.stroke();
  });
  return () => { stopL(); g.ro.disconnect(); };
},

/* ---- qubit measurement ---- */
qubit(slot) {
  const g = frame(slot, W.qb, '|ψ⟩ = cos(θ/2)|0⟩ + sin(θ/2)|1⟩',
    sl('qt', W.qTh, 0, 180, 1, 90) + `<div class="row"><button class="btn pri" id="qm">${W.measure}</button><button class="btn" id="qr">${W.prep}</button><button class="btn" id="q1k">${W.m1k}</button></div>`);
  let col = null, hist = null;
  const th = () => +g.q('#qt').value * Math.PI / 180;
  const draw = () => {
    const { c, w, h } = g, a = Math.cos(th() / 2), b = Math.sin(th() / 2), cx = Math.min(w * 0.3, 160), cy = h / 2, R = Math.min(h * 0.38, cx - 20);
    g.q('#qtv').textContent = g.q('#qt').value + '°';
    c.fillStyle = FIELD; c.fillRect(0, 0, w, h);
    c.strokeStyle = GRID; c.lineWidth = 1.5; c.beginPath(); c.arc(cx, cy, R, 0, 7); c.stroke();
    c.beginPath(); c.moveTo(cx - R - 8, cy); c.lineTo(cx + R + 8, cy); c.moveTo(cx, cy - R - 8); c.lineTo(cx, cy + R + 8); c.stroke();
    c.fillStyle = TXT; c.font = '13px Manrope'; c.fillText('|0⟩', cx + R + 4, cy - 6); c.fillText('|1⟩', cx + 6, cy - R - 2);
    const va = col === null ? a : col === 0 ? 1 : 0, vb = col === null ? b : col === 1 ? 1 : 0;
    c.strokeStyle = col === null ? CYAN : RED; c.lineWidth = 4; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + va * R, cy - vb * R); c.stroke();
    c.fillStyle = c.strokeStyle; c.beginPath(); c.arc(cx + va * R, cy - vb * R, 6, 0, 7); c.fill();
    // probability bars
    const bx = cx + R + 50, bw = w - bx - 20, bh = 28;
    const bar = (y, p, lab, colr) => { c.fillStyle = '#2a3140'; c.fillRect(bx, y, bw, bh); c.fillStyle = colr; c.fillRect(bx, y, bw * p, bh); c.fillStyle = '#fff'; c.fillText(lab + ' ' + Math.round(p * 100) + '%', bx + 8, y + 19); };
    c.fillStyle = TXT; c.fillText(W.born, bx, cy - 64);
    bar(cy - 50, va * va, 'P(0) =', 'rgba(33,182,204,.8)'); bar(cy - 14, vb * vb, 'P(1) =', 'rgba(224,87,74,.8)');
    if (hist) { c.fillStyle = TXT; c.fillText(W.copies.replace('{a}', hist[0]).replace('{b}', hist[1]), bx, cy + 44); }
    g.out.innerHTML = col === null ? `<span class="k">${W.ready}</span>` : `<span class="k">${W.res.replace(/\{r\}/g, col)}</span>`;
  };
  g.q('#qt').oninput = () => { col = null; hist = null; draw(); };
  g.q('#qm').onclick = () => { if (col === null) col = Math.random() < Math.cos(th() / 2) ** 2 ? 0 : 1; draw(); };
  g.q('#qr').onclick = () => { col = null; draw(); };
  g.q('#q1k').onclick = () => { let z = 0; const p = Math.cos(th() / 2) ** 2; for (let i = 0; i < 1000; i++) if (Math.random() < p) z++; hist = [z, 1000 - z]; col = null; draw(); };
  g.ro.disconnect(); g.ro = new ResizeObserver(() => { const r = g.cv.getBoundingClientRect(), d = devicePixelRatio || 1; g.cv.width = r.width * d; g.cv.height = r.height * d; g.c.setTransform(d, 0, 0, d, 0, 0); g.w = r.width; g.h = r.height; draw(); }); g.ro.observe(g.cv);
  draw();
  return () => g.ro.disconnect();
},

/* ---- Stern–Gerlach sequence ---- */
sg(slot) {
  const g = frame(slot, W.sg, W.sgH,
    sl('gt', W.sgT, 0, 180, 1, 90) + `<div class="row"><button class="btn pri" id="ggo">${W.sgGo}</button></div>`);
  let r = null;
  const bin = (n, p) => { let k = 0; for (let i = 0; i < n; i++) if (Math.random() < p) k++; return k; };
  const draw = () => {
    const th = +g.q('#gt').value; g.q('#gtv').textContent = th + '°';
    const p = Math.cos(th * Math.PI / 360) ** 2;
    const { c, w, h } = g, cy = h / 2, mags = [0.22, 0.52, 0.82].map(f => f * w), labels = ['SG-z', `SG-${th}°`, 'SG-z'];
    c.fillStyle = FIELD; c.fillRect(0, 0, w, h);
    const N = r ? [1000, r[0], r[1], r[2]] : [1000, 500, 500 * p, 500 * p * 0.5];
    c.fillStyle = '#ffb36b'; c.fillRect(10, cy - 10, 26, 20); c.font = '12px Manrope'; c.fillStyle = TXT; c.fillText(W.oven, 8, cy + 26);
    const beam = (x1, y1, x2, y2, n) => { c.strokeStyle = `rgba(33,182,204,${0.25 + 0.75 * n / 1000})`; c.lineWidth = Math.max(1, n / 1000 * 14); c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); };
    const dump = (x, y, n) => { c.strokeStyle = 'rgba(224,87,74,.6)'; c.lineWidth = Math.max(1, n / 1000 * 14); c.beginPath(); c.moveTo(x, cy); c.lineTo(x + 40, y); c.stroke(); c.fillStyle = RED; c.fillText(Math.round(n), x + 44, y + 4); };
    beam(36, cy, mags[0], cy, N[0]);
    mags.forEach((mx, i) => {
      c.fillStyle = '#4a5366'; c.fillRect(mx - 22, cy - 34, 44, 68); c.fillStyle = '#fff'; c.textAlign = 'center'; c.fillText(labels[i], mx, cy - 42); c.textAlign = 'left';
      const inN = N[i], up = N[i + 1];
      const nx = i < 2 ? mags[i + 1] - 22 : w - 40;
      beam(mx + 22, cy, mx + 50, cy - 26, up); beam(mx + 50, cy - 26, nx - 10, cy, up);
      dump(mx + 22, cy + 34, inN - up);
      c.fillStyle = '#fff'; c.fillText('↑ ' + Math.round(up), mx + 30, cy - 34);
    });
    c.fillStyle = '#fff'; c.font = '700 13px Manrope'; c.fillText(W.det, w - 70, cy + 50);
    g.out.innerHTML = `<span class="k">${W.sg1} <b>${Math.round(N[1])}</b></span><span class="k">${W.sg2.replace('{t}', th)} <b>${Math.round(N[2])}</b> (${W.sgExp} ${Math.round(p * 100)}%)</span><span class="k">${W.sg3} <b>${Math.round(N[3])}</b> — ${th === 0 ? W.sgKeep : th === 180 ? W.sgNone : W.sgRand}</span>`;
  };
  g.q('#gt').oninput = () => { r = null; draw(); };
  g.q('#ggo').onclick = () => { const th = +g.q('#gt').value, p = Math.cos(th * Math.PI / 360) ** 2, a = bin(1000, 0.5), b = bin(a, p), cc = bin(b, p); r = [a, b, cc]; draw(); };
  g.ro.disconnect(); g.ro = new ResizeObserver(() => { const rr = g.cv.getBoundingClientRect(), d = devicePixelRatio || 1; g.cv.width = rr.width * d; g.cv.height = rr.height * d; g.c.setTransform(d, 0, 0, d, 0, 0); g.w = rr.width; g.h = rr.height; draw(); }); g.ro.observe(g.cv);
  draw();
  return () => g.ro.disconnect();
},

/* ---- Bell / CHSH ---- */
bell(slot) {
  slot.innerHTML = `<div class="wid"><div class="wh">${W.bell}<span>${W.bellH}</span></div>
   <div class="ctrl">${sl('ba', W.alice + ' a:', 0, 90, 0.5, 0)}${sl('ba2', W.alice + ' a′:', 0, 90, 0.5, 45)}${sl('bb', W.bob + ' b:', 0, 90, 0.5, 22.5)}${sl('bb2', W.bob + ' b′:', 0, 90, 0.5, 67.5)}
   <div class="row"><button class="btn" id="bopt">${W.opt}</button><button class="btn" id="bsame">${W.zero}</button><button class="btn pri" id="brun">${W.run}</button></div></div>
   <div class="out" id="bout"></div></div>`;
  const q = s => slot.querySelector(s);
  const ids = ['ba', 'ba2', 'bb', 'bb2'];
  const ang = () => ids.map(i => +q('#' + i).value * Math.PI / 180);
  const pairs = ([a, a2, b, b2]) => [[a, b, '+'], [a, b2, '−'], [a2, b, '+'], [a2, b2, '+']];
  const Eq = (x, y) => Math.cos(2 * (x - y));
  const Eh = (x, y) => { let d = Math.abs(x - y) % Math.PI; if (d > Math.PI / 2) d = Math.PI - d; return 1 - 4 * d / Math.PI; };
  const simQ = (x, y, n) => { let s = 0; const p = Math.cos(x - y) ** 2; for (let i = 0; i < n; i++) s += Math.random() < p ? 1 : -1; return s / n; };
  const simH = (x, y, n) => { let s = 0; for (let i = 0; i < n; i++) { const l = Math.random() * Math.PI; s += Math.sign(Math.cos(2 * (x - l))) * Math.sign(Math.cos(2 * (y - l))); } return s / n; };
  const S = (E, pr) => pr.reduce((s, [x, y, sg]) => s + (sg === '+' ? 1 : -1) * E(x, y), 0);
  const gauge = (v, label, colr) => { const pc = x => Math.max(0, Math.min(100, x / 3 * 100)); return `<div style="margin-top:8px"><b>${label}: S = ${fx(v, 3)}</b>${Math.abs(v) > 2 ? W.viol : ''}</div>
     <div class="gauge"><i style="width:${pc(Math.abs(v))}%;background:${colr}"></i><u style="left:${pc(2)}%"></u><u style="left:${pc(2 * Math.SQRT2)}%"></u><em style="left:${pc(2)}%">${W.limit}</em><em style="left:${pc(2 * Math.SQRT2)}%">2√2</em></div>`; };
  const show = (run) => {
    ids.forEach(i => q('#' + i + 'v').textContent = fx(+q('#' + i).value, 1) + '°');
    const pr = pairs(ang());
    const rows = pr.map(([x, y, sg], k) => { const eq = run ? run[0][k] : Eq(x, y), eh = run ? run[1][k] : Eh(x, y); return `<tr><td>${sg} E(${['a,b', 'a,b′', 'a′,b', 'a′,b′'][k]})</td><td>${fx(eq, 3)}</td><td>${fx(eh, 3)}</td></tr>`; }).join('');
    const sq = run ? run[0].reduce((s, e, k) => s + (pr[k][2] === '+' ? e : -e), 0) : S(Eq, pr);
    const sh = run ? run[1].reduce((s, e, k) => s + (pr[k][2] === '+' ? e : -e), 0) : S(Eh, pr);
    q('#bout').innerHTML = `<p class="qmeta" style="margin:0 0 6px">${run ? W.simN : W.theo}</p>
      <div class="scroll"><table class="bt"><tr><th>${W.corr}</th><th>${W.qm}</th><th>${W.lhv}</th></tr>${rows}</table></div>
      ${gauge(sq, W.qm, 'var(--cyan)')}${gauge(sh, W.lhvM, '#8a93a6')}`;
  };
  ids.forEach(i => q('#' + i).oninput = () => show());
  q('#bopt').onclick = () => { [0, 45, 22.5, 67.5].forEach((v, k) => q('#' + ids[k]).value = v); show(); };
  q('#bsame').onclick = () => { ids.forEach(i => q('#' + i).value = 0); show(); };
  q('#brun').onclick = () => { const pr = pairs(ang()); show([pr.map(([x, y]) => simQ(x, y, 2000)), pr.map(([x, y]) => simH(x, y, 2000))]); };
  show();
  return () => {};
}
};

route();
}
