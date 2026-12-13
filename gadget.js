/* «Телефоноволновка»: секретная страница про физику путешествий во времени.
   Структура: title, lead, intro (реплика Курису), body (HTML), papersH, papers[] — как статьи в уроках. */
(function () {
const P = [
  { t: 'Wormholes, Time Machines, and the Weak Energy Condition', au: 'M. S. Morris, K. S. Thorne, U. Yurtsever', j: 'Phys. Rev. Lett. 61, 1446', y: 1988, doi: '10.1103/PhysRevLett.61.1446' },
  { t: 'Quantum mechanics near closed timelike lines', au: 'D. Deutsch', j: 'Phys. Rev. D 44, 3197', y: 1991, doi: '10.1103/PhysRevD.44.3197' },
  { t: 'Chronology protection conjecture', au: 'S. W. Hawking', j: 'Phys. Rev. D 46, 603', y: 1992, doi: '10.1103/PhysRevD.46.603' }
];
const mk = (s, d) => P.map((p, i) => Object.assign({}, p, { s: s[i], d: d[i] }));

window.GADGET = {
ru: {
  title: 'Телефоноволновка <small>(название временное)</small>',
  lead: 'Микроволновка, телефон и немного общей теории относительности. Что из этого реально, а что — фантастика.',
  intro: 'Да, это микроволновка. Нет, она не отправляет сообщения в прошлое. …Наверное. Нажимай кнопки, а потом прочитай, что на этот счёт говорит настоящая физика.',
  body: `<h2 class="sec">В будущее — можно. Уже сегодня</h2>
  <p>Путешествие в будущее — не фантастика, а следствие специальной теории относительности. Часы, которые движутся относительно тебя, идут медленнее в γ раз:</p>
  <p class="f">Δt = γ·Δt₀, &nbsp; γ = 1 / √(1 − v²/c²)</p>
  <ul><li><b>Мюоны</b> рождаются в верхних слоях атмосферы и живут около 2,2 мкс. За это время даже со скоростью света они пролетели бы лишь ~660 м, но долетают до земли: при γ ≈ 20–30 их «часы» замедлены.</li>
  <li><b>GPS</b>: часы на спутниках из-за скорости отстают на ~7 мкс в сутки, а из-за более слабой гравитации спешат на ~45 мкс. Без поправки в +38 мкс/сутки навигация ошибалась бы на километры за день.</li>
  <li><b>Самолёты</b>: в 1971 году Хафеле и Китинг облетели Землю с атомными часами и увидели расхождение в десятки наносекунд — как и предсказывала теория.</li></ul>
  <p>Космонавт, полгода проживший на МКС, вернулся «в будущее» примерно на 0,005 секунды. Скромно, но честно.</p>
  <h2 class="sec">В прошлое — тут начинаются проблемы</h2>
  <p>Общая теория относительности допускает решения с <b>замкнутыми времениподобными кривыми</b> (CTC) — мировыми линиями, которые возвращаются в собственное прошлое. Первым такое решение нашёл Гёдель в 1949 году для вращающейся Вселенной (наша, к счастью, не вращается). Позже появились вращающийся цилиндр Типлера и «проходимые кротовые норы».</p>
  <p>Моррис, Торн и Юртсевер показали: если один вход кротовой норы разогнать и вернуть (или поместить в сильное гравитационное поле), между входами возникнет сдвиг во времени, и нора станет машиной времени. Но удерживать её открытой может только <b>экзотическая материя</b> с отрицательной плотностью энергии. Квантовая теория допускает такое в малых количествах (эффект Казимира), но в макроскопических масштабах — неизвестно.</p>
  <h2 class="sec">Парадоксы и как с ними справляются</h2>
  <ul><li><b>Парадокс дедушки</b>: отправил сообщение, которое мешает его же отправке. Противоречие.</li>
  <li><b>Принцип самосогласованности Новикова</b>: в мире с CTC возможны только непротиворечивые истории. Попытка «изменить прошлое» сорвётся, потому что всё уже случилось так, как случилось.</li>
  <li><b>Квантовые CTC Дойча</b>: квантовое состояние, проходящее по петле, должно совпасть само с собой — это условие неподвижной точки. Для смешанных состояний решение есть всегда, так что парадокс исчезает: «дедушка» получается и убитым, и живым с вероятностью ½. Цена — нелинейность, из-за которой такие петли могли бы, например, различать неортогональные состояния.</li>
  <li><b>Защита хронологии Хокинга</b>: при приближении к образованию машины времени квантовые флуктуации вакуума усиливаются и, по-видимому, разрушают её. Хокинг пошутил, что лучшее доказательство — отсутствие толп туристов из будущего.</li></ul>
  <h2 class="sec">Почему микроволновка не сработает</h2>
  <p>Микроволновка греет еду переменным полем частотой около 2,45 ГГц: молекулы воды поворачиваются вслед за полем и отдают энергию соседям. Энергия кванта — около 10 мкэВ, это в миллион раз меньше энергии химической связи. Ни чёрных дыр, ни кривизны пространства-времени, ни экзотической материи. Максимум — горячий (и, возможно, желеобразный) банан.</p>
  <p>Но вопрос «почему нельзя?» — хороший. Именно из него выросли статьи ниже.</p>`,
  papersH: 'Научные статьи о машинах времени',
  papers: mk([
    'Можно ли из проходимой кротовой норы сделать машину времени? Да, если сдвинуть один из входов во времени. Но для этого нужна материя, нарушающая слабое энергетическое условие.',
    'Как ведёт себя квантовая механика рядом с замкнутыми времениподобными линиями? Дойч предложил условие самосогласованности для матрицы плотности, которое снимает парадоксы.',
    'Хокинг предположил, что законы физики не допускают появления машин времени: вакуумные флуктуации разрушают их ещё на этапе формирования.'
  ], [
    { q: 'Допускает ли общая теория относительности путешествия в прошлое с помощью кротовых нор?', m: 'Анализ метрики проходимой кротовой норы; один вход движется относительно другого, что создаёт сдвиг собственного времени между входами.', r: 'Нора превращается в машину времени, но поддерживать горловину открытой может только материя с отрицательной плотностью энергии (нарушение слабого энергетического условия).', w: 'Перевела вопрос о машинах времени из фантастики в серьёзную физику и запустила десятилетия исследований энергетических условий.' },
    { q: 'Как описать квантовую систему, которая проходит по замкнутой времениподобной линии?', m: 'Модель квантовых цепей, в которых часть системы возвращается в прошлое; на матрицу плотности накладывается условие неподвижной точки.', r: 'Самосогласованное решение существует всегда, и классические парадоксы (вроде парадокса дедушки) исчезают, но динамика становится нелинейной.', w: 'Основа целой области: «квантовые вычисления с CTC». Позже показано, что такие компьютеры решали бы задачи класса PSPACE.' },
    { q: 'Почему мы не встречаем туристов из будущего?', m: 'Расчёт тензора энергии-импульса квантовых полей вблизи горизонта Коши — границы, за которой появились бы замкнутые времениподобные кривые.', r: 'Вакуумная энергия расходится при приближении к горизонту; обратная реакция на геометрию, по-видимому, не даёт машине времени образоваться.', w: 'Гипотеза до сих пор не доказана и не опровергнута: окончательный ответ требует квантовой теории гравитации.' }
  ])
},
en: {
  title: 'Phone Microwave <small>(name subject to change)</small>',
  lead: 'A microwave, a phone and a bit of general relativity. What is real here and what is science fiction.',
  intro: 'Yes, it is a microwave. No, it does not send messages to the past. …Probably. Press the buttons, then read what real physics says about it.',
  body: `<h2 class="sec">Into the future: possible, today</h2>
  <p>Travelling into the future is not fiction but a consequence of special relativity. Clocks moving relative to you tick slower by a factor γ:</p>
  <p class="f">Δt = γ·Δt₀, &nbsp; γ = 1 / √(1 − v²/c²)</p>
  <ul><li><b>Muons</b> are created high in the atmosphere and live about 2.2 μs. Even at light speed they would cover only ~660 m, yet they reach the ground: with γ ≈ 20–30 their "clocks" run slow.</li>
  <li><b>GPS</b>: satellite clocks lose ~7 μs per day because of speed and gain ~45 μs because of weaker gravity. Without the +38 μs/day correction navigation would drift by kilometres per day.</li>
  <li><b>Aircraft</b>: in 1971 Hafele and Keating flew atomic clocks around the Earth and saw differences of tens of nanoseconds, just as theory predicted.</li></ul>
  <p>An astronaut who spends half a year on the ISS comes back about 0.005 seconds "into the future". Modest, but honest.</p>
  <h2 class="sec">Into the past: here the trouble starts</h2>
  <p>General relativity allows solutions with <b>closed timelike curves</b> (CTCs): worldlines that loop back into their own past. Gödel found the first one in 1949 for a rotating universe (ours, luckily, does not rotate). Later came Tipler's rotating cylinder and "traversable wormholes".</p>
  <p>Morris, Thorne and Yurtsever showed that if one mouth of a wormhole is accelerated and brought back (or placed in a strong gravitational field), a time shift appears between the mouths and the wormhole becomes a time machine. But only <b>exotic matter</b> with negative energy density can hold it open. Quantum theory allows small amounts of that (the Casimir effect); macroscopic amounts are an open question.</p>
  <h2 class="sec">Paradoxes and how to handle them</h2>
  <ul><li><b>The grandfather paradox</b>: you send a message that prevents its own sending. Contradiction.</li>
  <li><b>Novikov's self-consistency principle</b>: in a world with CTCs only consistent histories are possible. An attempt to "change the past" fails, because everything already happened the way it happened.</li>
  <li><b>Deutsch's quantum CTCs</b>: a quantum state travelling round the loop must match itself, a fixed-point condition. For mixed states a solution always exists, so the paradox disappears: the "grandfather" ends up both dead and alive with probability ½. The price is nonlinearity, which would let such loops, for example, distinguish non-orthogonal states.</li>
  <li><b>Hawking's chronology protection</b>: as a time machine is about to form, quantum vacuum fluctuations grow and apparently destroy it. Hawking joked that the best evidence is the absence of crowds of tourists from the future.</li></ul>
  <h2 class="sec">Why a microwave will not work</h2>
  <p>A microwave heats food with an alternating field at about 2.45 GHz: water molecules turn to follow the field and pass energy to their neighbours. One quantum carries about 10 μeV, a million times less than a chemical bond. No black holes, no spacetime curvature, no exotic matter. At most a hot (and possibly gel-like) banana.</p>
  <p>Still, "why not?" is a good question. The papers below grew out of exactly that question.</p>`,
  papersH: 'Scientific papers on time machines',
  papers: mk([
    'Can a traversable wormhole be turned into a time machine? Yes, if one mouth is shifted in time. But it requires matter that violates the weak energy condition.',
    'How does quantum mechanics behave near closed timelike lines? Deutsch proposed a self-consistency condition on the density matrix that removes the paradoxes.',
    'Hawking conjectured that the laws of physics forbid time machines: vacuum fluctuations destroy them while they are still forming.'
  ], [
    { q: 'Does general relativity allow travel into the past using wormholes?', m: 'Analysis of a traversable wormhole metric; one mouth moves relative to the other, creating a proper-time offset between the mouths.', r: 'The wormhole becomes a time machine, but only matter with negative energy density (violating the weak energy condition) can keep the throat open.', w: 'Moved time machines from science fiction into serious physics and started decades of research on energy conditions.' },
    { q: 'How do we describe a quantum system that travels along a closed timelike line?', m: 'A quantum-circuit model in which part of the system returns to the past; a fixed-point condition is imposed on the density matrix.', r: 'A self-consistent solution always exists and classical paradoxes (like the grandfather paradox) disappear, but the dynamics becomes nonlinear.', w: 'The basis of a whole field, "quantum computation with CTCs". Later it was shown such computers could solve PSPACE problems.' },
    { q: 'Why do we not meet tourists from the future?', m: 'Calculation of the stress-energy tensor of quantum fields near a Cauchy horizon, the boundary beyond which closed timelike curves would appear.', r: 'The vacuum energy diverges as the horizon is approached; its back-reaction on the geometry apparently prevents the time machine from forming.', w: 'The conjecture is still neither proven nor refuted: a final answer needs a quantum theory of gravity.' }
  ])
},
uk: {
  title: 'Телефонохвильовка <small>(назва тимчасова)</small>',
  lead: 'Мікрохвильовка, телефон і трохи загальної теорії відносності. Що з цього реальне, а що фантастика.',
  intro: 'Так, це мікрохвильовка. Ні, вона не надсилає повідомлення в минуле. …Мабуть. Натискай кнопки, а потім прочитай, що про це каже справжня фізика.',
  body: `<h2 class="sec">У майбутнє — можна. Вже сьогодні</h2>
  <p>Подорож у майбутнє — не фантастика, а наслідок спеціальної теорії відносності. Годинник, що рухається відносно тебе, йде повільніше в γ разів:</p>
  <p class="f">Δt = γ·Δt₀, &nbsp; γ = 1 / √(1 − v²/c²)</p>
  <ul><li><b>Мюони</b> народжуються у верхніх шарах атмосфери й живуть близько 2,2 мкс. За цей час навіть зі швидкістю світла вони пролетіли б лише ~660 м, але долітають до землі: при γ ≈ 20–30 їхній «годинник» сповільнений.</li>
  <li><b>GPS</b>: годинники на супутниках через швидкість відстають на ~7 мкс на добу, а через слабшу гравітацію поспішають на ~45 мкс. Без поправки +38 мкс/добу навігація помилялася б на кілометри за день.</li>
  <li><b>Літаки</b>: 1971 року Хафеле й Кітінг облетіли Землю з атомними годинниками й побачили розбіжність у десятки наносекунд, як і передбачала теорія.</li></ul>
  <p>Космонавт, що півроку прожив на МКС, повертається «в майбутнє» приблизно на 0,005 секунди. Скромно, але чесно.</p>
  <h2 class="sec">У минуле — тут починаються проблеми</h2>
  <p>Загальна теорія відносності допускає розв'язки із <b>замкненими часоподібними кривими</b> (CTC) — світовими лініями, що повертаються у власне минуле. Перший такий розв'язок знайшов Гедель 1949 року для Всесвіту, що обертається (наш, на щастя, не обертається). Пізніше з'явилися циліндр Тіплера та «прохідні кротовини».</p>
  <p>Морріс, Торн і Юртсевер показали: якщо один вхід кротовини розігнати й повернути (або помістити в сильне гравітаційне поле), між входами виникне зсув у часі, і кротовина стане машиною часу. Але тримати її відкритою може лише <b>екзотична матерія</b> з від'ємною густиною енергії. Квантова теорія допускає таке в малих кількостях (ефект Казимира), а в макроскопічних масштабах — невідомо.</p>
  <h2 class="sec">Парадокси і як із ними впоратися</h2>
  <ul><li><b>Парадокс дідуся</b>: надіслав повідомлення, яке заважає його ж надсиланню. Суперечність.</li>
  <li><b>Принцип самоузгодженості Новікова</b>: у світі з CTC можливі лише несуперечливі історії. Спроба «змінити минуле» зірветься, бо все вже сталося так, як сталося.</li>
  <li><b>Квантові CTC Дойча</b>: квантовий стан, що проходить петлею, має збігтися сам із собою — це умова нерухомої точки. Для змішаних станів розв'язок існує завжди, тож парадокс зникає: «дідусь» виявляється і вбитим, і живим з імовірністю ½. Ціна — нелінійність, через яку такі петлі могли б, наприклад, розрізняти неортогональні стани.</li>
  <li><b>Захист хронології Гокінга</b>: коли машина часу от-от має утворитися, квантові флуктуації вакууму зростають і, схоже, руйнують її. Гокінг жартував, що найкращий доказ — відсутність натовпів туристів із майбутнього.</li></ul>
  <h2 class="sec">Чому мікрохвильовка не спрацює</h2>
  <p>Мікрохвильовка гріє їжу змінним полем частотою близько 2,45 ГГц: молекули води повертаються слідом за полем і віддають енергію сусідам. Енергія кванта — близько 10 мкеВ, це в мільйон разів менше за енергію хімічного зв'язку. Ні чорних дір, ні кривини простору-часу, ні екзотичної матерії. Максимум — гарячий (і, можливо, драглистий) банан.</p>
  <p>Але питання «чому не можна?» — добре. Саме з нього виросли статті нижче.</p>`,
  papersH: 'Наукові статті про машини часу',
  papers: mk([
    'Чи можна з прохідної кротовини зробити машину часу? Так, якщо зсунути один із входів у часі. Але для цього потрібна матерія, що порушує слабку енергетичну умову.',
    'Як поводиться квантова механіка поблизу замкнених часоподібних ліній? Дойч запропонував умову самоузгодженості для матриці густини, яка знімає парадокси.',
    'Гокінг припустив, що закони фізики не дозволяють машин часу: вакуумні флуктуації руйнують їх ще на етапі формування.'
  ], [
    { q: 'Чи допускає загальна теорія відносності подорожі в минуле за допомогою кротовин?', m: 'Аналіз метрики прохідної кротовини; один вхід рухається відносно іншого, що створює зсув власного часу між входами.', r: 'Кротовина перетворюється на машину часу, але тримати горловину відкритою може лише матерія з від\'ємною густиною енергії (порушення слабкої енергетичної умови).', w: 'Перевела питання машин часу з фантастики в серйозну фізику й запустила десятиліття досліджень енергетичних умов.' },
    { q: 'Як описати квантову систему, що проходить замкненою часоподібною лінією?', m: 'Модель квантових схем, у яких частина системи повертається в минуле; на матрицю густини накладається умова нерухомої точки.', r: 'Самоузгоджений розв\'язок існує завжди, і класичні парадокси (як-от парадокс дідуся) зникають, але динаміка стає нелінійною.', w: 'Основа цілої галузі — «квантових обчислень із CTC». Пізніше показано, що такі комп\'ютери розв\'язували б задачі класу PSPACE.' },
    { q: 'Чому ми не зустрічаємо туристів із майбутнього?', m: 'Розрахунок тензора енергії-імпульсу квантових полів поблизу горизонту Коші — межі, за якою з\'явилися б замкнені часоподібні криві.', r: 'Вакуумна енергія розбігається при наближенні до горизонту; зворотна дія на геометрію, схоже, не дає машині часу утворитися.', w: 'Гіпотеза досі не доведена й не спростована: остаточна відповідь потребує квантової теорії гравітації.' }
  ])
}
};
})();
