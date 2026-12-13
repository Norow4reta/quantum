/* Unobtrusive feedback: a link in the footer, a quiet «found a mistake?» line under each lesson step,
   and a one-time «how was the lesson?» rating after a lesson test. Sends through a prefilled GitHub issue;
   set FEEDBACK_FORM to a form URL to send there instead (the text is passed as ?text=…). */
const FEEDBACK_REPO = 'Norow4reta/quantum';
const FEEDBACK_FORM = '';
const FBT = {
ru: { link: 'Оставить отзыв', title: 'Отзыв о лаборатории', lead: 'Что понравилось, что непонятно, где ошибка — пиши как есть. Это помогает сделать курс лучше.',
  kinds: { idea: 'Идея', bug: 'Ошибка', unclear: 'Непонятно', other: 'Другое' }, rate: 'Общая оценка', text: 'Твой отзыв', ph: 'Например: в шаге про туннелирование не понял, откуда берётся κ…',
  tech: 'Приложить язык, урок и шаг (помогает найти место)', send: 'Отправить через GitHub', copy: 'Скопировать текст', copied: 'Скопировано',
  note: 'Откроется GitHub с готовым текстом, останется нажать «Submit». Нужен аккаунт GitHub. Если его нет, скопируй текст и передай автору любым способом.',
  noteForm: 'Откроется форма с готовым текстом.', empty: 'Напиши хотя бы пару слов.', thanks: 'Спасибо! Я передам это в лабораторию.',
  stepLine: 'Нашёл ошибку или что-то непонятно в этом шаге?', stepLink: 'Напиши', howWas: 'Как тебе урок?', skip: 'не сейчас', lesson: 'Урок', step: 'Шаг', lang: 'Язык', world: 'Мировая линия' },
en: { link: 'Leave feedback', title: 'Feedback on the lab', lead: 'What you liked, what was unclear, where there is a mistake: write it as it is. It helps make the course better.',
  kinds: { idea: 'Idea', bug: 'Mistake', unclear: 'Unclear', other: 'Other' }, rate: 'Overall rating', text: 'Your feedback', ph: 'For example: in the tunnelling step I didn\'t get where κ comes from…',
  tech: 'Attach language, lesson and step (helps find the place)', send: 'Send via GitHub', copy: 'Copy text', copied: 'Copied',
  note: 'GitHub opens with the text filled in; just press "Submit". A GitHub account is needed. If you don\'t have one, copy the text and pass it to the author any way you like.',
  noteForm: 'A form opens with the text filled in.', empty: 'Write at least a few words.', thanks: 'Thank you! I\'ll pass it on to the lab.',
  stepLine: 'Found a mistake or something unclear in this step?', stepLink: 'Tell us', howWas: 'How was the lesson?', skip: 'not now', lesson: 'Lesson', step: 'Step', lang: 'Language', world: 'World line' },
uk: { link: 'Залишити відгук', title: 'Відгук про лабораторію', lead: 'Що сподобалося, що незрозуміло, де помилка — пиши як є. Це допомагає зробити курс кращим.',
  kinds: { idea: 'Ідея', bug: 'Помилка', unclear: 'Незрозуміло', other: 'Інше' }, rate: 'Загальна оцінка', text: 'Твій відгук', ph: 'Наприклад: у кроці про тунелювання не зрозумів, звідки береться κ…',
  tech: 'Додати мову, урок і крок (допомагає знайти місце)', send: 'Надіслати через GitHub', copy: 'Скопіювати текст', copied: 'Скопійовано',
  note: 'Відкриється GitHub із готовим текстом, залишиться натиснути «Submit». Потрібен акаунт GitHub. Якщо його немає, скопіюй текст і передай авторові будь-яким способом.',
  noteForm: 'Відкриється форма з готовим текстом.', empty: 'Напиши хоча б кілька слів.', thanks: 'Дякую! Я передам це в лабораторію.',
  stepLine: 'Знайшов помилку чи щось незрозуміло в цьому кроці?', stepLink: 'Напиши', howWas: 'Як тобі урок?', skip: 'не зараз', lesson: 'Урок', step: 'Крок', lang: 'Мова', world: 'Світова лінія' }
};
const FBL = () => FBT[LANG] || FBT.ru;
const STAR = on => `<svg width="22" height="22" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2.2l2.4 5 5.4.7-4 3.7 1 5.4L10 14.4 5.2 17l1-5.4-4-3.7 5.4-.7z" fill="${on ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>`;

function fbStars(n, attr) { return [1, 2, 3, 4, 5].map(i => `<button type="button" class="fbstar${i <= n ? ' on' : ''}" ${attr}="${i}" aria-label="${i}/5">${STAR(i <= n)}</button>`).join(''); }
function openFeedback(opts = {}) {
  const T = FBL(); let kind = opts.kind || 'idea', rate = opts.rate || 0;
  const where = opts.lesson ? { lesson: opts.lesson, step: opts.step } : (cur ? { lesson: cur.id, step: tab === 'learn' ? (P.step[cur.id] || 0) + 1 : tab } : null);
  openModal(`<div class="fbm"><h2>${T.title}</h2><p class="qmeta">${T.lead}</p>
    <div class="fbkinds" role="radiogroup">${Object.entries(T.kinds).map(([k, n]) => `<button type="button" class="chip${k === kind ? ' on' : ''}" data-kind="${k}" role="radio" aria-checked="${k === kind}">${n}</button>`).join('')}</div>
    <p class="fbl">${T.rate}</p><div class="fbstars">${fbStars(rate, 'data-r')}</div>
    <label class="fbl" for="fbtext">${T.text}</label><textarea id="fbtext" rows="5" placeholder="${T.ph}">${opts.text || ''}</textarea>
    ${where ? `<label class="fbtech"><input type="checkbox" id="fbtech" checked> ${T.tech}</label>` : ''}
    <p class="qmeta fbnote">${FEEDBACK_FORM ? T.noteForm : T.note}</p><p class="fberr" id="fberr" aria-live="polite"></p>
    <div class="nav"><button class="btn" data-fb="copy">${T.copy}</button><button class="btn pri" data-fb="send">${FEEDBACK_FORM ? T.send.replace('GitHub', '').trim() : T.send}</button></div></div>`);
  const body = () => {
    const tx = $('#fbtext').value.trim(), lines = [tx, ''];
    if (rate) lines.push(`${T.rate}: ${rate}/5`);
    if (where && $('#fbtech') && $('#fbtech').checked) {
      lines.push(`${T.lesson}: ${where.lesson}${BY[where.lesson] ? ' (' + BY[where.lesson].title + ')' : ''}`, `${T.step}: ${where.step}`);
      lines.push(`${T.lang}: ${LANG}`, `${T.world}: ${curWorld().id}`);
    }
    return lines.join('\n');
  };
  const titleOf = () => `[${T.kinds[kind]}] ${($('#fbtext').value.trim().split('\n')[0] || '').slice(0, 60)}`;
  mbox.onclick = e => {
    const k = e.target.closest('[data-kind]'); if (k) { kind = k.dataset.kind; mbox.querySelectorAll('[data-kind]').forEach(b => { const on = b === k; b.classList.toggle('on', on); b.setAttribute('aria-checked', on); }); return; }
    const r = e.target.closest('[data-r]'); if (r) { rate = +r.dataset.r; $('.fbstars').innerHTML = fbStars(rate, 'data-r'); return; }
    const a = e.target.closest('[data-fb]'); if (!a) return;
    if ($('#fbtext').value.trim().length < 3) { $('#fberr').textContent = T.empty; $('#fbtext').focus(); return; }
    if (a.dataset.fb === 'copy') {
      const txt = titleOf() + '\n\n' + body();
      (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => { a.textContent = T.copied; }, () => { $('#fbtext').select(); });
      return;
    }
    const url = FEEDBACK_FORM ? FEEDBACK_FORM + (FEEDBACK_FORM.includes('?') ? '&' : '?') + 'text=' + encodeURIComponent(titleOf() + '\n\n' + body())
      : `https://github.com/${FEEDBACK_REPO}/issues/new?title=${encodeURIComponent(titleOf())}&body=${encodeURIComponent(body())}&labels=feedback`;
    open(url, '_blank', 'noopener');
    P.fbSent = (P.fbSent || 0) + 1; save();
    closeModal(); toast(FBL().thanks, 'happy', 4000);
  };
}

(function () {
  // footer link
  const fl = document.querySelector('footer .fl');
  const b = document.createElement('button'); b.className = 'lnk'; b.id = 'fbBtn'; fl.prepend(b);
  b.onclick = () => openFeedback();
  const drawLink = () => { b.textContent = FBL().link; };
  drawLink();
  // a quiet line under each lesson step
  renderStep = (orig => function () {
    orig.apply(this, arguments);
    const lb = $('#lb'); if (!lb || lb.querySelector('.fbline')) return;
    const T = FBL(), p = document.createElement('p'); p.className = 'fbline';
    p.innerHTML = `${T.stepLine} <button class="lnkb" data-fbstep="1">${T.stepLink}</button>`;
    lb.appendChild(p);
  })(renderStep);
  document.addEventListener('click', e => {
    if (e.target.closest('[data-fbstep]')) openFeedback({ kind: 'unclear' });
    const r = e.target.closest('[data-lr]');
    if (r && cur) { P.fb = P.fb || {}; P.fb[cur.id] = +r.dataset.lr; save(); const row = r.closest('.fbrate'); if (row) row.remove(); openFeedback({ rate: +r.dataset.lr, lesson: cur.id, step: 'quiz' }); }
    const s = e.target.closest('[data-lrskip]');
    if (s && cur) { P.fb = P.fb || {}; P.fb[cur.id] = 0; save(); s.closest('.fbrate').remove(); }
  });
  // after a lesson test: one-time rating row
  new MutationObserver(() => {
    const lb = $('#lb'); if (!cur || tab !== 'quiz' || !lb.querySelector('#again') || lb.querySelector('.fbrate')) return;
    if (P.fb && cur.id in P.fb) return;
    const T = FBL(), d = document.createElement('div'); d.className = 'fbrate';
    d.innerHTML = `<span>${T.howWas}</span><span class="fbstars">${fbStars(0, 'data-lr')}</span><button class="lnkb" data-lrskip="1">${T.skip}</button>`;
    lb.querySelector('.nav').before(d);
  }).observe($('#lb'), { childList: true, subtree: true });
  // language switch redraws the footer link
  new MutationObserver(drawLink).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
