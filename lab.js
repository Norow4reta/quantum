/* Lab extras: world lines changed by D-mails, time-travel theory eggs with a journal, save transfer.
   Loaded after app.js and shares its globals (P, save, U, LANG, LINES, SFX, toast, addXP, openModal...). */
const LABT = {
ru: {
  wl: 'Мировая линия', toPw: 'К микроволновке', back: 'Отправить отменяющий D-mail (вернуться на α)', shifted: 'Мировая линия сместилась: {n}.',
  perkNone: 'Особенностей нет.',
  worlds: {
    alpha: ['Альфа', 'Исходная мировая линия. Обычный день в лаборатории.'],
    beta: ['Бета', 'Здесь Нобелевский комитет каждый год вручает премию за лучшую шпаргалку. Учёба ценится выше.'],
    gamma: ['Гамма', 'В этой линии шпаргалки законно раздают на входе в лабораторию.'],
    delta: ['Дельта', 'Здесь микроволновку собрали из списанного синтезатора, и вся лаборатория звучит ниже.'],
    epsilon: ['Эпсилон', 'Кто-то с утра угостил ведущую пудингом. Она подозрительно добрая.'],
    zeta: ['Дзета', 'Экзамены здесь принимают по пятницам, и комиссия снисходительна.']
  },
  perks: { xp: 'Бонус: +10% опыта за всё.', sheets: 'Бонус: все шпаргалки открыты.', sound: 'Особенность: все звуки ниже на кварту.', mood: 'Особенность: ведущая не сердится на ошибки.', skip: 'Бонус: для теста-пропуска хватает 70% верных ответов.' },
  jTitle: 'Лабораторный журнал', jLead: 'Здесь собраны найденные пасхалки и теории путешествий во времени. Ненайденные показывают подсказку.',
  jEggs: 'Пасхалки', jTheories: 'Теории путешествий во времени', jFound: 'найдено', jHint: 'Подсказка:', jLink: 'Журнал: {n} из {m}', jMore: 'Подробнее в журнале',
  eggs: {
    elpsy: ['Пароль', 'Знаменитый пароль из аниме: набери его на клавиатуре латиницей, слитно.'],
    tuturu: ['Приветствие', 'Фирменное приветствие одной помощницы лаборатории. Набери его.'],
    christina: ['Чужое имя', 'Набери прозвище, которое ведущая терпеть не может.'],
    poke: ['Не тыкать', 'Потыкай в ведущую на главной странице.'],
    banana: ['Гель-банан', 'Положи банан в микроволновку, включи и выключи её.'],
    dmail: ['Первый D-mail', 'Отправь сообщение через микроволновку.']
  },
  th: {
    sr: ['Замедление времени в движении', 'Быстрые часы идут медленнее.', 'По специальной теории относительности часы, движущиеся со скоростью v, идут медленнее в γ = 1/√(1 − v²/c²) раз. Полетав год по своим часам на скорости 0,99c, вернёшься на Землю через семь лет. Это путешествие только в будущее, и оно проверено на мюонах и атомных часах.', 'Разгони часы на странице микроволновки почти до скорости света (0,99c).'],
    gr: ['Гравитационное замедление', 'Внизу время течёт медленнее.', 'Общая теория относительности: рядом с массивным телом часы идут медленнее. Часы на спутниках GPS спешат примерно на 45 мкс в сутки относительно земных, и это учитывают. Возле горизонта чёрной дыры эффект становится огромным: час там может равняться годам вдали.', 'Набери на клавиатуре название навигационной системы, которая без этой поправки ошибалась бы на километры.'],
    tipler: ['Цилиндр Типлера', 'Вращение закручивает время.', 'В 1974 году Типлер показал: очень длинный массивный цилиндр, вращающийся почти со скоростью света, наклоняет световые конусы, и вокруг него появляются замкнутые времениподобные кривые. Хокинг позже доказал, что цилиндр конечной длины требует экзотической материи с отрицательной энергией.', 'Раскрути логотип лаборатории: пять быстрых нажатий.'],
    wormhole: ['Кротовая нора', 'Два входа в разное время.', 'Морис, Торн и Юртсевер (1988): если один вход проходимой кротовой норы разогнать и вернуть, входы окажутся в разном времени, и нора станет машиной времени. Держать её открытой может только экзотическая материя.', 'Отправь три D-mail.'],
    kerr: ['Кольцо Керра', 'Сквозь вращающуюся дыру.', 'У вращающейся чёрной дыры (решение Керра, 1963) сингулярность имеет форму кольца. В идеальном математическом решении сквозь кольцо можно пройти в область с замкнутыми времениподобными кривыми. Но внутренний горизонт, скорее всего, неустойчив, и в реальной дыре такого прохода нет.', 'Набери фамилию новозеландского математика, решившего уравнения Эйнштейна для вращающейся чёрной дыры (4 буквы).'],
    godel: ['Вселенная Гёделя', 'Вся Вселенная вращается.', 'В 1949 году Гёдель подарил Эйнштейну на 70-летие точное решение его уравнений: вращающуюся Вселенную, в которой через каждую точку проходят замкнутые времениподобные кривые. Наблюдения показывают, что наша Вселенная практически не вращается.', 'Набери фамилию логика, подарившего Эйнштейну вращающуюся Вселенную.'],
    cstring: ['Космические струны Готта', 'Две струны — петля времени.', 'Космические струны — гипотетические тонкие и очень плотные дефекты ранней Вселенной. Готт (1991) показал: две бесконечные струны, пролетающие друг мимо друга почти со скоростью света, создают замкнутые времениподобные кривые. Позже выяснилось, что в замкнутой вселенной для этого не хватает энергии.', 'Пройди секретный урок «Теория струн».'],
    tachyon: ['Тахионы', 'Быстрее света — значит, в прошлое.', 'Гипотетическая частица быстрее света в одной системе отсчёта выглядела бы как сигнал в прошлое в другой («антителефон» Толмена). В современной теории поля тахион означает неустойчивый вакуум, а не сверхсветовую частицу, как у бозонной струны.', 'Ответь на вопрос теста правильно быстрее чем за 2,5 секунды.'],
    novikov: ['Принцип Новикова', 'Прошлое нельзя изменить.', 'Принцип самосогласованности: в мире с петлями времени возможны только непротиворечивые истории. Сообщение «не отправляй это сообщение» не придёт: что-то помешает. В квантовой модели Дойча парадокс решается смешанным состоянием.', 'Отправь D-mail, который запрещает собственную отправку.']
  },
  save: 'Сохранение', saveAuto: 'Прогресс сохраняется автоматически в этом браузере после каждого действия.', saveLast: 'Последнее сохранение: {t}.',
  saveWarn: 'Если очистить данные браузера или открыть сайт на другом устройстве, прогресс пропадёт. Чтобы этого не случилось, сохрани файл или код.',
  saveFile: 'Скачать файл сохранения', loadFile: 'Загрузить из файла', codeH: 'Код сохранения', copy: 'Скопировать код', copied: 'Скопировано',
  pasteH: 'Вставить код с другого устройства', apply: 'Загрузить код', bad: 'Это не похоже на сохранение Квантовой лаборатории.', close: 'Закрыть',
  stats: 'Опыт: {xp} · уроков пройдено: {d} · находок: {e}'
},
en: {
  wl: 'World line', toPw: 'To the microwave', back: 'Send a cancelling D-mail (return to α)', shifted: 'The world line has shifted: {n}.',
  perkNone: 'Nothing special.',
  worlds: {
    alpha: ['Alpha', 'The original world line. An ordinary day in the lab.'],
    beta: ['Beta', 'Here the Nobel committee gives an annual prize for the best cheat sheet. Studying is valued more.'],
    gamma: ['Gamma', 'In this line cheat sheets are handed out legally at the lab entrance.'],
    delta: ['Delta', 'Here the microwave was built from a scrapped synthesizer, and the whole lab sounds lower.'],
    epsilon: ['Epsilon', 'Someone treated the guide to pudding this morning. She is suspiciously kind.'],
    zeta: ['Zeta', 'Exams here are held on Fridays, and the committee is lenient.']
  },
  perks: { xp: 'Bonus: +10% XP for everything.', sheets: 'Bonus: all cheat sheets are open.', sound: 'Quirk: all sounds are a fourth lower.', mood: 'Quirk: the guide is never annoyed by mistakes.', skip: 'Bonus: a skip test needs only 70% correct answers.' },
  jTitle: 'Lab journal', jLead: 'Easter eggs and time-travel theories you have found. Undiscovered ones show a hint.',
  jEggs: 'Easter eggs', jTheories: 'Time-travel theories', jFound: 'found', jHint: 'Hint:', jLink: 'Journal: {n} of {m}', jMore: 'More in the journal',
  eggs: {
    elpsy: ['Password', 'A famous password from the anime: type it on the keyboard in Latin letters, without spaces.'],
    tuturu: ['Greeting', 'The signature greeting of a certain lab helper. Type it.'],
    christina: ['Wrong name', 'Type the nickname the guide cannot stand.'],
    poke: ['No poking', 'Poke the guide on the home page.'],
    banana: ['Gel banana', 'Put a banana in the microwave, switch it on and off.'],
    dmail: ['First D-mail', 'Send a message through the microwave.']
  },
  th: {
    sr: ['Time dilation in motion', 'Fast clocks run slow.', 'In special relativity a clock moving at speed v runs slower by γ = 1/√(1 − v²/c²). Fly for a year by your own clock at 0.99c and you return to Earth seven years later. It is travel into the future only, and it has been tested with muons and atomic clocks.', 'On the microwave page, speed the clock up to nearly light speed (0.99c).'],
    gr: ['Gravitational time dilation', 'Time runs slower lower down.', 'General relativity: near a massive body clocks run slower. GPS satellite clocks gain about 45 μs a day relative to ground clocks, and this is corrected for. Near a black hole horizon the effect becomes huge: an hour there can equal years far away.', 'Type the name of the navigation system that would be off by kilometres without this correction.'],
    tipler: ['Tipler cylinder', 'Rotation twists time.', 'In 1974 Tipler showed that a very long massive cylinder rotating near light speed tilts light cones so that closed timelike curves appear around it. Hawking later proved that a cylinder of finite length needs exotic matter with negative energy.', 'Spin the lab logo: five quick clicks.'],
    wormhole: ['Wormhole', 'Two mouths at different times.', 'Morris, Thorne and Yurtsever (1988): if one mouth of a traversable wormhole is accelerated and brought back, the mouths end up at different times and the wormhole becomes a time machine. Only exotic matter can hold it open.', 'Send three D-mails.'],
    kerr: ['Kerr ring', 'Through a rotating hole.', 'A rotating black hole (Kerr’s solution, 1963) has a ring-shaped singularity. In the ideal mathematical solution you can pass through the ring into a region with closed timelike curves. But the inner horizon is most likely unstable, so a real black hole has no such passage.', 'Type the surname of the New Zealand mathematician who solved Einstein’s equations for a rotating black hole (4 letters).'],
    godel: ['Gödel universe', 'The whole universe rotates.', 'In 1949 Gödel gave Einstein, for his 70th birthday, an exact solution of his equations: a rotating universe in which closed timelike curves pass through every point. Observations show that our universe practically does not rotate.', 'Type the surname of the logician who gave Einstein a rotating universe.'],
    cstring: ['Gott’s cosmic strings', 'Two strings make a time loop.', 'Cosmic strings are hypothetical thin, very dense defects from the early universe. Gott (1991) showed that two infinite strings passing each other at nearly light speed create closed timelike curves. Later it turned out that a closed universe does not have enough energy for this.', 'Finish the secret lesson "String theory".'],
    tachyon: ['Tachyons', 'Faster than light means into the past.', 'A hypothetical faster-than-light particle in one reference frame would look like a signal into the past in another (Tolman’s "antitelephone"). In modern field theory a tachyon signals an unstable vacuum rather than a superluminal particle, as in the bosonic string.', 'Answer a test question correctly in under 2.5 seconds.'],
    novikov: ['Novikov principle', 'The past cannot be changed.', 'The self-consistency principle: in a world with time loops only consistent histories are possible. The message "do not send this message" will never arrive: something will get in the way. In Deutsch’s quantum model the paradox is resolved by a mixed state.', 'Send a D-mail that forbids its own sending.']
  },
  save: 'Save', saveAuto: 'Progress is saved automatically in this browser after every action.', saveLast: 'Last saved: {t}.',
  saveWarn: 'If you clear browser data or open the site on another device, progress will be lost. To prevent that, save a file or a code.',
  saveFile: 'Download save file', loadFile: 'Load from file', codeH: 'Save code', copy: 'Copy code', copied: 'Copied',
  pasteH: 'Paste a code from another device', apply: 'Load code', bad: 'This does not look like a Quantum Lab save.', close: 'Close',
  stats: 'XP: {xp} · lessons done: {d} · finds: {e}'
},
uk: {
  wl: 'Світова лінія', toPw: 'До мікрохвильовки', back: 'Надіслати скасувальний D-mail (повернутися на α)', shifted: 'Світова лінія змістилася: {n}.',
  perkNone: 'Особливостей немає.',
  worlds: {
    alpha: ['Альфа', 'Початкова світова лінія. Звичайний день у лабораторії.'],
    beta: ['Бета', 'Тут Нобелівський комітет щороку вручає премію за найкращу шпаргалку. Навчання цінується вище.'],
    gamma: ['Гамма', 'У цій лінії шпаргалки законно роздають на вході до лабораторії.'],
    delta: ['Дельта', 'Тут мікрохвильовку зібрали зі списаного синтезатора, і вся лабораторія звучить нижче.'],
    epsilon: ['Епсилон', 'Хтось зранку пригостив ведучу пудингом. Вона підозріло добра.'],
    zeta: ['Дзета', 'Іспити тут приймають у п’ятницю, і комісія поблажлива.']
  },
  perks: { xp: 'Бонус: +10% досвіду за все.', sheets: 'Бонус: усі шпаргалки відкриті.', sound: 'Особливість: усі звуки нижчі на кварту.', mood: 'Особливість: ведуча не сердиться на помилки.', skip: 'Бонус: для тесту-пропуску вистачає 70% правильних відповідей.' },
  jTitle: 'Лабораторний журнал', jLead: 'Тут зібрано знайдені пасхалки й теорії подорожей у часі. Незнайдені показують підказку.',
  jEggs: 'Пасхалки', jTheories: 'Теорії подорожей у часі', jFound: 'знайдено', jHint: 'Підказка:', jLink: 'Журнал: {n} з {m}', jMore: 'Докладніше в журналі',
  eggs: {
    elpsy: ['Пароль', 'Знаменитий пароль з аніме: набери його на клавіатурі латиницею, разом.'],
    tuturu: ['Привітання', 'Фірмове привітання однієї помічниці лабораторії. Набери його.'],
    christina: ['Чуже ім’я', 'Набери прізвисько, яке ведуча терпіти не може.'],
    poke: ['Не тицяти', 'Потицяй у ведучу на головній сторінці.'],
    banana: ['Гель-банан', 'Поклади банан у мікрохвильовку, увімкни й вимкни її.'],
    dmail: ['Перший D-mail', 'Надішли повідомлення через мікрохвильовку.']
  },
  th: {
    sr: ['Сповільнення часу в русі', 'Швидкий годинник іде повільніше.', 'За спеціальною теорією відносності годинник, що рухається зі швидкістю v, іде повільніше в γ = 1/√(1 − v²/c²) разів. Політавши рік за своїм годинником на швидкості 0,99c, повернешся на Землю через сім років. Це подорож лише в майбутнє, і її перевірено на мюонах і атомних годинниках.', 'Розжени годинник на сторінці мікрохвильовки майже до швидкості світла (0,99c).'],
    gr: ['Гравітаційне сповільнення', 'Унизу час тече повільніше.', 'Загальна теорія відносності: поблизу масивного тіла годинник іде повільніше. Годинники на супутниках GPS поспішають приблизно на 45 мкс на добу відносно земних, і це враховують. Біля горизонту чорної діри ефект стає величезним: година там може дорівнювати рокам удалині.', 'Набери на клавіатурі назву навігаційної системи, яка без цієї поправки помилялася б на кілометри.'],
    tipler: ['Циліндр Тіплера', 'Обертання закручує час.', '1974 року Тіплер показав: дуже довгий масивний циліндр, що обертається майже зі швидкістю світла, нахиляє світлові конуси, і довкола нього з’являються замкнені часоподібні криві. Гокінг пізніше довів, що циліндр скінченної довжини потребує екзотичної матерії з від’ємною енергією.', 'Розкрути логотип лабораторії: п’ять швидких натискань.'],
    wormhole: ['Кротовина', 'Два входи в різний час.', 'Морріс, Торн і Юртсевер (1988): якщо один вхід прохідної кротовини розігнати й повернути, входи опиняться в різному часі, і кротовина стане машиною часу. Тримати її відкритою може лише екзотична матерія.', 'Надішли три D-mail.'],
    kerr: ['Кільце Керра', 'Крізь діру, що обертається.', 'У чорної діри, що обертається (розв’язок Керра, 1963), сингулярність має форму кільця. В ідеальному математичному розв’язку крізь кільце можна пройти в область із замкненими часоподібними кривими. Але внутрішній горизонт, найімовірніше, нестійкий, і в реальній дірі такого проходу немає.', 'Набери прізвище новозеландського математика, що розв’язав рівняння Ейнштейна для чорної діри, яка обертається (4 літери, латиницею або кирилицею).'],
    godel: ['Всесвіт Геделя', 'Увесь Всесвіт обертається.', '1949 року Гедель подарував Ейнштейнові на 70-річчя точний розв’язок його рівнянь: Всесвіт, що обертається, у якому крізь кожну точку проходять замкнені часоподібні криві. Спостереження показують, що наш Всесвіт практично не обертається.', 'Набери прізвище логіка, що подарував Ейнштейнові Всесвіт, який обертається.'],
    cstring: ['Космічні струни Готта', 'Дві струни — петля часу.', 'Космічні струни — гіпотетичні тонкі й дуже густі дефекти раннього Всесвіту. Готт (1991) показав: дві нескінченні струни, що пролітають одна повз одну майже зі швидкістю світла, створюють замкнені часоподібні криві. Пізніше з’ясувалося, що в замкненому всесвіті для цього бракує енергії.', 'Пройди секретний урок «Теорія струн».'],
    tachyon: ['Тахіони', 'Швидше за світло — отже, в минуле.', 'Гіпотетична частинка, швидша за світло в одній системі відліку, виглядала б як сигнал у минуле в іншій («антителефон» Толмена). У сучасній теорії поля тахіон означає нестійкий вакуум, а не надсвітлову частинку, як у бозонної струни.', 'Дай правильну відповідь на питання тесту швидше ніж за 2,5 секунди.'],
    novikov: ['Принцип Новікова', 'Минуле не можна змінити.', 'Принцип самоузгодженості: у світі з петлями часу можливі лише несуперечливі історії. Повідомлення «не надсилай це повідомлення» не прийде: щось завадить. У квантовій моделі Дойча парадокс розв’язується змішаним станом.', 'Надішли D-mail, який забороняє власне надсилання.']
  },
  save: 'Збереження', saveAuto: 'Прогрес зберігається автоматично в цьому браузері після кожної дії.', saveLast: 'Останнє збереження: {t}.',
  saveWarn: 'Якщо очистити дані браузера або відкрити сайт на іншому пристрої, прогрес зникне. Щоб цього не сталося, збережи файл або код.',
  saveFile: 'Завантажити файл збереження', loadFile: 'Відкрити з файлу', codeH: 'Код збереження', copy: 'Скопіювати код', copied: 'Скопійовано',
  pasteH: 'Встав код з іншого пристрою', apply: 'Завантажити код', bad: 'Це не схоже на збереження Квантової лабораторії.', close: 'Закрити',
  stats: 'Досвід: {xp} · уроків пройдено: {d} · знахідок: {e}'
}
};
const LT = () => LABT[LANG] || LABT.ru;

/* ---------- world lines ---------- */
const WORLDS = [
  { id: 'alpha', v: '0.337187', perk: null, col: '' },
  { id: 'beta', v: '1.129848', perk: 'xp', col: '#2b5ea8' },
  { id: 'gamma', v: '0.571082', perk: 'sheets', col: '#2e7d5b' },
  { id: 'delta', v: '1.382733', perk: 'sound', col: '#6b3fa0' },
  { id: 'epsilon', v: '0.456914', perk: 'mood', col: '#b0602a' },
  { id: 'zeta', v: '0.409563', perk: 'skip', col: '#1f7f91' }
];
const curWorld = () => WORLDS.find(w => w.id === P.wl) || WORLDS[0];
(function () {
  const st = document.createElement('style');
  st.textContent = WORLDS.filter(w => w.col).map(w => `body[data-world=${w.id}] header{background:${w.col}}body[data-world=${w.id}] .wlcard{border-color:${w.col}}`).join('');
  document.head.appendChild(st);
})();
function applyWorld() {
  const w = curWorld();
  document.body.dataset.world = w.id;
  WPERK = w.perk; XPMUL = w.perk === 'xp' ? 1.1 : 1; SKIPNEED = w.perk === 'skip' ? 0.7 : 0.8;
}
function worldCard(full) {
  const w = curWorld(), T = LT(), [nm, news] = T.worlds[w.id];
  return `<div class="wlcard"><div class="wlh"><span>${T.wl}</span><b class="wlv">${w.v}</b></div><h3>${nm}</h3><p>${news}</p><p class="perk">${w.perk ? T.perks[w.perk] : T.perkNone}</p>
    ${full ? (w.id !== 'alpha' ? `<button class="btn" data-wlback="1">${T.back}</button>` : '') : `<a class="btn" href="#phonewave">${T.toPw}</a>`}</div>`;
}
function hashStr(s) { let h = 2166136261; for (const ch of s) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619) >>> 0; } return h; }
/* called by the microwave widget; returns the new divergence for the nixie animation */
function dmail(msg) {
  const others = WORLDS.filter(w => w.id !== P.wl && w.id !== 'alpha');
  const w = others[hashStr(msg.toLowerCase()) % others.length];
  P.wl = w.id; P.dm = (P.dm || 0) + 1; save();
  setTimeout(() => {
    applyWorld(); drawWorldCards();
    toast(LT().shifted.replace('{n}', `<b>${LT().worlds[w.id][0]}</b> ${w.v}`) + ' ' + LT().worlds[w.id][1], 'surprised', 8000);
    if (/не\s*отправля|не\s*надсила|don.?t\s*send|do\s*not\s*send/i.test(msg)) setTimeout(() => theory('novikov'), 2500);
    else if (P.dm >= 3) setTimeout(() => theory('wormhole'), 2500);
  }, 1300);
  return w.v;
}
function drawWorldCards() {
  $$('.wlcard').forEach(c => { const full = !!c.closest('#gadget'); c.outerHTML = worldCard(full); });
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-wlback]'); if (!b) return;
  P.wl = 'alpha'; save(); SFX.warp(); applyWorld(); drawWorldCards();
  toast(LT().shifted.replace('{n}', `<b>${LT().worlds.alpha[0]}</b> ${WORLDS[0].v}`), 'neutral', 5000);
});

/* ---------- time-travel theory eggs ---------- */
const THEORIES = ['sr', 'gr', 'tipler', 'wormhole', 'kerr', 'godel', 'cstring', 'tachyon', 'novikov'];
function theory(id) {
  P.tt = P.tt || {};
  if (!THEORIES.includes(id) || P.tt[id]) return;
  P.tt[id] = 1; save(); SFX.unlock(); addXP(30); drawEggs();
  const [t, s] = LT().th[id];
  toast(`<b>${t}.</b> ${s} <a href="#journal">${LT().jMore}</a> <span class="eggf">${U.eggFound}</span>`, 'surprised', 9000);
}
drawEggs = function () {
  const e = $('#eggs'); if (!e) return;
  const n = EGGS.filter(k => P.eggs[k]).length + THEORIES.filter(k => (P.tt || {})[k]).length;
  e.textContent = LT().jLink.replace('{n}', n).replace('{m}', EGGS.length + THEORIES.length);
};
let kb2 = '';
document.addEventListener('keydown', e => {
  if (e.target.closest('input,textarea,select') || e.key.length !== 1) return;
  kb2 = (kb2 + e.key.toLowerCase()).slice(-12);
  if (/gps$|жпс$/.test(kb2)) { kb2 = ''; theory('gr'); }
  if (/kerr$|керр$/.test(kb2)) { kb2 = ''; theory('kerr'); }
  if (/g[oö]del$|goedel$|г[её]дель$|гедел$|гьодель$/.test(kb2)) { kb2 = ''; theory('godel'); }
});
let logoN = 0, logoT;
$('.brand svg').addEventListener('click', e => {
  logoN++; clearTimeout(logoT); logoT = setTimeout(() => { logoN = 0; }, 3000);
  const s = e.currentTarget; s.classList.remove('spin'); void s.getBoundingClientRect(); s.classList.add('spin');
  if (logoN >= 5) { logoN = 0; theory('tipler'); }
});

function renderJournal() {
  setView('journal');
  const T = LT(), tt = P.tt || {};
  const card = (found, title, body, hint) => `<article class="jcard ${found ? 'on' : ''}"><h3>${found ? title : '???'}</h3>${found ? `<p>${body}</p>` : `<p class="qmeta"><b>${T.jHint}</b> ${hint}</p>`}</article>`;
  const ne = EGGS.filter(k => P.eggs[k]).length, nt = THEORIES.filter(k => tt[k]).length;
  $('#jr').innerHTML = `<h1>${T.jTitle}</h1><p class="lead">${T.jLead}</p>
    <h2 class="sec">${T.jTheories} <small>${nt} / ${THEORIES.length} ${T.jFound}</small></h2>
    <div class="jgrid">${THEORIES.map(k => card(tt[k], T.th[k][0], `<i>${T.th[k][1]}</i> ${T.th[k][2]}`, T.th[k][3])).join('')}</div>
    <h2 class="sec">${T.jEggs} <small>${ne} / ${EGGS.length} ${T.jFound}</small></h2>
    <div class="jgrid">${EGGS.map(k => card(P.eggs[k], T.eggs[k][0], LINES.eggs[k], T.eggs[k][1])).join('')}</div>`;
}

/* ---------- save transfer ---------- */
const encodeSave = () => btoa(unescape(encodeURIComponent(JSON.stringify(P))));
function loadSave(obj) {
  if (!obj || typeof obj !== 'object' || typeof obj.xp !== 'number' || typeof obj.done !== 'object') { toast(LT().bad, 'annoyed', 5000); return; }
  try { localStorage.setItem(KEY, JSON.stringify(obj)); } catch (e) {}
  location.reload();
}
function saveModal() {
  const T = LT(), when = P.at ? new Date(P.at).toLocaleString(LANG === 'uk' ? 'uk-UA' : LANG === 'en' ? 'en-GB' : 'ru-RU') : '—';
  const st = T.stats.replace('{xp}', P.xp).replace('{d}', Object.keys(P.done).length).replace('{e}', EGGS.filter(k => P.eggs[k]).length + THEORIES.filter(k => (P.tt || {})[k]).length);
  openModal(`<h2>${T.save}</h2><p>${T.saveAuto} ${T.saveLast.replace('{t}', when)}</p><p class="qmeta">${st}</p><p class="note">${T.saveWarn}</p>
    <div class="row"><button class="btn pri" id="svDl">${T.saveFile}</button><label class="btn" for="svIn">${T.loadFile}</label><input type="file" id="svIn" accept=".json,application/json" hidden></div>
    <h3>${T.codeH}</h3><textarea id="svCode" readonly rows="3">${encodeSave()}</textarea><div class="row"><button class="btn" id="svCp">${T.copy}</button></div>
    <h3>${T.pasteH}</h3><textarea id="svPaste" rows="3"></textarea><div class="nav"><button class="btn" data-x="close">${T.close}</button><button class="btn pri" id="svAp">${T.apply}</button></div>`);
  $('#svDl').onclick = () => {
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(P, null, 1)], { type: 'application/json' }));
    a.download = 'quantum-lab-save-' + new Date().toISOString().slice(0, 10) + '.json'; document.body.appendChild(a); a.click(); a.remove();
  };
  $('#svIn').onchange = e => { const f = e.target.files[0]; if (!f) return; f.text().then(t => { try { loadSave(JSON.parse(t)); } catch (er) { toast(T.bad, 'annoyed', 5000); } }); };
  $('#svCp').onclick = () => { const ta = $('#svCode'); ta.select(); (navigator.clipboard ? navigator.clipboard.writeText(ta.value) : Promise.reject()).catch(() => document.execCommand('copy')).finally(() => { $('#svCp').textContent = T.copied; }); };
  $('#svAp').onclick = () => { try { loadSave(JSON.parse(decodeURIComponent(escape(atob($('#svPaste').value.trim()))))); } catch (er) { toast(T.bad, 'annoyed', 5000); } };
  mbox.querySelector('[data-x="close"]').onclick = closeModal;
}
$('#saveBtn').onclick = saveModal;
try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {}

/* runs on every route change */
function labTick() {
  applyWorld();
  if (P.done && P.done.strings) theory('cstring');
  const side = document.querySelector('#home .side');
  if (side && !side.querySelector('.wlcard') && P.dm) side.insertAdjacentHTML('beforeend', worldCard(false));
  drawWorldCards();
}
labTick(); drawEggs();
