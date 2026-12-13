/* Секретный уровень: теория струн. Открывается после «Запутанность и Белл».
   Русский — базовый, переводы ниже в TR.en / TR.uk. */
COURSE.push({
  id: 'strings', glyph: '∿', x: 36, row: 9, req: ['entanglement'], special: true,
  title: 'Теория струн', sub: 'Секретный уровень: квантовая гравитация',
  steps: [
    { m: 'surprised', k: 'Итак, ты добрался сюда. Я впечатлена. Теперь честно: дальше начинается физика, которая ещё не закончена. Здесь нет готовых ответов. Только лучшие попытки.',
      h: `<p>У современной физики две великие теории. <b>Квантовая механика</b> (точнее, квантовая теория поля) описывает частицы и три взаимодействия: электромагнитное, слабое и сильное. <b>Общая теория относительности</b> Эйнштейна описывает гравитацию как искривление пространства-времени.</p>
      <p>Каждая подтверждена с огромной точностью. Но вместе они не работают. Если квантовать гравитацию теми же методами, что и остальные силы, вычисления дают бесконечности, которые нельзя убрать (теория «неперенормируема»).</p>
      <p>Обычно это неважно: гравитация между частицами ничтожна. Но в центре чёрной дыры или в первые мгновения Большого взрыва важны обе теории сразу. Нужна <b>квантовая гравитация</b>. Теория струн — самый развитый кандидат.</p>`,
      cp: { q: 'Почему нельзя просто «проквантовать» гравитацию, как электромагнетизм?', a: ['Получаются бесконечности, которые нельзя убрать перенормировкой', 'Гравитация слишком сильная', 'У гравитации нет поля', 'Эйнштейн это запретил'], c: 0, why: 'Квантовая общая теория относительности неперенормируема: на высоких энергиях предсказательная сила теряется.' } },
    { m: 'neutral', k: 'Прежде чем лезть в струны, посмотри на масштабы. Это объясняет, почему всё так сложно.',
      h: `<p>Чтобы по-настоящему понимать теорию струн, нужны: специальная теория относительности, квантовая теория поля, общая теория относительности, теория групп и дифференциальная геометрия. Это годы учёбы. Здесь — карта идей, чтобы знать, куда идти.</p>
      <p>Квантовая гравитация становится важной на <b>планковском масштабе</b>, где эффекты ħ, G и c одинаково существенны. Посмотри, как далеко это от всего, что мы умеем измерять.</p>`,
      w: 'scales', task: { g: 'planck', t: 'Прокрути шкалу до планковской длины (10⁻³³ м и меньше).' } },
    { m: 'smug', k: 'Посчитаем, откуда берётся планковская длина. Это размерный анализ — любимый трюк физиков.',
      h: `<p>Из трёх фундаментальных постоянных ħ, G и c можно составить единственную комбинацию с размерностью длины:</p>
      <p class="f">ℓ<sub>P</sub> = √(ħG / c³) ≈ 1,6·10⁻³⁵ м, &nbsp; E<sub>P</sub> = √(ħc⁵ / G) ≈ 1,2·10¹⁹ ГэВ</p>
      <p>Большой адронный коллайдер сталкивает протоны с энергией около 10⁴ ГэВ — в 10¹⁵ раз меньше. Поэтому прямо «увидеть» струны на ускорителе почти наверняка невозможно, и проверки ищут косвенные.</p>`,
      cp: { q: 'Какие постоянные входят в планковскую длину?', a: ['ħ, G и c', 'Только G', 'e, mₑ и c', 'h и k'], c: 0, why: 'Квантовая механика (ħ), гравитация (G) и теория относительности (c) — все три сразу.' } },
    { m: 'happy', k: 'А теперь главная идея. Простая до неприличия: частица — это не точка, а крошечная вибрирующая струна.',
      h: `<p>В теории струн фундаментальный объект — одномерная <b>струна</b> длиной порядка ℓ<sub>s</sub> (обычно близко к планковской). Струна может быть <b>открытой</b> (с концами) или <b>замкнутой</b> (петлёй).</p>
      <p>Как струна гитары звучит разными нотами, так квантовая струна колеблется в разных модах. И каждая мода с расстояния выглядит как отдельная частица со своей массой и спином. Электрон, фотон, кварк — разные «ноты» одной струны.</p>
      <p class="f">M² ∝ N / α′, &nbsp; α′ — квадрат длины струны</p>`,
      w: 'string', task: { g: 'modes', t: 'Подними номер моды до 5 и выше. Посмотри, как растёт энергия.' } },
    { m: 'surprised', k: 'И вот где начинается магия. Гравитацию никто туда не вставлял. Она появилась сама.',
      h: `<p>История необычная. В 1968 году Венециано угадал формулу для рассеяния адронов. Вскоре Намбу, Нильсен и Сасскинд поняли, что она описывает колеблющиеся струны. Как теория сильного взаимодействия струны проиграли квантовой хромодинамике.</p>
      <p>Но у замкнутых струн всегда была лишняя частица: безмассовая, со спином 2. В 1974 году Шерк и Шварц (и независимо Ёнэя) поняли, что это не баг, а <b>гравитон</b> — квант гравитации. Его взаимодействия на низких энергиях воспроизводят общую теорию относительности.</p>
      <p>Открытые струны дают безмассовые частицы со спином 1 — как фотон и глюоны. Так в одной конструкции оказываются и гравитация, и калибровочные силы.</p>`,
      cp: { q: 'Почему теория струн неизбежно содержит гравитацию?', a: ['В спектре замкнутой струны всегда есть безмассовая частица со спином 2 — гравитон', 'Её добавили вручную', 'Струны очень тяжёлые', 'Из-за принципа неопределённости'], c: 0, why: 'Гравитон возникает автоматически — это одно из главных достоинств теории.' } },
    { m: 'neutral', k: 'Цена этого чуда — дополнительные измерения. Не пугайся: они могут быть очень маленькими.',
      h: `<p>Квантовая струна согласована (сохраняет симметрию теории относительности и не имеет аномалий) только в определённом числе измерений: <b>26</b> для бозонной струны и <b>10</b> для суперструны.</p>
      <p>Мы видим 4 (три пространства + время). Остальные 6 могут быть <b>свёрнуты</b> в крошечное пространство — как садовый шланг издалека выглядит линией, хотя у него есть окружность. Эта идея старше струн: Калуца (1921) и Клейн (1926) свернули пятое измерение и получили из гравитации электромагнетизм.</p>
      <p>В суперструнах шесть измерений обычно сворачивают в многообразия Калаби — Яу. Форма этого пространства определяет, какие частицы и силы мы увидим в 4D.</p>`,
      w: 'compact', task: { g: 'tiny', t: 'Уменьши радиус измерения ниже 0,15 и отойди как можно дальше — убедись, что шланг превратился в линию.' } },
    { m: 'smug', k: 'Чтобы в теории появились электроны и кварки (фермионы), понадобилась суперсимметрия. И пять разных теорий. Да, пять.',
      h: `<p>Бозонная струна содержит только бозоны и нестабильный тахион. Добавив <b>суперсимметрию</b> — симметрию между бозонами и фермионами — получили <b>суперструны</b> в 10 измерениях без тахиона.</p>
      <p>Таких непротиворечивых теорий нашлось пять: тип I, тип IIA, тип IIB и две гетеротические (с группами SO(32) и E₈×E₈).</p>
      <p>В 1984 году Грин и Шварц показали, что в теории с группой SO(32) опасные квантовые аномалии сокращаются. Это вызвало взрыв интереса — <b>первую суперструнную революцию</b>.</p>`,
      cp: { q: 'Зачем в теории струн нужна суперсимметрия?', a: ['Чтобы описать фермионы и избавиться от тахиона', 'Чтобы струны стали толще', 'Чтобы убрать гравитацию', 'Чтобы было 26 измерений'], c: 0, why: 'Суперструны содержат фермионы и не имеют нестабильного тахиона.' } },
    { m: 'surprised', k: 'Пять теорий — это неловко для «теории всего». В 1995-м выяснилось, что это одна теория, увиденная с пяти сторон.',
      h: `<p><b>Дуальности</b> — точные соответствия между, казалось бы, разными теориями:</p>
      <ul><li><b>T-дуальность</b>: струна на окружности радиуса R неотличима от струны на окружности радиуса ℓ<sub>s</sub>²/R. Похоже, расстояния меньше длины струны физически не имеют смысла.</li>
      <li><b>S-дуальность</b>: теория с сильным взаимодействием эквивалентна другой теории со слабым.</li></ul>
      <p>Виттен в 1995 году показал, что все пять теорий связаны дуальностями, а при сильной связи теория IIA становится 11-мерной. Общую конструкцию назвали <b>М-теорией</b>. Полчинский в том же году показал, что важную роль играют <b>D-браны</b> — многомерные объекты, на которых могут заканчиваться открытые струны. Это <b>вторая суперструнная революция</b>.</p>`,
      cp: { q: 'Что утверждает T-дуальность?', a: ['Радиусы R и ℓₛ²/R физически эквивалентны', 'Все теории одинаковы при любой энергии', 'Время двумерно', 'Струна может быть только замкнутой'], c: 0, why: 'Отсюда идея минимальной длины порядка длины струны.' } },
    { m: 'happy', k: 'А теперь моё любимое. Чёрные дыры. Тут теория струн добилась настоящего количественного успеха.',
      h: `<p>Бекенштейн и Хокинг показали, что у чёрной дыры есть энтропия, пропорциональная <i>площади</i> горизонта, а не объёму:</p>
      <p class="f">S = k<sub>B</sub> · A / (4ℓ<sub>P</sub>²)</p>
      <p>Энтропия — это логарифм числа микросостояний. Но каких? В 1996 году Строминджер и Вафа построили определённый класс чёрных дыр из D-бран и струн, <b>сосчитали</b> микросостояния и получили ровно A/4.</p>
      <p>В 1997 году Малдасена предложил <b>соответствие AdS/CFT</b>: квантовая гравитация в пятимерном антидеситтеровском пространстве эквивалентна обычной квантовой теории поля без гравитации на его четырёхмерной границе. Это реализация <b>голографического принципа</b>. Соответствие применяют для изучения кварк-глюонной плазмы и сильно связанных систем в физике твёрдого тела.</p>`,
      cp: { q: 'Энтропия чёрной дыры пропорциональна…', a: ['Площади горизонта', 'Объёму', 'Массе в кубе', 'Температуре'], c: 0, why: 'S = A/4 в планковских единицах — намёк на голографию.' } },
    { m: 'annoyed', k: 'Теперь честно. Это важно. Наука — это то, что проверяется. А с проверками у теории струн большие проблемы.',
      h: `<ul><li><b>Нет прямого экспериментального подтверждения.</b> Энергии струн недоступны ускорителям.</li>
      <li><b>Суперсимметрия</b> на Большом адронном коллайдере пока не найдена на доступных энергиях.</li>
      <li><b>Ландшафт</b>: число способов свернуть дополнительные измерения огромно (встречаются оценки 10⁵⁰⁰). Трудно получить однозначное предсказание для нашего мира.</li>
      <li><b>Альтернативы</b>: петлевая квантовая гравитация, асимптотическая безопасность, причинные динамические триангуляции и другие подходы.</li></ul>
      <p>При этом теория струн дала физике и математике много инструментов: AdS/CFT, связи с теорией узлов и геометрией, новые методы расчёта амплитуд рассеяния. Оценивать её стоит трезво: самый развитый кандидат, но не доказанная теория.</p>`,
      cp: { q: 'Какое утверждение о теории струн верно на сегодня?', a: ['Это развитый кандидат в квантовую гравитацию без прямого экспериментального подтверждения', 'Она доказана на Большом адронном коллайдере', 'Она опровергнута', 'Она не содержит гравитации'], c: 0, why: 'Честная оценка: перспективна, но не подтверждена.' } },
    { kind: 'summary', m: 'smug', k: 'Подведём итог. А потом — тест. Не думай, что секретный уровень без экзамена.',
      h: `<ul><li>Квантовая механика и общая теория относительности несовместимы на планковском масштабе ~10⁻³⁵ м.</li>
      <li>Струны: частицы — моды колебаний; замкнутые струны автоматически дают гравитон.</li>
      <li>Согласованность требует 10 измерений (суперструна); лишние свёрнуты.</li>
      <li>Пять суперструнных теорий объединены дуальностями в М-теорию (11D).</li>
      <li>Успехи: счёт энтропии чёрных дыр, голография AdS/CFT.</li>
      <li>Проблемы: нет прямых проверок, ландшафт вакуумов.</li></ul>
      <p>Что читать дальше: Б. Цвибах «Начальный курс теории струн» — самый мягкий вход для студентов; Дж. Полчинский «Теория струн» — классический учебник.</p>` }
  ],
  quiz: [
    { q: 'Планковская длина примерно равна…', a: ['1,6·10⁻³⁵ м', '10⁻¹⁵ м', '10⁻¹⁰ м', '1,6·10⁻¹⁹ м'], c: 0, why: 'ℓ<sub>P</sub> = √(ħG/c³).' },
    { q: 'Что в теории струн соответствует разным частицам?', a: ['Разные моды колебаний струны', 'Разные струны из разных материалов', 'Разные размеры точек', 'Разные измерения'], c: 0, why: 'Как ноты одной струны.' },
    { q: 'Сколько измерений у пространства-времени суперструны?', a: ['10', '4', '26', '11'], c: 0, why: '26 — у бозонной струны, 11 — у М-теории.' },
    { q: 'Какая частица в спектре замкнутой струны отвечает за гравитацию?', a: ['Безмассовая со спином 2 — гравитон', 'Фотон', 'Тахион', 'Электрон'], c: 0, why: 'Шерк и Шварц, 1974.' },
    { q: 'Что открыли Грин и Шварц в 1984 году?', a: ['Сокращение аномалий в суперструнной теории с группой SO(32)', 'Гравитон в эксперименте', 'М-теорию', 'Многообразия Калаби — Яу'], c: 0, why: 'Это запустило первую суперструнную революцию.' },
    { q: 'Что такое D-брана?', a: ['Объект, на котором могут заканчиваться открытые струны', 'Тип чёрной дыры', 'Детектор частиц', 'Пятое измерение'], c: 0, why: 'Полчинский, 1995.' },
    { q: 'Что утверждает соответствие AdS/CFT?', a: ['Гравитация в AdS эквивалентна квантовой теории поля без гравитации на границе', 'Струны видны в телескоп', 'Есть 26 измерений', 'Гравитации не существует'], c: 0, why: 'Голографический принцип в точной форме.' },
    { q: 'Главная проблема теории струн сегодня:', a: ['Нет прямой экспериментальной проверки', 'Она противоречит квантовой механике', 'В ней нет гравитации', 'Она слишком простая'], c: 0, why: 'Планковские энергии недоступны.' }
  ],
  cheat: [
    ['Проблема', 'квантовая ОТО неперенормируема; нужна квантовая гравитация'],
    ['Планковский масштаб', 'ℓ<sub>P</sub> = √(ħG/c³) ≈ 1,6·10⁻³⁵ м, E<sub>P</sub> ≈ 1,2·10¹⁹ ГэВ'],
    ['Идея', 'частицы = моды колебаний струны, M² ∝ N/α′'],
    ['Гравитон', 'безмассовая мода замкнутой струны со спином 2'],
    ['Измерения', 'бозонная струна 26, суперструна 10, М-теория 11'],
    ['Пять теорий', 'I, IIA, IIB, гетеротические SO(32) и E₈×E₈'],
    ['Дуальности', 'T: R ↔ ℓₛ²/R; S: сильная связь ↔ слабая'],
    ['Чёрные дыры', 'S = A/4ℓ<sub>P</sub>² (Строминджер — Вафа); AdS/CFT (Малдасена)']
  ],
  papers: [
    { t: 'Construction of a crossing-symmetric, Regge-behaved amplitude for linearly rising trajectories', au: 'G. Veneziano', j: 'Il Nuovo Cimento A 57, 190', y: 1968, doi: '10.1007/BF02824451',
      s: 'Формула амплитуды рассеяния адронов, позже понятая как описание колеблющихся струн. Начало теории струн.',
      d: { q: 'Как описать рассеяние сильно взаимодействующих частиц, у которых бесконечные «башни» резонансов?', m: 'Венециано подобрал функцию (через бета-функцию Эйлера), обладающую нужными свойствами: перекрёстной симметрией и реджевским поведением.', r: 'Изящная амплитуда, которая вскоре была интерпретирована (Намбу, Нильсен, Сасскинд) как рассеяние релятивистских струн.', w: 'С неё началась теория струн, хотя для сильного взаимодействия победила квантовая хромодинамика.' } },
    { t: 'Dual models for non-hadrons', au: 'J. Scherk, J. H. Schwarz', j: 'Nuclear Physics B 81, 118', y: 1974, doi: '10.1016/0550-3213(74)90010-8',
      s: 'Предложение считать струны теорией гравитации: безмассовая частица со спином 2 — это гравитон.',
      d: { q: 'Что делать с безмассовой частицей со спином 2, которая мешала струнам описывать адроны?', m: 'Авторы показали, что на низких энергиях взаимодействия этой частицы совпадают с общей теорией относительности, и предложили поднять масштаб струн до планковского.', r: 'Теория струн была переосмыслена как кандидат в единую квантовую теорию всех взаимодействий, включая гравитацию.', w: 'Поворотная работа, которая превратила неудачную модель адронов в программу квантовой гравитации.' } },
    { t: 'Anomaly cancellations in supersymmetric D = 10 gauge theory and superstring theory', au: 'M. B. Green, J. H. Schwarz', j: 'Physics Letters B 149, 117', y: 1984, doi: '10.1016/0370-2693(84)91565-X',
      s: 'Показано, что квантовые аномалии сокращаются в теории с группой SO(32). Первая суперструнная революция.',
      d: { q: 'Не разрушают ли квантовые аномалии согласованность суперструнных теорий с калибровочными полями?', m: 'Расчёт гравитационных и калибровочных аномалий в 10-мерной суперсимметричной теории и поиск условий их сокращения.', r: 'Аномалии сокращаются для групп SO(32) и E₈×E₈ благодаря особому механизму (механизм Грина — Шварца).', w: 'Сделало суперструны реалистичным кандидатом в объединённую теорию и привлекло в область сотни физиков.' } },
    { t: 'String theory dynamics in various dimensions', au: 'E. Witten', j: 'Nuclear Physics B 443, 85', y: 1995, doi: '10.1016/0550-3213(95)00158-O', arxiv: 'hep-th/9503124',
      s: 'Пять суперструнных теорий связаны дуальностями; при сильной связи появляется одиннадцатое измерение.',
      d: { q: 'Как ведут себя суперструнные теории при сильной связи, где обычная теория возмущений не работает?', m: 'Анализ низкоэнергетических супергравитаций, спектров устойчивых (BPS) состояний и гипотез дуальности.', r: 'Тип IIA при сильной связи — 11-мерная теория; разные струнные теории оказались разными пределами одной конструкции.', w: 'Начало второй суперструнной революции и идеи М-теории.' } },
    { t: 'Dirichlet Branes and Ramond-Ramond Charges', au: 'J. Polchinski', j: 'Physical Review Letters 75, 4724', y: 1995, doi: '10.1103/PhysRevLett.75.4724', arxiv: 'hep-th/9510017',
      s: 'D-браны — объекты, на которых заканчиваются открытые струны, — несут особые заряды и являются полноправными участниками теории.',
      d: { q: 'Какие объекты несут заряды Рамона — Рамона, предсказанные дуальностями?', m: 'Полчинский рассмотрел гиперплоскости с граничными условиями Дирихле для концов открытых струн и вычислил их взаимодействие.', r: 'Такие D-браны несут именно нужные заряды и являются точными решениями теории.', w: 'D-браны стали ключевым инструментом: на них построены счёт энтропии чёрных дыр и AdS/CFT.' } },
    { t: 'Microscopic origin of the Bekenstein-Hawking entropy', au: 'A. Strominger, C. Vafa', j: 'Physics Letters B 379, 99', y: 1996, doi: '10.1016/0370-2693(96)00345-0', arxiv: 'hep-th/9601029',
      s: 'Для класса чёрных дыр микросостояния сосчитаны через D-браны — получено ровно S = A/4.',
      d: { q: 'Откуда берётся энтропия чёрной дыры — какие микросостояния она считает?', m: 'Построили пятимерную экстремальную чёрную дыру из D-бран и струн и при слабой связи пересчитали число устойчивых состояний, которое сохраняется при переходе к сильной связи.', r: 'Логарифм числа состояний точно совпал с формулой Бекенштейна — Хокинга, включая коэффициент 1/4.', w: 'Первый количественный успех теории струн в квантовой гравитации.' } },
    { t: 'The Large-N Limit of Superconformal Field Theories and Supergravity', au: 'J. Maldacena', j: 'International Journal of Theoretical Physics 38, 1113', y: 1999, doi: '10.1023/A:1026654312961', arxiv: 'hep-th/9711200',
      s: 'Соответствие AdS/CFT: гравитация в антидеситтеровском пространстве эквивалентна теории поля на его границе. Опубликовано в 1998–1999 гг., препринт 1997 года.',
      d: { q: 'Как связаны теория струн на фоне D-бран и калибровочная теория, живущая на этих бранах?', m: 'Малдасена рассмотрел предел низких энергий для большого числа совпадающих D3-бран с двух точек зрения — гравитационной и калибровочной.', r: 'Гипотеза: N = 4 суперсимметричная теория Янга — Миллса эквивалентна теории струн типа IIB на AdS₅ × S⁵.', w: 'Одна из самых цитируемых работ в физике высоких энергий. Голография стала инструментом и для ядерной физики, и для физики конденсированного состояния.' } }
  ]
});

/* ---------- English ---------- */
TR.en.courses.strings = {
  title: 'String theory', sub: 'Secret level: quantum gravity',
  steps: [
    { k: 'So you made it here. I\'m impressed. Now, honestly: what follows is physics that isn\'t finished. There are no ready answers here. Only the best attempts.',
      h: `<p>Modern physics has two great theories. <b>Quantum mechanics</b> (more precisely, quantum field theory) describes particles and three interactions: electromagnetic, weak and strong. Einstein's <b>general relativity</b> describes gravity as the curvature of spacetime.</p>
      <p>Each is confirmed to enormous precision. But they don't work together. Quantize gravity with the same methods as the other forces and the calculations give infinities that can't be removed (the theory is "non-renormalizable").</p>
      <p>Usually this doesn't matter: gravity between particles is tiny. But at the centre of a black hole or in the first instants of the Big Bang both theories matter at once. We need <b>quantum gravity</b>. String theory is the most developed candidate.</p>`,
      cp: { q: 'Why can\'t gravity simply be "quantized" like electromagnetism?', a: ['You get infinities that renormalization can\'t remove', 'Gravity is too strong', 'Gravity has no field', 'Einstein forbade it'], why: 'Quantum general relativity is non-renormalizable: it loses predictive power at high energies.' } },
    { k: 'Before diving into strings, look at the scales. It explains why everything is so hard.',
      h: `<p>To really understand string theory you need special relativity, quantum field theory, general relativity, group theory and differential geometry. That's years of study. Here you get a map of the ideas, so you know where to go.</p>
      <p>Quantum gravity becomes important at the <b>Planck scale</b>, where the effects of ħ, G and c are all equally significant. See how far that is from anything we can measure.</p>`,
      task: { t: 'Scroll the scale down to the Planck length (10⁻³³ m or smaller).' } },
    { k: 'Let\'s see where the Planck length comes from. It\'s dimensional analysis, a physicist\'s favourite trick.',
      h: `<p>From the three fundamental constants ħ, G and c there is only one combination with the dimension of length:</p>
      <p class="f">ℓ<sub>P</sub> = √(ħG / c³) ≈ 1.6·10⁻³⁵ m, &nbsp; E<sub>P</sub> = √(ħc⁵ / G) ≈ 1.2·10¹⁹ GeV</p>
      <p>The Large Hadron Collider collides protons at about 10⁴ GeV, 10¹⁵ times less. So "seeing" strings directly at a collider is almost certainly impossible, and tests look for indirect effects.</p>`,
      cp: { q: 'Which constants make up the Planck length?', a: ['ħ, G and c', 'Only G', 'e, mₑ and c', 'h and k'], why: 'Quantum mechanics (ħ), gravity (G) and relativity (c), all at once.' } },
    { k: 'Now the main idea. It\'s almost indecently simple: a particle is not a point but a tiny vibrating string.',
      h: `<p>In string theory the fundamental object is a one-dimensional <b>string</b> of length about ℓ<sub>s</sub> (usually near the Planck length). A string can be <b>open</b> (with ends) or <b>closed</b> (a loop).</p>
      <p>Just as a guitar string plays different notes, a quantum string vibrates in different modes. And from a distance each mode looks like a separate particle with its own mass and spin. Electron, photon, quark: different "notes" of one string.</p>
      <p class="f">M² ∝ N / α′, &nbsp; α′ is the string length squared</p>`,
      task: { t: 'Raise the mode number to 5 or higher. Watch the energy grow.' } },
    { k: 'And here the magic begins. Nobody put gravity in. It appeared by itself.',
      h: `<p>The history is unusual. In 1968 Veneziano guessed a formula for hadron scattering. Soon Nambu, Nielsen and Susskind realized it describes vibrating strings. As a theory of the strong force, strings lost to quantum chromodynamics.</p>
      <p>But closed strings always had an extra particle: massless, with spin 2. In 1974 Scherk and Schwarz (and independently Yoneya) realized that this was not a bug but the <b>graviton</b>, the quantum of gravity. Its low-energy interactions reproduce general relativity.</p>
      <p>Open strings give massless spin-1 particles, like the photon and gluons. So one construction contains both gravity and the gauge forces.</p>`,
      cp: { q: 'Why does string theory inevitably contain gravity?', a: ['The closed-string spectrum always has a massless spin-2 particle, the graviton', 'It was added by hand', 'Strings are very heavy', 'Because of the uncertainty principle'], why: 'The graviton appears automatically, one of the theory\'s main strengths.' } },
    { k: 'The price of this miracle is extra dimensions. Don\'t panic: they can be very small.',
      h: `<p>A quantum string is consistent (it keeps the symmetry of relativity and has no anomalies) only in a specific number of dimensions: <b>26</b> for the bosonic string and <b>10</b> for the superstring.</p>
      <p>We see 4 (three of space plus time). The other 6 can be <b>curled up</b> into a tiny space, just as a garden hose looks like a line from far away even though it has a circumference. The idea is older than strings: Kaluza (1921) and Klein (1926) curled up a fifth dimension and got electromagnetism out of gravity.</p>
      <p>In superstrings the six dimensions are usually curled into Calabi–Yau manifolds. The shape of this space determines which particles and forces we see in 4D.</p>`,
      task: { t: 'Shrink the radius below 0.15 and step back as far as you can: check that the hose has turned into a line.' } },
    { k: 'To get electrons and quarks (fermions) into the theory, supersymmetry was needed. And five different theories. Yes, five.',
      h: `<p>The bosonic string contains only bosons and an unstable tachyon. Adding <b>supersymmetry</b>, a symmetry between bosons and fermions, gave <b>superstrings</b> in 10 dimensions with no tachyon.</p>
      <p>Five such consistent theories were found: type I, type IIA, type IIB and two heterotic ones (with groups SO(32) and E₈×E₈).</p>
      <p>In 1984 Green and Schwarz showed that in the theory with group SO(32) the dangerous quantum anomalies cancel. That set off an explosion of interest: the <b>first superstring revolution</b>.</p>`,
      cp: { q: 'Why does string theory need supersymmetry?', a: ['To describe fermions and get rid of the tachyon', 'To make strings thicker', 'To remove gravity', 'To get 26 dimensions'], why: 'Superstrings contain fermions and have no unstable tachyon.' } },
    { k: 'Five theories is awkward for a "theory of everything". In 1995 it turned out to be one theory seen from five sides.',
      h: `<p><b>Dualities</b> are exact correspondences between seemingly different theories:</p>
      <ul><li><b>T-duality</b>: a string on a circle of radius R is indistinguishable from a string on a circle of radius ℓ<sub>s</sub>²/R. It seems distances shorter than the string length have no physical meaning.</li>
      <li><b>S-duality</b>: a theory at strong coupling is equivalent to another theory at weak coupling.</li></ul>
      <p>In 1995 Witten showed that all five theories are linked by dualities, and that at strong coupling type IIA becomes 11-dimensional. The overall structure was named <b>M-theory</b>. The same year Polchinski showed the key role of <b>D-branes</b>, extended objects on which open strings can end. This was the <b>second superstring revolution</b>.</p>`,
      cp: { q: 'What does T-duality say?', a: ['Radii R and ℓₛ²/R are physically equivalent', 'All theories are the same at any energy', 'Time is two-dimensional', 'A string can only be closed'], why: 'Hence the idea of a minimum length of order the string length.' } },
    { k: 'Now my favourite part. Black holes. Here string theory achieved a real quantitative success.',
      h: `<p>Bekenstein and Hawking showed that a black hole has entropy proportional to the <i>area</i> of its horizon, not its volume:</p>
      <p class="f">S = k<sub>B</sub> · A / (4ℓ<sub>P</sub>²)</p>
      <p>Entropy is the logarithm of the number of microstates. But which microstates? In 1996 Strominger and Vafa built a certain class of black holes from D-branes and strings, <b>counted</b> the microstates and got exactly A/4.</p>
      <p>In 1997 Maldacena proposed the <b>AdS/CFT correspondence</b>: quantum gravity in five-dimensional anti-de Sitter space is equivalent to an ordinary quantum field theory without gravity on its four-dimensional boundary. It is a realization of the <b>holographic principle</b>. The correspondence is used to study quark–gluon plasma and strongly coupled systems in condensed-matter physics.</p>`,
      cp: { q: 'A black hole\'s entropy is proportional to…', a: ['The horizon area', 'Its volume', 'Its mass cubed', 'Its temperature'], why: 'S = A/4 in Planck units, a hint of holography.' } },
    { k: 'Now, honestly. This matters. Science is what can be tested. And string theory has big problems with tests.',
      h: `<ul><li><b>No direct experimental confirmation.</b> String energies are out of reach of colliders.</li>
      <li><b>Supersymmetry</b> has not been found at the Large Hadron Collider at the energies reached so far.</li>
      <li><b>The landscape</b>: the number of ways to curl up the extra dimensions is enormous (estimates such as 10⁵⁰⁰ appear). It is hard to get a unique prediction for our world.</li>
      <li><b>Alternatives</b>: loop quantum gravity, asymptotic safety, causal dynamical triangulations and other approaches.</li></ul>
      <p>At the same time, string theory has given physics and mathematics many tools: AdS/CFT, links to knot theory and geometry, new methods for computing scattering amplitudes. It deserves a sober assessment: the most developed candidate, but not a proven theory.</p>`,
      cp: { q: 'Which statement about string theory is true today?', a: ['It is a developed candidate for quantum gravity without direct experimental confirmation', 'It was proven at the Large Hadron Collider', 'It has been refuted', 'It contains no gravity'], why: 'The honest assessment: promising, but unconfirmed.' } },
    { k: 'Let\'s sum up. Then the quiz. Don\'t think a secret level comes without an exam.',
      h: `<ul><li>Quantum mechanics and general relativity are incompatible at the Planck scale, ~10⁻³⁵ m.</li>
      <li>Strings: particles are vibration modes; closed strings automatically give the graviton.</li>
      <li>Consistency requires 10 dimensions (superstring); the extra ones are curled up.</li>
      <li>The five superstring theories are unified by dualities into M-theory (11D).</li>
      <li>Successes: counting black-hole entropy, AdS/CFT holography.</li>
      <li>Problems: no direct tests, the landscape of vacua.</li></ul>
      <p>Further reading: B. Zwiebach, "A First Course in String Theory", the gentlest entry for students; J. Polchinski, "String Theory", the classic textbook.</p>` }
  ],
  quiz: [
    { q: 'The Planck length is roughly…', a: ['1.6·10⁻³⁵ m', '10⁻¹⁵ m', '10⁻¹⁰ m', '1.6·10⁻¹⁹ m'], why: 'ℓ<sub>P</sub> = √(ħG/c³).' },
    { q: 'What corresponds to different particles in string theory?', a: ['Different vibration modes of the string', 'Strings made of different materials', 'Points of different sizes', 'Different dimensions'], why: 'Like the notes of one string.' },
    { q: 'How many spacetime dimensions does the superstring have?', a: ['10', '4', '26', '11'], why: '26 for the bosonic string, 11 for M-theory.' },
    { q: 'Which particle in the closed-string spectrum is responsible for gravity?', a: ['The massless spin-2 graviton', 'The photon', 'The tachyon', 'The electron'], why: 'Scherk and Schwarz, 1974.' },
    { q: 'What did Green and Schwarz discover in 1984?', a: ['Anomaly cancellation in superstring theory with group SO(32)', 'The graviton in an experiment', 'M-theory', 'Calabi–Yau manifolds'], why: 'It launched the first superstring revolution.' },
    { q: 'What is a D-brane?', a: ['An object on which open strings can end', 'A type of black hole', 'A particle detector', 'The fifth dimension'], why: 'Polchinski, 1995.' },
    { q: 'What does the AdS/CFT correspondence state?', a: ['Gravity in AdS is equivalent to a quantum field theory without gravity on the boundary', 'Strings can be seen in a telescope', 'There are 26 dimensions', 'Gravity doesn\'t exist'], why: 'The holographic principle in a precise form.' },
    { q: 'String theory\'s main problem today:', a: ['No direct experimental test', 'It contradicts quantum mechanics', 'It contains no gravity', 'It is too simple'], why: 'Planck energies are out of reach.' }
  ],
  cheat: [
    ['The problem', 'quantum GR is non-renormalizable; we need quantum gravity'],
    ['Planck scale', 'ℓ<sub>P</sub> = √(ħG/c³) ≈ 1.6·10⁻³⁵ m, E<sub>P</sub> ≈ 1.2·10¹⁹ GeV'],
    ['The idea', 'particles = string vibration modes, M² ∝ N/α′'],
    ['Graviton', 'massless spin-2 mode of the closed string'],
    ['Dimensions', 'bosonic string 26, superstring 10, M-theory 11'],
    ['Five theories', 'I, IIA, IIB, heterotic SO(32) and E₈×E₈'],
    ['Dualities', 'T: R ↔ ℓₛ²/R; S: strong ↔ weak coupling'],
    ['Black holes', 'S = A/4ℓ<sub>P</sub>² (Strominger–Vafa); AdS/CFT (Maldacena)']
  ],
  papers: [
    'A formula for hadron scattering amplitudes, later understood as describing vibrating strings. The beginning of string theory.',
    'The proposal to treat strings as a theory of gravity: the massless spin-2 particle is the graviton.',
    'Quantum anomalies shown to cancel in the theory with group SO(32). The first superstring revolution.',
    'The five superstring theories are linked by dualities; at strong coupling an eleventh dimension appears.',
    'D-branes, objects where open strings end, carry special charges and are full participants in the theory.',
    'For a class of black holes the microstates are counted via D-branes, giving exactly S = A/4.',
    'The AdS/CFT correspondence: gravity in anti-de Sitter space is equivalent to a field theory on its boundary. Published 1998–1999; preprint from 1997.'
  ],
  pd: [
    { q: 'How do you describe the scattering of strongly interacting particles that have infinite "towers" of resonances?', m: 'Veneziano found a function (built from Euler\'s beta function) with the required properties: crossing symmetry and Regge behaviour.', r: 'An elegant amplitude soon interpreted (Nambu, Nielsen, Susskind) as the scattering of relativistic strings.', w: 'String theory began here, even though quantum chromodynamics won as the theory of the strong force.' },
    { q: 'What to do with the massless spin-2 particle that kept strings from describing hadrons?', m: 'The authors showed that at low energies this particle\'s interactions match general relativity, and proposed raising the string scale to the Planck scale.', r: 'String theory was reinterpreted as a candidate unified quantum theory of all interactions, including gravity.', w: 'The turning point that changed a failed hadron model into a quantum-gravity programme.' },
    { q: 'Do quantum anomalies destroy the consistency of superstring theories with gauge fields?', m: 'Computing gravitational and gauge anomalies in a 10-dimensional supersymmetric theory and looking for conditions under which they cancel.', r: 'The anomalies cancel for the groups SO(32) and E₈×E₈ through a special mechanism (the Green–Schwarz mechanism).', w: 'Made superstrings a realistic candidate for a unified theory and brought hundreds of physicists into the field.' },
    { q: 'How do superstring theories behave at strong coupling, where ordinary perturbation theory fails?', m: 'Analysis of the low-energy supergravities, spectra of stable (BPS) states and duality conjectures.', r: 'Type IIA at strong coupling is an 11-dimensional theory; different string theories turned out to be different limits of one structure.', w: 'The start of the second superstring revolution and the idea of M-theory.' },
    { q: 'Which objects carry the Ramond–Ramond charges predicted by dualities?', m: 'Polchinski considered hyperplanes with Dirichlet boundary conditions for the ends of open strings and computed their interaction.', r: 'These D-branes carry exactly the required charges and are exact solutions of the theory.', w: 'D-branes became a key tool: black-hole entropy counting and AdS/CFT are built on them.' },
    { q: 'Where does black-hole entropy come from: which microstates does it count?', m: 'They built a five-dimensional extremal black hole from D-branes and strings and, at weak coupling, counted the number of stable states, which is preserved when going to strong coupling.', r: 'The logarithm of the number of states matched the Bekenstein–Hawking formula exactly, including the factor 1/4.', w: 'String theory\'s first quantitative success in quantum gravity.' },
    { q: 'How is string theory in a background of D-branes related to the gauge theory living on those branes?', m: 'Maldacena took the low-energy limit for a large number of coincident D3-branes from two viewpoints: gravitational and gauge-theoretic.', r: 'The conjecture: N = 4 supersymmetric Yang–Mills theory is equivalent to type IIB string theory on AdS₅ × S⁵.', w: 'One of the most cited papers in high-energy physics. Holography became a tool for both nuclear and condensed-matter physics.' }
  ]
};

/* ---------- Українська ---------- */
TR.uk.courses.strings = {
  title: 'Теорія струн', sub: 'Секретний рівень: квантова гравітація',
  steps: [
    { k: 'Отже, ти дістався сюди. Я вражена. А тепер чесно: далі починається фізика, яка ще не завершена. Тут немає готових відповідей. Лише найкращі спроби.',
      h: `<p>У сучасній фізиці дві великі теорії. <b>Квантова механіка</b> (точніше, квантова теорія поля) описує частинки й три взаємодії: електромагнітну, слабку й сильну. <b>Загальна теорія відносності</b> Ейнштейна описує гравітацію як викривлення простору-часу.</p>
      <p>Кожну підтверджено з величезною точністю. Але разом вони не працюють. Якщо квантувати гравітацію тими самими методами, що й інші сили, обчислення дають нескінченності, яких не можна позбутися (теорія «неперенормовна»).</p>
      <p>Зазвичай це неважливо: гравітація між частинками мізерна. Але в центрі чорної діри чи в перші миті Великого вибуху важливі обидві теорії одразу. Потрібна <b>квантова гравітація</b>. Теорія струн — найрозвиненіший кандидат.</p>`,
      cp: { q: 'Чому не можна просто «проквантувати» гравітацію, як електромагнетизм?', a: ['Виникають нескінченності, яких не прибрати перенормуванням', 'Гравітація надто сильна', 'У гравітації немає поля', 'Ейнштейн це заборонив'], why: 'Квантова ЗТВ неперенормовна: на високих енергіях вона втрачає передбачувальну силу.' } },
    { k: 'Перш ніж лізти в струни, подивися на масштаби. Це пояснює, чому все так складно.',
      h: `<p>Щоб по-справжньому розуміти теорію струн, потрібні: спеціальна теорія відносності, квантова теорія поля, загальна теорія відносності, теорія груп і диференціальна геометрія. Це роки навчання. Тут — мапа ідей, щоб знати, куди йти.</p>
      <p>Квантова гравітація стає важливою на <b>планківському масштабі</b>, де ефекти ħ, G і c однаково суттєві. Подивися, як далеко це від усього, що ми вміємо вимірювати.</p>`,
      task: { t: 'Прокрути шкалу до планківської довжини (10⁻³³ м і менше).' } },
    { k: 'Порахуймо, звідки береться планківська довжина. Це розмірний аналіз — улюблений трюк фізиків.',
      h: `<p>З трьох фундаментальних сталих ħ, G і c можна скласти єдину комбінацію з розмірністю довжини:</p>
      <p class="f">ℓ<sub>P</sub> = √(ħG / c³) ≈ 1,6·10⁻³⁵ м, &nbsp; E<sub>P</sub> = √(ħc⁵ / G) ≈ 1,2·10¹⁹ ГеВ</p>
      <p>Великий адронний колайдер зіштовхує протони з енергією близько 10⁴ ГеВ — у 10¹⁵ разів менше. Тому прямо «побачити» струни на прискорювачі майже напевно неможливо, і перевірки шукають непрямі.</p>`,
      cp: { q: 'Які сталі входять до планківської довжини?', a: ['ħ, G і c', 'Лише G', 'e, mₑ і c', 'h і k'], why: 'Квантова механіка (ħ), гравітація (G) і теорія відносності (c) — усі три одразу.' } },
    { k: 'А тепер головна ідея. Проста до непристойності: частинка — це не точка, а крихітна струна, що вібрує.',
      h: `<p>У теорії струн фундаментальний об’єкт — одновимірна <b>струна</b> довжиною порядку ℓ<sub>s</sub> (зазвичай близько до планківської). Струна може бути <b>відкритою</b> (з кінцями) або <b>замкненою</b> (петлею).</p>
      <p>Як струна гітари звучить різними нотами, так квантова струна коливається в різних модах. І кожна мода здалеку виглядає як окрема частинка зі своєю масою та спіном. Електрон, фотон, кварк — різні «ноти» однієї струни.</p>
      <p class="f">M² ∝ N / α′, &nbsp; α′ — квадрат довжини струни</p>`,
      task: { t: 'Підніми номер моди до 5 і вище. Подивися, як зростає енергія.' } },
    { k: 'І ось тут починається магія. Гравітацію туди ніхто не вставляв. Вона з’явилася сама.',
      h: `<p>Історія незвичайна. 1968 року Венеціано вгадав формулу для розсіяння адронів. Невдовзі Намбу, Нільсен і Саскінд зрозуміли, що вона описує струни, які коливаються. Як теорія сильної взаємодії струни програли квантовій хромодинаміці.</p>
      <p>Але в замкнених струн завжди була зайва частинка: безмасова, зі спіном 2. 1974 року Шерк і Шварц (і незалежно Йонея) зрозуміли, що це не баг, а <b>гравітон</b> — квант гравітації. Його взаємодії на низьких енергіях відтворюють загальну теорію відносності.</p>
      <p>Відкриті струни дають безмасові частинки зі спіном 1 — як фотон і глюони. Так в одній конструкції опиняються і гравітація, і калібрувальні сили.</p>`,
      cp: { q: 'Чому теорія струн неминуче містить гравітацію?', a: ['У спектрі замкненої струни завжди є безмасова частинка зі спіном 2 — гравітон', 'Її додали вручну', 'Струни дуже важкі', 'Через принцип невизначеності'], why: 'Гравітон виникає автоматично — це одна з головних переваг теорії.' } },
    { k: 'Ціна цього дива — додаткові виміри. Не лякайся: вони можуть бути дуже малими.',
      h: `<p>Квантова струна узгоджена (зберігає симетрію теорії відносності й не має аномалій) лише в певній кількості вимірів: <b>26</b> для бозонної струни і <b>10</b> для суперструни.</p>
      <p>Ми бачимо 4 (три просторові + час). Решта 6 можуть бути <b>згорнуті</b> в крихітний простір — як садовий шланг здалеку схожий на лінію, хоча в нього є коло. Ця ідея старша за струни: Калуца (1921) і Клейн (1926) згорнули п’ятий вимір і отримали з гравітації електромагнетизм.</p>
      <p>У суперструнах шість вимірів зазвичай згортають у многовиди Калабі — Яу. Форма цього простору визначає, які частинки й сили ми побачимо в 4D.</p>`,
      task: { t: 'Зменш радіус виміру нижче 0,15 і відійди якомога далі — переконайся, що шланг перетворився на лінію.' } },
    { k: 'Щоб у теорії з’явилися електрони й кварки (ферміони), знадобилася суперсиметрія. І п’ять різних теорій. Так, п’ять.',
      h: `<p>Бозонна струна містить лише бозони й нестабільний тахіон. Додавши <b>суперсиметрію</b> — симетрію між бозонами та ферміонами — отримали <b>суперструни</b> в 10 вимірах без тахіона.</p>
      <p>Таких несуперечливих теорій знайшлося п’ять: тип I, тип IIA, тип IIB і дві гетеротичні (з групами SO(32) і E₈×E₈).</p>
      <p>1984 року Грін і Шварц показали, що в теорії з групою SO(32) небезпечні квантові аномалії скорочуються. Це спричинило вибух інтересу — <b>першу суперструнну революцію</b>.</p>`,
      cp: { q: 'Навіщо теорії струн суперсиметрія?', a: ['Щоб описати ферміони й позбутися тахіона', 'Щоб струни стали товщими', 'Щоб прибрати гравітацію', 'Щоб було 26 вимірів'], why: 'Суперструни містять ферміони й не мають нестабільного тахіона.' } },
    { k: 'П’ять теорій — це незручно для «теорії всього». 1995 року з’ясувалося, що це одна теорія, яку бачать з п’яти боків.',
      h: `<p><b>Дуальності</b> — точні відповідності між, здавалося б, різними теоріями:</p>
      <ul><li><b>T-дуальність</b>: струна на колі радіуса R не відрізняється від струни на колі радіуса ℓ<sub>s</sub>²/R. Схоже, відстані, менші за довжину струни, фізично не мають сенсу.</li>
      <li><b>S-дуальність</b>: теорія з сильною взаємодією еквівалентна іншій теорії зі слабкою.</li></ul>
      <p>Віттен 1995 року показав, що всі п’ять теорій пов’язані дуальностями, а за сильного зв’язку теорія IIA стає 11-вимірною. Загальну конструкцію назвали <b>М-теорією</b>. Того ж року Полчинський показав ключову роль <b>D-бран</b> — багатовимірних об’єктів, на яких можуть закінчуватися відкриті струни. Це <b>друга суперструнна революція</b>.</p>`,
      cp: { q: 'Що стверджує T-дуальність?', a: ['Радіуси R і ℓₛ²/R фізично еквівалентні', 'Усі теорії однакові за будь-якої енергії', 'Час двовимірний', 'Струна може бути лише замкненою'], why: 'Звідси ідея мінімальної довжини порядку довжини струни.' } },
    { k: 'А тепер моє улюблене. Чорні діри. Тут теорія струн досягла справжнього кількісного успіху.',
      h: `<p>Бекенштейн і Гокінг показали, що чорна діра має ентропію, пропорційну <i>площі</i> горизонту, а не об’єму:</p>
      <p class="f">S = k<sub>B</sub> · A / (4ℓ<sub>P</sub>²)</p>
      <p>Ентропія — це логарифм кількості мікростанів. Але яких? 1996 року Строумінджер і Вафа побудували певний клас чорних дір з D-бран і струн, <b>порахували</b> мікростани й отримали рівно A/4.</p>
      <p>1997 року Малдасена запропонував <b>відповідність AdS/CFT</b>: квантова гравітація в п’ятивимірному антидеситтерівському просторі еквівалентна звичайній квантовій теорії поля без гравітації на його чотиривимірній межі. Це реалізація <b>голографічного принципу</b>. Відповідність застосовують для вивчення кварк-глюонної плазми та сильно зв’язаних систем у фізиці твердого тіла.</p>`,
      cp: { q: 'Ентропія чорної діри пропорційна…', a: ['Площі горизонту', 'Об’єму', 'Масі в кубі', 'Температурі'], why: 'S = A/4 у планківських одиницях — натяк на голографію.' } },
    { k: 'Тепер чесно. Це важливо. Наука — це те, що перевіряється. А з перевірками в теорії струн великі проблеми.',
      h: `<ul><li><b>Немає прямого експериментального підтвердження.</b> Енергії струн недосяжні для прискорювачів.</li>
      <li><b>Суперсиметрію</b> на Великому адронному колайдері поки не знайдено на досяжних енергіях.</li>
      <li><b>Ландшафт</b>: кількість способів згорнути додаткові виміри величезна (трапляються оцінки 10⁵⁰⁰). Важко отримати однозначне передбачення для нашого світу.</li>
      <li><b>Альтернативи</b>: петльова квантова гравітація, асимптотична безпека, причинні динамічні тріангуляції та інші підходи.</li></ul>
      <p>Водночас теорія струн дала фізиці й математиці багато інструментів: AdS/CFT, зв’язки з теорією вузлів і геометрією, нові методи розрахунку амплітуд розсіяння. Оцінювати її варто тверезо: найрозвиненіший кандидат, але не доведена теорія.</p>`,
      cp: { q: 'Яке твердження про теорію струн правильне на сьогодні?', a: ['Це розвинений кандидат у квантову гравітацію без прямого експериментального підтвердження', 'Її доведено на Великому адронному колайдері', 'Її спростовано', 'Вона не містить гравітації'], why: 'Чесна оцінка: перспективна, але не підтверджена.' } },
    { k: 'Підсумуймо. А потім — тест. Не думай, що секретний рівень без іспиту.',
      h: `<ul><li>Квантова механіка й загальна теорія відносності несумісні на планківському масштабі ~10⁻³⁵ м.</li>
      <li>Струни: частинки — моди коливань; замкнені струни автоматично дають гравітон.</li>
      <li>Узгодженість потребує 10 вимірів (суперструна); зайві згорнуті.</li>
      <li>П’ять суперструнних теорій об’єднано дуальностями в М-теорію (11D).</li>
      <li>Успіхи: підрахунок ентропії чорних дір, голографія AdS/CFT.</li>
      <li>Проблеми: немає прямих перевірок, ландшафт вакуумів.</li></ul>
      <p>Що читати далі: Б. Цвібах «Початковий курс теорії струн» — найм’якший вхід для студентів; Дж. Полчинський «Теорія струн» — класичний підручник.</p>` }
  ],
  quiz: [
    { q: 'Планківська довжина приблизно дорівнює…', a: ['1,6·10⁻³⁵ м', '10⁻¹⁵ м', '10⁻¹⁰ м', '1,6·10⁻¹⁹ м'], why: 'ℓ<sub>P</sub> = √(ħG/c³).' },
    { q: 'Що в теорії струн відповідає різним частинкам?', a: ['Різні моди коливань струни', 'Різні струни з різних матеріалів', 'Різні розміри точок', 'Різні виміри'], why: 'Як ноти однієї струни.' },
    { q: 'Скільки вимірів у простору-часу суперструни?', a: ['10', '4', '26', '11'], why: '26 — у бозонної струни, 11 — у М-теорії.' },
    { q: 'Яка частинка в спектрі замкненої струни відповідає за гравітацію?', a: ['Безмасова зі спіном 2 — гравітон', 'Фотон', 'Тахіон', 'Електрон'], why: 'Шерк і Шварц, 1974.' },
    { q: 'Що відкрили Грін і Шварц 1984 року?', a: ['Скорочення аномалій у суперструнній теорії з групою SO(32)', 'Гравітон в експерименті', 'М-теорію', 'Многовиди Калабі — Яу'], why: 'Це запустило першу суперструнну революцію.' },
    { q: 'Що таке D-брана?', a: ['Об’єкт, на якому можуть закінчуватися відкриті струни', 'Тип чорної діри', 'Детектор частинок', 'П’ятий вимір'], why: 'Полчинський, 1995.' },
    { q: 'Що стверджує відповідність AdS/CFT?', a: ['Гравітація в AdS еквівалентна квантовій теорії поля без гравітації на межі', 'Струни видно в телескоп', 'Існує 26 вимірів', 'Гравітації не існує'], why: 'Голографічний принцип у точній формі.' },
    { q: 'Головна проблема теорії струн сьогодні:', a: ['Немає прямої експериментальної перевірки', 'Вона суперечить квантовій механіці', 'У ній немає гравітації', 'Вона надто проста'], why: 'Планківські енергії недосяжні.' }
  ],
  cheat: [
    ['Проблема', 'квантова ЗТВ неперенормовна; потрібна квантова гравітація'],
    ['Планківський масштаб', 'ℓ<sub>P</sub> = √(ħG/c³) ≈ 1,6·10⁻³⁵ м, E<sub>P</sub> ≈ 1,2·10¹⁹ ГеВ'],
    ['Ідея', 'частинки = моди коливань струни, M² ∝ N/α′'],
    ['Гравітон', 'безмасова мода замкненої струни зі спіном 2'],
    ['Виміри', 'бозонна струна 26, суперструна 10, М-теорія 11'],
    ['П’ять теорій', 'I, IIA, IIB, гетеротичні SO(32) і E₈×E₈'],
    ['Дуальності', 'T: R ↔ ℓₛ²/R; S: сильний зв’язок ↔ слабкий'],
    ['Чорні діри', 'S = A/4ℓ<sub>P</sub>² (Строумінджер — Вафа); AdS/CFT (Малдасена)']
  ],
  papers: [
    'Формула амплітуди розсіяння адронів, пізніше зрозуміла як опис струн, що коливаються. Початок теорії струн.',
    'Пропозиція вважати струни теорією гравітації: безмасова частинка зі спіном 2 — це гравітон.',
    'Показано, що квантові аномалії скорочуються в теорії з групою SO(32). Перша суперструнна революція.',
    'П’ять суперструнних теорій пов’язані дуальностями; за сильного зв’язку з’являється одинадцятий вимір.',
    'D-брани — об’єкти, на яких закінчуються відкриті струни, — несуть особливі заряди й є повноправними учасниками теорії.',
    'Для класу чорних дір мікростани пораховано через D-брани — отримано рівно S = A/4.',
    'Відповідність AdS/CFT: гравітація в антидеситтерівському просторі еквівалентна теорії поля на його межі. Опубліковано 1998–1999, препринт 1997 року.'
  ],
  pd: [
    { q: 'Як описати розсіяння сильно взаємодійних частинок, що мають нескінченні «вежі» резонансів?', m: 'Венеціано дібрав функцію (через бета-функцію Ейлера) з потрібними властивостями: перехресною симетрією та реджівською поведінкою.', r: 'Витончена амплітуда, яку невдовзі інтерпретували (Намбу, Нільсен, Саскінд) як розсіяння релятивістських струн.', w: 'З неї почалася теорія струн, хоча для сильної взаємодії перемогла квантова хромодинаміка.' },
    { q: 'Що робити з безмасовою частинкою зі спіном 2, яка заважала струнам описувати адрони?', m: 'Автори показали, що на низьких енергіях взаємодії цієї частинки збігаються із загальною теорією відносності, і запропонували підняти масштаб струн до планківського.', r: 'Теорію струн переосмислили як кандидата в єдину квантову теорію всіх взаємодій, включно з гравітацією.', w: 'Поворотна робота, що перетворила невдалу модель адронів на програму квантової гравітації.' },
    { q: 'Чи не руйнують квантові аномалії узгодженість суперструнних теорій із калібрувальними полями?', m: 'Розрахунок гравітаційних і калібрувальних аномалій у 10-вимірній суперсиметричній теорії та пошук умов їх скорочення.', r: 'Аномалії скорочуються для груп SO(32) і E₈×E₈ завдяки особливому механізму (механізм Гріна — Шварца).', w: 'Зробило суперструни реалістичним кандидатом в об’єднану теорію й привело в галузь сотні фізиків.' },
    { q: 'Як поводяться суперструнні теорії за сильного зв’язку, де звичайна теорія збурень не працює?', m: 'Аналіз низькоенергетичних супергравітацій, спектрів стійких (BPS) станів і гіпотез дуальності.', r: 'Тип IIA за сильного зв’язку — 11-вимірна теорія; різні струнні теорії виявилися різними границями однієї конструкції.', w: 'Початок другої суперструнної революції та ідеї М-теорії.' },
    { q: 'Які об’єкти несуть заряди Рамона — Рамона, передбачені дуальностями?', m: 'Полчинський розглянув гіперплощини з граничними умовами Діріхле для кінців відкритих струн і обчислив їхню взаємодію.', r: 'Такі D-брани несуть саме потрібні заряди і є точними розв’язками теорії.', w: 'D-брани стали ключовим інструментом: на них побудовано підрахунок ентропії чорних дір і AdS/CFT.' },
    { q: 'Звідки береться ентропія чорної діри — які мікростани вона рахує?', m: 'Побудували п’ятивимірну екстремальну чорну діру з D-бран і струн і за слабкого зв’язку порахували кількість стійких станів, яка зберігається під час переходу до сильного зв’язку.', r: 'Логарифм кількості станів точно збігся з формулою Бекенштейна — Гокінга, включно з коефіцієнтом 1/4.', w: 'Перший кількісний успіх теорії струн у квантовій гравітації.' },
    { q: 'Як пов’язані теорія струн на тлі D-бран і калібрувальна теорія, що живе на цих бранах?', m: 'Малдасена розглянув границю низьких енергій для великої кількості збіжних D3-бран із двох точок зору — гравітаційної та калібрувальної.', r: 'Гіпотеза: N = 4 суперсиметрична теорія Янга — Міллса еквівалентна теорії струн типу IIB на AdS₅ × S⁵.', w: 'Одна з найцитованіших робіт у фізиці високих енергій. Голографія стала інструментом і для ядерної фізики, і для фізики конденсованого стану.' }
  ]
};
