/* Animated backgrounds: each world line has its own sky.
   α — quantum ripples, β — black hole, γ — vibrating strings, δ — singularity, ε — wormhole, ζ — spacetime grid with gravitational waves.
   Three canvases: the hero on the home page, the lesson bar, and a faint full-page layer. Loaded after lab.js. */
const SKY = {
  ru: { title: 'Небо этой линии', alpha: 'квантовая рябь', beta: 'чёрная дыра с аккреционным диском', gamma: 'колеблющиеся струны', delta: 'сингулярность', epsilon: 'кротовая нора', zeta: 'пространство-время в гравитационных волнах' },
  en: { title: 'Sky of this line', alpha: 'quantum ripples', beta: 'a black hole with an accretion disk', gamma: 'vibrating strings', delta: 'a singularity', epsilon: 'a wormhole', zeta: 'spacetime rippling with gravitational waves' },
  uk: { title: 'Небо цієї лінії', alpha: 'квантові брижі', beta: 'чорна діра з акреційним диском', gamma: 'струни, що коливаються', delta: 'сингулярність', epsilon: 'кротовина', zeta: 'простір-час у гравітаційних хвилях' }
};
const SKYL = () => SKY[LANG] || SKY.ru;
worldCard = (orig => function (full) {
  const S = SKYL(), id = curWorld().id;
  return orig(full).replace('<p class="perk">', `<p class="sky"><b>${S.title}:</b> ${S[id]}</p><p class="perk">`);
})(worldCard);

const BG = (function () {
  const RM = matchMedia('(prefers-reduced-motion: reduce)');
  const rnd = (a, b) => a + Math.random() * (b - a);
  const TAU = Math.PI * 2;
  const stars = Array.from({ length: 140 }, () => ({ x: Math.random(), y: Math.random(), s: rnd(.4, 1.6), p: rnd(0, TAU) }));
  // state per scene, created lazily
  let st = {};

  /* soft, slowly drifting colour fields under every scene */
  const ease = x => .5 - .5 * Math.cos(x);
  function blobs(c, w, h, t, cols) {
    const s = Math.max(w, h);
    cols.forEach((col, i) => {
      const x = w * (.5 + .38 * Math.sin(t * .05 * (i + 1) + i * 2.1)), y = h * (.5 + .34 * Math.cos(t * .043 * (i + 1.3) + i * 1.3));
      const r = s * (.42 + .08 * Math.sin(t * .07 + i));
      const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},.30)`); g.addColorStop(1, `rgba(${col},0)`);
      c.fillStyle = g; c.fillRect(0, 0, w, h);
    });
  }
  function glow(c, x, y, r, col, a) { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
  const center = (w, h) => [w * (w > 900 ? .46 : .5), h * (w > 900 ? .42 : .3)];
  /* growth of this line's object, 0..1: shared progression (quanta.js), or a past stage seen through a D-mail */
  const G = () => { try { return typeof skyGrowth === 'function' ? Math.max(0, Math.min(1, skyGrowth())) : 1; } catch (e) { return 1; } };
  const PAL = () => (typeof skyPalette === 'function' && skyPalette()) || null;
  const bl = (c, w, h, t, cols) => blobs(c, w, h, t, PAL() || cols);
  const sm = (a, b, x) => { const u = Math.max(0, Math.min(1, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
  const S = {
    /* α: quantum foam; with growth it starts budding bubble universes */
    alpha(c, w, h, t) {
      const g = G();
      bl(c, w, h, t, ['33,182,204', '168,52,42', '60,90,180']);
      const [cx, cy] = center(w, h), mx = Math.hypot(w, h) * .6;
      c.lineWidth = 2;
      for (let k = 0; k < 9; k++) {
        const r = ((k / 9 + t * .018) % 1) * mx, a = .16 * Math.sin(Math.PI * r / mx);
        c.strokeStyle = `rgba(160,230,240,${a})`; c.beginPath(); c.arc(cx, cy, r, 0, TAU); c.stroke();
      }
      const nf = 30 + 90 * g | 0;
      for (let i = 0; i < nf; i++) { const x = (i * 97.3 % 1000) / 1000 * w, y = (i * 61.7 % 1000) / 1000 * Math.min(h, 1100), f = .5 + .5 * Math.sin(t * (1.5 + i % 5 * .4) + i); glow(c, x, y, 3 + 4 * f, '190,240,250', .25 * f); }
      const nb = Math.round(7 * g);
      for (let i = 0; i < nb; i++) {
        const ang = i * 2.39 + t * .02, d = (90 + i * 46) * Math.min(1, w / 900), x = cx + Math.cos(ang) * d * 1.4, y = cy + Math.sin(ang) * d * .7;
        const life = (t * .05 + i * .37) % 1, r = (14 + 10 * i) * Math.min(1, w / 900) * (.6 + .4 * sm(0, .5, life)) * (.6 + .6 * g);
        glow(c, x, y, r * 1.6, i % 2 ? '150,200,255' : '255,180,200', .22);
        c.strokeStyle = `rgba(220,245,255,${.35 + .2 * Math.sin(t + i)})`; c.lineWidth = 1.5; c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke();
        for (let j = 0; j < 4; j++) { const a2 = t * .3 + j * 1.57 + i; glow(c, x + Math.cos(a2) * r * .5, y + Math.sin(a2) * r * .5, 2.5, '255,255,255', .6); }
      }
    },
    /* β: black hole: dust, then an accretion disk, then jets; lensing grows with mass */
    beta(c, w, h, t) {
      const g = G();
      bl(c, w, h, t, ['43,94,168', '220,130,60', '30,40,90']);
      const [cx, cy] = center(w, h), Rmax = Math.max(26, Math.min(70, Math.min(w, 900) * .06)), R = Rmax * (.3 + .7 * g);
      // lensed background stars: pushed away from the hole, Einstein ring
      const RE = R * (2.2 + 1.4 * g);
      for (const s0 of stars) {
        let x = s0.x * w - cx, y = s0.y * Math.min(h, 1000) - cy; const r = Math.hypot(x, y) + .01;
        if (r > RE * 4) continue;
        const k = (r + RE * RE / r) / r; x = cx + x * k; y = cy + y * k;
        glow(c, x, y, 2 + s0.s * 2, '230,240,255', .5 + .4 * Math.sin(t + s0.p));
      }
      c.strokeStyle = `rgba(200,225,255,${.08 + .18 * g})`; c.lineWidth = 1 + 2 * g; c.beginPath(); c.arc(cx, cy, RE, 0, TAU); c.stroke();
      // infalling dust
      for (let i = 0; i < 28; i++) {
        const s = ((i / 28) + t * .025) % 1, r = R * (2 + 9 * (1 - s)), a = i * 2.39 + t * .2 + 6 * s;
        glow(c, cx + Math.cos(a) * r, cy + Math.sin(a) * r * .45, 3, '255,210,170', .45 * s);
      }
      const disk = sm(.12, .45, g);
      if (disk > 0) glow(c, cx, cy, R * 5, '255,170,90', (.22 + .05 * Math.sin(t * .6)) * disk);
      // jets
      const jet = sm(.55, .9, g);
      if (jet > 0) for (const sg of [-1, 1]) {
        const L = R * (4 + 8 * jet) * (1 + .06 * Math.sin(t * 3)), gr = c.createLinearGradient(cx, cy, cx + sg * L * .25, cy + sg * -L);
        gr.addColorStop(0, `rgba(170,210,255,${.32 * jet})`); gr.addColorStop(1, 'rgba(170,210,255,0)');
        c.fillStyle = gr; c.beginPath(); c.moveTo(cx - R * .18, cy); c.lineTo(cx + sg * L * .25 - R * .9, cy - sg * L); c.lineTo(cx + sg * L * .25 + R * .9, cy - sg * L); c.lineTo(cx + R * .18, cy); c.fill();
      }
      const ring = (front) => {
        if (disk <= 0) return;
        for (let i = 0; i < 3; i++) {
          const rx = R * (2.1 + i * .55), ry = rx * .24, rot = -.18;
          c.lineWidth = R * (.32 - i * .07); c.lineCap = 'round';
          c.strokeStyle = `rgba(255,${200 - i * 30},${140 - i * 30},${(.55 - i * .14) * disk})`;
          c.beginPath(); c.ellipse(cx, cy, rx, ry, rot, front ? 0 : Math.PI, front ? Math.PI : TAU); c.stroke();
        }
      };
      ring(false);
      if (disk > 0) { c.lineWidth = R * .12; c.strokeStyle = `rgba(255,210,160,${.35 * disk})`; c.beginPath(); c.ellipse(cx, cy, R * 1.5, R * 1.3, 0, Math.PI, TAU); c.stroke(); }
      glow(c, cx, cy, R * 1.45, '255,220,180', .25 + .45 * disk);
      const gg = c.createRadialGradient(cx, cy, R * .7, cx, cy, R * 1.05); gg.addColorStop(0, '#05060a'); gg.addColorStop(1, 'rgba(5,6,10,0)');
      c.fillStyle = gg; c.beginPath(); c.arc(cx, cy, R * 1.05, 0, TAU); c.fill();
      ring(true);
      if (disk > 0) for (let i = 0; i < 14; i++) { const a = t * (.5 - i * .02) + i * 2.4, rx = R * (2 + (i % 5) * .4); const x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * rx * .24; glow(c, x, y, 6, '255,230,200', disk * .5 * (.6 + .4 * -Math.cos(a))); }
    },
    /* γ: strings; growth wakes up higher vibration modes and more strings */
    gamma(c, w, h, t) {
      const g = G();
      bl(c, w, h, t, ['46,125,91', '33,182,204', '90,160,80']);
      const n = 2 + Math.round(3 * g), H = Math.min(h, 1000), modes = 1 + Math.round(5 * g);
      c.lineCap = 'round';
      for (let i = 0; i < n; i++) {
        const y0 = H * (i + .8) / (n + .6), ph = i * 1.7;
        c.beginPath();
        for (let x = 0; x <= w; x += 8) {
          const u = x / w; let y = y0;
          for (let m = 1; m <= modes; m++) y += (24 / Math.sqrt(m)) * ease(t * (.4 / m + .1) + ph * m) * Math.sin(m * Math.PI * u) * Math.cos(t * (.7 + .5 * m) + ph);
          x ? c.lineTo(x, y) : c.moveTo(x, y);
        }
        c.strokeStyle = `rgba(120,230,180,${.08 + .08 * g})`; c.lineWidth = 10; c.stroke();
        c.strokeStyle = 'rgba(170,245,210,.55)'; c.lineWidth = 2; c.stroke();
      }
      const loops = Math.round(4 * g);
      for (let i = 0; i < loops; i++) {
        const X = w * (.15 + .23 * i) + 30 * Math.sin(t * .2 + i), Y = H * (.25 + .25 * (i % 2)) + 20 * Math.cos(t * .17 + i), r0 = 24 + 6 * i, k = 2 + i;
        c.beginPath();
        for (let j = 0; j <= 72; j++) { const th = j / 72 * TAU, r = r0 * (1 + .16 * Math.sin(k * th + t * 1.2) * ease(t * .3 + i)); const x = X + r * Math.cos(th), y = Y + r * Math.sin(th); j ? c.lineTo(x, y) : c.moveTo(x, y); }
        c.strokeStyle = 'rgba(160,235,245,.14)'; c.lineWidth = 9; c.stroke(); c.strokeStyle = 'rgba(190,245,250,.6)'; c.lineWidth = 2; c.stroke();
      }
    },
    /* δ: everything winds toward a singularity; at full growth it flares like a new Big Bang */
    delta(c, w, h, t) {
      const g = G();
      bl(c, w, h, t, ['107,63,160', '60,40,120', '170,90,200']);
      const [cx, cy] = center(w, h), Rm = Math.min(Math.hypot(w, h) * .5, 700), wind = 2 + 6 * g, arms = 3 + Math.round(3 * g);
      c.lineCap = 'round';
      for (let arm = 0; arm < arms; arm++) {
        c.beginPath();
        for (let s = 0; s <= 1.001; s += .02) {
          const r = Rm * Math.pow(s, 1.8), a = arm / arms * TAU + t * (.08 + .12 * g) + wind * (1 - s);
          const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * .55;
          s ? c.lineTo(x, y) : c.moveTo(x, y);
        }
        c.strokeStyle = 'rgba(200,160,255,.10)'; c.lineWidth = 14; c.stroke();
        c.strokeStyle = 'rgba(220,190,255,.35)'; c.lineWidth = 2; c.stroke();
      }
      for (let i = 0; i < 40; i++) {
        const s = ((i / 40) + t * (.015 + .03 * g)) % 1, r = Rm * Math.pow(1 - s, 1.8), a = i * 2.39 + t * .12 + wind * s;
        glow(c, cx + Math.cos(a) * r, cy + Math.sin(a) * r * .55, 5, '235,215,255', .6 * s);
      }
      glow(c, cx, cy, (40 + 60 * g) + 8 * Math.sin(t * (1 + 2 * g)), '210,170,255', .35 + .3 * g); glow(c, cx, cy, 8 + 16 * g, '255,255,255', .95);
      if (g >= .99) { const ph = (t % 14) / 14; if (ph < .5) { const r = Rm * 1.4 * sm(0, .5, ph); c.strokeStyle = `rgba(255,240,255,${.5 * (1 - ph * 2)})`; c.lineWidth = 6; c.beginPath(); c.arc(cx, cy, r, 0, TAU); c.stroke(); glow(c, cx, cy, r * .6, '255,230,255', .25 * (1 - ph * 2)); } }
    },
    /* ε: the wormhole throat widens; through it another sky shows */
    epsilon(c, w, h, t) {
      const g = G();
      bl(c, w, h, t, ['176,96,42', '220,160,80', '90,50,30']);
      const [cx, cy] = center(w, h), base = Math.max(24, Math.min(54, Math.min(w, 900) * .05)) * (.35 + .9 * g);
      glow(c, cx, cy, base * 2.4, '255,225,180', .5 + .3 * g);
      if (g > .3) { glow(c, cx, cy, base * 1.2, '120,170,255', .5 * sm(.3, .8, g)); for (let i = 0; i < 9; i++) { const a = i * 2.4 + t * .1, r = base * .8 * ((i * .37) % 1); glow(c, cx + Math.cos(a) * r, cy + Math.sin(a) * r, 2.2, '255,255,255', .8 * sm(.3, .8, g)); } }
      const N = 8 + Math.round(10 * g);
      for (let i = 0; i < N; i++) {
        const z = 1 - ((i / N + t * .035) % 1), r = base / Math.max(z, .06), a = Math.sin(Math.PI * (1 - z)) * .5;
        const ox = Math.sin(t * .25 + z * 3) * base * (1 - z) * .8, oy = Math.cos(t * .2 + z * 2) * base * (1 - z) * .5;
        c.strokeStyle = `rgba(255,${190 + 40 * z | 0},${130 + 60 * z | 0},${a})`; c.lineWidth = 1.5 + (1 - z) * 4;
        c.beginPath(); c.ellipse(cx + ox, cy + oy, r, r * .9, 0, 0, TAU); c.stroke();
      }
    },
    /* ζ: two stars spiral in; waves grow; at full growth they merge and ring down, again and again */
    zeta(c, w, h, t) {
      const g = G();
      bl(c, w, h, t, ['31,127,145', '40,90,140', '60,170,170']);
      const [cx, cy] = center(w, h);
      let sep = 130 - 95 * g, spd = .35 + 1.4 * g, amp = .3 + .9 * g, merged = false, ring = 0;
      if (g >= .99) { const ph = (t % 16) / 16; if (ph < .7) { const u = ph / .7; sep = 40 * Math.pow(1 - u, .6); spd = 1.6 / Math.max(.15, Math.pow(1 - u, .9)); amp = 1.2 + u; } else { merged = true; ring = (ph - .7) / .3; sep = 0; amp = 1.6 * (1 - ring); } }
      sep *= Math.min(1, w / 900) * .9 + .1;
      st.ang = (st.ang || 0) + spd * .025; const ang = st.ang;
      const m = merged ? [[cx, cy]] : [[cx + Math.cos(ang) * sep, cy + Math.sin(ang) * sep * .5], [cx - Math.cos(ang) * sep, cy - Math.sin(ang) * sep * .5]];
      const Pp = (x, y) => {
        const rx = x - cx, ry = y - cy, r = Math.hypot(rx, ry) + 1, phi = Math.atan2(ry, rx);
        const well = 1800 / (r + 60), wv = amp * 10 * Math.sin(2 * phi - 2 * ang + r * .03 - t * 1.4) * 40 / Math.sqrt(r + 300);
        return [x - rx / r * well * .5 + rx / r * wv, y - ry / r * well * .5 + ry / r * wv];
      };
      const step = 44; c.lineWidth = 1.2; c.strokeStyle = 'rgba(120,220,235,.28)';
      for (let y = -step; y <= h + step; y += step) { c.beginPath(); for (let x = -step; x <= w + step; x += 14) { const [X, Y] = Pp(x, y); x === -step ? c.moveTo(X, Y) : c.lineTo(X, Y); } c.stroke(); }
      for (let x = -step; x <= w + step; x += step) { c.beginPath(); for (let y = -step; y <= h + step; y += 14) { const [X, Y] = Pp(x, y); y === -step ? c.moveTo(X, Y) : c.lineTo(X, Y); } c.stroke(); }
      for (const [mx, my] of m) glow(c, mx, my, merged ? 34 : 22, '220,250,255', .9);
      if (merged && ring < .5) glow(c, cx, cy, 200 * ring + 30, '255,255,255', .5 * (1 - ring * 2));
    }
  };

  const layers = [];
  function addLayer(host, cls, dprCap) {
    const cv = document.createElement('canvas'); cv.className = 'wlsky ' + cls; cv.setAttribute('aria-hidden', 'true');
    if (host === document.body) host.prepend(cv);
    else { const box = document.createElement('div'); box.className = 'skybox'; box.setAttribute('aria-hidden', 'true'); box.appendChild(cv); host.prepend(box); }
    layers.push({ cv, c: cv.getContext('2d'), host, dprCap, w: 0, h: 0, st: {} });
  }
  addLayer(document.querySelector('.hero'), 'sky-hero', 1.5);
  addLayer(document.querySelector('.lbar'), 'sky-bar', 1.5);
  addLayer(document.body, 'sky-page', 1);

  let last = 0, lastWorld = null, t0 = performance.now();
  function visible(L) {
    if (L.host === document.body) return true;
    if (L.host.offsetParent === null) return false;
    const r = L.host.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight;
  }
  function frame(now) {
    requestAnimationFrame(frame);
    if (document.hidden) return;
    const still = RM.matches;
    if (now - last < (still ? 1000 : 25)) return;
    last = now;
    const wid = (typeof curWorld === 'function' ? curWorld().id : 'alpha');
    if (wid !== lastWorld) {
      if (lastWorld) { document.body.classList.remove('wlshift'); void document.body.offsetWidth; document.body.classList.add('wlshift'); setTimeout(() => document.body.classList.remove('wlshift'), 1300); }
      lastWorld = wid; layers.forEach(L => { L.st = {}; });
    }
    const t = still ? 6 : Math.max(0, now - t0) / 1000;
    for (const L of layers) {
      if (!visible(L)) continue;
      const dpr = Math.min(devicePixelRatio || 1, L.dprCap), W = L.cv.clientWidth, H = L.cv.clientHeight;
      if (!W || !H) continue;
      if (L.w !== W || L.h !== H) { L.w = W; L.h = H; L.cv.width = W * dpr; L.cv.height = H * dpr; }
      const c = L.c; c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H);
      st = L.st; (S[wid] || S.alpha)(c, W, H, t);
    }
  }
  requestAnimationFrame(frame);
  return { scenes: S };
})();

/* these scripts load after app.js: if the page was opened right on a lesson, #calc or #journal, route again so the new hooks run */
if (location.hash && location.hash !== '#map' && location.hash !== '#home') route();
