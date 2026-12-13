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
const NOGOAL = { goal() {} };
const FIELD = '#1a1e27', GRID = '#2c3342', TXT = '#c9cfdb', CYAN = '#21b6cc', RED = '#e0574a';

const WIDGETS = {
/* ---- photoelectric effect ---- */
photo(slot, ctx = NOGOAL) {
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
    if (A === 4.3 && K > 0 && K < 0.2) ctx.goal('zn');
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
broglie(slot, ctx = NOGOAL) {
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
    if (+g.q('#bo').value === 0 && lam > 5e-11 && lam < 2e-10) ctx.goal('atom');
    const verdict = lam > 1e-11 ? W.dbA : lam > 1e-13 ? W.dbB : W.dbC;
    g.out.innerHTML = `<span class="k">${name}: λ = <b>${sci(lam)} ${W.m}</b></span><span class="k">${verdict}</span>${v > 3e7 ? `<span class="k">${W.dbRel}</span>` : ''}`;
  };
  slot.querySelectorAll('input,select').forEach(i => i.oninput = draw);
  g.ro.disconnect(); g.ro = new ResizeObserver(() => { const r = g.cv.getBoundingClientRect(), d = devicePixelRatio || 1; g.cv.width = r.width * d; g.cv.height = r.height * d; g.c.setTransform(d, 0, 0, d, 0, 0); g.w = r.width; g.h = r.height; draw(); }); g.ro.observe(g.cv);
  draw();
  return () => g.ro.disconnect();
},

/* ---- double slit ---- */
slits(slot, ctx = NOGOAL) {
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
    if (g.q('#sdet').checked && hits.length >= 300) ctx.goal('det');
    if (hits.length > 6000) hits.splice(0, hits.length - 6000);
  });
  return () => { stopL(); g.ro.disconnect(); };
},

/* ---- wave packet / uncertainty ---- */
packet(slot, ctx = NOGOAL) {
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
    if (sx < 0.3) ctx.goal('narrow');
    g.out.innerHTML = `<span class="k">Δx = <b>${fx(sx)}</b></span><span class="k">Δk = <b>${fx(s)}</b></span><span class="k">Δx·Δk = <b>${fx(0.5)}</b> ${W.wpMin}</span>`;
  };
  slot.querySelectorAll('input').forEach(i => i.oninput = draw);
  g.ro.disconnect(); g.ro = new ResizeObserver(() => { const r = g.cv.getBoundingClientRect(), d = devicePixelRatio || 1; g.cv.width = r.width * d; g.cv.height = r.height * d; g.c.setTransform(d, 0, 0, d, 0, 0); g.w = r.width; g.h = r.height; draw(); }); g.ro.observe(g.cv);
  draw();
  return () => g.ro.disconnect();
},

/* ---- particle in a box ---- */
box(slot, ctx = NOGOAL) {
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
  const upd = () => { if (g.q('#bsup').checked) ctx.goal('sup'); g.out.innerHTML = g.q('#bsup').checked ? `<span class="k">${W.supT}</span>` : `<span class="k">${W.level} <b>${n}</b></span><span class="k">${W.nodes} <b>${n - 1}</b></span><span class="k">E = <b>${n * n}</b>·E₁, ${W.still}</span>`; };
  slot.addEventListener('click', upd); slot.addEventListener('input', upd); upd();
  return () => { stopL(); g.ro.disconnect(); };
},

/* ---- tunneling ---- */
tunnel(slot, ctx = NOGOAL) {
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
    if (T > 0.08 && T < 0.12) ctx.goal('t10');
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
qubit(slot, ctx = NOGOAL) {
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
  g.q('#q1k').onclick = () => { let z = 0; const p = Math.cos(th() / 2) ** 2; for (let i = 0; i < 1000; i++) if (Math.random() < p) z++; hist = [z, 1000 - z]; col = null; draw(); if (Math.abs(p - 0.75) < 0.02) ctx.goal('q75'); };
  g.ro.disconnect(); g.ro = new ResizeObserver(() => { const r = g.cv.getBoundingClientRect(), d = devicePixelRatio || 1; g.cv.width = r.width * d; g.cv.height = r.height * d; g.c.setTransform(d, 0, 0, d, 0, 0); g.w = r.width; g.h = r.height; draw(); }); g.ro.observe(g.cv);
  draw();
  return () => g.ro.disconnect();
},

/* ---- Stern–Gerlach sequence ---- */
sg(slot, ctx = NOGOAL) {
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
  g.q('#ggo').onclick = () => { const th = +g.q('#gt').value, p = Math.cos(th * Math.PI / 360) ** 2, a = bin(1000, 0.5), b = bin(a, p), cc = bin(b, p); r = [a, b, cc]; draw(); if (Math.abs(p - 0.75) < 0.03) ctx.goal('sg75'); };
  g.ro.disconnect(); g.ro = new ResizeObserver(() => { const rr = g.cv.getBoundingClientRect(), d = devicePixelRatio || 1; g.cv.width = rr.width * d; g.cv.height = rr.height * d; g.c.setTransform(d, 0, 0, d, 0, 0); g.w = rr.width; g.h = rr.height; draw(); }); g.ro.observe(g.cv);
  draw();
  return () => g.ro.disconnect();
},

/* ---- Bell / CHSH ---- */
bell(slot, ctx = NOGOAL) {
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
    if (run && sq > 2.5) ctx.goal('viol');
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
},

/* ---- string vibration modes ---- */
string(slot, ctx = NOGOAL) {
  const g = frame(slot, W.strW, W.strH, sl('sn', W.strN, 1, 8, 1, 2));
  const upd = () => { const n = +g.q('#sn').value; g.q('#snv').textContent = n; g.out.innerHTML = `<span class="k">${W.strE}</span><span class="k">${n === 1 ? W.strNote0 : W.strNoteHi}: <b>m² ∝ ${n}</b></span>`; if (n >= 5) ctx.goal('modes'); };
  g.q('#sn').oninput = upd; upd();
  const stopL = loop(t => {
    const { c, w, h } = g, n = +g.q('#sn').value, half = w / 2;
    c.fillStyle = '#1d1433'; c.fillRect(0, 0, w, h);
    const x0 = 30, x1 = half - 30, cy = h / 2, A = h * 0.22;
    c.fillStyle = '#e8b64c'; c.beginPath(); c.arc(x0, cy, 5, 0, 7); c.arc(x1, cy, 5, 0, 7); c.fill();
    for (let k = 0; k < 3; k++) {
      c.strokeStyle = k === 0 ? '#ffe3a1' : `rgba(232,182,76,${0.25 - k * 0.08})`; c.lineWidth = k === 0 ? 3 : 2; c.beginPath();
      for (let i = 0; i <= 200; i++) { const u = i / 200; c.lineTo(x0 + u * (x1 - x0), cy - Math.sin(n * Math.PI * u) * A * Math.cos(t * (2 + n * 0.6) - k * 0.25)); }
      c.stroke();
    }
    const cx = half + half / 2, R = Math.min(h * 0.3, half * 0.32);
    c.strokeStyle = '#9ae8f3'; c.lineWidth = 3; c.beginPath();
    for (let i = 0; i <= 300; i++) { const a = i / 300 * Math.PI * 2, r = R + Math.sin(n * a + t * 2) * R * 0.18 * Math.cos(t * 3); c.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); }
    c.closePath(); c.stroke();
    c.fillStyle = '#d8d2e8'; c.font = '13px Manrope'; c.fillText('n = ' + n, 14, 22); c.fillText('n = ' + n, half + 14, 22);
  });
  return () => { stopL(); g.ro.disconnect(); };
},

/* ---- compact extra dimension (garden hose) ---- */
compact(slot, ctx = NOGOAL) {
  const g = frame(slot, W.cpW, W.cpH, sl('cr', W.cpR, 0.05, 1, 0.01, 0.6) + sl('cz', W.cpZoom, 0, 1, 0.01, 0));
  const upd = () => {
    const R = +g.q('#cr').value, z = +g.q('#cz').value;
    g.q('#crv').textContent = fx(R); g.q('#czv').textContent = Math.round(z * 100) + '%';
    g.out.innerHTML = `<span class="k">${W.cpKK}: ${[1, 2, 3].map(n => `m${'₁₂₃'[n - 1]} ∝ <b>${fx(n / R, 1)}</b>`).join(', ')}</span><span class="k">${W.cpNote}</span>`;
    if (R < 0.15 && z > 0.8) ctx.goal('tiny');
  };
  slot.querySelectorAll('input').forEach(i => i.oninput = upd); upd();
  const stopL = loop(t => {
    const { c, w, h } = g, R0 = +g.q('#cr').value, z = +g.q('#cz').value, s = 1 - z * 0.92, R = R0 * h * 0.28 * s, cy = h / 2, L = w * (0.85 - z * 0.2), x0 = (w - L) / 2;
    c.fillStyle = '#1d1433'; c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(232,182,76,.35)'; c.lineWidth = 1;
    for (let i = 0; i <= 24; i++) { const x = x0 + i / 24 * L; c.beginPath(); c.ellipse(x, cy, Math.max(0.5, R * 0.25), Math.max(0.5, R), 0, 0, 7); c.stroke(); }
    c.strokeStyle = '#e8b64c'; c.lineWidth = 2; c.beginPath(); c.moveTo(x0, cy - R); c.lineTo(x0 + L, cy - R); c.moveTo(x0, cy + R); c.lineTo(x0 + L, cy + R); c.stroke();
    // ant walking around the hose
    const ax = x0 + ((t * 40) % L), a = t * 3, ay = cy + Math.sin(a) * R;
    if (Math.cos(a) > 0 || R < 4) { c.fillStyle = '#ff7a5c'; c.beginPath(); c.arc(ax, ay, Math.max(2, 5 * s), 0, 7); c.fill(); }
    c.fillStyle = '#d8d2e8'; c.font = '13px Manrope'; c.fillText(R < 3 ? '— 1D?' : '2D', 14, 22);
  });
  return () => { stopL(); g.ro.disconnect(); };
},

/* ---- length scales down to Planck ---- */
scales(slot, ctx = NOGOAL) {
  const g = frame(slot, W.scW, W.scH, sl('sz', W.scZ, -36, 1, 0.5, -10), true);
  const refs = [[1, 0], [1e-5, 1], [1e-10, 2], [1e-15, 3], [1e-19, 4], [1.6e-35, 5]];
  const draw = () => {
    const z = +g.q('#sz').value; g.q('#szv').textContent = '10' + (z < 0 ? '⁻' : '') + String(Math.abs(Math.round(z))).replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]) + ' ' + W.m;
    const { c, w, h } = g; c.fillStyle = '#1d1433'; c.fillRect(0, 0, w, h);
    const span = 12, X = e => w / 2 + (e - z) / span * (w - 40);
    c.strokeStyle = 'rgba(216,210,232,.3)'; c.beginPath(); c.moveTo(0, h * 0.6); c.lineTo(w, h * 0.6); c.stroke();
    c.font = '12px Manrope'; c.textAlign = 'center';
    for (let e = Math.floor(z - span); e <= z + span; e++) { const x = X(e); if (x < 0 || x > w) continue; c.fillStyle = 'rgba(216,210,232,.5)'; c.fillRect(x, h * 0.6 - 4, 1, 8); }
    refs.forEach(([v, i]) => { const e = Math.log10(v), x = X(e); if (x < -60 || x > w + 60) return; c.fillStyle = i === 5 ? '#e8b64c' : '#9ae8f3'; c.beginPath(); c.arc(x, h * 0.6, 7, 0, 7); c.fill(); c.fillStyle = '#fff'; c.fillText(W.scRefs[i], x, h * 0.6 - 18); c.fillStyle = '#b9b2cc'; c.fillText(sci(v, 1) + ' ' + W.m, x, h * 0.6 + 26); });
    c.fillStyle = '#ffe3a1'; c.beginPath(); c.moveTo(w / 2, h * 0.6 + 40); c.lineTo(w / 2 - 6, h * 0.6 + 52); c.lineTo(w / 2 + 6, h * 0.6 + 52); c.fill();
    c.textAlign = 'left';
    g.out.innerHTML = `<span class="k">${W.scNote}</span>`;
    if (z <= -33) ctx.goal('planck');
  };
  g.q('#sz').oninput = draw;
  g.ro.disconnect(); g.ro = new ResizeObserver(() => { const r = g.cv.getBoundingClientRect(), d = devicePixelRatio || 1; g.cv.width = r.width * d; g.cv.height = r.height * d; g.c.setTransform(d, 0, 0, d, 0, 0); g.w = r.width; g.h = r.height; draw(); }); g.ro.observe(g.cv);
  draw();
  return () => g.ro.disconnect();
},

/* ---- PhoneWave: the microwave "time machine" (original drawing) ---- */
phonewave(slot, ctx = NOGOAL) {
  slot.innerHTML = `<div class="wid"><div class="wh">${W.pwW}<span>${W.pwH}</span></div>
    <div class="pw"><canvas></canvas><div><div class="bignix" id="bn"></div>
    <div class="ctrl"><div class="row"><button class="btn" id="pb">${W.banana}</button><button class="btn pri" id="pr">${W.run}</button></div>
    <div class="dmail"><input id="pm" maxlength="36" placeholder="${W.dmailPh}"><button class="btn" id="ps">${W.send}</button></div></div>
    <div class="out" id="po"><b>${W.log}</b></div></div></div></div>`;
  const cv = slot.querySelector('canvas'), c = cv.getContext('2d'), q = s => slot.querySelector(s);
  let w = 0, h = 0, banana = false, gel = false, run = false, ang = 0, runT = 0, wl = '0.337187';
  const fit = () => { const r = cv.getBoundingClientRect(), d = devicePixelRatio || 1; cv.width = r.width * d; cv.height = r.height * d; c.setTransform(d, 0, 0, d, 0, 0); w = r.width; h = r.height; };
  fit(); const ro = new ResizeObserver(fit); ro.observe(cv);
  const nix = v => { q('#bn').innerHTML = [...v].map(ch => `<span>${ch}</span>`).join(''); };
  nix(wl);
  const log = t => { const p = document.createElement('div'); p.className = 'k anim'; p.style.display = 'block'; p.textContent = t; q('#po').appendChild(p); };
  q('#pb').onclick = () => { banana = !banana; if (!banana) gel = false; q('#pb').textContent = banana ? W.bananaOut : W.banana; SFX.click(); };
  q('#pr').onclick = () => {
    run = !run; q('#pr').textContent = run ? W.stopRun : W.run; SFX.next();
    if (run) { runT = 0; SFX.warp(); }
    else if (banana && runT > 2 && !gel) { gel = true; log(W.gel); ctx.goal('banana'); }
  };
  q('#ps').onclick = () => {
    const m = q('#pm').value.trim(); if (!m) return;
    if (new TextEncoder().encode(m).length > 36) { log(W.tooLong); SFX.wrong(); return; }
    if (!run) { log(W.needRun); SFX.wrong(); return; }
    SFX.warp(); slot.querySelector('.wid').classList.remove('flashw'); void slot.offsetWidth; slot.querySelector('.wid').classList.add('flashw');
    const target = (ctx.dmail && ctx.dmail(m)) || (Math.random() * 1.2).toFixed(6);
    let k = 0; const iv = setInterval(() => { k++; nix([...target].map((ch, i) => ch === '.' ? '.' : (k > 6 + i * 2 ? ch : Math.floor(Math.random() * 10))).join('')); SFX.tick(); if (k > 22) { clearInterval(iv); wl = target; log(W.sent.replace('{m}', m) + ' · ' + W.worldline + ': ' + target); } }, 50);
    q('#pm').value = ''; ctx.goal('dmail');
  };
  let last = 0;
  const stopL = loop(t => {
    const dt = t - last; last = t; if (run) { ang -= dt * 4; runT += dt; }
    c.fillStyle = '#1a1e27'; c.fillRect(0, 0, w, h);
    const bw = Math.min(w * 0.8, 360), bh = bw * 0.6, x = (w - bw) / 2, y = (h - bh) / 2 + 10;
    // body
    c.fillStyle = '#d9dbe2'; c.fillRect(x, y, bw, bh); c.fillStyle = '#b9bcc6'; c.fillRect(x, y + bh - 10, bw, 10);
    // window
    const wx = x + 14, wy = y + 14, ww = bw * 0.66, wh = bh - 38;
    c.fillStyle = run ? `rgba(255,190,90,${0.55 + Math.sin(t * 20) * 0.1})` : '#2b2f3a'; c.fillRect(wx, wy, ww, wh);
    // turntable
    const tx = wx + ww / 2, ty = wy + wh * 0.72;
    c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 2; c.beginPath(); c.ellipse(tx, ty, ww * 0.36, wh * 0.14, 0, 0, 7); c.stroke();
    for (let i = 0; i < 3; i++) { const a = ang + i * 2.09; c.beginPath(); c.moveTo(tx, ty); c.lineTo(tx + Math.cos(a) * ww * 0.34, ty + Math.sin(a) * wh * 0.12); c.stroke(); }
    if (banana) {
      c.save(); c.translate(tx, ty - wh * 0.12); c.rotate(ang * 0.2);
      c.fillStyle = gel ? '#7bd66b' : '#f5d547'; c.beginPath(); c.ellipse(0, 0, ww * 0.18, wh * 0.08, -0.3, 0.2, Math.PI - 0.2); c.fill();
      if (gel) { c.fillStyle = 'rgba(123,214,107,.6)'; c.beginPath(); c.arc(-10, 8, 6, 0, 7); c.arc(14, 10, 4, 0, 7); c.fill(); }
      c.restore();
    }
    // sparks when running
    if (run && Math.random() < 0.5) { c.strokeStyle = '#bfe9ff'; c.lineWidth = 1.5; c.beginPath(); let px = wx + Math.random() * ww, py = wy; c.moveTo(px, py); for (let i = 0; i < 6; i++) { px += (Math.random() - 0.5) * 30; py += wh / 6; c.lineTo(px, py); } c.stroke(); }
    // panel
    const px0 = wx + ww + 12, pw = x + bw - px0 - 12;
    c.fillStyle = '#10141c'; c.fillRect(px0, wy, pw, 26);
    c.fillStyle = '#7dff9a'; c.font = '700 15px "Courier New",monospace'; c.textAlign = 'center';
    const sec = Math.max(0, 180 - Math.floor(runT * 37)) ; c.fillText(run ? '-' + String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0') : '00:00', px0 + pw / 2, wy + 18);
    c.fillStyle = '#9aa0ad'; for (let i = 0; i < 9; i++) c.fillRect(px0 + (i % 3) * pw / 3 + 4, wy + 40 + Math.floor(i / 3) * 18, pw / 3 - 8, 12);
    c.textAlign = 'left';
    // phone with cable
    const fx0 = x + bw + 16, fy0 = y + bh - 70;
    c.strokeStyle = '#8a93a6'; c.lineWidth = 2; c.beginPath(); c.moveTo(x + bw, y + bh - 20); c.bezierCurveTo(x + bw + 10, y + bh, fx0 + 10, y + bh + 6, fx0 + 12, fy0 + 60); c.stroke();
    if (fx0 + 26 < w) { c.fillStyle = '#3a4253'; c.fillRect(fx0, fy0, 26, 48); c.fillStyle = run ? '#7dff9a' : '#21b6cc'; c.fillRect(fx0 + 3, fy0 + 4, 20, 26); }
  });
  return () => { stopL(); ro.disconnect(); };
},

/* ---- relativistic time dilation ---- */
dilation(slot, ctx = NOGOAL) {
  const g = frame(slot, W.dlW, W.dlH, sl('dv', W.dlV, 0, 0.999, 0.001, 0.8));
  const upd = () => { const v = +g.q('#dv').value, gm = 1 / Math.sqrt(1 - v * v); if (v >= 0.99) ctx.goal('sr'); g.q('#dvv').textContent = fx(v, 3); g.out.innerHTML = `<span class="k">${W.dlG} <b>${fx(gm, 3)}</b></span><span class="k">${W.dlYear.replace('{y}', fx(gm, 2))}</span><span class="k">${W.dlNote}</span>`; };
  g.q('#dv').oninput = upd; upd();
  const stopL = loop(t => {
    const { c, w, h } = g, v = +g.q('#dv').value, gm = 1 / Math.sqrt(1 - v * v);
    c.fillStyle = FIELD; c.fillRect(0, 0, w, h);
    const clock = (cx, rate, lab, colr) => {
      const R = Math.min(h * 0.32, w * 0.18), cy = h * 0.48;
      c.strokeStyle = colr; c.lineWidth = 3; c.beginPath(); c.arc(cx, cy, R, 0, 7); c.stroke();
      for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; c.beginPath(); c.moveTo(cx + Math.cos(a) * R * 0.85, cy + Math.sin(a) * R * 0.85); c.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R); c.stroke(); }
      const a = t * rate * 1.5 - Math.PI / 2; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(a) * R * 0.8, cy + Math.sin(a) * R * 0.8); c.stroke();
      c.fillStyle = TXT; c.font = '14px Manrope'; c.textAlign = 'center'; c.fillText(lab, cx, cy + R + 26); c.textAlign = 'left';
    };
    clock(w * 0.28, 1, W.earth, CYAN);
    clock(w * 0.72, 1 / gm, 'v = ' + fx(v, 3) + 'c', '#ffb36b');
  });
  return () => { stopL(); g.ro.disconnect(); };
},
};
