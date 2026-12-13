/* Переводы модуля «Теория суперструн» (super.js) на английский и украинский. */
TR.en.courses.superstrings = {
  title: 'Superstring theory', sub: 'Supersymmetry, 10 dimensions, M-theory',
  steps: [
    { k: 'You finished string theory and came back for more? Fine. Now let\'s see what the prefix "super" means and why without it everything falls apart.',
      h: `<p>The bosonic string we started with is beautiful, but it has two fatal illnesses:</p>
      <ul><li><b>The tachyon</b>, a state with negative mass squared. It signals that the vacuum is unstable: the system "rolls" somewhere, and we don't know where.</li>
      <li><b>No fermions</b>. All its vibrations are bosons (integer spin). But matter, electrons and quarks, is made of spin-½ fermions.</li></ul>
      <p>One addition cures both: <b>supersymmetry</b>, a symmetry between bosons and fermions. A string with it is called a <b>superstring</b>.</p>`,
      cp: { q: 'Which two problems of the bosonic string does supersymmetry solve?', a: ['The tachyon and the lack of fermions', 'No gravity and no photon', 'Too few dimensions and the string\'s mass', 'No bosons and no electric charge'], why: 'The tachyon makes the vacuum unstable, and without fermions there is no matter. Supersymmetry adds fermions, and the right projection removes the tachyon.' } },
    { k: 'First, supersymmetry itself. No strings, just the idea.',
      h: `<p>Supersymmetry is a transformation Q that turns a boson into a fermion and back, changing the spin by ½:</p>
      <p class="f">Q |boson⟩ = |fermion⟩, &nbsp; Q |fermion⟩ = |boson⟩, &nbsp; {Q, Q†} ∝ P<sub>μ</sub></p>
      <p>The last formula matters: two supersymmetry transformations in a row give a shift in spacetime. So supersymmetry extends the symmetries of spacetime itself; it is not "just another internal symmetry".</p>
      <p>In 1974 Wess and Zumino built the first four-dimensional supersymmetric field theory. If supersymmetry were exact, the electron would have a partner of the same mass, a spin-0 selectron. There is none, so if supersymmetry exists it is <b>broken</b> and the partners are heavier. The Large Hadron Collider hasn't found them yet.</p>`,
      cp: { q: 'How does a supersymmetry transformation change a particle\'s spin?', a: ['By ½', 'By 1', 'It doesn\'t change', 'It doubles'], why: 'Q takes a boson (integer spin) to a fermion (half-integer) and back, so the spin changes by exactly ½.' } },
    { k: 'Now let\'s put supersymmetry on the string. Two names appear here that you\'ll meet constantly: Ramond and Neveu–Schwarz.',
      h: `<p>A string sweeps out a two-dimensional surface in spacetime, the <b>worldsheet</b>. In the bosonic string only the coordinates X<sup>μ</sup> live on it. In 1971 Ramond, and then Neveu and Schwarz, added fermionic fields ψ<sup>μ</sup> to the worldsheet.</p>
      <p>Fermions on a closed loop have two choices of boundary condition, which gives two sectors:</p>
      <ul><li><b>Ramond (R)</b>: periodic conditions. States in this sector are spacetime fermions.</li>
      <li><b>Neveu–Schwarz (NS)</b>: antiperiodic. Bosons come from here.</li></ul>
      <p>The spectrum still contains a tachyon. In 1977 Gliozzi, Scherk and Olive proposed the <b>GSO projection</b>: keep only states with a definite "parity" of the number of fermionic excitations. The tachyon is thrown out, and what remains is supersymmetric: equal numbers of bosons and fermions at every mass level.</p>`,
      cp: { q: 'What does the GSO projection do?', a: ['Removes the tachyon and leaves a supersymmetric spectrum', 'Adds the graviton to the theory', 'Curls up six dimensions', 'Turns open strings into closed ones'], why: 'The projection discards half the states by the parity of the number of fermionic modes, and the tachyon lands in the discarded half.' } },
    { k: 'Why exactly 10 dimensions? You\'re about to work it out yourself. Literally.',
      h: `<p>Quantizing the string produces an <b>anomaly</b>, a quantity that must vanish, otherwise the theory loses its worldsheet symmetry and becomes inconsistent. In a simple count each boson X<sup>μ</sup> contributes 1, each fermion ψ<sup>μ</sup> contributes ½, and auxiliary "ghost" fields subtract a fixed number:</p>
      <p class="f">bosonic: D − 26 = 0 &nbsp; ⇒ &nbsp; D = 26</p>
      <p class="f">superstring: D + D/2 − 15 = 0 &nbsp; ⇒ &nbsp; D = 10</p>
      <p>Move the slider and find where the superstring anomaly vanishes.</p>`,
      task: { t: 'Find the number of dimensions at which the superstring anomaly is zero.' } },
    { k: 'In 1984–1985 it turned out there are exactly five consistent superstrings. Not four, not six. No need to memorize, you need to understand.',
      h: `<table class="tbl"><tr><th>Theory</th><th>Strings</th><th>Supersymmetries</th><th>Feature</th></tr>
      <tr><td>Type I</td><td>open and closed</td><td>1</td><td>group SO(32), unoriented strings</td></tr>
      <tr><td>Type IIA</td><td>closed</td><td>2</td><td>non-chiral: "left" and "right" are symmetric</td></tr>
      <tr><td>Type IIB</td><td>closed</td><td>2</td><td>chiral</td></tr>
      <tr><td>Heterotic SO(32)</td><td>closed</td><td>1</td><td>a mix of bosonic string and superstring</td></tr>
      <tr><td>Heterotic E₈×E₈</td><td>closed</td><td>1</td><td>the phenomenologists' favourite</td></tr></table>
      <p>The <b>heterotic</b> string (Greek for "different kinds"), proposed by Gross, Harvey, Martinec and Rohm in 1985, is cleverly built: waves running one way round the closed string come from the 26-dimensional bosonic string, and waves running the other way from the 10-dimensional superstring. The extra 16 dimensions are curled up on a lattice and produce the gauge group.</p>`,
      cp: { q: 'How many consistent superstring theories in 10 dimensions are known?', a: ['Five', 'One', 'Two', 'Infinitely many'], why: 'Type I, type IIA, type IIB and two heterotic ones, SO(32) and E₈×E₈.' } },
    { k: 'Fine, 10 dimensions. But we see four. Where do the other six go?',
      h: `<p>Six dimensions are curled up into a tiny compact space. To keep one supersymmetry in four dimensions (handy for particle physics), the space must be a <b>Calabi–Yau</b> manifold. Candelas, Horowitz, Strominger and Witten showed this in 1985.</p>
      <ul><li>The shape of the manifold decides which particles and interactions appear in 4D.</li>
      <li>The number of particle <b>generations</b> (we have three: electron, muon, tau with their quarks) is tied to topology: in the simplest models it equals |χ|/2, where χ is the Euler characteristic.</li>
      <li>The size and shape of the curled dimensions are fields (<b>moduli</b>) that must be stabilized, otherwise they would give new long-range forces.</li></ul>
      <p>There is a huge number of ways to curl them up, by some estimates around 10⁵⁰⁰. This is called the string theory <b>landscape</b>, and it's one of its main difficulties: how do you pick our vacuum out of so many?</p>`,
      cp: { q: 'A Calabi–Yau manifold has Euler characteristic χ = −6. How many particle generations does the simplest model give?', a: ['3', '6', '12', '1'], why: 'The number of generations is |χ|/2 = 6/2 = 3, exactly as many as we see.' } },
    { k: 'And now the second superstring revolution. Five theories turned out to be one. See for yourself.',
      h: `<p>In 1995 it emerged that the five theories are linked by <b>dualities</b>: they are really five limits of one theory.</p>
      <ul><li><b>T-duality</b>: IIA on a circle of radius R is equivalent to IIB on a circle of radius ℓₛ²/R. The two heterotic theories are linked the same way.</li>
      <li><b>S-duality</b>: strong coupling of one theory = weak coupling of another. Type I ↔ heterotic SO(32); IIB is dual to itself.</li>
      <li><b>M-theory</b>: at strong coupling IIA grows an 11th dimension. IIA is M-theory on a circle, and heterotic E₈×E₈ is M-theory on an interval (Hořava and Witten, 1996).</li></ul>
      <p>Click the theories in the diagram and see how they are connected.</p>`,
      task: { t: 'Open all six nodes of the duality web, including M-theory.' } },
    { k: 'Mistakes. People love to spread them about superstrings.',
      h: `<ul><li><b>"Supersymmetry has already been found."</b> No. Not a single superpartner has been detected so far.</li>
      <li><b>"If there's no supersymmetry at the LHC, string theory is refuted."</b> No. Supersymmetry may be broken at energies far above what we can reach.</li>
      <li><b>"10 dimensions means parallel worlds."</b> No. They are extra directions in space, just very small ones.</li>
      <li><b>"Five theories are five different universes."</b> No. They are five descriptions of one theory in different limits.</li>
      <li><b>"M-theory is fully formulated."</b> Also no. Its limits and some formulations are known, but there is no complete definition.</li></ul>`,
      cp: { q: 'What is known today about superpartners of particles?', a: ['None has been found yet', 'All have been found', 'The selectron has been found', 'It has been proven they don\'t exist'], why: 'Searches at the LHC continue; if supersymmetry exists, it is broken at higher energies.' } },
    { k: 'Summary. And honestly, I\'m glad you made it this far. This is the frontier of science.',
      h: `<ul><li>Supersymmetry links bosons and fermions and changes spin by ½.</li>
      <li>Fermions on the worldsheet give the R and NS sectors, and the GSO projection removes the tachyon.</li>
      <li>Anomaly cancellation requires 10 dimensions: D + D/2 − 15 = 0.</li>
      <li>Five theories: I, IIA, IIB, heterotic SO(32) and E₈×E₈.</li>
      <li>Six dimensions curl up into a Calabi–Yau; topology sets the number of generations.</li>
      <li>Dualities unite the five theories into one, M-theory in 11 dimensions.</li></ul>
      <p>There are more open questions than answers: how to pick our vacuum, how supersymmetry is broken, how to test the theory by experiment. Perhaps someone taking this course will answer them.</p>` }
  ],
  quiz: [
    { q: 'The critical dimension of the superstring:', a: ['10', '26', '11', '4'], why: 'D + D/2 − 15 = 0 gives D = 10. 26 is for the bosonic string, 11 for M-theory.' },
    { q: 'Which superstring sector gives spacetime fermions?', a: ['Ramond (R)', 'Neveu–Schwarz (NS)', 'The ghost sector', 'The tachyon sector'], why: 'Periodic boundary conditions (R) give spinor states, i.e. fermions.' },
    { q: 'What is the heterotic string?', a: ['A closed string with bosonic (26D) vibrations on one side and superstring (10D) vibrations on the other', 'An open string with charges at its ends', 'A string in 11 dimensions', 'A string without supersymmetry'], why: 'Gross, Harvey, Martinec and Rohm, 1985.' },
    { q: 'Which duality links type IIA and type IIB?', a: ['T-duality', 'S-duality', 'AdS/CFT', 'None'], why: 'IIA on a circle of radius R is equivalent to IIB on a circle of radius ℓₛ²/R.' },
    { q: 'What is type IIA at strong coupling?', a: ['M-theory on a circle (11 dimensions)', 'The bosonic string', 'Type I', 'Quantum electrodynamics'], why: 'The radius of the 11th dimension grows with the coupling constant.' },
    { q: 'Why are the six dimensions curled up into a Calabi–Yau manifold specifically?', a: ['So that one supersymmetry survives in 4D', 'Because it is the smallest', 'To remove gravity', 'To produce a tachyon'], why: 'Candelas, Horowitz, Strominger and Witten, 1985.' },
    { q: 'What is the string theory "landscape"?', a: ['The huge number of possible vacua from different ways of curling up', 'A map of all strings in the Universe', 'A plot of string energy', 'The five superstring theories'], why: 'Estimates give around 10⁵⁰⁰ vacua, and it\'s unclear how to pick ours.' },
    { q: 'Who built the first supersymmetric field theory in 4D?', a: ['Wess and Zumino', 'Green and Schwarz', 'Einstein and Rosen', 'Heisenberg and Pauli'], why: 'Their 1974 paper on supergauge transformations in four dimensions.' }
  ],
  cheat: [
    ['Supersymmetry', 'Q|boson⟩ = |fermion⟩, spin changes by ½; {Q, Q†} ∝ P'],
    ['Sectors', 'R (periodic): fermions; NS (antiperiodic): bosons'],
    ['GSO projection', 'removes the tachyon, the spectrum becomes supersymmetric'],
    ['Critical dimension', 'bosonic D = 26; superstring D + D/2 − 15 = 0 ⇒ D = 10'],
    ['Five theories', 'I, IIA, IIB, heterotic SO(32) and E₈×E₈'],
    ['Calabi–Yau', '6 curled-up dimensions, generations = |χ|/2'],
    ['Dualities', 'T: IIA ↔ IIB, HO ↔ HE; S: I ↔ HO, IIB ↔ IIB'],
    ['M-theory', '11D; IIA = M on a circle, HE = M on an interval']
  ],
  papers: [
    'Ramond built a dual model for fermions: an analogue of the Dirac equation for a string. This gave the R sector and, in effect, the first ideas of worldsheet supersymmetry.',
    'Neveu and Schwarz proposed a dual model with antiperiodic fermions to describe pions. This is the NS sector of the superstring.',
    'The first four-dimensional supersymmetric field theory. It showed that a symmetry between bosons and fermions is possible in ordinary spacetime.',
    'Gliozzi, Scherk and Olive proposed a projection of the spectrum (GSO) that removes the tachyon and makes the string spectrum supersymmetric in spacetime.',
    'The authors built the heterotic string: left-moving modes bosonic (26D), right-moving modes superstring (10D). This gives the gauge groups SO(32) and E₈×E₈.',
    'Curling six dimensions into a Calabi–Yau manifold leaves one supersymmetry in 4D and gives realistic models with particle generations.',
    'The E₈×E₈ heterotic string at strong coupling is M-theory on an interval, with one E₈ group living at each end of the interval.'
  ],
  pd: [
    { q: 'Can fermions be included in dual (string) models of hadrons?', m: 'Generalizing the Dirac equation to a string using operators that depend on the position along the string; building an algebra analogous to the Virasoro algebra.', r: 'A model of free fermions with periodic boundary conditions and a new algebra, later understood as superconformal.', w: 'The first step towards superstrings. The Ramond sector still bears his name.' },
    { q: 'How do you build a consistent dual model of mesons (pions) with fermionic degrees of freedom?', m: 'Adding anticommuting operators to the bosonic dual model and checking that the amplitudes factorize.', r: 'A new model with a better spectrum than Veneziano\'s; together with Ramond\'s model it forms the RNS superstring.', w: 'Together with Ramond\'s work, the foundation of the Ramond–Neveu–Schwarz formalism.' },
    { q: 'Can the "supergauge" symmetries of the string worldsheet be carried over to a four-dimensional field theory?', m: 'Constructing transformations that mix scalar and spinor fields, and a Lagrangian invariant under them.', r: 'The Wess–Zumino model: interacting scalars and a fermion with equal masses, free of many divergences.', w: 'The start of supersymmetric particle physics; supersymmetric extensions of the Standard Model were later built on it.' },
    { q: 'How do you get rid of the tachyon in the RNS model and connect it to spacetime supersymmetry?', m: 'Selecting states by the parity of the number of fermionic excitations and counting states at each mass level.', r: 'The tachyon disappears, and the numbers of bosonic and fermionic states match at every level, a sign of supersymmetry.', w: 'Without the GSO projection there are no superstrings in their modern form.' },
    { q: 'Can large gauge groups come from a closed string alone?', m: 'Combining a left-moving bosonic string with a right-moving superstring; the extra 16 dimensions are compactified on an even self-dual lattice.', r: 'Two new consistent theories with groups SO(32) and E₈×E₈.', w: 'Heterotic E₈×E₈ became the main candidate for describing real particle physics.' },
    { q: 'How do you get a four-dimensional world like ours from the 10-dimensional heterotic string?', m: 'Analysing the conditions for supersymmetry to survive compactification; deriving the SU(3) holonomy requirement for the six-dimensional space.', r: 'The curled-up dimensions must form a Calabi–Yau manifold; the number of generations is tied to the Euler characteristic.', w: 'The start of string phenomenology; Calabi–Yau manifolds also became central objects in mathematics.' },
    { q: 'What does the E₈×E₈ heterotic string become at strong coupling?', m: 'Analysing anomalies and the strong-coupling limit; comparing with 11-dimensional supergravity on a manifold with boundaries.', r: 'An 11th dimension appears as an interval; the E₈ gauge fields live on the two ten-dimensional boundaries.', w: 'A key piece of the duality web and the basis of "brane worlds" in cosmology.' }
  ]
};

/* ---------- Українська ---------- */
TR.uk.courses.superstrings = {
  title: 'Теорія суперструн', sub: 'Суперсиметрія, 10 вимірів, M-теорія',
  steps: [
    { k: 'Ти пройшов теорію струн і прийшов по добавку? Гаразд. Тепер розберемося, що означає префікс «супер» і чому без нього все розвалюється.',
      h: `<p>Бозонна струна, з якої ми починали, гарна, але має дві смертельні хвороби:</p>
      <ul><li><b>Тахіон</b> — стан із від'ємним квадратом маси. Це ознака того, що вакуум нестійкий: система «скочується» кудись, і ми не знаємо куди.</li>
      <li><b>Немає ферміонів</b>. Усі її коливання — бозони (цілий спін). А речовина — електрони, кварки — складається з ферміонів зі спіном ½.</li></ul>
      <p>Обидві проблеми розв'язує одне доповнення: <b>суперсиметрія</b>, симетрія між бозонами та ферміонами. Струна з нею називається <b>суперструною</b>.</p>`,
      cp: { q: 'Які дві проблеми бозонної струни розв\'язує суперсиметрія?', a: ['Тахіон і відсутність ферміонів', 'Відсутність гравітації та фотона', 'Замале число вимірів і маса струни', 'Відсутність бозонів та електричного заряду'], why: 'Тахіон робить вакуум нестійким, а без ферміонів немає речовини. Суперсиметрія додає ферміони, а правильна проєкція прибирає тахіон.' } },
    { k: 'Спершу сама суперсиметрія. Без струн, просто як ідея.',
      h: `<p>Суперсиметрія — це перетворення Q, яке перетворює бозон на ферміон і навпаки, змінюючи спін на ½:</p>
      <p class="f">Q |бозон⟩ = |ферміон⟩, &nbsp; Q |ферміон⟩ = |бозон⟩, &nbsp; {Q, Q†} ∝ P<sub>μ</sub></p>
      <p>Остання формула важлива: дві суперсиметрії поспіль дають зсув у просторі-часі. Отже, суперсиметрія — розширення симетрій самого простору-часу, а не «ще одна внутрішня симетрія».</p>
      <p>1974 року Весс і Зуміно побудували першу чотиривимірну суперсиметричну теорію поля. Якби суперсиметрія була точною, електрон мав би партнера тієї ж маси — селектрон зі спіном 0. Його немає, тож якщо суперсиметрія існує, вона <b>порушена</b>, а партнери важчі. На Великому адронному колайдері їх поки не знайшли.</p>`,
      cp: { q: 'Як змінюється спін частинки під дією перетворення суперсиметрії?', a: ['На ½', 'На 1', 'Не змінюється', 'Подвоюється'], why: 'Q переводить бозон (цілий спін) у ферміон (півцілий) і назад, тому спін змінюється рівно на ½.' } },
    { k: 'Тепер посадимо суперсиметрію на струну. Тут з\'являться два прізвища, які ти зустрічатимеш постійно: Рамон і Невьо — Шварц.',
      h: `<p>Струна замітає в просторі-часі двовимірну поверхню — <b>світовий аркуш</b>. У бозонній струні на ньому живуть лише координати X<sup>μ</sup>. 1971 року Рамон, а потім Невьо і Шварц додали на світовий аркуш ферміонні поля ψ<sup>μ</sup>.</p>
      <p>Ферміони на замкненій лінії мають два варіанти граничних умов, і виходить два сектори:</p>
      <ul><li><b>Рамон (R)</b> — періодичні умови. Стани цього сектора — ферміони простору-часу.</li>
      <li><b>Невьо — Шварц (NS)</b> — антиперіодичні. Звідси бозони.</li></ul>
      <p>Спектр усе ще містить тахіон. 1977 року Гліоцці, Шерк і Олів запропонували <b>GSO-проєкцію</b>: залишити тільки стани з певною «парністю» числа ферміонних збуджень. Тахіон викидається, а решта спектра виявляється суперсиметричною: бозонів і ферміонів на кожному рівні маси порівну.</p>`,
      cp: { q: 'Що робить GSO-проєкція?', a: ['Прибирає тахіон і залишає суперсиметричний спектр', 'Додає в теорію гравітон', 'Згортає шість вимірів', 'Перетворює відкриті струни на замкнені'], why: 'Проєкція відкидає половину станів за парністю числа ферміонних мод, і тахіон потрапляє у відкинуту половину.' } },
    { k: 'Чому саме 10 вимірів? Зараз ти порахуєш це сам. Буквально.',
      h: `<p>Під час квантування струни виникає <b>аномалія</b> — величина, яка має дорівнювати нулю, інакше теорія втрачає симетрію світового аркуша і стає суперечливою. У простому підрахунку кожен бозон X<sup>μ</sup> додає 1, кожен ферміон ψ<sup>μ</sup> — ½, а допоміжні поля-«привиди» віднімають сталу:</p>
      <p class="f">бозонна: D − 26 = 0 &nbsp; ⇒ &nbsp; D = 26</p>
      <p class="f">суперструна: D + D/2 − 15 = 0 &nbsp; ⇒ &nbsp; D = 10</p>
      <p>Рухай повзунок і знайди, де аномалія суперструни зникає.</p>`,
      task: { t: 'Знайди число вимірів, за якого аномалія суперструни дорівнює нулю.' } },
    { k: 'У 1984–1985 роках виявилося, що несуперечливих суперструн рівно п\'ять. Не чотири, не шість. Запам\'ятовувати не треба — треба розуміти.',
      h: `<table class="tbl"><tr><th>Теорія</th><th>Струни</th><th>Суперсиметрії</th><th>Особливість</th></tr>
      <tr><td>Тип I</td><td>відкриті й замкнені</td><td>1</td><td>група SO(32), струни неорієнтовані</td></tr>
      <tr><td>Тип IIA</td><td>замкнені</td><td>2</td><td>не хіральна: «ліве» і «праве» симетричні</td></tr>
      <tr><td>Тип IIB</td><td>замкнені</td><td>2</td><td>хіральна</td></tr>
      <tr><td>Гетеротична SO(32)</td><td>замкнені</td><td>1</td><td>суміш бозонної струни й суперструни</td></tr>
      <tr><td>Гетеротична E₈×E₈</td><td>замкнені</td><td>1</td><td>улюблениця феноменологів</td></tr></table>
      <p><b>Гетеротична</b> (від грецького «різнорідний») струна, яку запропонували Ґросс, Гарві, Мартінец і Ром 1985 року, влаштована хитро: хвилі, що біжать замкненою струною в один бік, — від 26-вимірної бозонної струни, а в інший — від 10-вимірної суперструни. Зайві 16 вимірів згорнуті на ґратку і породжують калібрувальну групу.</p>`,
      cp: { q: 'Скільки несуперечливих теорій суперструн у 10 вимірах відомо?', a: ['П\'ять', 'Одна', 'Дві', 'Нескінченно багато'], why: 'Тип I, тип IIA, тип IIB і дві гетеротичні — SO(32) та E₈×E₈.' } },
    { k: 'Гаразд, 10 вимірів. А ми бачимо чотири. Куди подіти шість?',
      h: `<p>Шість вимірів згортають у крихітний компактний простір. Щоб у чотирьох вимірах залишилася одна суперсиметрія (це зручно для фізики частинок), простір має бути многовидом <b>Калабі — Яу</b>. Це показали Канделас, Горовіц, Строминджер і Віттен 1985 року.</p>
      <ul><li>Форма многовиду визначає, які частинки та взаємодії вийдуть у 4D.</li>
      <li>Число <b>поколінь</b> частинок (у нас їх три: електрон, мюон, тау зі своїми кварками) пов'язане з топологією: у найпростіших моделях воно дорівнює |χ|/2, де χ — ейлерова характеристика.</li>
      <li>Розміри й форма згорнутих вимірів — це поля (<b>модулі</b>), які треба стабілізувати, інакше вони дали б нові далекосяжні сили.</li></ul>
      <p>Варіантів згортання величезна кількість, за деякими оцінками близько 10⁵⁰⁰. Це називають <b>ландшафтом</b> теорії струн, і це одна з головних її труднощів: як серед стількох вакуумів вибрати наш?</p>`,
      cp: { q: 'Многовид Калабі — Яу має ейлерову характеристику χ = −6. Скільки поколінь частинок дає найпростіша модель?', a: ['3', '6', '12', '1'], why: 'Число поколінь дорівнює |χ|/2 = 6/2 = 3 — рівно стільки, скільки ми бачимо.' } },
    { k: 'А тепер — друга суперструнна революція. П\'ять теорій виявилися однією. Подивись сам.',
      h: `<p>1995 року з'ясувалося, що п'ять теорій пов'язані <b>дуальностями</b>: насправді це п'ять границь однієї теорії.</p>
      <ul><li><b>T-дуальність</b>: IIA на колі радіуса R еквівалентна IIB на колі радіуса ℓₛ²/R. Так само пов'язані дві гетеротичні.</li>
      <li><b>S-дуальність</b>: сильний зв'язок однієї теорії = слабкий зв'язок іншої. Тип I ↔ гетеротична SO(32); IIB дуальна сама собі.</li>
      <li><b>M-теорія</b>: за сильного зв'язку в IIA виростає 11-й вимір. IIA — це M-теорія на колі, а гетеротична E₈×E₈ — M-теорія на відрізку (Горжава і Віттен, 1996).</li></ul>
      <p>Натискай на теорії на схемі й дивись, як вони пов'язані.</p>`,
      task: { t: 'Відкрий усі шість вузлів мережі дуальностей, зокрема M-теорію.' } },
    { k: 'Помилки. Про суперструни їх розповідають особливо охоче.',
      h: `<ul><li><b>«Суперсиметрію вже знайшли».</b> Ні. Жодного суперпартнера поки не виявлено.</li>
      <li><b>«Якщо суперсиметрії немає на ВАК, теорію струн спростовано».</b> Ні. Суперсиметрія може бути порушена на енергіях, значно вищих за доступні.</li>
      <li><b>«10 вимірів — це паралельні світи».</b> Ні. Це додаткові напрямки в просторі, просто дуже малі.</li>
      <li><b>«П'ять теорій — п'ять різних всесвітів».</b> Ні. Це п'ять описів однієї теорії в різних границях.</li>
      <li><b>«M-теорію повністю сформульовано».</b> Теж ні. Відомі її границі й деякі формулювання, але повного означення немає.</li></ul>`,
      cp: { q: 'Що на сьогодні відомо про суперпартнерів частинок?', a: ['Жодного поки не знайдено', 'Знайдено всіх', 'Знайдено селектрон', 'Доведено, що їх не існує'], why: 'Пошуки на ВАК тривають; якщо суперсиметрія існує, вона порушена на вищих енергіях.' } },
    { k: 'Підсумок. І, чесно, я рада, що ти дійшов сюди. Це вже передній край науки.',
      h: `<ul><li>Суперсиметрія пов'язує бозони й ферміони та змінює спін на ½.</li>
      <li>Ферміони на світовому аркуші дають сектори R і NS, а GSO-проєкція прибирає тахіон.</li>
      <li>Скорочення аномалії вимагає 10 вимірів: D + D/2 − 15 = 0.</li>
      <li>П'ять теорій: I, IIA, IIB, гетеротичні SO(32) та E₈×E₈.</li>
      <li>Шість вимірів згортаються в Калабі — Яу; топологія задає число поколінь.</li>
      <li>Дуальності об'єднують п'ять теорій в одну, M-теорію в 11 вимірах.</li></ul>
      <p>Відкритих питань більше, ніж відповідей: як вибрати наш вакуум, як порушується суперсиметрія, як перевірити теорію на досліді. Можливо, відповість хтось із тих, хто проходить цей курс.</p>` }
  ],
  quiz: [
    { q: 'Критична розмірність суперструни:', a: ['10', '26', '11', '4'], why: 'D + D/2 − 15 = 0 дає D = 10. 26 — у бозонної струни, 11 — у M-теорії.' },
    { q: 'Який сектор суперструни дає ферміони простору-часу?', a: ['Рамон (R)', 'Невьо — Шварц (NS)', 'Сектор привидів', 'Тахіонний'], why: 'Періодичні граничні умови (R) дають спінорні стани — ферміони.' },
    { q: 'Що таке гетеротична струна?', a: ['Замкнена струна, в якої коливання в один бік бозонні (26D), а в інший — суперструнні (10D)', 'Відкрита струна із зарядами на кінцях', 'Струна в 11 вимірах', 'Струна без суперсиметрії'], why: 'Ґросс, Гарві, Мартінец і Ром, 1985.' },
    { q: 'Яка дуальність пов\'язує тип IIA і тип IIB?', a: ['T-дуальність', 'S-дуальність', 'AdS/CFT', 'Жодна'], why: 'IIA на колі радіуса R еквівалентна IIB на колі радіуса ℓₛ²/R.' },
    { q: 'Чим є тип IIA за сильного зв\'язку?', a: ['M-теорією на колі (11 вимірів)', 'Бозонною струною', 'Типом I', 'Квантовою електродинамікою'], why: 'Радіус 11-го виміру зростає разом зі сталою зв\'язку.' },
    { q: 'Навіщо шість вимірів згортають саме в многовид Калабі — Яу?', a: ['Щоб у 4D збереглася одна суперсиметрія', 'Бо він найменший', 'Щоб прибрати гравітацію', 'Щоб з\'явився тахіон'], why: 'Канделас, Горовіц, Строминджер і Віттен, 1985.' },
    { q: 'Що таке «ландшафт» теорії струн?', a: ['Величезна кількість можливих вакуумів від різних способів згортання', 'Мапа всіх струн у Всесвіті', 'Графік енергії струни', 'П\'ять теорій суперструн'], why: 'Оцінки дають близько 10⁵⁰⁰ вакуумів, і незрозуміло, як вибрати наш.' },
    { q: 'Хто побудував першу суперсиметричну теорію поля в 4D?', a: ['Весс і Зуміно', 'Ґрін і Шварц', 'Ейнштейн і Розен', 'Гайзенберг і Паулі'], why: 'Стаття 1974 року про суперперетворення в чотирьох вимірах.' }
  ],
  cheat: [
    ['Суперсиметрія', 'Q|бозон⟩ = |ферміон⟩, спін змінюється на ½; {Q, Q†} ∝ P'],
    ['Сектори', 'R (періодичні) — ферміони; NS (антиперіодичні) — бозони'],
    ['GSO-проєкція', 'прибирає тахіон, спектр стає суперсиметричним'],
    ['Критична розмірність', 'бозонна D = 26; суперструна D + D/2 − 15 = 0 ⇒ D = 10'],
    ['П\'ять теорій', 'I, IIA, IIB, гетеротичні SO(32) та E₈×E₈'],
    ['Калабі — Яу', '6 згорнутих вимірів, покоління = |χ|/2'],
    ['Дуальності', 'T: IIA ↔ IIB, HO ↔ HE; S: I ↔ HO, IIB ↔ IIB'],
    ['M-теорія', '11D; IIA = M на колі, HE = M на відрізку']
  ],
  papers: [
    'Рамон побудував дуальну модель для ферміонів: аналог рівняння Дірака для струни. Звідси сектор R і, по суті, перші ідеї суперсиметрії на світовому аркуші.',
    'Невьо і Шварц запропонували дуальну модель з антиперіодичними ферміонами для опису піонів. Це сектор NS суперструни.',
    'Перша чотиривимірна суперсиметрична теорія поля. Показано, що симетрія між бозонами й ферміонами можлива у звичайному просторі-часі.',
    'Гліоцці, Шерк і Олів запропонували проєкцію спектра (GSO), яка прибирає тахіон і робить спектр струни суперсиметричним у просторі-часі.',
    'Автори побудували гетеротичну струну: ліві моди бозонні (26D), праві — суперструнні (10D). Виходять калібрувальні групи SO(32) та E₈×E₈.',
    'Згортання шести вимірів у многовид Калабі — Яу залишає в 4D одну суперсиметрію і дає реалістичні моделі з поколіннями частинок.',
    'Гетеротична струна E₈×E₈ за сильного зв\'язку — це M-теорія на відрізку, а на двох кінцях відрізка живе по одній групі E₈.'
  ],
  pd: [
    { q: 'Чи можна включити ферміони в дуальні (струнні) моделі адронів?', m: 'Узагальнення рівняння Дірака на струну за допомогою операторів, що залежать від координати вздовж струни; побудова алгебри, аналогічної алгебрі Вірасоро.', r: 'Модель вільних ферміонів із періодичними граничними умовами та нова алгебра, пізніше зрозуміла як суперконформна.', w: 'Перший крок до суперструн. Сектор Рамона досі носить його ім\'я.' },
    { q: 'Як побудувати узгоджену дуальну модель мезонів (піонів) із ферміонними ступенями вільності?', m: 'Додавання антикомутуючих операторів до бозонної дуальної моделі та перевірка факторизації амплітуд.', r: 'Нова модель із кращим спектром, ніж у Венеціано; разом із моделлю Рамона вона утворює суперструну RNS.', w: 'Разом із роботою Рамона — фундамент формалізму Рамона — Невьо — Шварца.' },
    { q: 'Чи можна перенести «суперкалібрувальні» симетрії зі струнного світового аркуша в чотиривимірну теорію поля?', m: 'Побудова перетворень, що змішують скалярні та спінорні поля, і лагранжіана, інваріантного щодо них.', r: 'Модель Весса — Зуміно: взаємодійні скаляри й ферміон з однаковими масами, без багатьох розбіжностей.', w: 'Початок суперсиметричної фізики частинок; на її основі пізніше побудовано суперсиметричні розширення Стандартної моделі.' },
    { q: 'Як позбутися тахіона в моделі RNS і пов\'язати її із суперсиметрією в просторі-часі?', m: 'Відбір станів за парністю числа ферміонних збуджень і підрахунок станів на кожному рівні маси.', r: 'Тахіон зникає, а кількість бозонних і ферміонних станів збігається на кожному рівні — ознака суперсиметрії.', w: 'Без GSO-проєкції немає суперструн у сучасному вигляді.' },
    { q: 'Чи можна отримати великі калібрувальні групи лише із замкненої струни?', m: 'Комбінація лівої бозонної та правої суперструни; зайві 16 вимірів компактифіковано на парній самодуальній ґратці.', r: 'Дві нові несуперечливі теорії з групами SO(32) та E₈×E₈.', w: 'Гетеротична E₈×E₈ стала головною кандидаткою на опис реальної фізики частинок.' },
    { q: 'Як отримати з 10-вимірної гетеротичної струни чотиривимірний світ, схожий на наш?', m: 'Аналіз умов збереження суперсиметрії під час компактифікації; виведення вимоги голономії SU(3) для шестивимірного простору.', r: 'Згорнуті виміри мають утворювати многовид Калабі — Яу; число поколінь пов\'язане з ейлеровою характеристикою.', w: 'Початок струнної феноменології; многовиди Калабі — Яу стали центральним об\'єктом і в математиці.' },
    { q: 'Чим стає гетеротична струна E₈×E₈ за сильного зв\'язку?', m: 'Аналіз аномалій і границі сильного зв\'язку; порівняння з 11-вимірною супергравітацією на многовиді з межами.', r: 'З\'являється 11-й вимір у вигляді відрізка; калібрувальні поля E₈ живуть на двох десятивимірних межах.', w: 'Ключовий елемент мережі дуальностей і основа «бранових світів» у космології.' }
  ]
};
