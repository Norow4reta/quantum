/* Calculator inside a lesson: on the first visit the learner picks «calculate here» or «on paper»,
   the choice can be switched from the lesson bar at any time. Loaded after calc.js. */
const LCT = {
ru: { ask: 'Как будешь считать в этом уроке?', askSub: 'Выбор можно поменять в любой момент кнопкой в шапке урока.',
  here: 'Считать здесь', hereSub: 'Сбоку откроется калькулятор с формулами урока, урок не закроется.',
  paper: 'Считать ручками на бумаге', paperSub: 'Только ты, ручка и формулы. Хорошая тренировка для головы.',
  modeHere: 'Считаю: здесь', modePaper: 'Считаю: на бумаге', fab: 'Калькулятор', title: 'Калькулятор', forms: 'Формулы этого урока',
  noForms: 'Готовых формул для этого урока нет. Пользуйся свободным калькулятором ниже.', free: 'Свободный калькулятор', close: 'Закрыть калькулятор', full: 'Полный калькулятор',
  sayHere: 'Разумно. Калькулятор справа, но формулу всё равно пойми, а не просто подставь.', sayPaper: 'Уважаю. Бумага и ручка — лучший тренажёр. Если устанешь, калькулятор включается наверху.' },
en: { ask: 'How will you calculate in this lesson?', askSub: 'You can change this any time with the button in the lesson bar.',
  here: 'Calculate here', hereSub: 'A calculator with this lesson\'s formulas opens at the side; the lesson stays open.',
  paper: 'Calculate by hand on paper', paperSub: 'Just you, a pen and the formulas. Good training for the brain.',
  modeHere: 'Calculating: here', modePaper: 'Calculating: on paper', fab: 'Calculator', title: 'Calculator', forms: 'Formulas for this lesson',
  noForms: 'There are no ready formulas for this lesson. Use the free calculator below.', free: 'Free calculator', close: 'Close calculator', full: 'Full calculator',
  sayHere: 'Sensible. The calculator is on the right, but understand the formula, don\'t just plug in numbers.', sayPaper: 'Respect. Pen and paper are the best training. If you get tired, switch the calculator on at the top.' },
uk: { ask: 'Як рахуватимеш у цьому уроці?', askSub: 'Вибір можна змінити будь-коли кнопкою в шапці уроку.',
  here: 'Рахувати тут', hereSub: 'Збоку відкриється калькулятор із формулами уроку, урок не закриється.',
  paper: 'Рахувати ручкою на папері', paperSub: 'Лише ти, ручка і формули. Добре тренування для голови.',
  modeHere: 'Рахую: тут', modePaper: 'Рахую: на папері', fab: 'Калькулятор', title: 'Калькулятор', forms: 'Формули цього уроку',
  noForms: 'Готових формул для цього уроку немає. Користуйся вільним калькулятором нижче.', free: 'Вільний калькулятор', close: 'Закрити калькулятор', full: 'Повний калькулятор',
  sayHere: 'Розумно. Калькулятор праворуч, але формулу все одно зрозумій, а не просто підстав.', sayPaper: 'Поважаю. Папір і ручка — найкращий тренажер. Якщо втомишся, калькулятор вмикається вгорі.' }
};
const LCL = () => LCT[LANG] || LCT.ru;
const ICON_CALC = '<svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true"><rect x="3.5" y="2" width="13" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="6" y="4.5" width="8" height="3" rx=".6" fill="currentColor"/><g fill="currentColor"><circle cx="7" cy="11" r="1"/><circle cx="10" cy="11" r="1"/><circle cx="13" cy="11" r="1"/><circle cx="7" cy="14.5" r="1"/><circle cx="10" cy="14.5" r="1"/><circle cx="13" cy="14.5" r="1"/></g></svg>';
const ICON_PEN = '<svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 16l1-4 8-8 3 3-8 8z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M11.5 5.5l3 3" stroke="currentColor" stroke-width="1.6"/></svg>';

(function () {
  // mode toggle in the lesson bar
  const bar = document.querySelector('.lbar .wrap');
  const tog = document.createElement('button'); tog.id = 'cmode'; tog.className = 'cmode'; tog.hidden = true; bar.appendChild(tog);
  // floating button and drawer
  const fab = document.createElement('button'); fab.id = 'calcFab'; fab.className = 'calcfab'; fab.hidden = true; document.body.appendChild(fab);
  const dr = document.createElement('aside'); dr.id = 'calcDrawer'; dr.className = 'cdrawer'; dr.setAttribute('aria-hidden', 'true'); document.body.appendChild(dr);
  tog.onclick = () => { if (!cur) return; setMode(mode() === 'here' ? 'paper' : 'here', true); };
  fab.onclick = () => dr.classList.contains('on') ? closeDrawer() : openDrawer();
})();
function mode() { if (!cur) return 'paper'; P.cmL = P.cmL || {}; return P.cmL[cur.id] || null; }
function setMode(m, talk) {
  P.cmL = P.cmL || {}; P.cmL[cur.id] = m; P.cm = m; save();
  drawMode();
  if (m === 'here') openDrawer(); else closeDrawer();
  if (talk) toast(m === 'here' ? LCL().sayHere : LCL().sayPaper, m === 'here' ? 'neutral' : 'happy', 5000);
}
function drawMode() {
  const T = LCL(), m = mode(), on = document.body.dataset.view === 'lesson' && !!cur;
  const tog = $('#cmode'), fab = $('#calcFab');
  tog.hidden = !on || !m;
  tog.innerHTML = (m === 'here' ? ICON_CALC : ICON_PEN) + `<span>${m === 'here' ? T.modeHere : T.modePaper}</span>`;
  tog.setAttribute('aria-pressed', m === 'here');
  fab.hidden = !(on && m === 'here');
  fab.innerHTML = ICON_CALC + `<span>${T.fab}</span>`;
  if (!on) closeDrawer();
}
function openDrawer() {
  if (!cur) return;
  const T = LCL(), C = CTL(), dr = $('#calcDrawer');
  const ids = Object.keys(FORMS).filter(id => FORMS[id].lesson === cur.id);
  dr.innerHTML = `<div class="cdh"><h2>${T.title}</h2><button class="back" id="cdx" aria-label="${T.close}">×</button></div>
    <div class="cdb"><h3>${T.forms}</h3>${ids.length ? ids.map(id => fcardHTML(id, false)).join('') : `<p class="qmeta">${T.noForms}</p>`}
    <h3>${T.free}</h3><p class="qmeta">${C.freeHelp}</p>${freeHTML('')}${constsHTML()}
    <a class="qmeta" href="#calc">${T.full}</a></div>`;
  wireCalc(dr);
  $('#cdx').onclick = closeDrawer;
  dr.classList.add('on'); dr.setAttribute('aria-hidden', 'false'); document.body.classList.add('calc-open');
}
function closeDrawer() { const dr = $('#calcDrawer'); dr.classList.remove('on'); dr.setAttribute('aria-hidden', 'true'); document.body.classList.remove('calc-open'); }
function askMode() {
  const T = LCL(), last = P.cm || 'paper';
  openModal(`<div class="say"><div class="av">${kurisu('neutral')}</div><div class="bub"><b class="n">${who()}</b>${T.ask}</div></div>
    <p class="qmeta">${T.askSub}</p>
    <div class="cmchoice">
      <button class="cmopt${last === 'here' ? ' last' : ''}" data-m="here">${ICON_CALC}<b>${T.here}</b><span>${T.hereSub}</span></button>
      <button class="cmopt${last === 'paper' ? ' last' : ''}" data-m="paper">${ICON_PEN}<b>${T.paper}</b><span>${T.paperSub}</span></button>
    </div>`);
  mbox.onclick = e => { const b = e.target.closest('[data-m]'); if (!b) return; SFX.click(); closeModal(); setMode(b.dataset.m, false); };
}
/* hook into lesson opening and view changes */
openLesson = (orig => function (id) {
  orig(id);
  if (document.body.dataset.view !== 'lesson' || !cur) return drawMode();
  drawMode();
  if (!mode()) askMode(); else if (mode() === 'here' && innerWidth >= 1100) openDrawer();
})(openLesson);
setView = (orig => function (v) { orig(v); if (v !== 'lesson') closeDrawer(); drawMode(); })(setView);
