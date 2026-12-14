/* Quanta: a currency earned together with XP, a lab shop, and one shared progression that grows
   a separate object in the sky of every world line. A D-mail "прошлое N" / "past N" / "минуле N" shows an earlier stage.
   Loaded last, after bg.js (bg.js reads skyGrowth and skyPalette at draw time). */
const QT = {
ru: {
  unit: 'кв.', units: 'квантов', card: 'Наблюдение', stage: 'Стадия {n} из {m}', next: 'До следующей стадии: {n} квантов', max: 'Объект достиг последней стадии.',
  bal: 'Кванты', shopBtn: 'Магазин лаборатории', how: 'Кванты приходят вместе с опытом: за шаги, задания, тесты и повторение, плюс бонус за каждый день занятий. Всё заработанное питает объект на небе, траты в магазине его не уменьшают. Прогресс общий для всех мировых линий, но на каждой растёт свой объект.',
  pastNow: 'Ты смотришь в прошлое: стадия {n}.', pastBack: 'Вернуться в настоящее',
  dHint: 'Подсказка: включи микроволновку («Гаджет №8» внизу страницы) и отправь D-mail с текстом «прошлое {n}». Текст «настоящее» вернёт обратно.',
  shopT: 'Магазин лаборатории', shopLead: 'Кванты можно тратить здесь. Купленное остаётся навсегда и переносится в файле сохранения.',
  have: 'У тебя: {n} квантов', buy: 'Купить за {p}', own: 'Куплено', on: 'Включено', turnOn: 'Включить', turnOff: 'Выключить', poor: 'Не хватает квантов', left: 'осталось: {n}',
  cats: { hint: 'Помощь в тестах', pal: 'Палитры неба', fit: 'Образ ведущей', fact: 'Реплики' },
  items: {
    hint3: ['Три подсказки', 'В тесте или повторении убирает один неверный вариант ответа. Одна подсказка на вопрос.'],
    pal_aurora: ['Полярное сияние', 'Зелёные и фиолетовые переливы на небе всех мировых линий.'],
    pal_sunset: ['Закат', 'Тёплые оранжевые и розовые поля.'],
    pal_deep: ['Глубокий космос', 'Тёмные синие и лиловые тона, объект виден ярче.'],
    fit_red: ['Красные очки', 'Красные линзы и красный воротник.'],
    fit_violet: ['Фиолетовый комплект', 'Сиреневые линзы и фиолетовый воротник.'],
    fit_clip: ['Заколка-кварк', 'Маленькая золотая заколка в волосах.'],
    facts: ['Факт дня', 'Каждый день ведущая рассказывает короткий факт о физике в карточке наблюдения.']
  },
  hintBtn: 'Подсказка ({n})', factT: 'Факт дня',
  daily: 'За сегодняшний визит +{n} квантов. Дней подряд: {s}.',
  bought: 'Записала в инвентарь.',
  stages: {
    alpha: ['Тихий вакуум', 'Квантовая пена', 'Первые пузыри', 'Пузырьковые вселенные', 'Раздувание', 'Мультивселенная', 'Бескрайняя мультивселенная'],
    beta: ['Звёздный остаток', 'Пылевое облако', 'Первый диск', 'Яркий аккреционный диск', 'Квазар просыпается', 'Джеты', 'Сверхмассивная дыра'],
    gamma: ['Тихая струна', 'Основной тон', 'Вторая гармоника', 'Аккорд мод', 'Замкнутые петли', 'Целый спектр', 'Струнный оркестр'],
    delta: ['Далёкая точка', 'Закручивание', 'Спираль сжимается', 'Всё стягивается', 'Предел плотности', 'На грани', 'Новый Большой взрыв'],
    epsilon: ['Замкнутая горловина', 'Щель в пространстве', 'Узкий проход', 'Горловина раскрывается', 'Видно другое небо', 'Проходимая нора', 'Широкий мост'],
    zeta: ['Далёкая пара', 'Сближение', 'Медленный танец', 'Ускорение', 'Сильные волны', 'Последние витки', 'Слияние']
  },
  up: [
    '',
    'Приборы зафиксировали первые изменения в небе. Каждую стадию я записываю в журнал наблюдений, так что ничего не потеряется.',
    'Объект заметно вырос. Если захочешь сравнить с тем, что было, включи микроволновку и отправь D-mail «прошлое 1».',
    'Третья стадия. Данные с прошлых точек мировой линии сохранились: D-mail «прошлое 2» покажет, как всё выглядело совсем недавно.',
    'Наблюдатель, который не сверяется с прошлым, упускает половину эксперимента. «Прошлое 1» покажет самое начало, «настоящее» вернёт обратно.',
    'Растёт быстрее, чем я рассчитывала. Сравни с «прошлое 3», разница впечатляет.',
    'Последняя стадия, дальше мои приборы не мерят. Любую прошлую стадию можно открыть D-mail «прошлое 1» … «прошлое 6».'
  ],
  remind: [
    'Любопытно, как выглядела эта мировая линия до твоих открытий? D-mail «прошлое 1» покажет.',
    'Данные с прошлых точек мировой линии сохранились. Отправь D-mail «прошлое {n}», если хочешь сравнить.',
    'Наблюдатель, который не смотрит на собственное прошлое, упускает половину эксперимента. Микроволновка ждёт: «прошлое {n}».',
    'Прогресс общий для всех мировых линий, но объект на каждой свой. Отправь обычный D-mail и посмотри, что выросло там.'
  ],
  pastGo: 'Смотрим в прошлое: стадия {n}, «{s}». Чтобы вернуться, отправь D-mail «настоящее» или нажми кнопку в карточке наблюдения.',
  pastNo: 'В прошлом этой линии пока только стадии 1–{n}. Будущее D-mail не показывает, его придётся заработать.',
  presentGo: 'Вернулись в настоящее.',
  facts: [
    'Фотон видимого света несёт около 2–3 эВ. Этого хватает, чтобы запустить химию зрения, но мало, чтобы повредить ДНК.',
    'Электронный микроскоп видит отдельные атомы, потому что длина волны быстрого электрона в сотни тысяч раз меньше, чем у света.',
    'Солнце светит благодаря туннелированию: без него протонам не хватило бы энергии слиться.',
    'Каждый твой вдох содержит примерно 10²² молекул, и все они подчиняются квантовой механике.',
    'Спин электрона — причина, по которой магниты на холодильнике вообще держатся.',
    'Атомные часы теряют секунду за десятки миллионов лет, и без поправок теории относительности GPS ошибался бы на километры в день.',
    'Чёрная дыра массой с Солнце имеет радиус всего около 3 км.',
    'Флеш-память в телефоне хранит данные, потому что электроны туннелируют через тонкий слой оксида.',
    'Квантовая запутанность не передаёт сигнал быстрее света: без обычного канала связи совпадения не видны.',
    'Лазер работает на вынужденном излучении, которое Эйнштейн предсказал в 1917 году, за 43 года до первого лазера.'
  ]
},
en: {
  unit: 'q', units: 'quanta', card: 'Observation', stage: 'Stage {n} of {m}', next: 'To the next stage: {n} quanta', max: 'The object has reached its last stage.',
  bal: 'Quanta', shopBtn: 'Lab shop', how: 'Quanta come together with XP: for steps, tasks, tests and review, plus a bonus for every day you study. Everything you earn feeds the object in the sky; spending in the shop does not shrink it. Progress is shared by all world lines, but each line grows its own object.',
  pastNow: 'You are looking into the past: stage {n}.', pastBack: 'Back to the present',
  dHint: 'Hint: switch on the microwave ("Gadget #8" at the bottom of the page) and send a D-mail with the text "past {n}". The text "present" brings you back.',
  shopT: 'Lab shop', shopLead: 'Spend your quanta here. What you buy stays forever and travels in the save file.',
  have: 'You have: {n} quanta', buy: 'Buy for {p}', own: 'Owned', on: 'On', turnOn: 'Turn on', turnOff: 'Turn off', poor: 'Not enough quanta', left: 'left: {n}',
  cats: { hint: 'Help in tests', pal: 'Sky palettes', fit: 'Guide\'s look', fact: 'Lines' },
  items: {
    hint3: ['Three hints', 'In a test or review, removes one wrong answer. One hint per question.'],
    pal_aurora: ['Aurora', 'Green and violet shimmer in the sky of every world line.'],
    pal_sunset: ['Sunset', 'Warm orange and pink fields.'],
    pal_deep: ['Deep space', 'Dark blue and lilac tones; the object stands out more.'],
    fit_red: ['Red goggles', 'Red lenses and a red collar.'],
    fit_violet: ['Violet set', 'Lilac lenses and a violet collar.'],
    fit_clip: ['Quark hair clip', 'A small golden clip in her hair.'],
    facts: ['Fact of the day', 'Every day the guide shares a short physics fact in the observation card.']
  },
  hintBtn: 'Hint ({n})', factT: 'Fact of the day',
  daily: 'For today\'s visit: +{n} quanta. Days in a row: {s}.',
  bought: 'Logged in the inventory.',
  stages: {
    alpha: ['Quiet vacuum', 'Quantum foam', 'First bubbles', 'Bubble universes', 'Inflation', 'Multiverse', 'Endless multiverse'],
    beta: ['Stellar remnant', 'Dust cloud', 'First disk', 'Bright accretion disk', 'A quasar wakes', 'Jets', 'Supermassive hole'],
    gamma: ['Silent string', 'Fundamental tone', 'Second harmonic', 'A chord of modes', 'Closed loops', 'Full spectrum', 'String orchestra'],
    delta: ['Distant point', 'Winding up', 'The spiral tightens', 'Everything pulls in', 'Density limit', 'On the edge', 'A new Big Bang'],
    epsilon: ['Closed throat', 'A crack in space', 'Narrow passage', 'The throat opens', 'Another sky shows', 'Traversable wormhole', 'Wide bridge'],
    zeta: ['Distant pair', 'Closing in', 'Slow dance', 'Speeding up', 'Strong waves', 'Final orbits', 'Merger']
  },
  up: [
    '',
    'The instruments caught the first changes in the sky. I log every stage in the observation journal, so nothing gets lost.',
    'The object has grown noticeably. If you want to compare with how it was, switch on the microwave and send the D-mail "past 1".',
    'Stage three. Data from earlier points of the world line survived: the D-mail "past 2" shows how it looked just recently.',
    'An observer who never checks the past misses half of the experiment. "Past 1" shows the very beginning, "present" brings you back.',
    'It is growing faster than I calculated. Compare with "past 3", the difference is striking.',
    'The last stage; my instruments do not measure beyond this. Any past stage opens with the D-mail "past 1" … "past 6".'
  ],
  remind: [
    'Curious how this world line looked before your discoveries? The D-mail "past 1" will show you.',
    'Data from earlier points of the world line survived. Send the D-mail "past {n}" if you want to compare.',
    'An observer who never looks at their own past misses half of the experiment. The microwave is waiting: "past {n}".',
    'Progress is shared by all world lines, but each has its own object. Send an ordinary D-mail and see what grew there.'
  ],
  pastGo: 'Looking into the past: stage {n}, "{s}". To come back, send the D-mail "present" or press the button in the observation card.',
  pastNo: 'This line\'s past only has stages 1–{n} so far. A D-mail does not show the future; that you have to earn.',
  presentGo: 'Back in the present.',
  facts: [
    'A photon of visible light carries about 2–3 eV: enough to start the chemistry of vision, too little to damage DNA.',
    'An electron microscope sees single atoms because a fast electron\'s wavelength is hundreds of thousands of times shorter than light\'s.',
    'The Sun shines thanks to tunnelling: without it protons would not have enough energy to fuse.',
    'Each breath you take holds about 10²² molecules, and all of them obey quantum mechanics.',
    'Electron spin is the reason fridge magnets hold at all.',
    'Atomic clocks lose a second in tens of millions of years, and without relativity corrections GPS would drift by kilometres a day.',
    'A black hole with the mass of the Sun has a radius of only about 3 km.',
    'Flash memory in your phone keeps data because electrons tunnel through a thin oxide layer.',
    'Entanglement does not send signals faster than light: without an ordinary channel the correlations are invisible.',
    'Lasers run on stimulated emission, which Einstein predicted in 1917, 43 years before the first laser.'
  ]
},
uk: {
  unit: 'кв.', units: 'квантів', card: 'Спостереження', stage: 'Стадія {n} з {m}', next: 'До наступної стадії: {n} квантів', max: 'Об\'єкт досяг останньої стадії.',
  bal: 'Кванти', shopBtn: 'Крамниця лабораторії', how: 'Кванти приходять разом із досвідом: за кроки, завдання, тести й повторення, плюс бонус за кожен день занять. Усе зароблене живить об\'єкт на небі, витрати в крамниці його не зменшують. Прогрес спільний для всіх світових ліній, але на кожній росте свій об\'єкт.',
  pastNow: 'Ти дивишся в минуле: стадія {n}.', pastBack: 'Повернутися в теперішнє',
  dHint: 'Підказка: увімкни мікрохвильовку («Гаджет №8» унизу сторінки) і надішли D-mail з текстом «минуле {n}». Текст «теперішнє» поверне назад.',
  shopT: 'Крамниця лабораторії', shopLead: 'Кванти можна витрачати тут. Куплене лишається назавжди й переноситься у файлі збереження.',
  have: 'У тебе: {n} квантів', buy: 'Купити за {p}', own: 'Куплено', on: 'Увімкнено', turnOn: 'Увімкнути', turnOff: 'Вимкнути', poor: 'Бракує квантів', left: 'лишилося: {n}',
  cats: { hint: 'Допомога в тестах', pal: 'Палітри неба', fit: 'Образ ведучої', fact: 'Репліки' },
  items: {
    hint3: ['Три підказки', 'У тесті чи повторенні прибирає один хибний варіант відповіді. Одна підказка на запитання.'],
    pal_aurora: ['Полярне сяйво', 'Зелені й фіолетові переливи на небі всіх світових ліній.'],
    pal_sunset: ['Захід сонця', 'Теплі помаранчеві й рожеві поля.'],
    pal_deep: ['Глибокий космос', 'Темні сині й бузкові тони, об\'єкт видно яскравіше.'],
    fit_red: ['Червоні окуляри', 'Червоні лінзи й червоний комір.'],
    fit_violet: ['Фіолетовий комплект', 'Бузкові лінзи й фіолетовий комір.'],
    fit_clip: ['Шпилька-кварк', 'Маленька золота шпилька у волоссі.'],
    facts: ['Факт дня', 'Щодня ведуча розповідає короткий факт про фізику в картці спостереження.']
  },
  hintBtn: 'Підказка ({n})', factT: 'Факт дня',
  daily: 'За сьогоднішній візит +{n} квантів. Днів поспіль: {s}.',
  bought: 'Записала в інвентар.',
  stages: {
    alpha: ['Тихий вакуум', 'Квантова піна', 'Перші бульбашки', 'Бульбашкові всесвіти', 'Роздування', 'Мультивсесвіт', 'Безмежний мультивсесвіт'],
    beta: ['Зоряний залишок', 'Пилова хмара', 'Перший диск', 'Яскравий акреційний диск', 'Квазар прокидається', 'Джети', 'Надмасивна діра'],
    gamma: ['Тиха струна', 'Основний тон', 'Друга гармоніка', 'Акорд мод', 'Замкнені петлі', 'Цілий спектр', 'Струнний оркестр'],
    delta: ['Далека точка', 'Закручування', 'Спіраль стискається', 'Усе стягується', 'Межа густини', 'На межі', 'Новий Великий вибух'],
    epsilon: ['Замкнена горловина', 'Щілина в просторі', 'Вузький прохід', 'Горловина розкривається', 'Видно інше небо', 'Прохідна кротовина', 'Широкий міст'],
    zeta: ['Далека пара', 'Зближення', 'Повільний танець', 'Прискорення', 'Сильні хвилі', 'Останні витки', 'Злиття']
  },
  up: [
    '',
    'Прилади зафіксували перші зміни на небі. Кожну стадію я записую в журнал спостережень, тож нічого не загубиться.',
    'Об\'єкт помітно виріс. Якщо захочеш порівняти з тим, що було, увімкни мікрохвильовку й надішли D-mail «минуле 1».',
    'Третя стадія. Дані з минулих точок світової лінії збереглися: D-mail «минуле 2» покаже, як усе виглядало зовсім нещодавно.',
    'Спостерігач, який не звіряється з минулим, пропускає половину експерименту. «Минуле 1» покаже самий початок, «теперішнє» поверне назад.',
    'Росте швидше, ніж я розраховувала. Порівняй з «минуле 3», різниця вражає.',
    'Остання стадія, далі мої прилади не міряють. Будь-яку минулу стадію можна відкрити D-mail «минуле 1» … «минуле 6».'
  ],
  remind: [
    'Цікаво, як виглядала ця світова лінія до твоїх відкриттів? D-mail «минуле 1» покаже.',
    'Дані з минулих точок світової лінії збереглися. Надішли D-mail «минуле {n}», якщо хочеш порівняти.',
    'Спостерігач, який не дивиться на власне минуле, пропускає половину експерименту. Мікрохвильовка чекає: «минуле {n}».',
    'Прогрес спільний для всіх світових ліній, але об\'єкт на кожній свій. Надішли звичайний D-mail і подивись, що виросло там.'
  ],
  pastGo: 'Дивимося в минуле: стадія {n}, «{s}». Щоб повернутися, надішли D-mail «теперішнє» або натисни кнопку в картці спостереження.',
  pastNo: 'У минулому цієї лінії поки лише стадії 1–{n}. Майбутнього D-mail не показує, його доведеться заробити.',
  presentGo: 'Повернулися в теперішнє.',
  facts: [
    'Фотон видимого світла несе близько 2–3 еВ: досить, щоб запустити хімію зору, але замало, щоб пошкодити ДНК.',
    'Електронний мікроскоп бачить окремі атоми, бо довжина хвилі швидкого електрона в сотні тисяч разів менша, ніж у світла.',
    'Сонце світить завдяки тунелюванню: без нього протонам забракло б енергії злитися.',
    'Кожен твій вдих містить приблизно 10²² молекул, і всі вони підкоряються квантовій механіці.',
    'Спін електрона — причина, чому магніти на холодильнику взагалі тримаються.',
    'Атомний годинник втрачає секунду за десятки мільйонів років, а без поправок теорії відносності GPS помилявся б на кілометри за день.',
    'Чорна діра з масою Сонця має радіус лише близько 3 км.',
    'Флеш-пам\'ять у телефоні зберігає дані, бо електрони тунелюють крізь тонкий шар оксиду.',
    'Заплутаність не передає сигнал швидше за світло: без звичайного каналу зв\'язку збіги не видно.',
    'Лазер працює на вимушеному випромінюванні, яке Ейнштейн передбачив 1917 року, за 43 роки до першого лазера.'
  ]
}
};
const QL = () => QT[LANG] || QT.ru;

/* ---------- state ---------- */
const QSTAGE = [0, 40, 120, 250, 420, 650, 950];
const QMAX = QSTAGE.length - 1;
function qInit() {
  if (P.qe == null) { P.qe = P.xp || 0; P.q = P.xp || 0; P.qst = qStageOf(P.qe); }
  P.own = P.own || {}; if (P.hint == null) P.hint = 0;
}
function qStageOf(e) { let s = 0; QSTAGE.forEach((v, i) => { if (e >= v) s = i; }); return s; }
function qGrowth() { const s = qStageOf(P.qe || 0); if (s >= QMAX) return 1; return (s + (P.qe - QSTAGE[s]) / (QSTAGE[s + 1] - QSTAGE[s])) / QMAX; }
/* read by bg.js */
function skyGrowth() { return P.past != null ? P.past / QMAX : qGrowth(); }
const PALS = { pal_aurora: ['80,220,160', '60,120,220', '170,90,220'], pal_sunset: ['240,130,90', '200,70,110', '250,190,110'], pal_deep: ['30,40,110', '80,40,140', '20,90,130'] };
function skyPalette() { return P.skin && PALS[P.skin] || null; }
const today = () => { const d = new Date(); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); };
const dayNum = n => { const y = n / 10000 | 0, m = (n / 100 | 0) % 100, d = n % 100; return Math.round(new Date(y, m - 1, d) / 864e5); };

/* ---------- earning ---------- */
function qEarn(n, quiet) {
  qInit();
  const before = qStageOf(P.qe);
  P.q += n; P.qe += n; save();
  const after = qStageOf(P.qe);
  drawXP(); qCard();
  if (after > before && after > (P.qst || 0)) { P.qst = after; save(); setTimeout(() => qStageUp(after), quiet ? 400 : 2600); }
}
function qStageUp(s) {
  const T = QL(), w = curWorld().id, nm = T.stages[w][s];
  toast(`<b>${T.stage.replace('{n}', s + 1).replace('{m}', QMAX + 1)}: ${nm}.</b> ${T.up[s] || ''}`, 'surprised', 11000);
}
addXP = (orig => function (n, at) {
  orig.apply(this, arguments);
  qDaily(); qEarn(Math.max(0, Math.round(n)));
})(addXP);
function qDaily() {
  qInit();
  const d = today(); if (P.qd === d) return;
  const gap = P.qd ? dayNum(d) - dayNum(P.qd) : 0;
  P.qs = gap === 1 ? (P.qs || 1) + 1 : 1; P.qd = d;
  const bonus = 10 + 5 * Math.min(P.qs - 1, 4);
  save(); qEarn(bonus, true);
  setTimeout(() => toast(QL().daily.replace('{n}', bonus).replace('{s}', P.qs), 'happy', 6000), 1800);
}
drawXP = (orig => function () { orig.apply(this, arguments); qInit(); const x = $('#xpn'); if (x) x.textContent += ' · ' + P.q + ' ' + QL().unit; })(drawXP);

/* ---------- observation card on the home page ---------- */
function qCardHTML() {
  qInit();
  const T = QL(), w = curWorld().id, s = qStageOf(P.qe), shown = P.past != null ? P.past : s;
  const frac = s >= QMAX ? 1 : (P.qe - QSTAGE[s]) / (QSTAGE[s + 1] - QSTAGE[s]);
  const past = P.past != null ? `<div class="qpast"><b>${T.pastNow.replace('{n}', P.past + 1)}</b> <button class="btn" data-qnow="1">${T.pastBack}</button></div>` : '';
  const hintN = Math.max(1, s);
  const fact = P.own.facts ? `<p class="qfact"><b>${T.factT}:</b> ${T.facts[dayNum(today()) % T.facts.length]}</p>` : '';
  return `<div class="qcard"><div class="qh"><span>${T.card}</span><b>${T.stage.replace('{n}', shown + 1).replace('{m}', QMAX + 1)}</b></div>
    <h3>${T.stages[w][shown]}</h3>${past}
    <div class="qbar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(frac * 100)}"><i style="width:${(frac * 100).toFixed(1)}%"></i></div>
    <p class="qmeta">${s >= QMAX ? T.max : T.next.replace('{n}', QSTAGE[s + 1] - P.qe)}</p>
    <div class="qrow"><span>${T.bal}: <b>${P.q}</b></span><a class="btn" href="#shop">${T.shopBtn}</a></div>
    ${s >= 1 ? `<p class="qhint">${T.dHint.replace('{n}', hintN)}</p>` : ''}${fact}
    <details class="qhow"><summary>?</summary><p>${T.how}</p></details></div>`;
}
function qCard() {
  const side = document.querySelector('#home .side'); if (!side) return;
  const old = side.querySelector('.qcard');
  if (old) old.outerHTML = qCardHTML(); else side.querySelector('.stats').insertAdjacentHTML('afterend', qCardHTML());
}
document.addEventListener('click', e => {
  if (e.target.closest('[data-qnow]')) { P.past = null; save(); qCard(); toast(QL().presentGo, 'neutral', 3000); }
});

/* ---------- D-mail into the past ---------- */
dmail = (orig => function (msg) {
  const T = QL(), m = msg.trim().toLowerCase();
  const past = m.match(/^(?:прошлое|минуле|past)\s*(\d+)/), now = /^(?:настоящее|теперішнє|теперiшнє|present|now)\b/.test(m);
  if (!past && !now) return orig.apply(this, arguments);
  qInit();
  const s = qStageOf(P.qe), w = curWorld();
  setTimeout(() => {
    if (now) { P.past = null; save(); qCard(); toast(T.presentGo, 'neutral', 4000); return; }
    const n = +past[1];
    if (n < 1 || n > s) { toast(T.pastNo.replace('{n}', s), 'annoyed', 7000); return; }
    P.past = n - 1; P.pv = (P.pv || 0) + 1; save(); qCard();
    document.body.classList.remove('wlshift'); void document.body.offsetWidth; document.body.classList.add('wlshift'); setTimeout(() => document.body.classList.remove('wlshift'), 1300);
    toast(T.pastGo.replace('{n}', n).replace('{s}', T.stages[w.id][n - 1]), 'smug', 9000);
  }, 1300);
  // the past of the same line sits a little below its divergence
  return now ? w.v : (Math.max(0, parseFloat(w.v) - .000001 * (s - (+past[1] || 0) + 1))).toFixed(6);
})(dmail);

/* ---------- reminders from the guide, at most once a day, from stage 2 on ---------- */
function qRemind() {
  qInit();
  const s = qStageOf(P.qe), d = today();
  if (s < 2 || P.qr === d || P.past != null) return;
  P.qr = d; save();
  const L = QL().remind, line = L[(dayNum(d) + (P.pv || 0)) % L.length].replace('{n}', Math.max(1, s - 1));
  setTimeout(() => { if (document.body.dataset.view === 'home') toast(line, 'neutral', 10000); }, 5000);
}

/* ---------- guide's outfit ---------- */
kurisu = (orig => function () {
  let s = orig.apply(this, arguments);
  if (P.fit === 'fit_red') s = s.replace(/#9fe3ff/g, '#ffb0a3').replace(/#2f8f83/g, '#a8342a');
  else if (P.fit === 'fit_violet') s = s.replace(/#9fe3ff/g, '#dcc8ff').replace(/#2f8f83/g, '#6b3fa0');
  if (P.clip) s = s.replace('</svg>', '<g transform="translate(132 76) rotate(-28)"><rect x="-12" y="-3" width="22" height="6" rx="3" fill="#d39a2c"/><circle cx="12" cy="0" r="6" fill="#f2c14e"/><circle cx="12" cy="0" r="2.2" fill="#fff6d8"/></g></svg>');
  return s;
})(kurisu);

/* ---------- shop ---------- */
const SHOP = [
  { id: 'hint3', cat: 'hint', p: 40, use: 1 },
  { id: 'pal_aurora', cat: 'pal', p: 120 }, { id: 'pal_sunset', cat: 'pal', p: 120 }, { id: 'pal_deep', cat: 'pal', p: 120 },
  { id: 'fit_red', cat: 'fit', p: 100 }, { id: 'fit_violet', cat: 'fit', p: 100 }, { id: 'fit_clip', cat: 'fit', p: 80 },
  { id: 'facts', cat: 'fact', p: 80 }
];
const qOn = it => it.cat === 'pal' ? P.skin === it.id : it.id === 'fit_clip' ? !!P.clip : it.cat === 'fit' ? P.fit === it.id : !!P.own[it.id];
function qSwatch(it) {
  if (it.cat === 'pal') return `<div class="qsw">${PALS[it.id].map(c => `<i style="background:rgb(${c})"></i>`).join('')}</div>`;
  if (it.cat === 'fit') { const sv = P.fit, sc = P.clip; if (it.id === 'fit_clip') P.clip = 1; else P.fit = it.id; const a = kurisu('happy'); P.fit = sv; P.clip = sc; return `<div class="qav">${a}</div>`; }
  return '';
}
function renderShop() {
  qInit(); setView('shop');
  const T = QL(), cats = ['hint', 'pal', 'fit', 'fact'];
  $('#sh').innerHTML = `<h1>${T.shopT}</h1><p class="lead">${T.shopLead}</p><p class="qhave">${T.have.replace('{n}', `<b>${P.q}</b>`)}</p>` + cats.map(c => `<h2 class="sec">${T.cats[c]}</h2><div class="shopgrid">${SHOP.filter(i => i.cat === c).map(it => {
    const [nm, ds] = T.items[it.id], own = !it.use && P.own[it.id];
    let act;
    if (it.use) act = `<button class="btn pri" data-buy="${it.id}" ${P.q < it.p ? 'disabled' : ''}>${P.q < it.p ? T.poor : T.buy.replace('{p}', it.p + ' ' + T.unit)}</button><span class="qmeta">${T.left.replace('{n}', P.hint)}</span>`;
    else if (!own) act = `<button class="btn pri" data-buy="${it.id}" ${P.q < it.p ? 'disabled' : ''}>${P.q < it.p ? T.poor + ' (' + it.p + ')' : T.buy.replace('{p}', it.p + ' ' + T.unit)}</button>`;
    else if (it.id === 'facts') act = `<span class="qown">${T.own}</span>`;
    else act = `<button class="btn${qOn(it) ? ' pri' : ''}" data-tog="${it.id}">${qOn(it) ? T.turnOff : T.turnOn}</button>${qOn(it) ? `<span class="qown">${T.on}</span>` : ''}`;
    return `<article class="shopit${own ? ' owned' : ''}">${qSwatch(it)}<h3>${nm}</h3><p>${ds}</p><div class="qact">${act}</div></article>`;
  }).join('')}</div>`).join('');
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-buy],[data-tog]'); if (!b || !b.closest('#sh')) return;
  const it = SHOP.find(i => i.id === (b.dataset.buy || b.dataset.tog));
  if (b.dataset.buy) {
    if (P.q < it.p) return;
    P.q -= it.p; if (it.use) P.hint += 3; else P.own[it.id] = 1;
    if (it.cat === 'pal') P.skin = it.id; if (it.id === 'fit_clip') P.clip = 1; else if (it.cat === 'fit') P.fit = it.id;
    SFX.unlock(); toast(QL().bought, 'happy', 3000);
  } else {
    if (it.cat === 'pal') P.skin = P.skin === it.id ? null : it.id;
    else if (it.id === 'fit_clip') P.clip = P.clip ? 0 : 1;
    else if (it.cat === 'fit') P.fit = P.fit === it.id ? null : it.id;
    SFX.click();
  }
  save(); drawXP(); renderShop();
  const av = $('#heroAv'); if (av) av.innerHTML = kurisu('smug');
});
(function () {
  const m = document.createElement('main'); m.id = 'shop'; m.className = 'view'; m.innerHTML = '<div class="wrap page" id="sh"></div>';
  $('#calc').after(m);
  const st = document.createElement('style'); st.textContent = 'body[data-view=shop] #shop{display:block}'; document.head.appendChild(st);
  const fl = document.querySelector('footer .fl');
  if (fl) { const a = document.createElement('a'); a.href = '#shop'; a.id = 'shopLink'; fl.prepend(a); }
})();
function qLabels() { const a = $('#shopLink'); if (a) a.textContent = QL().shopT; }

/* ---------- hints in tests ---------- */
runQuiz = (orig => function (root, qs) { root._qs = qs; return orig.apply(this, arguments); })(runQuiz);
const qTxt = h => { const d = document.createElement('div'); d.innerHTML = h; return d.textContent.trim(); };
function qHintScan() {
  if (!P.hint) return;
  $$('.q .opts').forEach(o => {
    const qd = o.closest('.q'); if (qd.querySelector('.hintb') || o.querySelector('.opt:disabled')) return;
    let r = qd; while (r && !r._qs) r = r.parentElement; if (!r) return;
    const h = qd.querySelector('h3'), q = r._qs.find(x => qTxt(x.q) === h.textContent.trim()); if (!q) return;
    const b = document.createElement('button'); b.className = 'btn hintb'; b.textContent = QL().hintBtn.replace('{n}', P.hint);
    b.onclick = () => {
      if (!P.hint) return;
      const wrong = [...o.querySelectorAll('.opt:not(:disabled)')].filter(x => +x.dataset.k !== q.c);
      if (!wrong.length) return;
      const x = wrong[Math.random() * wrong.length | 0]; x.disabled = true; x.classList.add('gone');
      P.hint--; save(); b.remove(); SFX.click();
    };
    o.after(b);
    o.addEventListener('click', () => b.remove(), { once: true });
  });
}
new MutationObserver(() => { clearTimeout(qHintScan._t); qHintScan._t = setTimeout(qHintScan, 30); }).observe(document.body, { childList: true, subtree: true });

/* ---------- routing ---------- */
function qRoute() {
  qLabels();
  if (location.hash === '#shop') { closeModal(); renderShop(); window.scrollTo(0, 0); return; }
  if (document.body.dataset.view === 'home') { qCard(); qRemind(); }
}
window.addEventListener('hashchange', qRoute);
$('#lang').addEventListener('change', () => setTimeout(() => { drawXP(); qRoute(); }, 0));
qInit(); drawXP(); qRoute();
