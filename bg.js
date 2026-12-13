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

  function starfield(c, w, h, t, k = 1) {
    for (const s of stars) { const a = (.35 + .35 * Math.sin(t * 1.3 + s.p)) * k; c.fillStyle = `rgba(230,236,255,${a})`; c.fillRect(s.x * w, s.y * h, s.s, s.s); }
  }
  const S = {
    alpha(c, w, h, t) {
      const src = [[.18 * w, .85 * h, '33,182,204'], [.86 * w, .12 * h, '208,87,75']], mx = Math.hypot(w, h) * .8;
      c.lineWidth = 2;
      for (const [x, y, col] of src) for (let k = 0; k < 18; k++) {
        const r = (k * 46 + t * 22) % mx; const a = .16 * (1 - r / mx);
        c.strokeStyle = `rgba(${col},${a})`; c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke();
      }
    },
    beta(c, w, h, t) {
      const cx = w * .46, cy = Math.min(h * .46, 300), R = Math.max(24, Math.min(64, Math.min(w, 900) * .06));
      // gravitationally lensed stars
      for (const s of stars) {
        let dx = s.x * w - cx, dy = s.y * h - cy; const d2 = dx * dx + dy * dy, f = 1 + (R * 1.6) ** 2 / Math.max(d2, 1);
        dx *= f; dy *= f; if (Math.hypot(dx, dy) < R * 1.25) continue;
        const a = .3 + .3 * Math.sin(t * 1.3 + s.p); c.fillStyle = `rgba(230,236,255,${a})`; c.fillRect(cx + dx, cy + dy, s.s, s.s);
      }
      const st0 = st.beta || (st.beta = Array.from({ length: 700 }, () => ({ r: rnd(1.5, 4), a: rnd(0, TAU), w: 0 })));
      const disk = front => {
        for (const p of st0) {
          p.a += .006 / Math.pow(p.r / 2, 1.5);
          const sn = Math.sin(p.a); if ((sn > 0) !== front) continue;
          const x = cx + Math.cos(p.a) * p.r * R, y = cy + sn * p.r * R * .22;
          const dop = 1 - .55 * Math.cos(p.a), heat = 1.4 - p.r / 3.6;
          c.fillStyle = `rgba(255,${150 + 90 * heat | 0},${60 + 80 * heat | 0},${Math.min(.85, .25 * dop * (1.2 + heat))})`;
          c.fillRect(x, y, 2.6, 1.8);
        }
      };
      disk(false);
      // lensed image of the far side of the disk arching over the hole
      c.lineWidth = R * .16; c.strokeStyle = 'rgba(255,190,110,.28)';
      c.beginPath(); c.ellipse(cx, cy, R * 1.55, R * 1.35, 0, Math.PI, TAU); c.stroke();
      const g = c.createRadialGradient(cx, cy, R * .9, cx, cy, R * 1.35);
      g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(.25, 'rgba(255,210,150,.75)'); g.addColorStop(1, 'rgba(255,160,80,0)');
      c.fillStyle = g; c.beginPath(); c.arc(cx, cy, R * 1.35, 0, TAU); c.fill();
      c.fillStyle = '#000'; c.beginPath(); c.arc(cx, cy, R, 0, TAU); c.fill();
      disk(true);
    },
    gamma(c, w, h, t) {
      const s = st.gamma || (st.gamma = {
        open: Array.from({ length: 6 }, (_, i) => ({ y: (i + .7) / 6.4, a: [0, 0, 0, 0, 0], g: [0, 0, 0, 0, 0], ph: [0, 1, 2, 3, 4].map(() => rnd(0, TAU)), next: 0 })),
        closed: Array.from({ length: 3 }, () => ({ x: rnd(.1, .9), y: rnd(.15, .85), vx: rnd(-.01, .01), vy: rnd(-.008, .008), r: rnd(18, 34), k: 2 + (Math.random() * 4 | 0), next: 0 }))
      });
      c.lineCap = 'round';
      for (const o of s.open) {
        if (t > o.next) { o.next = t + rnd(3, 6); o.g = o.g.map((_, n) => Math.random() < .45 ? rnd(4, 18) / (n + 1) : 0); }
        o.a = o.a.map((v, n) => v + (o.g[n] - v) * .02);
        const y0 = o.y * Math.min(h, 820); c.beginPath();
        for (let x = 0; x <= w; x += 6) {
          let y = y0; for (let n = 0; n < 5; n++) y += o.a[n] * Math.sin((n + 1) * Math.PI * x / w) * Math.cos((n + 1) * 1.6 * t + o.ph[n]);
          x ? c.lineTo(x, y) : c.moveTo(x, y);
        }
        c.strokeStyle = 'rgba(76,197,140,.18)'; c.lineWidth = 8; c.stroke();
        c.strokeStyle = 'rgba(150,240,200,.7)'; c.lineWidth = 1.8; c.stroke();
      }
      for (const o of s.closed) {
        if (t > o.next) { o.next = t + rnd(4, 8); o.k = 2 + (Math.random() * 5 | 0); }
        o.x += o.vx / 60; o.y += o.vy / 60; if (o.x < .05 || o.x > .95) o.vx *= -1; if (o.y < .1 || o.y > .9) o.vy *= -1;
        const X = o.x * w, Y = o.y * Math.min(h, 820); c.beginPath();
        for (let i = 0; i <= 64; i++) { const th = i / 64 * TAU, r = o.r * (1 + .18 * Math.sin(o.k * th + 2.2 * t) + .07 * Math.sin((o.k + 2) * th - 3 * t)); const x = X + r * Math.cos(th), y = Y + r * Math.sin(th); i ? c.lineTo(x, y) : c.moveTo(x, y); }
        c.strokeStyle = 'rgba(33,182,204,.14)'; c.lineWidth = 7; c.stroke();
        c.strokeStyle = 'rgba(160,235,245,.6)'; c.lineWidth = 1.6; c.stroke();
      }
    },
    delta(c, w, h, t) {
      const cx = w * .5, cy = Math.min(h * .45, 280), Rm = Math.hypot(w, Math.min(h, 800)) * .55;
      starfield(c, w, h, t, .6);
      for (let k = 1; k <= 14; k++) { const r = Rm * (k / 14) ** 2; c.strokeStyle = `rgba(170,120,240,${.22 - k * .012})`; c.lineWidth = 1; c.beginPath(); c.ellipse(cx, cy, r, r * .42, -.25, 0, TAU); c.stroke(); }
      const ps = st.delta || (st.delta = Array.from({ length: 320 }, () => ({ r: rnd(10, 1), a: rnd(0, TAU) })).map(p => (p.r = rnd(20, Rm), p)));
      c.lineWidth = 1.3;
      for (const p of ps) {
        const x0 = cx + Math.cos(p.a) * p.r, y0 = cy + Math.sin(p.a) * p.r * .42;
        p.a += 18 / Math.pow(p.r, 1.1); p.r -= .25 + 140 / p.r;
        if (p.r < 4) { p.r = rnd(Rm * .5, Rm); p.a = rnd(0, TAU); continue; }
        const x1 = cx + Math.cos(p.a) * p.r, y1 = cy + Math.sin(p.a) * p.r * .42, a = Math.min(.95, 60 / p.r);
        c.strokeStyle = `rgba(215,180,255,${a})`; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke();
      }
      const pr = 10 + 4 * Math.sin(t * 7) + 3 * Math.sin(t * 13);
      const g = c.createRadialGradient(cx, cy, 0, cx, cy, pr * 4); g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(.2, 'rgba(220,190,255,.6)'); g.addColorStop(1, 'rgba(120,60,200,0)');
      c.fillStyle = g; c.beginPath(); c.arc(cx, cy, pr * 4, 0, TAU); c.fill();
    },
    epsilon(c, w, h, t) {
      const cx = w * .5, cy = Math.min(h * .48, 300), base = Math.max(22, Math.min(50, Math.min(w, 900) * .045));
      const fx = z => cx + Math.sin(z * 4 + t * .7) * base * 1.2 * (1 - z), fy = z => cy + Math.cos(z * 3 + t * .5) * base * .8 * (1 - z);
      // far mouth: another sky
      const far = c.createRadialGradient(fx(1), fy(1), 0, fx(1), fy(1), base * 1.1);
      far.addColorStop(0, 'rgba(255,240,210,.95)'); far.addColorStop(.5, 'rgba(255,170,90,.5)'); far.addColorStop(1, 'rgba(255,120,60,0)');
      c.fillStyle = far; c.beginPath(); c.arc(fx(1), fy(1), base * 1.1, 0, TAU); c.fill();
      const N = 26, sp = (t * .12) % (1 / N);
      for (let i = N; i >= 1; i--) {
        const z = i / N - sp; if (z <= .04) continue;
        const r = base / z, a = Math.min(.55, (1 - z) * .7) * Math.min(1, (z - .04) * 8);
        c.strokeStyle = `rgba(255,${150 + 80 * z | 0},${80 + 60 * z | 0},${a})`; c.lineWidth = 1 + (1 - z) * 2.5;
        c.beginPath(); c.ellipse(fx(z), fy(z), r, r * .86, Math.sin(t * .3) * .3, 0, TAU); c.stroke();
      }
      // streaks rushing past
      const sk = st.eps || (st.eps = Array.from({ length: 90 }, () => ({ a: rnd(0, TAU), z: rnd(.05, 1) })));
      for (const s of sk) {
        s.z -= .006; if (s.z < .03) { s.z = 1; s.a = rnd(0, TAU); }
        const r0 = base * 1.4 / s.z, r1 = base * 1.4 / (s.z + .03);
        c.strokeStyle = `rgba(255,220,180,${.6 * (1 - s.z)})`; c.lineWidth = 1;
        c.beginPath(); c.moveTo(cx + Math.cos(s.a) * r1, cy + Math.sin(s.a) * r1); c.lineTo(cx + Math.cos(s.a) * r0, cy + Math.sin(s.a) * r0); c.stroke();
      }
    },
    zeta(c, w, h, t) {
      const cx = w * .5, cy = Math.min(h * .5, 320), cyc = 14, ph = (t % cyc) / cyc;
      const sep = Math.max(.08, 1 - ph ** 1.6) * Math.min(w, h) * .16, om = 1.2 / Math.pow(sep / 60, 1.5);
      st.zang = (st.zang || 0) + om / 60;
      const m = [[cx + Math.cos(st.zang) * sep, cy + Math.sin(st.zang) * sep * .5], [cx - Math.cos(st.zang) * sep, cy - Math.sin(st.zang) * sep * .5]];
      const amp = 4 + 22 * ph ** 3, k = 0.045;
      const P = (x, y) => {
        let dx = 0, dy = 0;
        for (const [mx, my] of m) { const ex = mx - x, ey = my - y, d2 = ex * ex + ey * ey + 900; const f = 2600 / d2; dx += ex * f * .5; dy += ey * f * .5; }
        const rx = x - cx, ry = y - cy, r = Math.hypot(rx, ry) + 1, phi = Math.atan2(ry, rx);
        const wv = amp * Math.sin(2 * phi - 2 * st.zang + k * r - t * 3) * 30 / Math.sqrt(r + 400);
        return [x + dx + rx / r * wv, y + dy + ry / r * wv];
      };
      const step = 34; c.lineWidth = 1; c.strokeStyle = 'rgba(80,210,230,.26)';
      for (let y = -step; y <= h + step; y += step) { c.beginPath(); for (let x = -step; x <= w + step; x += 12) { const [X, Y] = P(x, y); x === -step ? c.moveTo(X, Y) : c.lineTo(X, Y); } c.stroke(); }
      for (let x = -step; x <= w + step; x += step) { c.beginPath(); for (let y = -step; y <= h + step; y += 12) { const [X, Y] = P(x, y); y === -step ? c.moveTo(X, Y) : c.lineTo(X, Y); } c.stroke(); }
      for (const [mx, my] of m) { const g = c.createRadialGradient(mx, my, 0, mx, my, 16); g.addColorStop(0, 'rgba(230,250,255,.95)'); g.addColorStop(1, 'rgba(80,210,230,0)'); c.fillStyle = g; c.beginPath(); c.arc(mx, my, 16, 0, TAU); c.fill(); }
    }
  };

  const layers = [];
  function addLayer(host, cls, dprCap) {
    const cv = document.createElement('canvas'); cv.className = 'wlsky ' + cls; cv.setAttribute('aria-hidden', 'true');
    host.prepend(cv); layers.push({ cv, c: cv.getContext('2d'), host, dprCap, w: 0, h: 0, st: {} });
  }
  addLayer(document.querySelector('.hero'), 'sky-hero', 1.5);
  addLayer(document.querySelector('.lbar'), 'sky-bar', 1.5);
  addLayer(document.body, 'sky-page', 1);

  let last = 0, lastWorld = null, t0 = performance.now();
  function visible(L) {
    if (L.host === document.body) return true;
    return L.host.offsetParent !== null || getComputedStyle(L.host).position === 'fixed';
  }
  function frame(now) {
    requestAnimationFrame(frame);
    if (document.hidden) return;
    const still = RM.matches;
    if (now - last < (still ? 1000 : 33)) return;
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
