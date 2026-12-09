// Lessons: course catalogue, lesson reader with live Quran examples, quiz, local progress.
const LS_KEY = "qp-x-lessons";
const LS = { c: null, l: null, answers: {} };
const progress = () => CTX.read(LS_KEY, {});
const lessonKey = (c, l) => `${c.id}/${l.id}`;
const courseDone = (c) => c.lessons.filter((l) => progress()[lessonKey(c, l)]?.done).length;

page("lessons", (ctx, r) => {
  const cid = r.parts?.[1], lid = r.parts?.[2];
  const course = COURSES.find((c) => c.id === cid);
  if (!course) { drawCourses(); return; }
  const lesson = course.lessons.find((l) => l.id === lid);
  if (!lesson) { drawCourse(course); return; }
  drawLesson(course, lesson);
});

function drawCourses() {
  const { esc, digits, route } = CTX, total = COURSES.reduce((a, c) => a + c.lessons.length, 0), done = COURSES.reduce((a, c) => a + courseDone(c), 0);
  setTitle("الدروس");
  mount(`${pageHead("الدروس والمقررات", "مقررات قصيرة منظّمة تقرؤها وتجرّبها داخل البوابة: شرح، وأمثلة قرآنية تسمعها، واختبار سريع لكل درس.")}
    <div class="qx-banner"><span class="ring" style="--p:${Math.round((done / total) * 100)}"><b>${digits(Math.round((done / total) * 100))}٪</b></span><div><strong>تقدمك الإجمالي</strong><small>${digits(done)} من ${digits(total)} درساً مكتملاً</small></div></div>
    <div class="course-grid">${COURSES.map((c) => { const d = courseDone(c), pct = Math.round((d / c.lessons.length) * 100); return `<a class="course-card" href="${route(`lessons/${c.id}`)}" style="--h:${c.hue}">
      <span class="course-ico">${icon(c.icon, 30)}</span><span class="badge">${esc(c.level)}</span><h3>${esc(c.title)}</h3><p>${esc(c.desc)}</p>
      <div class="bar"><span style="width:${pct}%"></span></div><small>${digits(d)} / ${digits(c.lessons.length)} دروس</small></a>`; }).join("")}</div>
    <p class="source-note">المحتوى التعليمي مكتوب لهذه البوابة بإيجاز، والآيات تُحمَّل من مصدرها. للتوسع راجع كتب أهل العلم ومعلّماً مجازاً، خاصةً في التجويد فهو يُؤخذ مشافهة.</p>`);
}
function drawCourse(c) {
  const { esc, digits, route } = CTX, p = progress();
  setTitle(c.title);
  mount(`<a class="back-link" href="${route("lessons")}">→ كل المقررات</a>${pageHead(c.title, c.desc, "", c.level)}
    <ol class="lesson-list">${c.lessons.map((l, i) => { const st = p[lessonKey(c, l)]; return `<li><a class="lesson-row ${st?.done ? "done" : ""}" href="${route(`lessons/${c.id}/${l.id}`)}">
      <span class="sr-num">${st?.done ? icon("check", 18) : digits(i + 1)}</span><span class="sr-meta"><strong>${esc(l.title)}</strong><small>${digits(l.examples.length)} أمثلة · ${digits(l.quiz.length)} أسئلة${st?.done ? ` · نتيجتك ${digits(st.score)}/${digits(l.quiz.length)}` : ""}</small></span><span class="chev">${icon("chevron", 18)}</span></a></li>`; }).join("")}</ol>`);
}
function drawLesson(c, l) {
  const { esc, digits, route } = CTX, i = c.lessons.indexOf(l), prev = c.lessons[i - 1], next = c.lessons[i + 1];
  LS.c = c; LS.l = l; LS.answers = {};
  setTitle(l.title);
  mount(`<a class="back-link" href="${route(`lessons/${c.id}`)}">→ ${esc(c.title)}</a>
    <article class="lesson">
      <header><span class="eyebrow">الدرس ${digits(i + 1)} من ${digits(c.lessons.length)}</span><h1>${esc(l.title)}</h1><p class="lesson-intro">${esc(l.intro)}</p></header>
      <div class="lesson-points">${l.points.map((p) => `<section class="card point"><h3>${esc(p.t)}</h3><p class="${/^[ءاأإآبتثجحخدذرزسشصضطظعغفقكلمنهـوي\s]{1,40}$/.test(p.b) ? "letters" : ""}">${esc(p.b)}</p></section>`).join("")}</div>
      <section class="qx-section"><div class="qx-section-head"><h2>أمثلة من القرآن</h2></div>
        <div class="examples">${l.examples.map((e, k) => `<div class="card example" id="ex-${k}"><p class="note">${esc(e.note)}</p><p class="ex-verse" lang="ar"><span class="sk-line"></span></p>
          <div class="ex-actions"><span class="muted ex-ref" data-key="${esc(e.key)}"></span><button class="button small" data-q="ex-play" data-key="${esc(e.key)}">${icon("play", 16)} استمع</button><a class="button ghost small" href="${route(`reader/${e.key.split(":")[0]}?ayah=${e.key.split(":")[1]}`)}">في المصحف</a></div></div>`).join("")}</div></section>
      <section class="qx-section"><div class="qx-section-head"><h2>اختبر نفسك</h2></div>
        <div id="quiz">${l.quiz.map((q, qi) => `<div class="card quiz-q" data-idx="${qi}"><p class="q-text"><b>${digits(qi + 1)}.</b> ${esc(q.q)}</p>
          <div class="q-opts">${q.opts.map((o, oi) => `<button class="opt" data-q="quiz-pick" data-idx="${qi}" data-oi="${oi}">${esc(o)}</button>`).join("")}</div><p class="q-why" hidden></p></div>`).join("")}
          <div class="quiz-result" id="quiz-result" aria-live="polite"></div></div></section>
      <nav class="lesson-nav">${prev ? `<a class="button secondary" href="${route(`lessons/${c.id}/${prev.id}`)}">→ ${esc(prev.title)}</a>` : "<span></span>"}${next ? `<a class="button" href="${route(`lessons/${c.id}/${next.id}`)}">${esc(next.title)} ←</a>` : `<a class="button" href="${route(`lessons/${c.id}`)}">إنهاء المقرر</a>`}</nav>
    </article>`,
  async (my) => {
    await Promise.all(l.examples.map(async (e, k) => {
      const box = $(`#ex-${k} .ex-verse`), ref = $(`#ex-${k} .ex-ref`);
      try {
        const v = await CTX.get(`${CTX.API.quran}/ayah/${e.key}/quran-uthmani`);
        if (!alive(my)) return;
        box.textContent = v.text; ref.textContent = `${v.surah?.name || ""} · ${digits(v.numberInSurah)}`;
      } catch { if (alive(my)) { box.textContent = "تعذر تحميل الآية الآن."; ref.textContent = e.key; } }
    }));
  });
}
on("click", "ex-play", (b) => CTX.playAyah(b.dataset.key));
on("click", "quiz-pick", (b) => {
  const qi = Number(b.dataset.idx), oi = Number(b.dataset.oi), q = LS.l.quiz[qi];
  if (LS.answers[qi] !== undefined) return;
  LS.answers[qi] = oi;
  const card = b.closest(".quiz-q");
  $$(".opt", card).forEach((o, k) => { o.disabled = true; o.classList.toggle("right", k === q.a); o.classList.toggle("wrong", k === oi && oi !== q.a); });
  const why = $(".q-why", card); why.hidden = false; why.textContent = (oi === q.a ? "إجابة صحيحة. " : "الإجابة الصحيحة موضّحة بالأخضر. ") + q.why;
  if (Object.keys(LS.answers).length === LS.l.quiz.length) {
    const score = LS.l.quiz.filter((x, k) => LS.answers[k] === x.a).length, n = LS.l.quiz.length, pass = score >= Math.ceil(n * 0.6);
    $("#quiz-result").innerHTML = `<strong>نتيجتك: ${CTX.digits(score)} من ${CTX.digits(n)}</strong> — ${pass ? "أحسنت، اكتمل الدرس." : "راجع الشرح وأعد المحاولة بتحديث الصفحة."}`;
    if (pass) { const p = progress(), k = lessonKey(LS.c, LS.l); p[k] = { done: true, score: Math.max(score, p[k]?.score || 0) }; CTX.write(LS_KEY, p); }
  }
});
