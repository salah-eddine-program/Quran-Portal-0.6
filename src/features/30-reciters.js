// Reciters: searchable directory (by riwaya, favourites) and a detail page with a play queue.
const REC = { list: [], q: "", rewaya: "", fav: false, limit: 40, sort: "name" };
const REC_FAV = "qp-reciter-favs";
const RIWAYAT = [
  [/حفص/, "حفص عن عاصم"], [/ورش/, "ورش عن نافع"], [/قالون/, "قالون عن نافع"], [/الدوري/, "الدوري"],
  [/شعبة/, "شعبة عن عاصم"], [/البزي/, "البزي عن ابن كثير"], [/قنبل/, "قنبل عن ابن كثير"], [/السوسي/, "السوسي عن أبي عمرو"],
  [/خلف/, "خلف عن حمزة"], [/خلاد/, "خلاد عن حمزة"], [/هشام/, "هشام عن ابن عامر"], [/ابن ذكوان/, "ابن ذكوان عن ابن عامر"],
];
const rewayaOf = (name) => { const s = String(name || ""); for (const [re, label] of RIWAYAT) if (re.test(s)) return label; return ""; };
const recFavs = () => CTX.read(REC_FAV, []);
const moshafList = (r) => (r.moshaf || []).filter((m) => m.server);

async function loadReciterList() {
  if (CTX.state.reciters?.length) return CTX.state.reciters;
  try {
    const d = await CTX.get(`${CTX.API.mp3}/reciters?language=ar`);
    const list = d.reciters || d.data || [];
    CTX.state.reciters = list; CTX.cachePut("reciters-ar", list);
    return list;
  } catch (e) {
    const c = await CTX.cacheGet("reciters-ar");
    if (c?.length) { CTX.state.reciters = c; CTX.toast("تعذر الاتصال؛ عُرضت قائمة القراء المحفوظة."); return c; }
    throw e;
  }
}

function recFiltered() {
  const q = CTX.normaliseSearch(REC.q), favs = recFavs();
  let list = REC.list.filter((r) => {
    if (REC.fav && !favs.includes(String(r.id))) return false;
    const text = CTX.normaliseSearch(`${r.name} ${(r.moshaf || []).map((m) => m.name).join(" ")}`);
    if (q && !text.includes(q)) return false;
    if (REC.rewaya && !(r.moshaf || []).some((m) => rewayaOf(m.name) === REC.rewaya)) return false;
    return true;
  });
  if (REC.sort === "count") list = [...list].sort((a, b) => (b.moshaf?.length || 0) - (a.moshaf?.length || 0));
  return list;
}

function drawReciterGrid() {
  const box = $("#rc-grid");
  if (!box) return;
  const { esc, digits, route } = CTX, favs = recFavs(), list = recFiltered(), shown = list.slice(0, REC.limit);
  $("#rc-count").textContent = `${digits(list.length)} قارئ`;
  box.innerHTML = shown.length ? shown.map((r) => {
    const ms = moshafList(r), tags = [...new Set(ms.map((m) => rewayaOf(m.name)).filter(Boolean))].slice(0, 2);
    return `<article class="rc-card">
      <a class="rc-main" href="${route(`reciter/${r.id}`)}" aria-label="افتح صفحة ${esc(r.name)}">
        <span class="rc-avatar" style="${avatarBg(r.name)}">${esc(initials(r.name))}</span>
        <span class="rc-meta"><strong>${esc(r.name)}</strong>
          <small>${digits(ms.length)} ${ms.length === 1 ? "مصحف" : "مصاحف"}${tags.length ? " · " + esc(tags.join("، ")) : ""}</small></span>
      </a>
      <button class="st-fav ${favs.includes(String(r.id)) ? "on" : ""}" data-q="rec-fav" data-id="${esc(r.id)}" aria-pressed="${favs.includes(String(r.id))}" aria-label="تفضيل ${esc(r.name)}">${icon("heart", 18)}</button>
    </article>`;
  }).join("") + (list.length > shown.length ? `<button class="button secondary st-more" data-q="rec-more">عرض المزيد (${digits(list.length - shown.length)})</button>` : "")
    : emptyState(REC.fav ? "لا قرّاء مفضلون بعد" : "لا نتائج", REC.fav ? "اضغط القلب على أي قارئ لتجده هنا." : "جرّب اسماً آخر أو أزل التصفية.");
}

page("reciters", (ctx) => {
  setTitle("التلاوات");
  Object.assign(REC, { q: "", rewaya: "", fav: false, limit: 40 });
  mount(`${pageHead("التلاوات والقراء", "ابحث بين مئات القرّاء والمصاحف، وافتح صفحة كل قارئ لتستمع إلى أي سورة أو تشغّل المصحف كاملاً.")}
    <div class="qx-toolbar">
      <label class="search-box">${icon("search", 18)}<input class="field" type="search" placeholder="ابحث باسم القارئ أو الرواية…" data-qi="rec-search" aria-label="ابحث عن قارئ"></label>
      <select class="select-field" data-qc="rec-sort" aria-label="الترتيب"><option value="name">الترتيب: أبجدي</option><option value="count">الأكثر مصاحف</option></select>
      <span class="muted" id="rc-count"></span>
    </div>
    <div class="chips" id="rc-chips" aria-label="تصفية الروايات"></div>
    <div id="rc-grid" class="rc-grid">${skeletonGrid(9, "sk-row")}</div>
    <p class="source-note">المصدر: ${ctx.link("https://www.mp3quran.net/ar/api", "MP3Quran API")}. تُستنتج الرواية من وصف المصحف لدى المصدر، ولا يغيّر اختيار القارئ نص المصحف المعروض.</p>`,
  async (my) => {
    try {
      REC.list = await loadReciterList();
      if (!alive(my)) return;
      const counts = new Map();
      for (const r of REC.list) for (const label of new Set((r.moshaf || []).map((m) => rewayaOf(m.name)).filter(Boolean))) counts.set(label, (counts.get(label) || 0) + 1);
      const chips = [["", "الكل"], ["__fav", "♥ المفضلة"], ...[...counts].sort((a, b) => b[1] - a[1]).map(([l, n]) => [l, `${l} (${ctx.digits(n)})`])];
      $("#rc-chips").innerHTML = chips.map(([v, l], i) => `<button class="chip ${i === 0 ? "on" : ""}" data-q="rec-chip" data-v="${ctx.esc(v)}">${ctx.esc(l)}</button>`).join("");
      drawReciterGrid();
    } catch {
      if (alive(my)) $("#rc-grid").innerHTML = emptyState("تعذر جلب القرّاء", "قد يكون المصدر متوقفاً أو الاتصال ضعيفاً.", retryButton("reload"));
    }
  });
});
on("input", "rec-search", debounce((el) => { REC.q = el.value; REC.limit = 40; drawReciterGrid(); }));
on("change", "rec-sort", (el) => { REC.sort = el.value; drawReciterGrid(); });
on("click", "rec-more", () => { REC.limit += 40; drawReciterGrid(); });
on("click", "rec-chip", (b) => {
  $$("#rc-chips .chip").forEach((c) => c.classList.toggle("on", c === b));
  REC.fav = b.dataset.v === "__fav"; REC.rewaya = REC.fav ? "" : b.dataset.v; REC.limit = 40;
  drawReciterGrid();
});
function toggleRecFav(id) {
  const f = recFavs(), i = f.indexOf(String(id));
  if (i >= 0) f.splice(i, 1); else f.push(String(id));
  CTX.write(REC_FAV, f);
  CTX.toast(i >= 0 ? "أُزيل من المفضلة." : "أُضيف إلى المفضلة.");
  return i < 0;
}
on("click", "rec-fav", (b) => {
  const on = toggleRecFav(b.dataset.id);
  if (REC.fav) drawReciterGrid(); else { b.classList.toggle("on", on); b.setAttribute("aria-pressed", String(on)); }
});

/* ---------- Reciter detail page + queue ---------- */
const RD = { reciter: null, m: 0, q: "", surahs: [], chapters: [] };
const QUEUE = { items: [], i: -1, count: 0, href: "", active: false };
const repeatMode = () => localStorage.getItem(CTX.K.repeat) || "1";

function urlFor(m, n) { return `${m.server.replace(/\/$/, "")}/${pad3(n)}.mp3`; }
function queuePlay(i) {
  const it = QUEUE.items[i];
  if (!it) { QUEUE.active = false; return; }
  QUEUE.i = i; QUEUE.count = 1; QUEUE.active = true;
  CTX.play(it.url, it.title, it.sub);
  QUEUE.href = audioEl.src;
  mediaNav(() => queuePlay(Math.min(QUEUE.items.length - 1, QUEUE.i + 1)), () => queuePlay(Math.max(0, QUEUE.i - 1)));
  localStorage.setItem("qp-x-last-recitation", JSON.stringify({ id: RD.reciter?.id, m: RD.m, n: it.n }));
  syncReciterRows();
}
audioEl.addEventListener("ended", () => {
  if (!QUEUE.active || audioEl.src !== QUEUE.href) return;
  const mode = repeatMode(), limit = mode === "loop" ? Infinity : Number(mode) || 1;
  if (QUEUE.count < limit) { QUEUE.count++; audioEl.currentTime = 0; audioEl.play().catch(() => {}); return; }
  if (QUEUE.i + 1 < QUEUE.items.length) queuePlay(QUEUE.i + 1); else { QUEUE.active = false; syncReciterRows(); }
});
function syncReciterRows() {
  const curN = QUEUE.active && audioEl.src === QUEUE.href ? QUEUE.items[QUEUE.i]?.n : null;
  const playing = curN !== null && !audioEl.paused;
  $$("#sr-list .sr-row").forEach((row) => {
    const n = Number(row.dataset.n);
    row.classList.toggle("is-current", curN === n);
    row.classList.toggle("is-playing", playing && curN === n);
    const b = row.querySelector(".sr-play");
    if (b) b.innerHTML = icon(playing && curN === n ? "pause" : "play", 18);
  });
  const bar = $("#rd-now");
  if (bar) bar.textContent = curN ? `يُشغَّل الآن: ${surahName(RD.chapters, curN)}` : "";
}
function buildItems(order) {
  const r = RD.reciter, m = moshafList(r)[RD.m];
  return order.map((n) => ({ n, url: urlFor(m, n), title: r.name, sub: `${surahName(RD.chapters, n)} · MP3Quran` }));
}
function visibleSurahs() {
  const q = CTX.normaliseSearch(RD.q);
  return RD.surahs.filter((n) => !q || CTX.normaliseSearch(surahName(RD.chapters, n)).includes(q) || String(n) === q);
}
function drawSurahRows() {
  const box = $("#sr-list");
  if (!box) return;
  const { esc, digits } = CTX, rows = visibleSurahs();
  box.innerHTML = rows.length ? rows.map((n) => {
    const ch = RD.chapters[n - 1];
    return `<div class="sr-row" data-n="${n}">
      <button class="sr-main" data-q="rd-play" data-n="${n}" aria-label="تشغيل ${esc(surahName(RD.chapters, n))}">
        <span class="sr-num">${digits(n)}</span>
        <span class="sr-meta"><strong>${esc(surahName(RD.chapters, n))}</strong><small>${ch ? `${ch.revelationType === "Meccan" ? "مكية" : "مدنية"} · ${digits(ch.numberOfAyahs)} آية` : ""}</small></span>
        <span class="sr-play">${icon("play", 18)}</span>
      </button></div>`;
  }).join("") : emptyState("لا توجد سور مطابقة");
  syncReciterRows();
}

page("reciter", (ctx, r) => {
  const id = r.id;
  mount(`<a class="back-link" href="${ctx.route("reciters")}">→ كل القرّاء</a><div id="qx-body">${skeletonGrid(1, "sk-hero")}${skeletonGrid(8, "sk-row")}</div>`, async (my) => {
    let list;
    try { list = await loadReciterList(); } catch { if (alive(my)) $("#qx-body").innerHTML = emptyState("تعذر جلب بيانات القارئ", "", retryButton("reload")); return; }
    const reciter = list.find((x) => Number(x.id) === id);
    if (!alive(my)) return;
    if (!reciter || !moshafList(reciter).length) { $("#qx-body").innerHTML = emptyState("لم يُعثر على القارئ", "", `<a class="button" href="${ctx.route("reciters")}">كل القرّاء</a>`); return; }
    RD.reciter = reciter; RD.q = "";
    RD.chapters = await surahList();
    const ms = moshafList(reciter);
    const saved = ctx.read("qp-x-last-recitation", null);
    RD.m = clamp(Number(r.query.get("m")) || (saved?.id === reciter.id ? saved.m : 0) || 0, 0, ms.length - 1);
    if (!alive(my)) return;
    setTitle(reciter.name);
    drawReciterDetail();
    setAudioSync(syncReciterRows);
  });
});
function drawReciterDetail() {
  const { esc, digits } = CTX, r = RD.reciter, ms = moshafList(r), m = ms[RD.m];
  RD.surahs = String(m.surah_list || "").split(",").map(Number).filter((n) => n > 0 && n <= 114);
  const faved = recFavs().includes(String(r.id)), rep = repeatMode();
  $("#qx-body").innerHTML = `
    <section class="rd-hero">
      <span class="rc-avatar big" style="${avatarBg(r.name)}">${esc(initials(r.name))}</span>
      <div class="rd-info"><span class="eyebrow">قارئ</span><h1>${esc(r.name)}</h1>
        <p>${esc(m.name || "مصحف مرتّل")}${rewayaOf(m.name) ? ` · ${esc(rewayaOf(m.name))}` : ""} · ${digits(RD.surahs.length)} سورة</p>
        <div class="rd-actions">
          <button class="button" data-q="rd-all">${icon("play", 18)} تشغيل الكل</button>
          <button class="button secondary" data-q="rd-shuffle">${icon("shuffle", 18)} عشوائي</button>
          <button class="button ghost st-fav-inline ${faved ? "on" : ""}" data-q="rd-fav" aria-pressed="${faved}">${icon("heart", 18)} ${faved ? "في المفضلة" : "تفضيل"}</button>
        </div></div>
    </section>
    <div class="qx-toolbar">
      ${ms.length > 1 ? `<select class="select-field" data-qc="rd-moshaf" aria-label="المصحف">${ms.map((x, i) => `<option value="${i}" ${i === RD.m ? "selected" : ""}>${esc(x.name || `مصحف ${digits(i + 1)}`)}</option>`).join("")}</select>` : ""}
      <label class="search-box">${icon("search", 18)}<input class="field" type="search" placeholder="ابحث عن سورة…" data-qi="rd-search" aria-label="ابحث عن سورة"></label>
      <label class="inline-select">${icon("repeat", 16)}<select class="select-field" data-qc="rd-repeat" aria-label="تكرار السورة">
        <option value="1" ${rep === "1" ? "selected" : ""}>بلا تكرار</option><option value="3" ${rep === "3" ? "selected" : ""}>٣ مرات</option><option value="5" ${rep === "5" ? "selected" : ""}>٥ مرات</option><option value="loop" ${rep === "loop" ? "selected" : ""}>حتى الإيقاف</option></select></label>
    </div>
    <p class="muted" id="rd-now" aria-live="polite"></p>
    <div id="sr-list" class="sr-list"></div>`;
  drawSurahRows();
}
on("click", "rd-play", (b) => {
  const n = Number(b.dataset.n);
  const same = QUEUE.active && audioEl.src === QUEUE.href && QUEUE.items[QUEUE.i]?.n === n;
  if (same) { if (audioEl.paused) audioEl.play().catch(() => {}); else audioEl.pause(); return; }
  const order = RD.surahs, start = order.indexOf(n);
  QUEUE.items = buildItems(order); queuePlay(start);
});
on("click", "rd-all", () => { QUEUE.items = buildItems(RD.surahs); queuePlay(0); });
on("click", "rd-shuffle", () => {
  const order = [...RD.surahs];
  for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  QUEUE.items = buildItems(order); queuePlay(0);
});
on("click", "rd-fav", (b) => { const on = toggleRecFav(RD.reciter.id); b.classList.toggle("on", on); b.setAttribute("aria-pressed", String(on)); b.lastChild.textContent = on ? " في المفضلة" : " تفضيل"; });
on("change", "rd-moshaf", (el) => { RD.m = Number(el.value); QUEUE.active = false; drawReciterDetail(); });
on("change", "rd-repeat", (el) => { localStorage.setItem(CTX.K.repeat, el.value); });
on("input", "rd-search", debounce((el) => { RD.q = el.value; drawSurahRows(); }));
