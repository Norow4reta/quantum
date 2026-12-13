/* v3 interface strings: anonymous guide No. 004, wrong-answer breakdowns, superstring widgets. */
(function () {
const S = {
ru: {
  guideAnon: 'Член лаборатории №004', guideName: 'Ринне Амадэ', who: 'Член лаборатории №004',
  brandSub: 'уроки с членом лаборатории №004', brandSubNamed: 'уроки с Ринне Амадэ, членом лаборатории №004',
  nameTitle: 'Имя раскрыто', youChose: 'Ты выбрал:', whatWrong: 'Что не так и как исправить:', rightIs: 'Правильный ответ:',
  tryAgain: 'Попробуй ещё раз: этот вариант уже отмечен.', wrFallback: 'Этот вариант не подходит. Сравни его с объяснением выше и перечитай шаг.',
  navCalc: 'Калькулятор', saveBtn: 'Сохранение',
  footer: 'Фанатский учебный проект. Ведущая — оригинальный персонаж, её облик и все реплики придуманы для этого сайта. Прогресс сохраняется автоматически, а в разделе «Сохранение» его можно перенести на другое устройство.',
  w: {
    crW: 'Критическая размерность', crH: 'сокращение аномалии', crD: 'Число измерений D', crBos: 'Бозонная', crSup: 'Суперструна',
    crOk: 'Аномалия суперструны равна нулю: D = 10!', crBosOk: 'Бозонная струна согласована при D = 26, но у суперструны аномалия не ноль.',
    crMatter: 'поля', crGhost: 'духи',
    duW: 'Сеть дуальностей', duH: 'нажимай на узлы', duM: 'M-теория', duHO: 'Гет. SO(32)', duHE: 'Гет. E₈×E₈', duI: 'Тип I',
    duMc: 'окружность', duMi: 'отрезок', duStart: 'Нажми на любую теорию.', duSeen: 'Изучено узлов: {n} из 6',
    du_M: '11 измерений, без струн в обычном смысле: мембраны (M2) и пятибраны (M5). Все пять теорий — её пределы.',
    du_IIA: 'замкнутые струны, две суперсимметрии, не хиральная. При сильной связи вырастает 11-е измерение-окружность.',
    du_IIB: 'замкнутые струны, хиральная. T-дуальна IIA и S-дуальна сама себе.',
    du_HO: 'гетеротическая с группой SO(32). S-дуальна типу I, T-дуальна гетеротической E₈×E₈.',
    du_HE: 'гетеротическая с E₈×E₈. При сильной связи — M-теория на отрезке, по E₈ на каждом конце.',
    du_I: 'открытые и замкнутые неориентированные струны, группа SO(32). Её сильная связь — слабая связь гетеротической SO(32).'
  },
  lines: {
    nameReveal: 'Ладно. Ты достаточно потрудился, чтобы знать. Меня зовут Ринне Амадэ. «Ринне» — круговорот, а «Амадэ»… это долгая история. Только не сокращай, ясно?',
    locked_superstrings: 'Суперструны без обычных струн? Нет уж. Сначала пройди теорию струн.',
    open_superstrings: 'Ты открыл теорию суперструн. Десять измерений, пять теорий и одна M-теория. Держись крепче.',
    christina: 'Кристина? Ты меня с кем-то путаешь. Я член лаборатории №004, и точка. …Хотя имя почему-то кажется знакомым.'
  }
},
en: {
  guideAnon: 'Lab Member No. 004', guideName: 'Rinne Amade', who: 'Lab Member No. 004',
  brandSub: 'lessons with Lab Member No. 004', brandSubNamed: 'lessons with Rinne Amade, Lab Member No. 004',
  nameTitle: 'Name revealed', youChose: 'You chose:', whatWrong: 'What is wrong and how to fix it:', rightIs: 'Correct answer:',
  tryAgain: 'Try again: this option is already marked.', wrFallback: 'This option does not fit. Compare it with the explanation above and reread the step.',
  navCalc: 'Calculator', saveBtn: 'Save',
  footer: 'A fan-made study project. The guide is an original character: her look and all her lines were made for this site. Progress is saved automatically, and under "Save" you can move it to another device.',
  w: {
    crW: 'Critical dimension', crH: 'anomaly cancellation', crD: 'Number of dimensions D', crBos: 'Bosonic', crSup: 'Superstring',
    crOk: 'The superstring anomaly is zero: D = 10!', crBosOk: 'The bosonic string is consistent at D = 26, but the superstring anomaly is not zero.',
    crMatter: 'fields', crGhost: 'ghosts',
    duW: 'Web of dualities', duH: 'click the nodes', duM: 'M-theory', duHO: 'Het. SO(32)', duHE: 'Het. E₈×E₈', duI: 'Type I',
    duMc: 'circle', duMi: 'interval', duStart: 'Click any theory.', duSeen: 'Nodes explored: {n} of 6',
    du_M: '11 dimensions, no strings in the usual sense: membranes (M2) and fivebranes (M5). All five theories are its limits.',
    du_IIA: 'closed strings, two supersymmetries, non-chiral. At strong coupling an 11th dimension, a circle, grows.',
    du_IIB: 'closed strings, chiral. T-dual to IIA and S-dual to itself.',
    du_HO: 'heterotic with group SO(32). S-dual to type I, T-dual to heterotic E₈×E₈.',
    du_HE: 'heterotic with E₈×E₈. At strong coupling it is M-theory on an interval, with one E₈ at each end.',
    du_I: 'open and closed unoriented strings, group SO(32). Its strong coupling is weak coupling of heterotic SO(32).'
  },
  lines: {
    nameReveal: 'Fine. You have worked hard enough to know. My name is Rinne Amade. "Rinne" means a cycle, and "Amade"… is a long story. Just don’t shorten it, understood?',
    locked_superstrings: 'Superstrings without ordinary strings? No way. Finish string theory first.',
    open_superstrings: 'You have unlocked superstring theory. Ten dimensions, five theories and one M-theory. Hold on tight.',
    christina: 'Christina? You are mixing me up with someone. I am Lab Member No. 004, period. …Although the name feels oddly familiar.'
  }
},
uk: {
  guideAnon: 'Член лабораторії №004', guideName: 'Рінне Амаде', who: 'Член лабораторії №004',
  brandSub: 'уроки з членом лабораторії №004', brandSubNamed: 'уроки з Рінне Амаде, членом лабораторії №004',
  nameTitle: 'Ім’я розкрито', youChose: 'Ти обрав:', whatWrong: 'Що не так і як виправити:', rightIs: 'Правильна відповідь:',
  tryAgain: 'Спробуй ще раз: цей варіант уже позначено.', wrFallback: 'Цей варіант не підходить. Порівняй його з поясненням вище й перечитай крок.',
  navCalc: 'Калькулятор', saveBtn: 'Збереження',
  footer: 'Фанатський навчальний проєкт. Ведуча — оригінальна персонажка, її вигляд і всі репліки придумано для цього сайту. Прогрес зберігається автоматично, а в розділі «Збереження» його можна перенести на інший пристрій.',
  w: {
    crW: 'Критична розмірність', crH: 'скорочення аномалії', crD: 'Кількість вимірів D', crBos: 'Бозонна', crSup: 'Суперструна',
    crOk: 'Аномалія суперструни дорівнює нулю: D = 10!', crBosOk: 'Бозонна струна узгоджена при D = 26, але в суперструни аномалія не нуль.',
    crMatter: 'поля', crGhost: 'духи',
    duW: 'Мережа дуальностей', duH: 'натискай на вузли', duM: 'M-теорія', duHO: 'Гет. SO(32)', duHE: 'Гет. E₈×E₈', duI: 'Тип I',
    duMc: 'коло', duMi: 'відрізок', duStart: 'Натисни на будь-яку теорію.', duSeen: 'Вивчено вузлів: {n} з 6',
    du_M: '11 вимірів, без струн у звичному сенсі: мембрани (M2) і п’ятибрани (M5). Усі п’ять теорій — її границі.',
    du_IIA: 'замкнені струни, дві суперсиметрії, не хіральна. За сильного зв’язку виростає 11-й вимір-коло.',
    du_IIB: 'замкнені струни, хіральна. T-дуальна IIA і S-дуальна сама собі.',
    du_HO: 'гетеротична з групою SO(32). S-дуальна типу I, T-дуальна гетеротичній E₈×E₈.',
    du_HE: 'гетеротична з E₈×E₈. За сильного зв’язку — M-теорія на відрізку, по E₈ на кожному кінці.',
    du_I: 'відкриті й замкнені неорієнтовані струни, група SO(32). Її сильний зв’язок — слабкий зв’язок гетеротичної SO(32).'
  },
  lines: {
    nameReveal: 'Гаразд. Ти досить попрацював, щоб знати. Мене звати Рінне Амаде. «Рінне» — коловорот, а «Амаде»… це довга історія. Тільки не скорочуй, ясно?',
    locked_superstrings: 'Суперструни без звичайних струн? Ні вже. Спершу пройди теорію струн.',
    open_superstrings: 'Ти відкрив теорію суперструн. Десять вимірів, п’ять теорій і одна M-теорія. Тримайся міцніше.',
    christina: 'Крістіна? Ти мене з кимось плутаєш. Я член лабораторії №004, і крапка. …Хоча ім’я чомусь здається знайомим.'
  }
}
};
for (const l in S) {
  const { w, lines, ...rest } = S[l];
  Object.assign(UI[l], rest); Object.assign(UI[l].w, w);
  const L = l === 'ru' ? window.LINES : (TR[l].lines = TR[l].lines || {});
  const { christina, ...ln } = lines;
  Object.assign(L, ln);
  L.eggs = Object.assign({}, L.eggs, { christina });
}
})();
