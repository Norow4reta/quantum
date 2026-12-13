/* Problem calculator: ready formulas with substitution, a free expression calculator and a constants table. */
const CONST = {
  h: [6.62607015e-34, 'J·s'], hbar: [1.054571817e-34, 'J·s'], c: [2.99792458e8, 'm/s'], e: [1.602176634e-19, 'C'],
  me: [9.1093837e-31, 'kg'], mp: [1.67262192e-27, 'kg'], mn: [1.67492750e-27, 'kg'], kB: [1.380649e-23, 'J/K'],
  G: [6.6743e-11, 'm³/(kg·s²)'], eV: [1.602176634e-19, 'J'], NA: [6.02214076e23, '1/mol'], b: [2.897771955e-3, 'm·K']
};
const CT = {
ru: {
  title: 'Калькулятор задач', lead: 'Выбери формулу, введи числа — получишь ответ и подстановку, как в тетради. Ниже — свободный калькулятор с физическими постоянными.',
  res: 'Ответ', sub: 'Подстановка', free: 'Свободный калькулятор', freeHelp: 'Пиши выражение. Постоянные: h, hbar, c, e, me, mp, mn, kB, G, eV, NA, pi. Функции: sqrt, sin, cos, tan, exp, ln, log, abs. Степень: ^, научная запись: 6.6e-34. Углы — в градусах.',
  calc: 'Посчитать', err: 'Не понимаю выражение', consts: 'Постоянные', part: 'Частица', parts: { me: 'электрон', mp: 'протон', mn: 'нейтрон' }, from: 'из урока',
  f: {
    photon: ['Энергия фотона', 'E = hc/λ', { lam: 'Длина волны λ, нм' }, ['Энергия', 'Энергия', 'Частота']],
    photo: ['Фотоэффект', 'E<sub>кин</sub> = hc/λ − A', { lam: 'Длина волны λ, нм', A: 'Работа выхода A, эВ' }, ['Кинетическая энергия', 'Задерживающее напряжение', 'Красная граница λ₀', 'Электроны не вылетают: энергии фотона не хватает']],
    dbU: ['Длина волны электрона после ускорения', 'λ = h / √(2m·eU)', { U: 'Напряжение U, В' }, ['Длина волны', 'Импульс']],
    dbv: ['Длина волны де Бройля', 'λ = h / (m·v)', { v: 'Скорость v, м/с' }, ['Длина волны']],
    unc: ['Минимальный разброс скорости', 'Δv ≥ ħ / (2m·Δx)', { dx: 'Область Δx, нм' }, ['Разброс скорости', 'Разброс импульса']],
    box: ['Частица в ящике', 'Eₙ = n²h² / (8mL²)', { L: 'Ширина ящика L, нм', n: 'Уровень n' }, ['Энергия уровня n', 'Фотон перехода n → n−1, длина волны']],
    hyd: ['Переход в атоме водорода', 'E = 13,6 эВ · (1/n₁² − 1/n₂²)', { n1: 'Нижний уровень n₁', n2: 'Верхний уровень n₂' }, ['Энергия фотона', 'Длина волны']],
    tun: ['Туннелирование сквозь барьер', 'T ≈ e^(−2κa), κ = √(2m(V−E)) / ħ', { VE: 'Высота над энергией V − E, эВ', a: 'Ширина a, нм' }, ['κ', 'Вероятность прохождения T']],
    slit: ['Период полос в опыте с двумя щелями', 'Δx = λL / d', { lam: 'Длина волны λ, нм', L: 'До экрана L, м', d: 'Между щелями d, мм' }, ['Период полос']],
    comp: ['Сдвиг Комптона', 'Δλ = (h / mₑc)(1 − cos θ)', { th: 'Угол рассеяния θ, градусы' }, ['Сдвиг длины волны']],
    wien: ['Закон Вина', 'λ<sub>max</sub> = b / T', { T: 'Температура T, К' }, ['Максимум спектра']],
    dil: ['Замедление времени', 'γ = 1 / √(1 − v²/c²)', { v: 'Скорость v, доля c' }, ['γ', 'Пока у тебя проходит 1 год, на Земле проходит']]
  },
  yr: 'лет'
},
en: {
  title: 'Problem calculator', lead: 'Pick a formula and enter numbers: you get the answer and the substitution, as in a notebook. Below is a free calculator with physical constants.',
  res: 'Answer', sub: 'Substitution', free: 'Free calculator', freeHelp: 'Type an expression. Constants: h, hbar, c, e, me, mp, mn, kB, G, eV, NA, pi. Functions: sqrt, sin, cos, tan, exp, ln, log, abs. Power: ^, scientific notation: 6.6e-34. Angles are in degrees.',
  calc: 'Calculate', err: 'Cannot parse the expression', consts: 'Constants', part: 'Particle', parts: { me: 'electron', mp: 'proton', mn: 'neutron' }, from: 'from lesson',
  f: {
    photon: ['Photon energy', 'E = hc/λ', { lam: 'Wavelength λ, nm' }, ['Energy', 'Energy', 'Frequency']],
    photo: ['Photoelectric effect', 'E<sub>kin</sub> = hc/λ − A', { lam: 'Wavelength λ, nm', A: 'Work function A, eV' }, ['Kinetic energy', 'Stopping voltage', 'Threshold wavelength λ₀', 'No electrons escape: the photon energy is too low']],
    dbU: ['Electron wavelength after acceleration', 'λ = h / √(2m·eU)', { U: 'Voltage U, V' }, ['Wavelength', 'Momentum']],
    dbv: ['De Broglie wavelength', 'λ = h / (m·v)', { v: 'Speed v, m/s' }, ['Wavelength']],
    unc: ['Minimum velocity spread', 'Δv ≥ ħ / (2m·Δx)', { dx: 'Region Δx, nm' }, ['Velocity spread', 'Momentum spread']],
    box: ['Particle in a box', 'Eₙ = n²h² / (8mL²)', { L: 'Box width L, nm', n: 'Level n' }, ['Energy of level n', 'Photon of n → n−1, wavelength']],
    hyd: ['Hydrogen transition', 'E = 13.6 eV · (1/n₁² − 1/n₂²)', { n1: 'Lower level n₁', n2: 'Upper level n₂' }, ['Photon energy', 'Wavelength']],
    tun: ['Tunnelling through a barrier', 'T ≈ e^(−2κa), κ = √(2m(V−E)) / ħ', { VE: 'Height above energy V − E, eV', a: 'Width a, nm' }, ['κ', 'Transmission probability T']],
    slit: ['Double-slit fringe spacing', 'Δx = λL / d', { lam: 'Wavelength λ, nm', L: 'To screen L, m', d: 'Slit spacing d, mm' }, ['Fringe spacing']],
    comp: ['Compton shift', 'Δλ = (h / mₑc)(1 − cos θ)', { th: 'Scattering angle θ, degrees' }, ['Wavelength shift']],
    wien: ['Wien’s law', 'λ<sub>max</sub> = b / T', { T: 'Temperature T, K' }, ['Spectrum peak']],
    dil: ['Time dilation', 'γ = 1 / √(1 − v²/c²)', { v: 'Speed v, fraction of c' }, ['γ', 'While 1 year passes for you, on Earth passes']]
  },
  yr: 'years'
},
uk: {
  title: 'Калькулятор задач', lead: 'Обери формулу, введи числа — отримаєш відповідь і підстановку, як у зошиті. Нижче — вільний калькулятор із фізичними сталими.',
  res: 'Відповідь', sub: 'Підстановка', free: 'Вільний калькулятор', freeHelp: 'Пиши вираз. Сталі: h, hbar, c, e, me, mp, mn, kB, G, eV, NA, pi. Функції: sqrt, sin, cos, tan, exp, ln, log, abs. Степінь: ^, наукова форма: 6.6e-34. Кути — у градусах.',
  calc: 'Порахувати', err: 'Не розумію вираз', consts: 'Сталі', part: 'Частинка', parts: { me: 'електрон', mp: 'протон', mn: 'нейтрон' }, from: 'з уроку',
  f: {
    photon: ['Енергія фотона', 'E = hc/λ', { lam: 'Довжина хвилі λ, нм' }, ['Енергія', 'Енергія', 'Частота']],
    photo: ['Фотоефект', 'E<sub>кін</sub> = hc/λ − A', { lam: 'Довжина хвилі λ, нм', A: 'Робота виходу A, еВ' }, ['Кінетична енергія', 'Затримувальна напруга', 'Червона межа λ₀', 'Електрони не вилітають: енергії фотона замало']],
    dbU: ['Довжина хвилі електрона після прискорення', 'λ = h / √(2m·eU)', { U: 'Напруга U, В' }, ['Довжина хвилі', 'Імпульс']],
    dbv: ['Довжина хвилі де Бройля', 'λ = h / (m·v)', { v: 'Швидкість v, м/с' }, ['Довжина хвилі']],
    unc: ['Мінімальний розкид швидкості', 'Δv ≥ ħ / (2m·Δx)', { dx: 'Область Δx, нм' }, ['Розкид швидкості', 'Розкид імпульсу']],
    box: ['Частинка в ящику', 'Eₙ = n²h² / (8mL²)', { L: 'Ширина ящика L, нм', n: 'Рівень n' }, ['Енергія рівня n', 'Фотон переходу n → n−1, довжина хвилі']],
    hyd: ['Перехід в атомі водню', 'E = 13,6 еВ · (1/n₁² − 1/n₂²)', { n1: 'Нижній рівень n₁', n2: 'Верхній рівень n₂' }, ['Енергія фотона', 'Довжина хвилі']],
    tun: ['Тунелювання крізь бар’єр', 'T ≈ e^(−2κa), κ = √(2m(V−E)) / ħ', { VE: 'Висота над енергією V − E, еВ', a: 'Ширина a, нм' }, ['κ', 'Імовірність проходження T']],
    slit: ['Період смуг у досліді з двома щілинами', 'Δx = λL / d', { lam: 'Довжина хвилі λ, нм', L: 'До екрана L, м', d: 'Між щілинами d, мм' }, ['Період смуг']],
    comp: ['Зсув Комптона', 'Δλ = (h / mₑc)(1 − cos θ)', { th: 'Кут розсіяння θ, градуси' }, ['Зсув довжини хвилі']],
    wien: ['Закон Віна', 'λ<sub>max</sub> = b / T', { T: 'Температура T, К' }, ['Максимум спектра']],
    dil: ['Сповільнення часу', 'γ = 1 / √(1 − v²/c²)', { v: 'Швидкість v, частка c' }, ['γ', 'Поки в тебе минає 1 рік, на Землі минає']]
  },
  yr: 'років'
}
};
const CTL = () => CT[LANG] || CT.ru;

/* number formatting: plain for moderate values, ×10ⁿ otherwise */
function nf(x, d = 3) {
  if (!isFinite(x)) return '∞';
  const a = Math.abs(x);
  if (a !== 0 && (a < 1e-3 || a >= 1e6)) return sci(x, d - 1);
  return (+x.toPrecision(d + 1)).toString().replace('.', U.dec);
}
/* engineering prefix for SI units */
function si(x, unit) {
  const P = [[1e9, 'G'], [1e6, 'M'], [1e3, 'k'], [1, ''], [1e-3, 'm'], [1e-6, 'μ'], [1e-9, 'n'], [1e-12, 'p'], [1e-15, 'f']];
  const a = Math.abs(x); for (const [f, p] of P) if (a >= f * 0.9999) return nf(x / f) + ' ' + p + unit;
  return nf(x) + ' ' + unit;
}
const FORMS = {
  photon: { lesson: 'crisis', inp: { lam: 500 }, run: ({ lam }) => { const E = CONST.h[0] * CONST.c[0] / (lam * 1e-9); return { out: [nf(E) + ' J', nf(E / CONST.eV[0]) + ' eV', si(CONST.c[0] / (lam * 1e-9), 'Hz')], sub: `E = 6,626·10⁻³⁴ · 3·10⁸ / (${nf(lam)}·10⁻⁹) ≈ ${nf(E / CONST.eV[0])} eV` }; } },
  photo: { lesson: 'crisis', inp: { lam: 400, A: 2.3 }, run: ({ lam, A }, L) => { const E = 1239.84 / lam, K = E - A; return { out: K > 0 ? [nf(K) + ' eV', nf(K) + ' V', nf(1239.84 / A) + ' nm'] : [L[3], '—', nf(1239.84 / A) + ' nm'], sub: `hc/λ ≈ 1240 / ${nf(lam)} ≈ ${nf(E)} eV; E = ${nf(E)} − ${nf(A)} = ${nf(K)} eV` }; } },
  dbU: { lesson: 'duality', inp: { U: 100 }, run: ({ U: u }) => { const p = Math.sqrt(2 * CONST.me[0] * CONST.e[0] * u), l = CONST.h[0] / p; return { out: [si(l, 'm'), nf(p) + ' kg·m/s'], sub: `λ ≈ 1,226 / √${nf(u)} nm ≈ ${nf(1.226 / Math.sqrt(u))} nm` }; } },
  dbv: { lesson: 'duality', inp: { v: 1e6 }, part: true, run: ({ v }, L, m) => { const l = CONST.h[0] / (m * v); return { out: [si(l, 'm')], sub: `λ = 6,626·10⁻³⁴ / (${nf(m)} · ${nf(v)}) = ${nf(l)} m` }; } },
  unc: { lesson: 'uncertainty', inp: { dx: 1 }, part: true, run: ({ dx }, L, m) => { const dp = CONST.hbar[0] / (2 * dx * 1e-9), dv = dp / m; return { out: [nf(dv) + ' m/s', nf(dp) + ' kg·m/s'], sub: `Δv = 1,055·10⁻³⁴ / (2 · ${nf(m)} · ${nf(dx)}·10⁻⁹) ≈ ${nf(dv)} m/s` }; } },
  box: { lesson: 'schrodinger', inp: { L: 1, n: 2 }, part: true, run: ({ L: w, n }, L, m) => { n = Math.max(1, Math.round(n)); const E1 = CONST.h[0] ** 2 / (8 * m * (w * 1e-9) ** 2) / CONST.eV[0], En = n * n * E1, dE = (n * n - (n - 1) ** 2) * E1; return { out: [nf(En) + ' eV', n > 1 ? nf(1239.84 / dE) + ' nm' : '—'], sub: `E₁ = h² / (8mL²) ≈ ${nf(E1)} eV; E${n} = ${n}² · E₁ = ${nf(En)} eV` }; } },
  hyd: { lesson: 'schrodinger', inp: { n1: 2, n2: 3 }, run: ({ n1, n2 }) => { n1 = Math.max(1, Math.round(n1)); n2 = Math.max(n1 + 1, Math.round(n2)); const E = 13.6057 * (1 / n1 ** 2 - 1 / n2 ** 2); return { out: [nf(E) + ' eV', nf(1239.84 / E) + ' nm'], sub: `E = 13,6 · (1/${n1}² − 1/${n2}²) = ${nf(E)} eV` }; } },
  tun: { lesson: 'tunneling', inp: { VE: 1, a: 0.5 }, part: true, run: ({ VE, a }, L, m) => { const k = Math.sqrt(2 * m * VE * CONST.eV[0]) / CONST.hbar[0], T = Math.exp(-2 * k * a * 1e-9); return { out: [nf(k * 1e-9) + ' nm⁻¹', T > 1e-4 ? nf(T * 100) + ' %' : nf(T)], sub: `κ = √(2 · ${nf(m)} · ${nf(VE)} · 1,6·10⁻¹⁹) / 1,055·10⁻³⁴ ≈ ${nf(k * 1e-9)} nm⁻¹; T ≈ e^(−2 · ${nf(k * 1e-9)} · ${nf(a)}) = ${nf(T)}` }; } },
  slit: { lesson: 'slits', inp: { lam: 650, L: 2, d: 0.25 }, run: ({ lam, L: Ls, d }) => { const x = lam * 1e-9 * Ls / (d * 1e-3); return { out: [si(x, 'm')], sub: `Δx = ${nf(lam)}·10⁻⁹ · ${nf(Ls)} / (${nf(d)}·10⁻³) = ${nf(x)} m` }; } },
  comp: { lesson: 'crisis', inp: { th: 90 }, run: ({ th }) => { const d = 2.4263e-12 * (1 - Math.cos(th * Math.PI / 180)); return { out: [si(d, 'm')], sub: `Δλ = 2,43 pm · (1 − cos ${nf(th)}°) = ${nf(d * 1e12)} pm` }; } },
  wien: { lesson: 'crisis', inp: { T: 5800 }, run: ({ T }) => { const l = CONST.b[0] / T; return { out: [si(l, 'm')], sub: `λ = 2,898·10⁻³ / ${nf(T)} = ${nf(l)} m` }; } },
  dil: { lesson: null, inp: { v: 0.9 }, run: ({ v }, L) => { v = Math.min(Math.max(v, 0), 0.999999999); const g = 1 / Math.sqrt(1 - v * v); return { out: [nf(g), nf(g) + ' ' + CTL().yr], sub: `γ = 1 / √(1 − ${nf(v)}²) = ${nf(g)}` }; } }
};

/* localized units: SI letters become Cyrillic in RU/UK, decimal comma becomes a dot in EN */
const UNI = { ru: { Hz: 'Гц', eV: 'эВ', m: 'м', J: 'Дж', V: 'В', kg: 'кг', s: 'с', K: 'К', C: 'Кл', mol: 'моль' }, uk: { Hz: 'Гц', eV: 'еВ', m: 'м', J: 'Дж', V: 'В', kg: 'кг', s: 'с', K: 'К', C: 'Кл', mol: 'моль' } };
const PRE = { G: 'Г', M: 'М', k: 'к', m: 'м', μ: 'мк', n: 'н', p: 'п', f: 'ф' };
function lu(str) {
  if (LANG === 'en') return str.replace(/(\d),(\d)/g, '$1.$2');
  const T = UNI[LANG] || UNI.ru;
  return str.replace(/(^|[\s·/(³])([GMkmμnpf]?)(Hz|eV|mol|kg|m|J|V|s|K|C)(?=$|[\s·/)⁻²³,;.])/g, (all, b, p, u) => b + (p ? PRE[p] : '') + T[u]);
}

/* safe expression parser (recursive descent), angles in degrees */
function evalExpr(src) {
  const toks = src.replace(/×/g, '*').replace(/·/g, '*').replace(/−/g, '-').replace(/,(?=\d)/g, '.').match(/\d+\.?\d*(?:e[+-]?\d+)?|\.\d+(?:e[+-]?\d+)?|[A-Za-z_]+|\*\*|[-+*/^()]|\S/gi) || [];
  let i = 0;
  const peek = () => toks[i], eat = t => { if (toks[i] !== t) throw 0; i++; };
  const FN = { sqrt: Math.sqrt, sin: x => Math.sin(x * Math.PI / 180), cos: x => Math.cos(x * Math.PI / 180), tan: x => Math.tan(x * Math.PI / 180), exp: Math.exp, ln: Math.log, log: Math.log10, abs: Math.abs };
  const atom = () => {
    const t = toks[i++];
    if (t === undefined) throw 0;
    if (t === '(') { const v = expr(); eat(')'); return v; }
    if (t === '-') return -power();
    if (t === '+') return power();
    if (/^[\d.]/.test(t)) return parseFloat(t);
    if (t === 'pi') return Math.PI;
    if (CONST[t]) return CONST[t][0];
    if (FN[t]) { eat('('); const v = expr(); eat(')'); return FN[t](v); }
    throw 0;
  };
  const power = () => { const b = atom(); if (peek() === '^' || peek() === '**') { i++; return b ** power(); } return b; };
  const term = () => { let v = power(); for (;;) { const t = peek(); if (t === '*') { i++; v *= power(); } else if (t === '/') { i++; v /= power(); } else if (t && (/^[\d.(]/.test(t) || CONST[t] || FN[t] || t === 'pi')) v *= power(); else return v; } };
  const expr = () => { let v = term(); for (;;) { const t = peek(); if (t === '+') { i++; v += term(); } else if (t === '-') { i++; v -= term(); } else return v; } };
  const v = expr(); if (i < toks.length) throw 0; return v;
}

const lessonQuote = t => LANG === 'en' ? '“' + t + '”' : '«' + t + '»';
function fcardHTML(id, withLink = true) {
  const T = CTL(), f = FORMS[id], [t, fm, inp] = T.f[id];
  return `<article class="fcard" data-f="${id}"><h3>${t}</h3><p class="f">${fm}</p>
    ${withLink && f.lesson && BY[f.lesson] ? `<a class="qmeta" href="#${f.lesson}">${T.from} ${lessonQuote(BY[f.lesson].title)}</a>` : ''}
    <div class="fin">${Object.entries(f.inp).map(([k, v]) => `<label>${inp[k]}<input type="number" step="any" data-k="${k}" value="${v}"></label>`).join('')}
    ${f.part ? `<label>${T.part}<select data-p>${Object.entries(T.parts).map(([k, n]) => `<option value="${k}">${n}</option>`).join('')}</select></label>` : ''}</div>
    <div class="fout"></div></article>`;
}
function freeHTML(start = 'h*c/(500e-9)/eV') {
  const T = CTL();
  return `<div class="freecalc"><input class="fx" value="${start}" spellcheck="false" autocomplete="off" aria-label="${T.free}"><button class="btn pri fgo">${T.calc}</button></div><div class="fres" aria-live="polite"></div>`;
}
function constsHTML() {
  return `<div class="ctab">${Object.entries(CONST).map(([k, [v, u]]) => `<button class="cst" data-c="${k}"><b>${k}</b><span>${sci(v, 4)} ${lu(' ' + u).trim()}</span></button>`).join('')}</div>`;
}
/* wires formula cards, the free calculator and constant buttons inside root */
function wireCalc(root) {
  const T = CTL();
  const runF = card => {
    const id = card.dataset.f, f = FORMS[id], L = T.f[id][3], vals = {};
    card.querySelectorAll('input').forEach(i => { vals[i.dataset.k] = parseFloat(i.value); });
    const ps = card.querySelector('[data-p]'), m = ps ? CONST[ps.value][0] : CONST.me[0];
    if (Object.values(vals).some(v => !isFinite(v) || v < 0) || (vals.lam === 0) || (vals.T === 0)) { card.querySelector('.fout').innerHTML = `<p class="qmeta">—</p>`; return; }
    const r = f.run(vals, L, m);
    card.querySelector('.fout').innerHTML = `<div class="fres1">${r.out.map((o, k) => `<div><span>${L[Math.min(k, L.length - 1)]}</span><b>${lu(o)}</b></div>`).join('')}</div><p class="fsub"><b>${T.sub}:</b> ${lu(r.sub)}</p>`;
  };
  root.querySelectorAll('.fcard').forEach(card => { card.addEventListener('input', () => runF(card)); runF(card); });
  const fx = root.querySelector('.fx'), fres = root.querySelector('.fres');
  if (fx) {
    const free = () => { try { const v = evalExpr(fx.value); fres.innerHTML = `= <b>${nf(v, 5)}</b>`; } catch (e) { fres.innerHTML = `<span class="qmeta">${T.err}</span>`; } };
    root.querySelector('.fgo').onclick = free; fx.onkeydown = e => { if (e.key === 'Enter') free(); };
    root.querySelectorAll('.cst').forEach(b => b.onclick = () => { fx.value += b.dataset.c; fx.focus(); });
    free();
  }
}
function renderCalc() {
  setView('calc');
  const T = CTL();
  $('#cc').innerHTML = `<h1>${T.title}</h1><p class="lead">${T.lead}</p>
    <div class="calcgrid">${Object.keys(FORMS).map(id => fcardHTML(id)).join('')}</div>
    <h2 class="sec">${T.free}</h2><p class="qmeta">${T.freeHelp}</p>${freeHTML()}
    <h2 class="sec">${T.consts}</h2>${constsHTML()}`;
  wireCalc($('#cc'));
}
