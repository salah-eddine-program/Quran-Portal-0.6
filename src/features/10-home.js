// Home: greeting, prayer countdown, ayah of the day, quick tiles, personal progress.
const HOME_TILES = [
  ["quran", "book", "المصحف الشريف", "السور والأجزاء والأحزاب"],
  ["reciters", "headphones", "التلاوات", "مئات القراء والروايات"],
  ["radio", "radio", "الإذاعة", "بث مباشر على مدار الساعة"],
  ["tafsir", "cap", "التفسير", "تفاسير متعددة والمقارنة بينها"],
  ["adhkar", "sun", "الأذكار", "صباح ومساء وما بعد الصلاة"],
  ["calendar", "calendar", "المواقيت والتقويم", "مواقيت مدينتك والتاريخ الهجري"],
  ["library", "library", "المكتبة", "كتب الحديث وأسماء الله الحسنى"],
  ["lessons", "mosque", "الدروس", "تجويد وعقيدة وآداب التلاوة"],
  ["services", "compass", "الأدوات", "قبلة وسبحة وزكاة وختمة"],
  ["developer", "user", "المطوّر", "عن المطوّر وللتواصل"],
];

function dailyAyahNumber(d = new Date()) {
  const doy = Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(d.getFullYear(), 0, 0)) / 864e5);
  return ((doy * 131 + d.getFullYear() * 7) % 6236) + 1;
}
const greeting = () => { const h = new Date().getHours(); return h < 5 ? "طاب ليلك" : h < 12 ? "صباح الخير" : h < 17 ? "طاب يومك" : h < 20 ? "مساء الخير" : "طاب مساؤك"; };

function khatmaSummary() {
  const plan = CTX.read("qp-x-khatma", null);
  if (!plan) return null;
  const done = clamp(Number(plan.page) || 0, 0, 604);
  return { done, pct: Math.round((done / 604) * 100), perDay: plan.perDay };
}
function prayerTodayCount() {
  const log = CTX.read("qp-x-prayers", {});
  return (log[CTX.dateKey()] || []).filter(Boolean).length;
}

page("home", (ctx) => {
  const { esc, digits, route } = ctx;
  const l = ctx.last(), kh = khatmaSummary(), pr = prayerTodayCount();
  const resume = l
    ? `<a class="button" href="${route(`reader/${l.surah}?ayah=${l.ayah}`)}">${icon("book", 18)} تابع القراءة · ${esc(l.surahName || `السورة ${digits(l.surah)}`)} ${digits(l.ayah)}</a>`
    : `<a class="button" href="${route("quran")}">${icon("book", 18)} ابدأ القراءة</a>`;
  setTitle("الرئيسية");
  mount(`
    <section class="qx-hero">
      <div class="qx-hero-main">
        <span class="eyebrow">${esc(greeting())} · ${esc(hijriNow(Number(ctx.read("qp-hijri-offset", 0)) || Number(localStorage.getItem(ctx.K.offset) || 0)))}</span>
        <h1>السلام عليكم ورحمة الله</h1>
        <p>مصحف وتلاوات وتفسير وأذكار ومواقيت ودروس في مكان واحد، بلا حساب ولا تتبّع؛ بياناتك تبقى على جهازك.</p>
        <div class="hero-actions">${resume}<a class="button secondary" href="${route("reciters")}">${icon("headphones", 18)} استمع الآن</a></div>
      </div>
      <aside class="qx-prayer" id="home-prayer" aria-live="polite">
        <span class="eyebrow">${icon("clock", 15)} الصلاة القادمة · ${esc(ctx.city().label)}</span>
        <div class="qx-prayer-name" id="hp-name">…</div>
        <div class="qx-prayer-left" id="hp-left">جارٍ التحميل</div>
        <a class="link-button" href="${route("calendar")}">كل المواقيت ←</a>
      </aside>
    </section>

    <section class="qx-section">
      <div class="qx-section-head"><h2>آية اليوم</h2><span class="muted" id="ayah-day-ref"></span></div>
      <article class="qx-ayah-card" id="ayah-day"><div class="sk-line"></div><div class="sk-line short"></div></article>
    </section>

    <section class="qx-section">
      <div class="qx-section-head"><h2>تابع رحلتك</h2></div>
      <div class="qx-stats">
        <a class="qx-stat" href="${kh ? route("services?tab=khatma") : route("services?tab=khatma")}"><span class="ring" style="--p:${kh ? kh.pct : 0}"><b>${digits(kh ? kh.pct : 0)}٪</b></span><span><strong>ختمة القرآن</strong><small>${kh ? `صفحة ${digits(kh.done)} من ٦٠٤` : "ضع خطة ختمتك"}</small></span></a>
        <a class="qx-stat" href="${route("services?tab=prayers")}"><span class="ring" style="--p:${pr * 20}"><b>${digits(pr)}/٥</b></span><span><strong>صلوات اليوم</strong><small>${pr ? "بارك الله فيك" : "سجّل صلواتك"}</small></span></a>
        <a class="qx-stat" href="${route("adhkar")}"><span class="ring" style="--p:${adhkarTodayPct()}"><b>${icon("sun", 20)}</b></span><span><strong>أذكار اليوم</strong><small>صباح ومساء وغيرها</small></span></a>
        <a class="qx-stat" href="${route("lessons")}"><span class="ring" style="--p:${lessonsPct()}"><b>${icon("cap", 20)}</b></span><span><strong>دروسك</strong><small>${digits(lessonsDone())} درساً مكتملاً</small></span></a>
      </div>
    </section>

    <section class="qx-section">
      <div class="qx-section-head"><h2>أقسام البوابة</h2></div>
      <div class="qx-tiles">${HOME_TILES.map(([to, ic, t, d]) => `<a class="qx-tile" href="${route(to)}"><span class="qx-tile-ico">${icon(ic, 26)}</span><strong>${esc(t)}</strong><small>${esc(d)}</small></a>`).join("")}</div>
    </section>
    <p class="source-note">النصوص القرآنية والتفاسير والتلاوات تُحمَّل من مصادرها الموثقة ولا تُكتب يدوياً. <a href="${route("about")}">عن المصادر</a></p>`,
  async (my) => {
    // Prayer countdown
    try {
      const data = await timingsForToday();
      if (!alive(my)) return;
      const draw = () => {
        const info = ctx.nextPrayerInfo(data.timings || {}, data.meta?.timezone);
        const n = $("#hp-name"), s = $("#hp-left");
        if (!n || !s) return false;
        if (info) { n.textContent = info.name; s.textContent = `بعد ${ctx.remainingText(info.remaining)}`; } else { n.textContent = "—"; s.textContent = "تعذر الحساب"; }
        return true;
      };
      draw();
      const timer = setInterval(() => { if (!alive(my) || !draw()) clearInterval(timer); }, 30000);
    } catch { if (alive(my)) { $("#hp-name").textContent = "—"; $("#hp-left").textContent = "تعذر جلب المواقيت"; } }
    // Ayah of the day (cached per day)
    const box = $("#ayah-day");
    try {
      const n = dailyAyahNumber(), cached = ctx.read("qp-x-ayah-day", null);
      let v = cached?.date === ctx.dateKey() ? cached.data : null;
      if (!v) { v = await ctx.get(`${ctx.API.quran}/ayah/${n}/quran-uthmani`); ctx.write("qp-x-ayah-day", { date: ctx.dateKey(), data: v }); }
      if (!alive(my)) return;
      const s = v.surah?.number, a = v.numberInSurah, key = `${s}:${a}`;
      $("#ayah-day-ref").textContent = `${v.surah?.name || ""} · الآية ${digits(a)}`;
      box.innerHTML = `<p class="qx-ayah-text" lang="ar">${esc(v.text)}</p>
        <div class="qx-ayah-actions">
          <button class="button small" data-q="home-play" data-key="${esc(key)}">${icon("play", 16)} استمع</button>
          <a class="button secondary small" href="${route(`tafsir?surah=${s}&ayah=${a}`)}">${icon("cap", 16)} التفسير</a>
          <a class="button secondary small" href="${route(`reader/${s}?ayah=${a}`)}">${icon("book", 16)} في المصحف</a>
          <button class="button ghost small" data-q="home-copy" data-text="${esc(`${v.text} ﴿${v.surah?.name || ""}: ${a}﴾`)}">${icon("copy", 16)} نسخ</button>
        </div>`;
    } catch { if (alive(my)) box.innerHTML = `<p class="muted">تعذر تحميل آية اليوم الآن. <a href="${route("quran")}">افتح المصحف</a></p>`; }
  });
});
on("click", "home-play", (b) => CTX.playAyah(b.dataset.key));
on("click", "home-copy", (b) => CTX.copyText(b.dataset.text));

function adhkarTodayPct() {
  const p = CTX.read(CTX.K.adhkarProgress, null);
  if (!p || p.date !== CTX.dateKey()) return 0;
  const done = Object.keys(p.items || {}).length;
  return Math.min(100, done * 4);
}
function lessonsDone() { return Object.values(CTX.read("qp-x-lessons", {})).filter((x) => x?.done).length; }
function lessonsPct() { const t = (typeof COURSES !== "undefined" ? COURSES.reduce((a, c) => a + c.lessons.length, 0) : 0) || 1; return Math.round((lessonsDone() / t) * 100); }
