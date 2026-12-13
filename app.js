/* ============================================================
   Квантовая лаборатория — логика сайта.
   Карта, уроки, проверки внутри уроков, тесты, повторение,
   шпаргалки, опыт и уровни, звуки, пасхалки.
   Тексты — в i18n.js, ui2.js и course*.js. Симуляции — в widgets.js.
   ============================================================ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const DAY = 864e5;

/* ---------- language ---------- */
const BASE = window.COURSE, BASE_LINES = window.LINES;
let LANG = 'ru', COURSE, BY, REAL, LINES, U, W;
function mergeStep(s, o) {
  if (!o) return s;
  const r = Object.assign({}, s, o);
  if (s.cp) r.cp = Object.assign({}, s.cp, o.cp);
  if (s.task) r.task = Object.assign({}, s.task, o.task);
  return r;
}
function applyLang(l) {
  LANG = UI[l] ? l : 'ru'; U = UI[LANG]; W = U.w;
  const tr = LANG === 'ru' ? null : (window.TR || {})[LANG];
  COURSE = BASE.map(m => {
    const o = tr && tr.courses[m.id]; if (!o) return m;
    return Object.assign({}, m, {
      title: o.title || m.title, sub: o.sub || m.sub,
      steps: m.steps && m.steps.map((s, i) => mergeStep(s, o.steps && o.steps[i])),
      quiz: m.quiz && m.quiz.map((q, i) => Object.assign({}, q, o.quiz && o.quiz[i])),
      cheat: o.cheat || m.cheat,
      papers: m.papers && m.papers.map((p, i) => Object.assign({}, p, { s: (o.papers && o.papers[i]) || p.s, d: (o.pd && o.pd[i]) || p.d }))
    });
  });
  const H = (window.HINTS || {})[LANG] || {};
  COURSE = COURSE.map(m => {
    const h = H[m.id]; if (!h) return m;
    return Object.assign({}, m, {
      quiz: m.quiz && m.quiz.map((q, i) => h.q && h.q[i] ? Object.assign({}, q, { wr: h.q[i] }) : q),
      steps: m.steps && m.steps.map((s, i) => s.cp && h.cp && h.cp[i] ? Object.assign({}, s, { cp: Object.assign({}, s.cp, { wr: h.cp[i] }) }) : s)
    });
  });
  BY = Object.fromEntries(COURSE.map(m => [m.id, m]));
  REAL = COURSE.filter(m => !m.soon);
  LINES = Object.assign({}, BASE_LINES, tr && tr.lines);
  document.documentElement.lang = LANG; document.title = U.title;
  $$('[data-i]').forEach(e => { e.innerHTML = U[e.dataset.i]; });
  const sel = $('#lang'); if (sel) sel.value = LANG;
}
try { LANG = localStorage.getItem('qlab.lang') || ((navigator.language || '').slice(0, 2) === 'uk' ? 'uk' : (navigator.language || '').startsWith('ru') ? 'ru' : 'en'); } catch (e) {}
applyLang(LANG);

/* ---------- progress ---------- */
const KEY = 'qlab.v1';
let P = { done: {}, step: {}, xp: 0, gate: {}, rev: {}, seen: [], snd: true, eggs: {} };
try { const raw = localStorage.getItem(KEY); if (raw) P = Object.assign(P, JSON.parse(raw)); } catch (e) {}
const save = () => { P.at = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {} };
/* world-line perks (set by lab.js after a D-mail) */
let XPMUL = 1, WPERK = null, SKIPNEED = 0.8;
const isDone = id => !!P.done[id];
const isOpen = m => !m.soon && m.req.every(isDone);
const state = m => m.soon ? 'soon' : P.done[m.id] === 'skip' ? 'skip' : isDone(m.id) ? 'done' : isOpen(m) ? 'open' : 'lock';
function ancestors(id, acc = new Set()) { for (const r of BY[id].req) { if (!acc.has(r)) { acc.add(r); ancestors(r, acc); } } return acc; }
function markDone(id, how) {
  if (!P.done[id]) P.done[id] = how;
  const now = Date.now();
  (BY[id].quiz || []).forEach((q, i) => { const k = id + ':' + i; if (!P.rev[k]) P.rev[k] = { b: 0, due: now + DAY }; });
}

/* ---------- sound (synthesized, no files) ---------- */
let AC = null;
function tone(f, d, type = 'sine', v = 0.12, at = 0, f2) {
  if (!P.snd) return;
  if (WPERK === 'sound') { f *= 0.75; if (f2) f2 *= 0.75; }
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const t = AC.currentTime + at, o = AC.createOscillator(), g = AC.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + d + 0.02);
  } catch (e) {}
}
const SFX = {
  click: () => tone(880, 0.05, 'triangle', 0.04),
  next: () => { tone(523, 0.09, 'sine', 0.07); tone(784, 0.12, 'sine', 0.06, 0.07); },
  right: () => { tone(659, 0.1, 'sine', 0.1); tone(880, 0.1, 'sine', 0.09, 0.08); tone(1175, 0.18, 'sine', 0.08, 0.16); },
  wrong: () => { tone(220, 0.22, 'triangle', 0.1, 0, 150); },
  unlock: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.18, 'triangle', 0.08, i * 0.09)),
  fanfare: () => [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tone(f, i === 6 ? 0.5 : 0.16, 'square', 0.035, i * 0.1)),
  tick: () => tone(1400 + Math.random() * 400, 0.025, 'square', 0.015),
  warp: () => { tone(90, 1.2, 'sawtooth', 0.06, 0, 900); tone(1800, 1.2, 'sine', 0.04, 0, 120); }
};

/* ---------- Kurisu avatar (original stylized drawing) ---------- */
function kurisu(mood = 'neutral') {
  if (WPERK === 'mood' && mood === 'annoyed') mood = 'happy';
  const eye = (cx) => `
   <g class="v-eo"><ellipse cx="${cx}" cy="105" rx="7.5" ry="9.5" fill="#b07a2a"/><ellipse cx="${cx}" cy="108" rx="4.5" ry="5" fill="#5a3a12"/><circle cx="${cx - 2.6}" cy="101" r="2.6" fill="#fff"/><path d="M${cx - 10} 98 Q${cx} 90 ${cx + 10} 98" stroke="#3a1d17" stroke-width="3" fill="none" stroke-linecap="round"/></g>
   <g class="v-eh"><path d="M${cx - 7.5} 104 A7.5 7.5 0 0 0 ${cx + 7.5} 104Z" fill="#b07a2a"/><circle cx="${cx - 2}" cy="106" r="1.8" fill="#fff"/><path d="M${cx - 10} 104 L${cx + 10} 103" stroke="#3a1d17" stroke-width="3" stroke-linecap="round"/></g>
   <g class="v-ec"><path d="M${cx - 9} 106 Q${cx} 98 ${cx + 9} 106" stroke="#3a1d17" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
  return `<svg class="kur" data-mood="${mood}" viewBox="0 0 200 220" role="img" aria-label="${who()}">
  <path d="M44 84 C38 116 40 140 50 152 L150 152 C160 140 162 116 156 84 C150 28 50 28 44 84Z" fill="#24405f"/>
  <path d="M89 138 L89 166 L111 166 L111 138Z" fill="#efcab4"/>
  <path d="M28 220 C32 182 60 163 100 161 C140 163 168 182 172 220Z" fill="#f4f4f7"/>
  <path d="M84 162 L100 192 L116 162Z" fill="#fff"/>
  <path d="M70 166 L93 204 L84 220 L52 220 C56 196 60 178 70 166Z" fill="#e3e3ea"/>
  <path d="M130 166 L107 204 L116 220 L148 220 C144 196 140 178 130 166Z" fill="#e3e3ea"/>
  <path d="M84 160 C90 170 110 170 116 160 L118 172 C108 180 92 180 82 172Z" fill="#2f8f83"/><circle cx="122" cy="196" r="5" fill="#2f8f83"/><path d="M120 184 L124 184" stroke="#7a8499" stroke-width="2"/>
  <path d="M56 92 C56 130 76 152 100 154 C124 152 144 130 144 92 C144 60 124 48 100 48 C76 48 56 60 56 92Z" fill="#f8dccb"/>
  <g class="v-bl"><ellipse cx="74" cy="122" rx="9" ry="4.5" fill="#f07c7c" opacity=".45"/><ellipse cx="126" cy="122" rx="9" ry="4.5" fill="#f07c7c" opacity=".45"/></g>
  ${eye(81)}${eye(119)}
  <g class="v-bn"><path d="M72 87 Q81 83 90 86" stroke="#22344d" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M110 86 Q119 83 128 87" stroke="#22344d" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>
  <g class="v-bu"><path d="M72 84 Q81 78 90 83" stroke="#22344d" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M110 85 Q119 84 128 88" stroke="#22344d" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>
  <g class="v-ba"><path d="M72 84 L90 90" stroke="#22344d" stroke-width="2.8" stroke-linecap="round"/><path d="M110 90 L128 84" stroke="#22344d" stroke-width="2.8" stroke-linecap="round"/></g>
  <path d="M100 112 L98 121 L101 121" stroke="#d9a891" stroke-width="1.6" fill="none" stroke-linecap="round"/>
  <path class="v-mn" d="M94 133 Q100 135 106 133" stroke="#9a4a3e" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  <path class="v-ms" d="M92 133 Q101 137 109 129" stroke="#9a4a3e" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  <path class="v-mh" d="M91 130 Q100 141 109 130Z" fill="#b6483c"/>
  <path class="v-mf" d="M93 135 Q100 130 107 135" stroke="#9a4a3e" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  <ellipse class="v-mo" cx="100" cy="134" rx="4" ry="5" fill="#b6483c"/>
  <path d="M52 98 C48 56 72 34 102 36 C132 36 154 58 148 100 C143 82 135 72 128 66 C126 78 120 86 111 91 C113 79 112 70 108 63 C101 76 92 86 79 91 C83 81 83 72 82 66 C72 74 61 85 52 98Z" fill="#2f4b6e"/>
  <path d="M55 90 C50 114 52 132 50 146 C60 136 63 120 63 100Z" fill="#2f4b6e"/>
  <path d="M145 90 C150 114 148 132 150 146 C140 136 137 120 137 100Z" fill="#2f4b6e"/>
  <path d="M54 64 C80 50 120 50 146 64" stroke="#3a3f4a" stroke-width="7" fill="none" stroke-linecap="round"/><g fill="#9fe3ff" stroke="#3a3f4a" stroke-width="4" opacity=".95"><ellipse cx="82" cy="54" rx="14" ry="10"/><ellipse cx="118" cy="54" rx="14" ry="10"/></g>
  </svg>`;
}
function setMood(root, mood) { const s = root && root.querySelector('svg.kur'); if (s) { s.dataset.mood = mood; s.classList.remove('pop'); void s.offsetWidth; s.classList.add('pop'); } }

/* typewriter: text appears letter by letter; click to finish */
function typeInto(el, text) {
  if (!el) return;
  if (el._tw) clearInterval(el._tw);
  if (RM) { el.textContent = text; return; }
  let i = 0; el.textContent = '';
  el._tw = setInterval(() => { i += 2; el.textContent = text.slice(0, i); if (i >= text.length) { clearInterval(el._tw); el._tw = null; } }, 16);
  el.onclick = () => { clearInterval(el._tw); el._tw = null; el.textContent = text; };
}

/* toast: Kurisu pops up in the corner */
let toastT = null;
function toast(text, mood = 'neutral', ms = 6000) {
  const t = $('#toast');
  t.innerHTML = `<div class="av">${kurisu(mood)}</div><div class="bub"><b class="n">${who()}</b><span></span></div><button class="x" aria-label="×">×</button>`;
  t.classList.add('on'); if (/</.test(text)) t.querySelector('.bub span').innerHTML = text; else typeInto(t.querySelector('.bub span'), text);
  t.querySelector('.x').onclick = () => t.classList.remove('on');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), ms);
}

/* ---------- XP, ranks, header meter ---------- */
const RANKS = [0, 100, 300, 600, 1000, 1500, 2200, 3000];
const rankOf = xp => { let r = 0; RANKS.forEach((v, i) => { if (xp >= v) r = i; }); return r; };
function rankFrac(xp) { const r = rankOf(xp), lo = RANKS[r], hi = RANKS[r + 1]; return hi ? (xp - lo) / (hi - lo) : 1; }
function drawXP() {
  const r = rankOf(P.xp);
  $('#rank').textContent = U.ranks[r];
  $('#xpn').textContent = P.xp + ' XP';
  $('#xpbar i').style.width = (rankFrac(P.xp) * 100).toFixed(1) + '%';
  drawWho();
}
function floatXP(n, at) {
  const f = document.createElement('div'); f.className = 'fxp'; f.textContent = '+' + n + ' XP';
  const r = (at || $('#xpbar')).getBoundingClientRect();
  f.style.left = (r.left + r.width / 2) + 'px'; f.style.top = (r.top + window.scrollY - 6) + 'px';
  document.body.appendChild(f); setTimeout(() => f.remove(), 1400);
}
function addXP(n, at) {
  n = Math.round(n * XPMUL);
  const before = rankOf(P.xp);
  P.xp += n; save(); drawXP(); floatXP(n, at);
  const bar = $('#xpbar'); bar.classList.remove('glow'); void bar.offsetWidth; bar.classList.add('glow');
  const after = rankOf(P.xp);
  if (after > before) setTimeout(() => {
    if (before < NAME_RANK && after >= NAME_RANK) { drawWho(); celebrate({ title: U.nameTitle, sub: U.guideName, xp: 0, line: LINES.nameReveal || '', level: true }); }
    else celebrate({ title: U.levelUp, sub: U.ranks[after], xp: 0, line: pick(LINES.levelup), level: true });
  }, 600);
}
let nixVal = null;
function meter() {
  const core = REAL.filter(m => !m.special);
  const n = core.filter(m => isDone(m.id)).length;
  const v = (n / core.length).toFixed(6);
  setNix(v, nixVal !== null && nixVal !== v);
  nixVal = v;
  const st = $('#stDone'); if (st) { st.textContent = n; $('#stTotal').textContent = core.length; $('#stPapers').textContent = REAL.reduce((s, m) => s + m.papers.length, 0); }
  const due = dueCards().length, b = $('#revN'); if (b) { b.textContent = due; b.hidden = !due; }
  drawXP();
}
function setNix(v, roll) {
  const el = $('#nix');
  if (!roll || RM) { el.innerHTML = [...v].map(c => `<span>${c}</span>`).join(''); return; }
  let k = 0; el.classList.add('roll');
  const iv = setInterval(() => {
    k++;
    el.innerHTML = [...v].map((c, i) => `<span>${c === '.' ? '.' : (k > 8 + i * 2 ? c : Math.floor(Math.random() * 10))}</span>`).join('');
    SFX.tick();
    if (k > 8 + v.length * 2) { clearInterval(iv); el.classList.remove('roll'); }
  }, 45);
}

/* ---------- celebration overlay with confetti ---------- */
function celebrate({ title, sub = '', xp = 0, line = '', level = false, btn }) {
  const o = $('#cele'), from = P.xp - xp;
  o.innerHTML = `<canvas></canvas><div class="cbox"><div class="av">${kurisu('happy')}</div>
    <h2>${title}</h2><p class="csub">${sub}</p>
    ${xp ? `<div class="cxp">+<b id="cxpn">0</b> XP</div>` : ''}
    <div class="crank"><span>${U.ranks[rankOf(P.xp)]}</span><div class="cbar"><i></i></div><small>${P.xp} XP</small></div>
    <p class="cline">${line}</p><button class="btn pri" id="cok">${btn || U.cont}</button></div>`;
  o.classList.add('on'); SFX.fanfare();
  const bar = o.querySelector('.cbar i');
  const startF = rankOf(from) === rankOf(P.xp) ? rankFrac(from) : 0;
  bar.style.width = (startF * 100) + '%';
  setTimeout(() => { bar.style.width = (rankFrac(P.xp) * 100) + '%'; }, 250);
  if (xp) { let c = 0; const iv = setInterval(() => { c = Math.min(xp, c + Math.ceil(xp / 30)); o.querySelector('#cxpn').textContent = c; if (c % 3 === 0) SFX.tick(); if (c >= xp) clearInterval(iv); }, 30); }
  const stop = confetti(o.querySelector('canvas'));
  return new Promise(res => { o.querySelector('#cok').onclick = () => { o.classList.remove('on'); stop(); res(); }; o.querySelector('#cok').focus(); });
}
function confetti(cv) {
  if (RM) return () => {};
  const c = cv.getContext('2d'), d = devicePixelRatio || 1;
  cv.width = innerWidth * d; cv.height = innerHeight * d; c.scale(d, d);
  const cols = ['#21b6cc', '#e0574a', '#ffb36b', '#ffffff', '#9ae8f3', '#e8b64c'];
  const ps = Array.from({ length: 140 }, () => ({ x: innerWidth / 2 + (Math.random() - 0.5) * 200, y: innerHeight * 0.35, vx: (Math.random() - 0.5) * 12, vy: -Math.random() * 12 - 4, r: Math.random() * 6 + 3, a: Math.random() * 6, va: (Math.random() - 0.5) * 0.3, col: pick(cols) }));
  let on = true;
  const f = () => {
    if (!on) return;
    c.clearRect(0, 0, innerWidth, innerHeight);
    ps.forEach(p => { p.vy += 0.25; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.a += p.va; c.save(); c.translate(p.x, p.y); c.rotate(p.a); c.fillStyle = p.col; c.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); c.restore(); });
    if (ps.some(p => p.y < innerHeight + 20)) requestAnimationFrame(f);
  };
  f();
  return () => { on = false; };
}

/* ---------- map ---------- */
let ROWH = 136;
const LOCK = '<svg width="22" height="24" viewBox="0 0 22 24" aria-hidden="true"><rect x="3" y="10" width="16" height="12" rx="2" fill="currentColor"/><path d="M7 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>';
function renderMap() {
  const map = $('#map');
  ROWH = map.clientWidth < 560 ? 168 : 136;
  const rows = Math.max(...COURSE.map(m => m.row)) + 1;
  map.style.height = (rows * ROWH + 40) + 'px';
  const fresh = [];
  map.innerHTML = `<svg class="links"></svg>` + COURSE.map(m => {
    const st = state(m);
    const isNew = st === 'open' && !P.seen.includes(m.id) && m.req.length;
    if (st === 'open' && !P.seen.includes(m.id)) fresh.push(m.id);
    return `<button class="node ${st}${m.special ? ' special' : ''}${isNew ? ' fresh' : ''}" data-id="${m.id}" style="left:${m.x}%;top:${m.row * ROWH + 44}px" aria-label="${m.title}, ${U.st[st]}">
      <span class="c">${st === 'lock' ? LOCK : m.glyph}</span>${isNew ? `<em class="newtag">${U.newTag}</em>` : ''}<span class="t">${m.title}</span><span class="s">${st === 'soon' ? U.soonSub : m.sub}</span></button>`;
  }).join('');
  if (fresh.length) { P.seen.push(...fresh); save(); if (fresh.some(id => BY[id].req.length)) setTimeout(SFX.unlock, 300); }
  drawLinks(); meter();
}
function drawLinks() {
  const map = $('#map'), svg = map.querySelector('svg.links'); if (!svg) return;
  const Wd = map.clientWidth, out = [];
  for (const m of COURSE) for (const r of m.req) {
    const a = BY[r], x1 = a.x / 100 * Wd, y1 = a.row * ROWH + 44, x2 = m.x / 100 * Wd, y2 = m.row * ROWH + 44;
    const lit = isDone(r) && !m.soon;
    out.push(`<path class="${lit ? 'lit' : ''}" d="M${x1} ${y1} C${x1} ${(y1 + y2) / 2} ${x2} ${(y1 + y2) / 2} ${x2} ${y2}" fill="none" stroke="${m.special ? '#e8b64c' : lit ? '#21b6cc' : '#3a4253'}" stroke-width="${lit ? 3 : 2}" ${m.soon || (m.special && !lit) ? 'stroke-dasharray="4 6"' : ''}/>`);
  }
  svg.innerHTML = out.join('');
}
let mapW = 0;
const mapRO = new ResizeObserver(() => { const w = $('#map').clientWidth; if (w && w !== mapW) { mapW = w; renderMap(); } });
mapRO.observe($('#map'));
$('#map').addEventListener('click', e => {
  const b = e.target.closest('.node'); if (!b) return;
  SFX.click();
  const m = BY[b.dataset.id], st = state(m);
  if (st === 'soon') return heroSay(LINES.soon, 'annoyed');
  if (st === 'lock') return lockedModal(m);
  location.hash = m.id;
});
function heroSay(t, mood = 'neutral') { typeInto($('#heroSay'), t); setMood($('#heroAv'), mood); }
function nextLesson() { return REAL.find(m => state(m) === 'open' && !m.special) || REAL.find(m => state(m) === 'open'); }
function greeting() {
  const h = new Date().getHours();
  const pool = LINES.hello.concat(h < 5 ? LINES.night : h < 12 ? LINES.morning : h < 18 ? [] : LINES.evening);
  return pick(pool);
}

/* ---------- modal ---------- */
const modal = $('#modal'), mbox = $('#mbox');
function openModal(html) { mbox.innerHTML = html; modal.classList.add('on'); const f = mbox.querySelector('button'); if (f) f.focus(); }
function closeModal() { modal.classList.remove('on'); }
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); $('#toast').classList.remove('on'); } });

function lockedModal(m) {
  const need = [...ancestors(m.id)].filter(id => !isDone(id)).map(id => BY[id].title);
  openModal(`<div class="say"><div class="av">${kurisu('annoyed')}</div><div class="bub">${m.special ? (LINES['locked_' + m.id] || LINES.lockedSpecial) : LINES.locked}</div></div>
   <h2>${m.title}</h2><p>${U.lockedNeed} <b>${need.join(', ')}</b>.</p>
   ${m.special ? '' : `<p>${U.lockedSkip}</p>`}
   <div class="nav"><button class="btn" data-x="close">${U.notNow}</button>${m.special ? '' : `<button class="btn pri" data-x="skip">${U.startSkip}</button>`}</div>`);
  mbox.onclick = e => {
    const x = e.target.closest('[data-x]')?.dataset.x;
    if (x === 'close') closeModal();
    if (x === 'skip') skipTest(m);
  };
}
function skipTest(m) {
  const ids = [m.id, ...[...ancestors(m.id)].filter(id => !isDone(id))];
  const per = ids.length === 1 ? 6 : ids.length <= 3 ? 3 : 2;
  const qs = shuffle(ids.flatMap(id => shuffle(BY[id].quiz.map((q, i) => Object.assign({ key: id + ':' + i }, q))).slice(0, per)));
  runQuiz(mbox, qs, {
    title: U.skipTitle + m.title,
    need: Math.ceil(qs.length * SKIPNEED),
    onEnd: (ok, html) => {
      if (ok) { ids.forEach(id => markDone(id, 'skip')); save(); renderMap(); setTimeout(() => addXP(30 * ids.length), 200); }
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

/* guide name: anonymous lab member until rank NAME_RANK, then revealed */
const NAME_RANK = 3;
const named = () => rankOf(P.xp) >= NAME_RANK;
function who() { return named() ? U.guideName : U.guideAnon; }
function drawWho() {
  const b = document.querySelector('[data-i="brandSub"]'); if (b) b.textContent = named() ? U.brandSubNamed : U.brandSub;
  $$('.bub .n').forEach(e => { e.textContent = who(); });
}
/* explanation for a wrong option: what is wrong and how to fix it */
function wrongBox(q, k, retry) {
  const why = (q.wr && q.wr[k]) || U.wrFallback;
  return `<div class="wrongbox anim"><div class="wh">${U.youChose} <b>${q.a[k]}</b></div><p><b>${U.whatWrong}</b> ${why}</p>${retry ? `<p class="qmeta">${U.tryAgain}</p>` : ''}</div>`;
}

/* ---------- quiz engine ---------- */
function runQuiz(root, qs, { title, need, onEnd, onAnswer }) {
  let i = 0, score = 0, streak = 0;
  const show = () => {
    if (i >= qs.length) {
      const ok = score >= need;
      if (ok) SFX.unlock(); else SFX.wrong();
      root.innerHTML = onEnd(ok, `<h2>${title}</h2><div class="score">${score} / ${qs.length}</div><p class="qmeta">${U.need}${need}</p>`, score);
      return;
    }
    const q = qs[i], qT = performance.now();
    const order = shuffle(q.a.map((t, k) => k));
    root.innerHTML = `<h2>${title}</h2><div class="qprog"><i style="width:${i / qs.length * 100}%"></i></div><p class="qmeta">${U.qOf.replace('{i}', i + 1).replace('{n}', qs.length).replace('{s}', score)}</p>
      <div class="q anim"><div class="say" style="margin-top:12px"><div class="av">${kurisu('neutral')}</div><div class="bub" id="qsay">${U.think}</div></div>
      <h3>${q.q}</h3><div class="opts">${order.map(k => `<button class="opt" data-k="${k}">${q.a[k]}</button>`).join('')}</div><div id="qfb"></div></div>`;
    root.querySelector('.opts').onclick = e => {
      const b = e.target.closest('.opt'); if (!b) return;
      const k = +b.dataset.k, right = k === q.c;
      if (right && performance.now() - qT < 2500 && typeof theory === 'function') setTimeout(() => theory('tachyon'), 900);
      if (right) { score++; streak++; SFX.right(); } else { streak = 0; SFX.wrong(); b.classList.add('shake'); }
      if (onAnswer) onAnswer(q, right);
      root.querySelectorAll('.opt').forEach(o => { o.disabled = true; if (+o.dataset.k === q.c) o.classList.add('ok'); });
      if (!right) b.classList.add('no');
      const line = right ? (streak >= 3 && streak % 3 === 0 ? pick(LINES.streak) : pick(LINES.right)) : pick(LINES.wrong);
      typeInto($('#qsay', root), line);
      setMood(root.querySelector('.q'), right ? (streak >= 3 ? 'happy' : 'smug') : 'annoyed');
      $('#qfb', root).innerHTML = `${right ? '' : wrongBox(q, k)}<div class="why anim">${right ? '' : `<b>${U.rightIs}</b> ${q.a[q.c]}. `}${q.why}</div><div class="nav"><span></span><button class="btn pri" id="qn">${i + 1 < qs.length ? U.nextQ : U.result}</button></div>`;
      $('#qn', root).onclick = () => { SFX.click(); i++; show(); };
      $('#qn', root).focus();
    };
  };
  show();
}

/* ---------- views ---------- */
let cur = null, tab = 'learn', stop = null, idleT = null;
function setView(v) {
  document.body.dataset.view = v;
  document.body.classList.toggle('special', v === 'lesson' && !!(cur && cur.special));
  $$('.topnav a').forEach(a => a.classList.toggle('on', a.dataset.v === v));
  if (stop) { stop(); stop = null; }
  clearTimeout(idleT);
}
function openLesson(id) {
  const m = BY[id];
  if (!m || m.soon) return goHome();
  if (state(m) === 'lock') { goHome(); return lockedModal(m); }
  cur = m; tab = 'learn';
  setView('lesson');
  $('#lt').textContent = m.title;
  $('#lsub').textContent = m.sub;
  $('#tabP').textContent = U.tabPapers.replace('{n}', m.papers.length);
  renderTab(); window.scrollTo(0, 0);
}
function goHome() {
  cur = null; setView('home');
  renderMap();
  const n = nextLesson();
  if (!n) heroSay(LINES.done, 'happy'); else heroSay(greeting(), pick(['neutral', 'smug']));
  const sp = COURSE.find(m => m.special);
  if (sp) { const st = state(sp); $('#teaser').className = 'teaser ' + st; $('#teaserBtn').textContent = st === 'lock' ? U.teaserLocked : U.teaserOpen; }
}
$$('.tab').forEach(t => t.onclick = () => { SFX.click(); tab = t.dataset.t; renderTab(); });
$('#back').onclick = () => { location.hash = 'map'; };
function renderTab() {
  if (stop) { stop(); stop = null; }
  clearTimeout(idleT);
  $$('.tab').forEach(t => t.setAttribute('aria-selected', t.dataset.t === tab));
  const lb = $('#lb');
  lb.onclick = null;
  if (tab === 'learn') renderStep();
  if (tab === 'papers') renderPapers(lb);
  if (tab === 'quiz') {
    const pool = cur.quiz.map((q, i) => Object.assign({ key: cur.id + ':' + i }, q));
    const qs = shuffle(pool).slice(0, Math.min(6, pool.length));
    runQuiz(lb, qs, {
      title: U.check + cur.title, need: Math.max(1, qs.length - 1),
      onEnd: (ok, html, score) => {
        const first = !isDone(cur.id) || P.done[cur.id] === 'skip';
        const nxt = ok ? COURSE.filter(m => m.req.includes(cur.id) && !m.soon && m.req.every(r => r === cur.id || isDone(r))) : [];
        if (ok) {
          P.done[cur.id] = 'done'; markDone(cur.id, 'done'); save();
          const perfect = score === qs.length;
          const xp = first ? 50 + (perfect ? 25 : 0) : 10;
          setTimeout(() => {
            P.xp += xp; save(); meter();
            celebrate({ title: U.passed, sub: cur.title, xp, line: perfect ? pick(LINES.perfect) : (nextLesson() ? LINES.pass : LINES.done) })
              .then(() => { { const sp = nxt.find(m => m.special); if (sp) toast(LINES['open_' + sp.id] || LINES.specialOpen, 'surprised', 9000); } });
          }, 350);
        }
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
  }
}
function renderPapers(lb) {
  lb.innerHTML = `<div class="say"><div class="av">${kurisu('smug')}</div><div class="bub">${U.papersIntro}</div></div>
    <p class="note">${U.papersNote}</p>
    <div class="papers">${cur.papers.map(p => paperCard(p)).join('')}</div>`;
}
function paperCard(p) {
  const tl = LANG === 'uk' ? 'uk' : LANG;
  const gt = p.arxiv && LANG !== 'en' ? `<a href="https://translate.google.com/translate?sl=en&tl=${tl}&u=${encodeURIComponent('https://arxiv.org/abs/' + p.arxiv)}" target="_blank" rel="noopener">${U.gtrans}</a>` : '';
  return `<article class="paper"><h3>${p.t}</h3><div class="meta">${p.au} · ${p.j} · ${p.y}</div><p>${p.s}</p>
    ${p.d ? `<details><summary>${U.deep}</summary><dl>
      <dt>${U.dq}</dt><dd>${p.d.q}</dd><dt>${U.dm}</dt><dd>${p.d.m}</dd><dt>${U.dr}</dt><dd>${p.d.r}</dd><dt>${U.dw}</dt><dd>${p.d.w}</dd></dl></details>` : ''}
    <div class="links"><a href="https://doi.org/${p.doi}" target="_blank" rel="noopener">DOI ${p.doi}</a>${p.arxiv ? `<a href="https://arxiv.org/abs/${p.arxiv}" target="_blank" rel="noopener">arXiv:${p.arxiv}</a>` : ''}${gt}</div></article>`;
}

/* stable shuffled order of checkpoint options (same order on every visit) */
function cpOrder(key, n) {
  let h = 7; for (const ch of key) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const o = [...Array(n).keys()];
  for (let i = n - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); [o[i], o[j]] = [o[j], o[i]]; }
  return o;
}

/* one lesson step, with in-lesson checkpoint question and simulation task */
function renderStep() {
  const m = cur, n = Math.min(P.step[m.id] || 0, m.steps.length - 1), s = m.steps[n], key = m.id + ':' + n;
  const lb = $('#lb');
  const needCp = s.cp && !P.gate[key + 'cp'], needT = s.task && !P.gate[key + 't'];
  lb.innerHTML = `<div class="dots">${m.steps.map((_, k) => `<span class="${k < n ? 'on' : k === n ? 'cur' : ''}"></span>`).join('')}</div>
   <p class="qmeta">${U.stepOf.replace('{i}', n + 1).replace('{n}', m.steps.length)}${s.kind ? ' · <b>' + U.kinds[s.kind] + '</b>' : ''}</p>
   <div class="stepwrap anim">
   <div class="say"><div class="av">${kurisu(s.m)}</div><div class="bub"><b class="n">${who()}</b><span id="ks"></span></div></div>
   <div class="txt">${s.h}</div><div id="wslot"></div>
   ${s.task ? `<div class="task ${needT ? '' : 'ok'}" id="task"><b>${U.task}</b> ${s.task.t}<span class="pill">${needT ? U.taskTodo : U.taskDone}</span></div>` : ''}
   ${s.cp ? `<div class="cp" id="cp"><div class="cph">${U.cpTitle}</div><h3>${s.cp.q}</h3><div class="opts">${cpOrder(key, s.cp.a.length).map(k => `<button class="opt${!needCp && k === s.cp.c ? ' ok' : ''}" data-k="${k}" ${needCp ? '' : 'disabled'}>${s.cp.a[k]}</button>`).join('')}</div><div id="cpfb">${needCp ? '' : `<div class="why">${s.cp.why}</div>`}</div></div>` : ''}
   </div>
   <div class="nav"><button class="btn" id="prev" ${n === 0 ? 'disabled' : ''}>${U.prev}</button>
   <button class="btn pri" id="next"></button></div>`;
  typeInto($('#ks'), s.k);
  const nb = $('#next');
  const gate = () => {
    const a = s.cp && !P.gate[key + 'cp'], b = s.task && !P.gate[key + 't'];
    nb.disabled = a || b;
    nb.textContent = a ? U.needCp : b ? U.needTask : (n + 1 < m.steps.length ? U.next : U.toQuiz);
  };
  gate();
  const ctx = {
    goal: g => {
      if (!s.task || g !== s.task.g || P.gate[key + 't']) return;
      P.gate[key + 't'] = 1; save(); SFX.right(); addXP(15, $('#task'));
      const t = $('#task'); t.classList.add('ok', 'flash'); t.querySelector('.pill').textContent = U.taskDone;
      toast(pick(LINES.task), 'smug', 4500); gate();
    }
  };
  if (s.w) stop = WIDGETS[s.w]($('#wslot'), ctx);
  if (s.cp && needCp) $('#cp .opts').onclick = e => {
    const b = e.target.closest('.opt'); if (!b) return;
    const k = +b.dataset.k;
    if (k === s.cp.c) {
      P.gate[key + 'cp'] = 1; save(); SFX.right(); addXP(5, b);
      $$('#cp .opt').forEach(o => { o.disabled = true; });
      b.classList.add('ok'); $('#cpfb').innerHTML = `<div class="why anim">${s.cp.why}</div>`;
      typeInto($('#ks'), pick(LINES.right)); setMood(lb.querySelector('.say'), 'smug'); gate();
    } else {
      SFX.wrong(); b.classList.add('no', 'shake'); b.disabled = true;
      $('#cpfb').innerHTML = wrongBox(s.cp, k, true);
      typeInto($('#ks'), pick(LINES.wrong)); setMood(lb.querySelector('.say'), 'annoyed');
    }
  };
  $('#prev').onclick = () => { SFX.click(); P.step[m.id] = n - 1; save(); renderTab(); };
  nb.onclick = () => {
    SFX.next();
    if (!P.gate[key + 's']) { P.gate[key + 's'] = 1; save(); addXP(5, nb); }
    if (n + 1 < m.steps.length) { P.step[m.id] = n + 1; save(); renderTab(); window.scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' }); }
    else { tab = 'quiz'; renderTab(); }
  };
  idleT = setTimeout(() => { if (document.body.dataset.view === 'lesson' && tab === 'learn') toast(pick(LINES.idle), 'neutral', 7000); }, 75000);
}

/* ---------- spaced repetition ---------- */
const BOX = [1, 2, 4, 8, 16, 32, 64];
function dueCards() {
  const now = Date.now();
  return Object.entries(P.rev).filter(([k, v]) => v.due <= now && BY[k.split(':')[0]] && isDone(k.split(':')[0])).map(([k]) => k);
}
function cardQ(k) { const [id, i] = k.split(':'); const q = BY[id] && BY[id].quiz[+i]; return q && Object.assign({ key: k, from: BY[id].title }, q); }
function renderReview(practice) {
  setView('review');
  const root = $('#rv');
  const due = dueCards();
  const all = Object.keys(P.rev).filter(k => cardQ(k));
  if (!all.length) { root.innerHTML = `<div class="say"><div class="av">${kurisu('annoyed')}</div><div class="bub">${LINES.reviewEmpty}</div></div>`; return; }
  if (!due.length && !practice) {
    const next = Math.min(...Object.values(P.rev).map(v => v.due));
    const days = Math.max(1, Math.ceil((next - Date.now()) / DAY));
    root.innerHTML = `<div class="say"><div class="av">${kurisu('smug')}</div><div class="bub">${LINES.reviewNone}</div></div>
      <p>${U.revNext.replace('{d}', days)}</p>${boxes()}<div class="nav"><span></span><button class="btn pri" id="prac">${U.practice}</button></div>`;
    $('#prac').onclick = () => renderReview(true);
    return;
  }
  const qs = (practice ? shuffle(all).slice(0, 8) : shuffle(due).slice(0, 10)).map(cardQ);
  root.innerHTML = `<div class="say"><div class="av">${kurisu('neutral')}</div><div class="bub">${pick(LINES.review)}</div></div><div id="rq"></div>`;
  runQuiz($('#rq'), qs, {
    title: practice ? U.practice : U.review, need: 0,
    onAnswer: (q, right) => {
      if (practice) return;
      const v = P.rev[q.key]; v.b = right ? Math.min(v.b + 1, BOX.length - 1) : 0; v.due = Date.now() + (right ? BOX[v.b] : 0.5) * DAY;
      if (right) P.xp += 5; save(); drawXP();
    },
    onEnd: (ok, html, score) => {
      setTimeout(meter, 100);
      return `<div class="say"><div class="av">${kurisu('happy')}</div><div class="bub">${pick(LINES.reviewDone)}</div></div>${html.replace(/<p class="qmeta">.*?<\/p>/, '')}${practice ? '' : `<p>+${score * 5} XP</p>`}${boxes()}
        <div class="nav"><button class="btn" id="tomap2">${U.toMap}</button><button class="btn pri" id="more">${U.practice}</button></div>`;
    }
  });
  root.onclick = e => { if (e.target.id === 'tomap2') location.hash = 'map'; if (e.target.id === 'more') renderReview(true); };
}
function boxes() {
  const c = BOX.map(() => 0); Object.values(P.rev).forEach(v => c[v.b]++);
  const mx = Math.max(1, ...c);
  return `<div class="boxes"><p class="qmeta">${U.boxesT}</p>${c.map((n, i) => `<div class="bx"><span>${U.boxL.replace('{d}', BOX[i])}</span><i style="width:${n / mx * 100}%"></i><b>${n}</b></div>`).join('')}</div>`;
}

/* ---------- cheat sheets ---------- */
function renderCheats() {
  setView('cheats');
  $('#ch').innerHTML = `<div class="say"><div class="av">${kurisu('smug')}</div><div class="bub">${LINES.cheats}</div></div>
   <div class="cheats">${REAL.filter(m => m.cheat).map(m => {
     const open = isDone(m.id) || WPERK === 'sheets';
     return `<article class="sheet ${open ? '' : 'locked'}${m.special ? ' special' : ''}"><h3><span class="g">${m.glyph}</span>${m.title}</h3>
       <div class="sbody">${m.cheat.map(([t, b]) => `<div class="it"><b>${t}</b><div>${b}</div></div>`).join('')}</div>
       ${open ? '' : `<div class="veil">${LOCK}<span>${U.cheatLocked}</span></div>`}</article>`;
   }).join('')}</div>`;
}

/* ---------- PhoneWave page (time machine microwave) ---------- */
function renderGadget() {
  setView('gadget');
  const G = window.GADGET[LANG] || window.GADGET.ru;
  $('#gd').innerHTML = `<div class="ghead"><h1>${G.title}</h1><p class="lead">${G.lead}</p></div>
    <div class="say"><div class="av">${kurisu('annoyed')}</div><div class="bub"><b class="n">${who()}</b><span id="gks"></span></div></div>
    <div id="gw"></div>
    <div class="txt">${G.body}</div>
    <div id="gw2"></div>
    <h2 class="sec">${G.papersH}</h2>
    <div class="papers">${G.papers.map(paperCard).join('')}</div>`;
  typeInto($('#gks'), G.intro);
  const s1 = WIDGETS.phonewave($('#gw'), { goal: g => egg(g), dmail: m => (typeof dmail === 'function' ? dmail(m) : null) });
  const s2 = WIDGETS.dilation($('#gw2'), { goal: g => { if (typeof theory === 'function') theory(g); } });
  if (typeof worldCard === 'function') $('#gw').insertAdjacentHTML('beforebegin', worldCard(true));
  stop = () => { s1(); s2(); };
}

/* ---------- easter eggs ---------- */
const EGGS = ['elpsy', 'tuturu', 'christina', 'poke', 'banana', 'dmail'];
function egg(id) {
  if (!EGGS.includes(id)) return;
  const fresh = !P.eggs[id];
  P.eggs[id] = 1; save(); drawEggs();
  if (fresh) { SFX.unlock(); addXP(20); }
  const line = LINES.eggs[id];
  if (id === 'elpsy') { setNix('1.048596', true); setTimeout(meter, 4000); }
  toast(line + (fresh ? ` <span class="eggf">${U.eggFound}</span>` : ''), id === 'christina' || id === 'poke' ? 'annoyed' : id === 'tuturu' ? 'happy' : 'surprised', 7000);
}
function drawEggs() { const e = $('#eggs'); if (e) e.textContent = U.eggs.replace('{n}', Object.keys(P.eggs).filter(k => EGGS.includes(k)).length).replace('{m}', EGGS.length); }
let kb = '';
document.addEventListener('keydown', e => {
  if (e.target.closest('input,textarea,select')) return;
  if (e.key.length !== 1) return;
  kb = (kb + e.key.toLowerCase()).slice(-20);
  if (/elpsykongroo$|эльпсайконгру$/.test(kb)) { kb = ''; egg('elpsy'); }
  if (/tuturu$|тутуру$/.test(kb)) { kb = ''; egg('tuturu'); }
  if (/christina$|кристина$|крістіна$/.test(kb)) { kb = ''; egg('christina'); }
  if (/dmail$|дмейл$/.test(kb)) { kb = ''; location.hash = 'phonewave'; }
});
let pokes = 0, pokeT;
$('#heroAv').addEventListener('click', () => {
  pokes++; clearTimeout(pokeT); pokeT = setTimeout(() => { pokes = 0; }, 2500);
  setMood($('#heroAv'), pokes > 3 ? 'annoyed' : 'surprised'); SFX.click();
  if (pokes === 6) { pokes = 0; egg('poke'); }
});
let nixClicks = 0, nixT;
$('#nix').addEventListener('click', () => {
  nixClicks++; clearTimeout(nixT); nixT = setTimeout(() => { nixClicks = 0; }, 1500);
  SFX.tick();
  if (nixClicks === 3) { nixClicks = 0; location.hash = 'phonewave'; }
});

/* ---------- routing & header ---------- */
function route() {
  closeModal();
  const h = location.hash.slice(1);
  if (h === 'cheats') renderCheats();
  else if (h === 'review') renderReview(false);
  else if (h === 'phonewave') renderGadget();
  else if (h === 'journal' && typeof renderJournal === 'function') renderJournal();
  else if (h === 'calc' && typeof renderCalc === 'function') renderCalc();
  else if (h && BY[h]) openLesson(h);
  else goHome();
  meter(); drawEggs();
  if (typeof labTick === 'function') labTick();
  if (h && h !== 'map') window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);
$('#go').onclick = () => { SFX.click(); const n = nextLesson(); location.hash = n ? n.id : REAL[REAL.length - 1].id; };
$('#teaserBtn').onclick = () => { const sp = COURSE.find(m => m.special); if (!sp) return; if (state(sp) === 'lock') lockedModal(sp); else location.hash = sp.id; };
$('#reset').onclick = e => {
  const b = e.currentTarget;
  if (b.dataset.arm) { P = { done: {}, step: {}, xp: 0, gate: {}, rev: {}, seen: [], snd: P.snd, eggs: {} }; save(); b.textContent = U.reset; delete b.dataset.arm; nixVal = null; if (typeof applyWorld === 'function') applyWorld(); location.hash = 'map'; route(); return; }
  b.dataset.arm = 1; b.textContent = U.resetSure;
  setTimeout(() => { if (b.dataset.arm) { delete b.dataset.arm; b.textContent = U.reset; } }, 4000);
};
function drawSnd() { const b = $('#snd'); b.innerHTML = P.snd ? '<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 7h3l4-3v12l-4-3H3z" fill="currentColor"/><path d="M13 6.5a4.5 4.5 0 0 1 0 7M15.5 4a8 8 0 0 1 0 12" stroke="currentColor" stroke-width="1.6" fill="none"/></svg>' : '<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 7h3l4-3v12l-4-3H3z" fill="currentColor"/><path d="M13 7l5 6M18 7l-5 6" stroke="currentColor" stroke-width="1.6"/></svg>'; b.setAttribute('aria-label', P.snd ? U.sndOff : U.sndOn); b.title = b.getAttribute('aria-label'); }
$('#snd').onclick = () => { P.snd = !P.snd; save(); drawSnd(); SFX.next(); };
$('#heroAv').innerHTML = kurisu('smug');
$('#lang').onchange = e => {
  try { localStorage.setItem('qlab.lang', e.target.value); } catch (er) {}
  applyLang(e.target.value); drawSnd();
  const h = location.hash.slice(1);
  if (cur && h === cur.id) { const t = tab; openLesson(cur.id); tab = t; renderTab(); } else route();
};
drawSnd();
route();
