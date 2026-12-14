/* Units of measurement: highlight units after numbers, show a hover card and an expanded card on click.
   Loaded after app.js; uses LANG, COURSE, BY, openModal, closeModal, $, $$. */
const UPRE = {
  T: [12, 'тера', 'tera', 'тера'], G: [9, 'гига', 'giga', 'гіга'], M: [6, 'мега', 'mega', 'мега'], k: [3, 'кило', 'kilo', 'кіло'],
  m: [-3, 'милли', 'milli', 'мілі'], μ: [-6, 'микро', 'micro', 'мікро'], n: [-9, 'нано', 'nano', 'нано'], p: [-12, 'пико', 'pico', 'піко'], f: [-15, 'фемто', 'femto', 'фемто']
};
const UPRE_SYM = { ru: { T: 'Т', G: 'Г', M: 'М', k: 'к', m: 'м', μ: 'мк', n: 'н', p: 'п', f: 'ф' }, uk: { T: 'Т', G: 'Г', M: 'М', k: 'к', m: 'м', μ: 'мк', n: 'н', p: 'п', f: 'ф' }, en: { T: 'T', G: 'G', M: 'M', k: 'k', m: 'm', μ: 'μ', n: 'n', p: 'p', f: 'f' } };
const USYM = {
  m: { ru: 'м', uk: 'м', en: 'm' }, eV: { ru: 'эВ', uk: 'еВ', en: 'eV' }, J: { ru: 'Дж', uk: 'Дж', en: 'J' }, s: { ru: 'с', uk: 'с', en: 's' },
  Hz: { ru: 'Гц', uk: 'Гц', en: 'Hz' }, V: { ru: 'В', uk: 'В', en: 'V' }, W: { ru: 'Вт', uk: 'Вт', en: 'W' }, K: { ru: 'К', uk: 'К', en: 'K' },
  g: { ru: 'г', uk: 'г', en: 'g' }, ms: { ru: 'м/с', uk: 'м/с', en: 'm/s' }, A: { ru: 'Å', uk: 'Å', en: 'Å' }
};
const UT = {
ru: {
  hint: 'Нажми, чтобы узнать больше', measures: 'Величина', def: 'Определение', ex: 'Масштабы', use: 'Где используется', hist: 'История', inCourse: 'Встречается в уроках', none: 'пока только здесь', close: 'Понятно', prefix: 'Приставка',
  u: {
    m: { n: 'метр', q: 'длина', d: 'Расстояние, которое свет проходит в вакууме за 1/299 792 458 секунды.',
      ex: 'Атом водорода около 10⁻¹⁰ м, ядро около 10⁻¹⁵ м, видимый свет 380–750 нм, планковская длина 1,6·10⁻³⁵ м.',
      use: 'Везде. В квантовой физике чаще встречаются нанометры (свет, молекулы), пикометры (атомы) и фемтометры (ядра).',
      hist: 'Метр ввели во Франции в 1790-х как одну десятимиллионную часть четверти меридиана. В 1889 году эталоном стал платино-иридиевый стержень, в 1960-м — длина волны излучения криптона-86, а с 1983 года метр определяют через скорость света.' },
    eV: { n: 'электронвольт', q: 'энергия', d: 'Энергия, которую получает электрон, пройдя разность потенциалов 1 В. Ровно 1,602176634·10⁻¹⁹ Дж.',
      ex: 'Фотон видимого света 1,6–3,3 эВ, ионизация водорода 13,6 эВ, масса электрона 0,511 МэВ, протона 938 МэВ, столкновения на БАК 13,6 ТэВ.',
      use: 'Атомная физика и химия (эВ), ядерная физика (МэВ), физика частиц (ГэВ и ТэВ). Массы частиц часто пишут в эВ/c².',
      hist: 'Единица появилась в первой половине XX века, когда физики стали разгонять электроны и ионы напряжением: энергию удобно мерить прямо в вольтах. С 2019 года, когда заряд электрона зафиксировали точно, электронвольт тоже точно выражается в джоулях.' },
    J: { n: 'джоуль', q: 'энергия, работа, теплота', d: 'Работа силы в 1 ньютон на пути 1 метр. 1 Дж = 1 кг·м²/с².',
      ex: 'Поднять яблоко массой 100 г на 1 м — около 1 Дж. Один фотон зелёного света — около 4·10⁻¹⁹ Дж.',
      use: 'Основная единица энергии СИ. В микромире джоули неудобно малы, поэтому там переходят на электронвольты.',
      hist: 'Названа в честь Джеймса Прескотта Джоуля, который в 1840-х измерил механический эквивалент теплоты и показал, что тепло — форма энергии. Название закрепили международные конгрессы конца XIX века.' },
    s: { n: 'секунда', q: 'время', d: 'Время 9 192 631 770 колебаний излучения перехода между сверхтонкими уровнями атома цезия-133.',
      ex: 'Свет проходит 30 см за 1 нс. Мюон живёт около 2,2 мкс. Атомные часы ошибаются на секунду за миллионы лет и точнее.',
      use: 'Везде. В квантовой физике важны фемто- и аттосекунды: за столько происходят движения электронов в атомах.',
      hist: 'Раньше секунда была 1/86 400 средних суток. Вращение Земли неравномерно, поэтому в 1967 году секунду определили через атом цезия. Первые цезиевые часы построили Эссен и Парри в 1955 году.' },
    Hz: { n: 'герц', q: 'частота', d: 'Одно колебание в секунду. 1 Гц = 1/с.',
      ex: 'Сетевой ток 50 Гц, Wi-Fi 2,4 и 5 ГГц, зелёный свет около 5,6·10¹⁴ Гц.',
      use: 'Колебания, волны, свет. В формуле E = hν частота фотона в герцах сразу даёт энергию в джоулях.',
      hist: 'Названа в честь Генриха Герца, который в 1886–1888 годах экспериментально получил и обнаружил электромагнитные волны. Название утвердили в 1930 году, в СИ — с 1960 года.' },
    V: { n: 'вольт', q: 'напряжение, разность потенциалов', d: 'Напряжение, при котором заряд 1 кулон получает энергию 1 джоуль. 1 В = 1 Дж/Кл.',
      ex: 'Батарейка 1,5 В, розетка 220–230 В, запирающее напряжение в фотоэффекте — единицы вольт.',
      use: 'Электрические цепи, ускорители, фотоэффект: запирающее напряжение в вольтах численно равно энергии электронов в эВ.',
      hist: 'Названа в честь Алессандро Вольты, который в 1800 году собрал вольтов столб — первую батарею. Единицу утвердил Международный электрический конгресс 1881 года.' },
    W: { n: 'ватт', q: 'мощность', d: 'Энергия 1 джоуль за 1 секунду. 1 Вт = 1 Дж/с.',
      ex: 'Лазерная указка 1–5 мВт, лампа 10 Вт, Солнце около 3,8·10²⁶ Вт.',
      use: 'Мощность излучения и приборов. Зная мощность лазера и энергию фотона, можно посчитать, сколько фотонов он испускает в секунду.',
      hist: 'Названа в честь Джеймса Уатта, усовершенствовавшего паровую машину в XVIII веке. Название предложили в 1882 году, в СИ — с 1960 года.' },
    K: { n: 'кельвин', q: 'температура', d: 'Абсолютная температура. С 2019 года определяется через постоянную Больцмана k = 1,380649·10⁻²³ Дж/К. 0 К = −273,15 °C.',
      ex: 'Реликтовое излучение 2,7 К, жидкий гелий 4,2 К, комната около 293 К, поверхность Солнца около 5800 К.',
      use: 'Тепловое излучение (закон Вина), сверхпроводимость, квантовые компьютеры, которые охлаждают до сотых долей кельвина.',
      hist: 'Названа в честь Уильяма Томсона, лорда Кельвина, который в 1848 году предложил абсолютную шкалу температур. До 1967 года единицу называли «градус Кельвина».' },
    g: { n: 'грамм', q: 'масса', d: 'Основная единица массы — килограмм. С 2019 года он определяется через постоянную Планка h = 6,62607015·10⁻³⁴ Дж·с.',
      ex: 'Электрон 9,1·10⁻³¹ кг, протон 1,67·10⁻²⁷ кг, пылинка около 1 мкг.',
      use: 'Масса частиц. В физике частиц её чаще выражают в эВ/c², потому что E = mc².',
      hist: 'В 1795 году грамм определили как массу кубического сантиметра воды. С 1889 года эталоном был платино-иридиевый цилиндр в Севре. В 2019 году килограмм привязали к постоянной Планка — квантовая физика теперь определяет, сколько весит килограмм.' },
    ms: { n: 'метр в секунду', q: 'скорость', d: 'Расстояние в метрах, пройденное за одну секунду.',
      ex: 'Пешеход 1,5 м/с, звук в воздухе 343 м/с, электрон в атоме водорода 2,2·10⁶ м/с, свет ровно 299 792 458 м/с.',
      use: 'Скорости частиц и волн. Длина волны де Бройля λ = h/(mv) считается со скоростью в м/с.',
      hist: 'Производная единица СИ. Скорость света с 1983 года задана точно, и через неё определён сам метр.' },
    A: { n: 'ангстрем', q: 'длина', d: '1 Å = 10⁻¹⁰ м = 0,1 нм. Не входит в СИ, но очень удобен для атомов.',
      ex: 'Радиус атома водорода около 0,53 Å, межатомные расстояния в кристаллах 1–3 Å.',
      use: 'Кристаллография, химия, рентгеновская дифракция, спектроскопия.',
      hist: 'Назван в честь шведского физика Андерса Йонаса Ангстрема, который в 1868 году опубликовал атлас длин волн солнечного спектра в единицах 10⁻¹⁰ м.' }
  }
},
en: {
  hint: 'Click to learn more', measures: 'Quantity', def: 'Definition', ex: 'Scales', use: 'Where it is used', hist: 'History', inCourse: 'Appears in lessons', none: 'only here so far', close: 'Got it', prefix: 'Prefix',
  u: {
    m: { n: 'metre', q: 'length', d: 'The distance light travels in vacuum in 1/299,792,458 of a second.',
      ex: 'A hydrogen atom is about 10⁻¹⁰ m, a nucleus about 10⁻¹⁵ m, visible light 380–750 nm, the Planck length 1.6·10⁻³⁵ m.',
      use: 'Everywhere. Quantum physics mostly uses nanometres (light, molecules), picometres (atoms) and femtometres (nuclei).',
      hist: 'The metre was introduced in France in the 1790s as one ten-millionth of a quarter meridian. In 1889 a platinum-iridium bar became the standard, in 1960 the wavelength of krypton-86 light, and since 1983 the metre is defined through the speed of light.' },
    eV: { n: 'electronvolt', q: 'energy', d: 'The energy an electron gains crossing a potential difference of 1 V. Exactly 1.602176634·10⁻¹⁹ J.',
      ex: 'A visible-light photon 1.6–3.3 eV, hydrogen ionization 13.6 eV, electron mass 0.511 MeV, proton 938 MeV, LHC collisions 13.6 TeV.',
      use: 'Atomic physics and chemistry (eV), nuclear physics (MeV), particle physics (GeV and TeV). Particle masses are often given in eV/c².',
      hist: 'The unit appeared in the first half of the 20th century, when physicists began accelerating electrons and ions with voltage: it was handy to measure energy straight in volts. Since 2019, with the electron charge fixed exactly, the electronvolt is also exact in joules.' },
    J: { n: 'joule', q: 'energy, work, heat', d: 'The work done by a force of 1 newton over 1 metre. 1 J = 1 kg·m²/s².',
      ex: 'Lifting a 100 g apple by 1 m takes about 1 J. One photon of green light is about 4·10⁻¹⁹ J.',
      use: 'The SI unit of energy. In the microworld joules are inconveniently large, so physicists switch to electronvolts.',
      hist: 'Named after James Prescott Joule, who in the 1840s measured the mechanical equivalent of heat and showed that heat is a form of energy. The name was fixed by international congresses in the late 19th century.' },
    s: { n: 'second', q: 'time', d: 'The duration of 9,192,631,770 periods of the radiation from the hyperfine transition of the caesium-133 atom.',
      ex: 'Light travels 30 cm in 1 ns. A muon lives about 2.2 μs. Atomic clocks drift by a second over millions of years or better.',
      use: 'Everywhere. In quantum physics femto- and attoseconds matter: that is how fast electrons move in atoms.',
      hist: 'The second used to be 1/86,400 of the mean day. Earth\'s rotation is irregular, so in 1967 the second was defined through the caesium atom. Essen and Parry built the first caesium clock in 1955.' },
    Hz: { n: 'hertz', q: 'frequency', d: 'One oscillation per second. 1 Hz = 1/s.',
      ex: 'Mains current 50 Hz, Wi-Fi 2.4 and 5 GHz, green light about 5.6·10¹⁴ Hz.',
      use: 'Oscillations, waves, light. In E = hν a photon\'s frequency in hertz gives its energy in joules directly.',
      hist: 'Named after Heinrich Hertz, who in 1886–1888 produced and detected electromagnetic waves experimentally. The name was approved in 1930 and has been in SI since 1960.' },
    V: { n: 'volt', q: 'voltage, potential difference', d: 'The voltage at which a charge of 1 coulomb gains 1 joule of energy. 1 V = 1 J/C.',
      ex: 'A battery 1.5 V, a wall socket 120–230 V, the stopping voltage in the photoelectric effect a few volts.',
      use: 'Circuits, accelerators, the photoelectric effect: the stopping voltage in volts equals the electrons\' energy in eV.',
      hist: 'Named after Alessandro Volta, who built the voltaic pile, the first battery, in 1800. The unit was approved by the International Electrical Congress of 1881.' },
    W: { n: 'watt', q: 'power', d: 'An energy of 1 joule per second. 1 W = 1 J/s.',
      ex: 'A laser pointer 1–5 mW, a lamp 10 W, the Sun about 3.8·10²⁶ W.',
      use: 'Power of radiation and devices. Knowing a laser\'s power and a photon\'s energy, you can count how many photons it emits per second.',
      hist: 'Named after James Watt, who improved the steam engine in the 18th century. The name was proposed in 1882 and has been in SI since 1960.' },
    K: { n: 'kelvin', q: 'temperature', d: 'Absolute temperature. Since 2019 it is defined through the Boltzmann constant k = 1.380649·10⁻²³ J/K. 0 K = −273.15 °C.',
      ex: 'Cosmic microwave background 2.7 K, liquid helium 4.2 K, a room about 293 K, the Sun\'s surface about 5800 K.',
      use: 'Thermal radiation (Wien\'s law), superconductivity, quantum computers cooled to hundredths of a kelvin.',
      hist: 'Named after William Thomson, Lord Kelvin, who proposed an absolute temperature scale in 1848. Until 1967 the unit was called the "degree Kelvin".' },
    g: { n: 'gram', q: 'mass', d: 'The base unit of mass is the kilogram. Since 2019 it is defined through the Planck constant h = 6.62607015·10⁻³⁴ J·s.',
      ex: 'Electron 9.1·10⁻³¹ kg, proton 1.67·10⁻²⁷ kg, a speck of dust about 1 μg.',
      use: 'Masses of particles. In particle physics they are more often given in eV/c², because E = mc².',
      hist: 'In 1795 the gram was defined as the mass of a cubic centimetre of water. From 1889 the standard was a platinum-iridium cylinder at Sèvres. In 2019 the kilogram was tied to the Planck constant, so quantum physics now defines how much a kilogram weighs.' },
    ms: { n: 'metre per second', q: 'speed', d: 'The distance in metres covered in one second.',
      ex: 'Walking 1.5 m/s, sound in air 343 m/s, the electron in hydrogen 2.2·10⁶ m/s, light exactly 299,792,458 m/s.',
      use: 'Speeds of particles and waves. The de Broglie wavelength λ = h/(mv) uses speed in m/s.',
      hist: 'A derived SI unit. Since 1983 the speed of light has an exact value, and the metre itself is defined through it.' },
    A: { n: 'ångström', q: 'length', d: '1 Å = 10⁻¹⁰ m = 0.1 nm. Not an SI unit, but very handy for atoms.',
      ex: 'The radius of a hydrogen atom about 0.53 Å, interatomic distances in crystals 1–3 Å.',
      use: 'Crystallography, chemistry, X-ray diffraction, spectroscopy.',
      hist: 'Named after the Swedish physicist Anders Jonas Ångström, who in 1868 published an atlas of solar spectrum wavelengths in units of 10⁻¹⁰ m.' }
  }
},
uk: {
  hint: 'Натисни, щоб дізнатися більше', measures: 'Величина', def: 'Означення', ex: 'Масштаби', use: 'Де використовується', hist: 'Історія', inCourse: 'Трапляється в уроках', none: 'поки лише тут', close: 'Зрозуміло', prefix: 'Префікс',
  u: {
    m: { n: 'метр', q: 'довжина', d: 'Відстань, яку світло проходить у вакуумі за 1/299 792 458 секунди.',
      ex: 'Атом водню близько 10⁻¹⁰ м, ядро близько 10⁻¹⁵ м, видиме світло 380–750 нм, планківська довжина 1,6·10⁻³⁵ м.',
      use: 'Усюди. У квантовій фізиці частіше трапляються нанометри (світло, молекули), пікометри (атоми) і фемтометри (ядра).',
      hist: 'Метр запровадили у Франції в 1790-х як одну десятимільйонну частину чверті меридіана. 1889 року еталоном став платино-іридієвий стрижень, 1960-го — довжина хвилі випромінювання криптону-86, а з 1983 року метр визначають через швидкість світла.' },
    eV: { n: 'електронвольт', q: 'енергія', d: 'Енергія, яку отримує електрон, пройшовши різницю потенціалів 1 В. Рівно 1,602176634·10⁻¹⁹ Дж.',
      ex: 'Фотон видимого світла 1,6–3,3 еВ, іонізація водню 13,6 еВ, маса електрона 0,511 МеВ, протона 938 МеВ, зіткнення на ВАК 13,6 ТеВ.',
      use: 'Атомна фізика і хімія (еВ), ядерна фізика (МеВ), фізика частинок (ГеВ і ТеВ). Маси частинок часто пишуть в еВ/c².',
      hist: 'Одиниця з\'явилася в першій половині XX століття, коли фізики почали розганяти електрони та іони напругою: енергію зручно міряти просто у вольтах. З 2019 року, коли заряд електрона зафіксували точно, електронвольт теж точно виражається в джоулях.' },
    J: { n: 'джоуль', q: 'енергія, робота, теплота', d: 'Робота сили 1 ньютон на шляху 1 метр. 1 Дж = 1 кг·м²/с².',
      ex: 'Підняти яблуко масою 100 г на 1 м — близько 1 Дж. Один фотон зеленого світла — близько 4·10⁻¹⁹ Дж.',
      use: 'Основна одиниця енергії СІ. У мікросвіті джоулі незручно малі, тому там переходять на електронвольти.',
      hist: 'Названа на честь Джеймса Прескотта Джоуля, який у 1840-х виміряв механічний еквівалент теплоти й показав, що тепло — форма енергії. Назву закріпили міжнародні конгреси кінця XIX століття.' },
    s: { n: 'секунда', q: 'час', d: 'Час 9 192 631 770 коливань випромінювання переходу між надтонкими рівнями атома цезію-133.',
      ex: 'Світло проходить 30 см за 1 нс. Мюон живе близько 2,2 мкс. Атомні годинники помиляються на секунду за мільйони років і точніше.',
      use: 'Усюди. У квантовій фізиці важливі фемто- й атосекунди: за стільки відбуваються рухи електронів в атомах.',
      hist: 'Раніше секунда була 1/86 400 середньої доби. Обертання Землі нерівномірне, тому 1967 року секунду визначили через атом цезію. Перший цезієвий годинник побудували Ессен і Паррі 1955 року.' },
    Hz: { n: 'герц', q: 'частота', d: 'Одне коливання за секунду. 1 Гц = 1/с.',
      ex: 'Струм у мережі 50 Гц, Wi-Fi 2,4 і 5 ГГц, зелене світло близько 5,6·10¹⁴ Гц.',
      use: 'Коливання, хвилі, світло. У формулі E = hν частота фотона в герцах одразу дає енергію в джоулях.',
      hist: 'Названа на честь Генріха Герца, який у 1886–1888 роках експериментально отримав і виявив електромагнітні хвилі. Назву затвердили 1930 року, у СІ — з 1960 року.' },
    V: { n: 'вольт', q: 'напруга, різниця потенціалів', d: 'Напруга, за якої заряд 1 кулон отримує енергію 1 джоуль. 1 В = 1 Дж/Кл.',
      ex: 'Батарейка 1,5 В, розетка 220–230 В, затримувальна напруга у фотоефекті — одиниці вольт.',
      use: 'Електричні кола, прискорювачі, фотоефект: затримувальна напруга у вольтах чисельно дорівнює енергії електронів в еВ.',
      hist: 'Названа на честь Алессандро Вольти, який 1800 року зібрав вольтів стовп — першу батарею. Одиницю затвердив Міжнародний електричний конгрес 1881 року.' },
    W: { n: 'ват', q: 'потужність', d: 'Енергія 1 джоуль за 1 секунду. 1 Вт = 1 Дж/с.',
      ex: 'Лазерна указка 1–5 мВт, лампа 10 Вт, Сонце близько 3,8·10²⁶ Вт.',
      use: 'Потужність випромінювання і приладів. Знаючи потужність лазера й енергію фотона, можна порахувати, скільки фотонів він випускає за секунду.',
      hist: 'Названа на честь Джеймса Ватта, який удосконалив парову машину у XVIII столітті. Назву запропонували 1882 року, у СІ — з 1960 року.' },
    K: { n: 'кельвін', q: 'температура', d: 'Абсолютна температура. З 2019 року визначається через сталу Больцмана k = 1,380649·10⁻²³ Дж/К. 0 К = −273,15 °C.',
      ex: 'Реліктове випромінювання 2,7 К, рідкий гелій 4,2 К, кімната близько 293 К, поверхня Сонця близько 5800 К.',
      use: 'Теплове випромінювання (закон Віна), надпровідність, квантові комп\'ютери, які охолоджують до сотих часток кельвіна.',
      hist: 'Названа на честь Вільяма Томсона, лорда Кельвіна, який 1848 року запропонував абсолютну шкалу температур. До 1967 року одиницю називали «градус Кельвіна».' },
    g: { n: 'грам', q: 'маса', d: 'Основна одиниця маси — кілограм. З 2019 року він визначається через сталу Планка h = 6,62607015·10⁻³⁴ Дж·с.',
      ex: 'Електрон 9,1·10⁻³¹ кг, протон 1,67·10⁻²⁷ кг, порошинка близько 1 мкг.',
      use: 'Маса частинок. У фізиці частинок її частіше виражають в еВ/c², бо E = mc².',
      hist: '1795 року грам визначили як масу кубічного сантиметра води. З 1889 року еталоном був платино-іридієвий циліндр у Севрі. 2019 року кілограм прив\'язали до сталої Планка — тепер квантова фізика визначає, скільки важить кілограм.' },
    ms: { n: 'метр за секунду', q: 'швидкість', d: 'Відстань у метрах, пройдена за одну секунду.',
      ex: 'Пішохід 1,5 м/с, звук у повітрі 343 м/с, електрон в атомі водню 2,2·10⁶ м/с, світло рівно 299 792 458 м/с.',
      use: 'Швидкості частинок і хвиль. Довжина хвилі де Бройля λ = h/(mv) рахується зі швидкістю в м/с.',
      hist: 'Похідна одиниця СІ. Швидкість світла з 1983 року задана точно, і через неї визначено сам метр.' },
    A: { n: 'ангстрем', q: 'довжина', d: '1 Å = 10⁻¹⁰ м = 0,1 нм. Не входить до СІ, але дуже зручний для атомів.',
      ex: 'Радіус атома водню близько 0,53 Å, міжатомні відстані в кристалах 1–3 Å.',
      use: 'Кристалографія, хімія, рентгенівська дифракція, спектроскопія.',
      hist: 'Названий на честь шведського фізика Андерса Йонаса Ангстрема, який 1868 року опублікував атлас довжин хвиль сонячного спектра в одиницях 10⁻¹⁰ м.' }
  }
}
};
const UTL = () => UT[LANG] || UT.ru;

/* token → [base, prefix]; a unit counts only after a digit and a space */
const U_BASE = { 'м': 'm', 'm': 'm', 'эВ': 'eV', 'еВ': 'eV', 'eV': 'eV', 'Дж': 'J', 'J': 'J', 'с': 's', 's': 's', 'Гц': 'Hz', 'Hz': 'Hz', 'В': 'V', 'V': 'V', 'Вт': 'W', 'W': 'W', 'К': 'K', 'K': 'K', 'г': 'g', 'g': 'g' };
const U_PFX = { 'мк': 'μ', 'μ': 'μ', 'Т': 'T', 'T': 'T', 'Г': 'G', 'G': 'G', 'М': 'M', 'M': 'M', 'к': 'k', 'k': 'k', 'м': 'm', 'm': 'm', 'н': 'n', 'n': 'n', 'п': 'p', 'p': 'p', 'ф': 'f', 'f': 'f' };
const U_RE = /([\d⁰¹²³⁴⁵⁶⁷⁸⁹])([    ]?)(?:(Å)|(мк|[μTGMkmnpfТГМкмнпф])?(эВ|еВ|eV|Дж|Гц|Hz|Вт|[мmJсsВVWКKгg])(\/[сs])?)(?![A-Za-zА-Яа-яЁёІіЇїЄєҐґ'’])/g;
function unitOf(ang, pre, base, per) {
  if (ang) return { b: 'A', p: '' };
  let b = U_BASE[base], p = pre ? U_PFX[pre] : '';
  if (!b) return null;
  if (per) { if (b !== 'm') return null; return { b: 'ms', p }; }
  if (b === 'g' && !p) return null;                 // bare «г» is usually «год»
  if (b === 'g' && p === 'k') return { b: 'g', p: 'k' };
  if (b === 'K' && p) return null;
  return { b, p };
}
const U_SKIP = 'BUTTON,SELECT,OPTION,TEXTAREA,INPUT,SCRIPT,STYLE,LABEL,CODE,svg,.unit,.wid,.nix,.ucard,.tabs';
function wrapUnits(root) {
  if (!root || !root.querySelectorAll) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: n => (/\d/.test(n.data) && !(n.parentElement && n.parentElement.closest(U_SKIP))) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT
  });
  const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
  for (const node of nodes) {
    const s = node.data; let m, last = 0, frag = null; U_RE.lastIndex = 0;
    while ((m = U_RE.exec(s))) {
      const [all, dig, sp, ang, pre, base, per] = m;
      if (!ang && !sp) continue;                     // «1970s», «2D» are not units
      const u = unitOf(ang, pre, base, per); if (!u) continue;
      frag = frag || document.createDocumentFragment();
      const start = m.index + dig.length + sp.length;
      frag.appendChild(document.createTextNode(s.slice(last, start)));
      const el = document.createElement('span');
      el.className = 'unit'; el.tabIndex = 0; el.dataset.u = u.b; if (u.p) el.dataset.p = u.p;
      el.setAttribute('role', 'button');
      el.textContent = all.slice(dig.length + sp.length);
      frag.appendChild(el); last = start + el.textContent.length;
    }
    if (frag) { frag.appendChild(document.createTextNode(s.slice(last))); node.replaceWith(frag); }
  }
}
function unitName(b, p) {
  const T = UTL(), li = LANG === 'en' ? 2 : LANG === 'uk' ? 3 : 1;
  return (p ? UPRE[p][li] : '') + T.u[b].n;
}
function prefixLine(b, p) {
  if (!p || b === 'A') return '';
  const pw = UPRE[p][0], sup = String(pw).replace(/-/g, '⁻').replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
  const sy = UPRE_SYM[LANG] || UPRE_SYM.ru, base = b === 'ms' ? USYM.m[LANG] : USYM[b][LANG];
  const full = sy[p] + base + (b === 'ms' ? '/' + USYM.s[LANG] : '');
  const unit = b === 'ms' ? USYM.ms[LANG] : base;
  return `1 ${full} = 10${sup} ${unit}`;
}
/* tooltip */
const utip = document.createElement('div'); utip.className = 'utip'; utip.setAttribute('role', 'tooltip'); document.body.appendChild(utip);
let utipFor = null;
function showTip(el) {
  const T = UTL(), b = el.dataset.u, p = el.dataset.p || '', d = T.u[b];
  utip.innerHTML = `<b>${unitName(b, p)}</b><span class="uq">${T.measures}: ${d.q}</span><span>${d.d}</span>${p ? `<span class="upx">${prefixLine(b, p)}</span>` : ''}<em>${T.hint}</em>`;
  utip.classList.add('on'); utipFor = el;
  const r = el.getBoundingClientRect(), w = utip.offsetWidth, h = utip.offsetHeight;
  let x = r.left + r.width / 2 - w / 2; x = Math.max(8, Math.min(x, innerWidth - w - 8));
  let y = r.bottom + 8; if (y + h > innerHeight - 8) y = r.top - h - 8;
  utip.style.left = (x + scrollX) + 'px'; utip.style.top = (y + scrollY) + 'px';
}
function hideTip() { utip.classList.remove('on'); utipFor = null; }
function lessonsWith(b) {
  const out = [];
  for (const m of COURSE) {
    if (m.soon || !m.steps) continue;
    const txt = m.steps.map(s => (s.h || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ')).join(' ');
    U_RE.lastIndex = 0; let x, hit = false;
    while ((x = U_RE.exec(txt))) { if (!x[3] && !x[2]) continue; const u = unitOf(x[3], x[4], x[5], x[6]); if (u && u.b === b) { hit = true; break; } }
    if (hit) out.push(m);
  }
  return out;
}
function unitCard(b, p) {
  const T = UTL(), d = T.u[b], ls = lessonsWith(b);
  hideTip();
  openModal(`<div class="ucard"><p class="qmeta">${T.measures}: ${d.q}</p><h2>${unitName(b, p)} <span class="usym">${p ? (UPRE_SYM[LANG] || UPRE_SYM.ru)[p] : ''}${USYM[b][LANG] || USYM[b].ru}</span></h2>
    ${p && b !== 'A' ? `<p class="upx">${T.prefix}: ${prefixLine(b, p)}</p>` : ''}
    <h3>${T.def}</h3><p>${d.d}</p><h3>${T.ex}</h3><p>${d.ex}</p><h3>${T.use}</h3><p>${d.use}</p><h3>${T.hist}</h3><p>${d.hist}</p>
    <h3>${T.inCourse}</h3><p>${ls.length ? ls.map(m => `<a href="#${m.id}" data-x="close">${m.title}</a>`).join(', ') : T.none}</p>
    <div class="nav"><button class="btn pri" data-x="close">${T.close}</button></div></div>`);
  mbox.onclick = e => { if (e.target.closest('[data-x="close"]')) closeModal(); };
}
document.addEventListener('pointerover', e => { const el = e.target.closest && e.target.closest('.unit'); if (el && e.pointerType === 'mouse' && el !== utipFor) showTip(el); });
document.addEventListener('pointerout', e => { const el = e.target.closest && e.target.closest('.unit'); if (el && !el.contains(e.relatedTarget)) hideTip(); });
document.addEventListener('focusin', e => { if (e.target.classList && e.target.classList.contains('unit')) showTip(e.target); });
document.addEventListener('focusout', e => { if (e.target.classList && e.target.classList.contains('unit')) hideTip(); });
document.addEventListener('click', e => { const el = e.target.closest && e.target.closest('.unit'); if (el) { e.preventDefault(); e.stopPropagation(); unitCard(el.dataset.u, el.dataset.p || ''); } }, true);
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('unit')) { e.preventDefault(); unitCard(e.target.dataset.u, e.target.dataset.p || ''); } });
addEventListener('scroll', () => { if (utipFor && utipFor.classList.contains('unit')) showTip(utipFor); }, { passive: true });

/* watch the content areas and wrap units in whatever gets rendered there */
(function () {
  let queued = new Set(), raf = 0;
  const flush = () => { raf = 0; const q = [...queued]; queued.clear(); q.forEach(n => { if (n.isConnected) wrapUnits(n.nodeType === 3 ? n.parentElement : n); }); };
  const mo = new MutationObserver(ms => {
    for (const m of ms) for (const n of m.addedNodes) { if (n.nodeType === 1 && n.classList.contains('unit')) continue; if (n.nodeType === 1 || n.nodeType === 3) queued.add(n); }
    if (queued.size && !raf) raf = requestAnimationFrame(flush);
  });
  document.querySelectorAll('main.view').forEach(v => { mo.observe(v, { childList: true, subtree: true }); wrapUnits(v); });
})();
