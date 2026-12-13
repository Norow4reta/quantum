/* Дополнительные тексты интерфейса (версия 2): навигация, опыт, повторение, шпаргалки, новые симуляции. */
Object.assign(UI.ru, {
  navMap: 'Карта', navCheats: 'Шпаргалки', navReview: 'Повторение',
  revAbout: 'Вопросы из пройденных уроков возвращаются через 1, 2, 4, 8… дней. Ответил верно — интервал растёт, ошибся — вопрос вернётся скоро. Так знания переходят в долгую память.',
  teaserH: 'Секретный уровень: теория струн', teaserP: 'Отдельная большая страница о том, как физики пытаются объединить квантовую механику и гравитацию. Откроется после блока «Запутанность и Белл».',
  teaserLocked: 'Что нужно, чтобы открыть?', teaserOpen: 'Открыть теорию струн →',
  gadgetLink: 'Гаджет №8', eggs: 'Пасхалок: {n}/{m}', eggFound: 'Найдена пасхалка! +20 XP',
  sndOn: 'Включить звук', sndOff: 'Выключить звук',
  ranks: ['Стажёр лаборатории', 'Лаборант', 'Ассистент', 'Аспирант', 'Научный сотрудник', 'Доцент', 'Профессор', 'Безумный учёный'],
  levelUp: 'Новое звание!', cont: 'Продолжить', passed: 'Блок пройден!', newTag: 'NEW',
  stepOf: 'Шаг {i} из {n}', kinds: { example: 'разбор задачи', mistakes: 'типичные ошибки', summary: 'итог', deep: 'глубже' },
  task: 'Задание:', taskTodo: 'не выполнено', taskDone: 'выполнено ✓', cpTitle: 'Проверь себя, чтобы идти дальше', cpRetry: 'Не то. Подумай ещё — ответ есть в тексте выше.',
  needCp: 'Сначала ответь на вопрос', needTask: 'Сначала выполни задание',
  papersNote: 'Полные тексты статей защищены авторским правом, поэтому здесь подробный пересказ каждой работы на выбранном языке. Оригинал — по ссылке DOI; для статей с arXiv есть кнопка машинного перевода страницы.',
  deep: 'Подробный разбор', dq: 'Какой вопрос решали', dm: 'Как это сделали', dr: 'Что получилось', dw: 'Почему это важно', gtrans: 'Перевести страницу arXiv',
  review: 'Повторение', practice: 'Тренировка без расписания', revNext: 'Следующее повторение примерно через {d} дн.',
  boxesT: 'Как глубоко ты помнишь вопросы (интервал повторения):', boxL: 'через {d} дн.', cheatLocked: 'Откроется, когда пройдёшь урок',
  footer: 'Фанатский учебный проект. Ведущая — оригинальный персонаж-ассистентка, её облик и все реплики придуманы для этого сайта. Прогресс хранится только в этом браузере.'
});
Object.assign(UI.ru.w, {
  strW: 'Колебания струны', strH: 'слева открытая струна, справа замкнутая', strN: 'Номер моды n:', strE: 'Энергия (масса²) ∝ n — каждая мода выглядит как отдельная частица',
  strNote0: 'n = 1: самая лёгкая возбуждённая мода', strNoteHi: 'Чем больше узлов, тем тяжелее «частица»',
  cpW: 'Свёрнутое измерение', cpH: 'садовый шланг издалека выглядит линией', cpR: 'Радиус свёрнутого измерения R:', cpZoom: 'Отойти дальше:', cpKK: 'Массы мод Калуцы — Клейна ∝ n/R',
  cpNote: 'Чем меньше R, тем тяжелее моды и тем труднее заметить измерение',
  scW: 'Шкала размеров', scH: 'каждое деление — в 10 раз меньше', scZ: 'Масштаб (степень десяти, метры):',
  scRefs: ['человек', 'клетка', 'атом', 'ядро атома', 'предел LHC', 'планковская длина'], scNote: 'От разрешения лучших ускорителей до планковской длины — около 16 порядков. Вот почему струны так трудно проверить.',
  pwW: 'Телефоноволновка (название временное)', pwH: 'гаджет №8 лаборатории', banana: 'Положить банан', bananaOut: 'Достать банан', run: 'Запуск', stopRun: 'Стоп',
  dmailPh: 'D-mail: не больше 36 байт', send: 'Отправить D-mail', needRun: 'Сначала запусти микроволновку.', sent: 'Отправлено в прошлое: «{m}»', tooLong: 'Слишком длинно: максимум 36 байт.',
  gel: 'Банан превратился в зелёный гель. Опыт неудачный… или удачный?', worldline: 'Мировая линия сместилась', log: 'Журнал экспериментов',
  earth: 'Земля', dlW: 'Замедление времени', dlH: 'специальная теория относительности', dlV: 'Скорость корабля v/c:', dlG: 'γ =', dlYear: '1 год на корабле = {y} лет на Земле', dlNote: 'Это и есть настоящее путешествие в будущее: проверено на мюонах, атомных часах в самолётах и спутниках GPS.'
});

Object.assign(UI.en, {
  navMap: 'Map', navCheats: 'Cheat sheets', navReview: 'Review',
  revAbout: 'Questions from completed lessons come back after 1, 2, 4, 8… days. Answer right and the interval grows; get it wrong and the question returns soon. That\'s how knowledge moves into long-term memory.',
  teaserH: 'Secret level: string theory', teaserP: 'A separate long page on how physicists try to unite quantum mechanics and gravity. Unlocks after "Entanglement and Bell".',
  teaserLocked: 'What do I need to unlock it?', teaserOpen: 'Open string theory →',
  gadgetLink: 'Gadget #8', eggs: 'Easter eggs: {n}/{m}', eggFound: 'Easter egg found! +20 XP',
  sndOn: 'Turn sound on', sndOff: 'Turn sound off',
  ranks: ['Lab intern', 'Lab assistant', 'Assistant', 'PhD student', 'Researcher', 'Associate professor', 'Professor', 'Mad scientist'],
  levelUp: 'New rank!', cont: 'Continue', passed: 'Block complete!', newTag: 'NEW',
  stepOf: 'Step {i} of {n}', kinds: { example: 'worked problem', mistakes: 'common mistakes', summary: 'summary', deep: 'going deeper' },
  task: 'Task:', taskTodo: 'not done', taskDone: 'done ✓', cpTitle: 'Check yourself to move on', cpRetry: 'Not that. Think again: the answer is in the text above.',
  needCp: 'Answer the question first', needTask: 'Complete the task first',
  papersNote: 'Full texts are copyrighted, so here you get a detailed retelling of each paper in your language. The original is behind the DOI link; arXiv papers also have a machine-translation button.',
  deep: 'Detailed breakdown', dq: 'The question', dm: 'How they did it', dr: 'What they found', dw: 'Why it matters', gtrans: 'Translate the arXiv page',
  review: 'Review', practice: 'Practice without schedule', revNext: 'Next review in about {d} day(s).',
  boxesT: 'How deeply you remember the questions (review interval):', boxL: 'in {d} d', cheatLocked: 'Unlocks when you finish the lesson',
  footer: 'A fan-made study project. The guide is an original lab-assistant character: her look and all her lines were made for this site. Progress is stored only in this browser.'
});
Object.assign(UI.en.w, {
  strW: 'String vibrations', strH: 'left: open string, right: closed string', strN: 'Mode number n:', strE: 'Energy (mass²) ∝ n: each mode looks like a separate particle',
  strNote0: 'n = 1: the lightest excited mode', strNoteHi: 'More nodes, heavier "particle"',
  cpW: 'A curled-up dimension', cpH: 'a garden hose looks like a line from afar', cpR: 'Radius of the curled dimension R:', cpZoom: 'Step back:', cpKK: 'Kaluza–Klein mode masses ∝ n/R',
  cpNote: 'The smaller R, the heavier the modes and the harder the dimension is to notice',
  scW: 'Scale of sizes', scH: 'each tick is 10 times smaller', scZ: 'Scale (power of ten, metres):',
  scRefs: ['human', 'cell', 'atom', 'nucleus', 'LHC limit', 'Planck length'], scNote: 'From the resolution of the best colliders to the Planck length is about 16 orders of magnitude. That\'s why strings are so hard to test.',
  pwW: 'PhoneWave (name subject to change)', pwH: 'lab gadget #8', banana: 'Put in a banana', bananaOut: 'Take out the banana', run: 'Start', stopRun: 'Stop',
  dmailPh: 'D-mail: 36 bytes max', send: 'Send D-mail', needRun: 'Start the microwave first.', sent: 'Sent to the past: "{m}"', tooLong: 'Too long: 36 bytes max.',
  gel: 'The banana turned into green gel. A failed experiment… or a successful one?', worldline: 'The world line has shifted', log: 'Experiment log',
  earth: 'Earth', dlW: 'Time dilation', dlH: 'special relativity', dlV: 'Ship speed v/c:', dlG: 'γ =', dlYear: '1 year on the ship = {y} years on Earth', dlNote: 'This is real travel into the future: tested with muons, atomic clocks on planes and GPS satellites.'
});

Object.assign(UI.uk, {
  navMap: 'Мапа', navCheats: 'Шпаргалки', navReview: 'Повторення',
  revAbout: 'Питання з пройдених уроків повертаються через 1, 2, 4, 8… днів. Відповів правильно — інтервал зростає, помилився — питання скоро повернеться. Так знання переходять у довгу пам’ять.',
  teaserH: 'Секретний рівень: теорія струн', teaserP: 'Окрема велика сторінка про те, як фізики намагаються об’єднати квантову механіку й гравітацію. Відкриється після блоку «Заплутаність і Белл».',
  teaserLocked: 'Що потрібно, щоб відкрити?', teaserOpen: 'Відкрити теорію струн →',
  gadgetLink: 'Ґаджет №8', eggs: 'Пасхалок: {n}/{m}', eggFound: 'Знайдено пасхалку! +20 XP',
  sndOn: 'Увімкнути звук', sndOff: 'Вимкнути звук',
  ranks: ['Стажист лабораторії', 'Лаборант', 'Асистент', 'Аспірант', 'Науковий співробітник', 'Доцент', 'Професор', 'Божевільний науковець'],
  levelUp: 'Нове звання!', cont: 'Продовжити', passed: 'Блок пройдено!', newTag: 'NEW',
  stepOf: 'Крок {i} з {n}', kinds: { example: 'розбір задачі', mistakes: 'типові помилки', summary: 'підсумок', deep: 'глибше' },
  task: 'Завдання:', taskTodo: 'не виконано', taskDone: 'виконано ✓', cpTitle: 'Перевір себе, щоб іти далі', cpRetry: 'Не те. Подумай ще — відповідь є в тексті вище.',
  needCp: 'Спочатку дай відповідь на питання', needTask: 'Спочатку виконай завдання',
  papersNote: 'Повні тексти статей захищені авторським правом, тому тут докладний переказ кожної роботи обраною мовою. Оригінал — за посиланням DOI; для статей з arXiv є кнопка машинного перекладу сторінки.',
  deep: 'Докладний розбір', dq: 'Яке питання розв’язували', dm: 'Як це зробили', dr: 'Що вийшло', dw: 'Чому це важливо', gtrans: 'Перекласти сторінку arXiv',
  review: 'Повторення', practice: 'Тренування без розкладу', revNext: 'Наступне повторення приблизно через {d} дн.',
  boxesT: 'Наскільки глибоко ти пам’ятаєш питання (інтервал повторення):', boxL: 'через {d} дн.', cheatLocked: 'Відкриється, коли пройдеш урок',
  footer: 'Фанатський навчальний проєкт. Ведуча — оригінальна персонажка-асистентка, її вигляд і всі репліки придумано для цього сайту. Прогрес зберігається лише в цьому браузері.'
});
Object.assign(UI.uk.w, {
  strW: 'Коливання струни', strH: 'ліворуч відкрита струна, праворуч замкнена', strN: 'Номер моди n:', strE: 'Енергія (маса²) ∝ n — кожна мода виглядає як окрема частинка',
  strNote0: 'n = 1: найлегша збуджена мода', strNoteHi: 'Що більше вузлів, то важча «частинка»',
  cpW: 'Згорнутий вимір', cpH: 'садовий шланг здалеку схожий на лінію', cpR: 'Радіус згорнутого виміру R:', cpZoom: 'Відійти далі:', cpKK: 'Маси мод Калуци — Клейна ∝ n/R',
  cpNote: 'Що менший R, то важчі моди й то важче помітити вимір',
  scW: 'Шкала розмірів', scH: 'кожна поділка — у 10 разів менша', scZ: 'Масштаб (степінь десяти, метри):',
  scRefs: ['людина', 'клітина', 'атом', 'ядро атома', 'межа LHC', 'планківська довжина'], scNote: 'Від роздільності найкращих прискорювачів до планківської довжини — близько 16 порядків. Ось чому струни так важко перевірити.',
  pwW: 'Телефонохвильовка (назва тимчасова)', pwH: 'ґаджет №8 лабораторії', banana: 'Покласти банан', bananaOut: 'Дістати банан', run: 'Запуск', stopRun: 'Стоп',
  dmailPh: 'D-mail: не більше 36 байтів', send: 'Надіслати D-mail', needRun: 'Спочатку запусти мікрохвильовку.', sent: 'Надіслано в минуле: «{m}»', tooLong: 'Задовго: максимум 36 байтів.',
  gel: 'Банан перетворився на зелений гель. Дослід невдалий… чи вдалий?', worldline: 'Світова лінія змістилася', log: 'Журнал експериментів',
  earth: 'Земля', dlW: 'Сповільнення часу', dlH: 'спеціальна теорія відносності', dlV: 'Швидкість корабля v/c:', dlG: 'γ =', dlYear: '1 рік на кораблі = {y} років на Землі', dlNote: 'Це і є справжня подорож у майбутнє: перевірено на мюонах, атомних годинниках у літаках і супутниках GPS.'
});
