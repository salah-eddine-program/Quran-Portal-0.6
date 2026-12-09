// Radio: featured player + station browser (search, categories, favourites, recents).
const RADIO = { stations: [], tab: "all", q: "", limit: 48, current: null, view: [] };
const RADIO_FAV = "qp-radio-favs", RADIO_RECENT = "qp-radio-recent";
const RADIO_TABS = [["all", "الكل"], ["favs", "المفضلة"], ["recent", "الأخيرة"], ["stations", "إذاعات"], ["reciters", "قرّاء"], ["tafsir", "تفسير ودروس"]];

function radioCategory(name) {
  if (/تفسير|محاضر|درس|دروس|خطب|فتاوى|فتوى/.test(name)) return "tafsir";
  if (/إذاعة|اذاعة|راديو|radio|قناة|بث/i.test(name)) return "stations";
  return "reciters";
}
const radioCatLabel = (c) => ({ stations: "إذاعة", reciters: "تلاوات", tafsir: "تفسير ودروس" }[c] || "إذاعة");
function normStation(x, i) {
  const name = String(x.name || x.radio_name || "إذاعة قرآنية").trim();
  return { id: String(x.id ?? i), name, url: String(x.url || x.radio_url || "").replace(/^http:\/\//i, "https://"), cat: radioCategory(name) };
}
const radioFavs = () => CTX.read(RADIO_FAV, []);
const radioRecent = () => CTX.read(RADIO_RECENT, []);

function radioFiltered() {
  const q = CTX.normaliseSearch(RADIO.q);
  let list = RADIO.stations;
  if (RADIO.tab === "favs") { const f = radioFavs(); list = list.filter((s) => f.includes(s.id)); }
  else if (RADIO.tab === "recent") { const r = radioRecent(); list = r.map((id) => RADIO.stations.find((s) => s.id === id)).filter(Boolean); }
  else if (["stations", "reciters", "tafsir"].includes(RADIO.tab)) list = list.filter((s) => s.cat === RADIO.tab);
  if (q) list = list.filter((s) => CTX.normaliseSearch(s.name).includes(q));
  return list;
}

function drawRadioGrid() {
  const box = $("#radio-grid");
  if (!box) return;
  const { esc } = CTX, favs = radioFavs(), list = radioFiltered();
  RADIO.view = list;
  const shown = list.slice(0, RADIO.limit);
  const playingId = RADIO.current && isPlaying(RADIO.current.url) ? RADIO.current.id : "";
  $("#radio-count").textContent = `${CTX.digits(list.length)} محطة`;
  box.innerHTML = shown.length
    ? shown.map((s) => `<article class="st-card ${s.id === playingId ? "is-playing" : ""} ${RADIO.current?.id === s.id ? "is-current" : ""}" data-id="${esc(s.id)}">
        <button class="st-main" data-q="radio-play" data-id="${esc(s.id)}" aria-label="تشغيل ${esc(s.name)}" ${s.url ? "" : "disabled"}>
          <span class="st-art" style="${avatarBg(s.name)}">${icon("radio", 24)}<span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span></span>
          <span class="st-meta"><strong>${esc(s.name)}</strong><small>${s.url ? `<span class="live-dot"></span> بث مباشر · ${radioCatLabel(s.cat)}` : "الرابط غير متاح"}</small></span>
          <span class="st-play">${icon("play", 18)}</span>
        </button>
        <button class="st-fav ${favs.includes(s.id) ? "on" : ""}" data-q="radio-fav" data-id="${esc(s.id)}" aria-pressed="${favs.includes(s.id)}" aria-label="تفضيل ${esc(s.name)}">${icon("heart", 18)}</button>
      </article>`).join("") + (list.length > shown.length ? `<button class="button secondary st-more" data-q="radio-more">عرض المزيد (${CTX.digits(list.length - shown.length)})</button>` : "")
    : emptyState(RADIO.tab === "favs" ? "لا مفضلة بعد" : RADIO.tab === "recent" ? "لم تستمع إلى محطة بعد" : "لا نتائج مطابقة", RADIO.tab === "favs" ? "اضغط القلب على أي محطة لتجدها هنا." : "جرّب كلمة أخرى أو تصنيفاً مختلفاً.");
}

function syncRadio() {
  const cur = RADIO.current, playing = !!cur && isPlaying(cur.url);
  const hero = $("#radio-hero");
  if (!hero) return;
  hero.classList.toggle("is-live", playing);
  $("#radio-now").textContent = cur ? cur.name : "اختر محطة لتبدأ الاستماع";
  $("#radio-sub").textContent = cur ? (playing ? "يعمل الآن · بث مباشر" : "متوقف مؤقتاً") : "إذاعات القرآن الكريم من دليل MP3Quran";
  const art = $("#radio-art");
  if (art) art.setAttribute("style", cur ? avatarBg(cur.name) : "");
  const t = $("#radio-toggle");
  t.innerHTML = icon(playing ? "pause" : "play", 28);
  t.setAttribute("aria-label", playing ? "إيقاف مؤقت" : "تشغيل");
  const f = $("#radio-hfav");
  if (f) { const on = !!cur && radioFavs().includes(cur.id); f.classList.toggle("on", on); f.setAttribute("aria-pressed", String(on)); }
  $$("#radio-grid .st-card").forEach((c) => {
    c.classList.toggle("is-playing", playing && c.dataset.id === cur.id);
    c.classList.toggle("is-current", !!cur && c.dataset.id === cur.id);
  });
}

function radioPlay(st) {
  if (!st?.url) { CTX.toast("رابط البث غير متاح لهذه المحطة."); return; }
  RADIO.current = st;
  CTX.play(st.url, st.name, "بث مباشر · MP3Quran", { radioRetry: true });
  const r = radioRecent().filter((id) => id !== st.id);
  r.unshift(st.id);
  CTX.write(RADIO_RECENT, r.slice(0, 12));
  mediaNav(() => radioStep(1), () => radioStep(-1));
  syncRadio();
}
function radioStep(dir) {
  const list = RADIO.view.length ? RADIO.view : RADIO.stations;
  if (!list.length) return;
  const i = list.findIndex((s) => s.id === RADIO.current?.id);
  radioPlay(list[(i + dir + list.length) % list.length]);
}

page("radio", (ctx) => {
  setTitle("الإذاعة");
  RADIO.tab = "all"; RADIO.q = ""; RADIO.limit = 48;
  const vol = audioEl.volume;
  mount(`${pageHead("إذاعة القرآن الكريم", "بث مباشر لإذاعات وتلاوات على مدار الساعة. اختر محطتك وأكمل تصفحك دون أن ينقطع الصوت.")}
    <section class="player-hero" id="radio-hero">
      <div class="ph-art" id="radio-art">${icon("radio", 54)}<span class="eq big" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span></div>
      <div class="ph-info">
        <span class="live-pill"><span class="live-dot"></span> مباشر</span>
        <h2 id="radio-now">اختر محطة لتبدأ الاستماع</h2>
        <p id="radio-sub">إذاعات القرآن الكريم من دليل MP3Quran</p>
        <div class="ph-controls">
          <button class="round-btn" data-q="radio-prev" aria-label="المحطة السابقة">${icon("next", 20)}</button>
          <button class="round-btn primary" id="radio-toggle" data-q="radio-toggle" aria-label="تشغيل">${icon("play", 28)}</button>
          <button class="round-btn" data-q="radio-next" aria-label="المحطة التالية">${icon("prev", 20)}</button>
          <button class="round-btn fav" id="radio-hfav" data-q="radio-hfav" aria-pressed="false" aria-label="تفضيل المحطة الحالية">${icon("heart", 20)}</button>
          <label class="vol"><span class="visually-hidden">مستوى الصوت</span><input type="range" min="0" max="1" step="0.05" value="${vol}" data-qi="radio-vol" aria-label="مستوى الصوت"></label>
        </div>
      </div>
    </section>
    <div class="qx-toolbar">
      <label class="search-box">${icon("search", 18)}<input class="field" type="search" placeholder="ابحث عن محطة…" data-qi="radio-search" aria-label="ابحث عن محطة"></label>
      <span class="muted" id="radio-count"></span>
    </div>
    <div class="chips" role="tablist" aria-label="تصنيف المحطات" id="radio-chips">${RADIO_TABS.map(([k, l]) => `<button class="chip ${k === "all" ? "on" : ""}" role="tab" aria-selected="${k === "all"}" data-q="radio-tab" data-v="${k}">${l}</button>`).join("")}</div>
    <div id="radio-grid" class="st-grid">${skeletonGrid(8, "sk-row")}</div>
    <p class="source-note">مصدر الدليل: ${ctx.link("https://www.mp3quran.net/ar/api", "MP3Quran API")} · يلزم اتصال بالإنترنت للتشغيل. تُصنَّف المحطات تلقائياً بحسب أسمائها.</p>`,
  async (my) => {
    setAudioSync(syncRadio);
    try {
      let rows = ctx.state.radios;
      if (!rows) { const d = await ctx.get(`${ctx.API.mp3}/radios?language=ar`); rows = d.radios || d.data || []; ctx.state.radios = rows; ctx.cachePut("radios-ar", rows); }
      if (!alive(my)) return;
      RADIO.stations = rows.map(normStation).filter((s) => s.name);
      // keep legacy index-based actions working
      ctx.state.radios = rows;
      const lastId = radioRecent()[0];
      if (!RADIO.current && lastId) RADIO.current = RADIO.stations.find((s) => s.id === lastId) || null;
      drawRadioGrid(); syncRadio();
    } catch {
      const cached = await ctx.cacheGet("radios-ar");
      if (!alive(my)) return;
      if (cached?.length) { ctx.state.radios = cached; RADIO.stations = cached.map(normStation); drawRadioGrid(); syncRadio(); ctx.toast("تعذر الاتصال؛ عُرضت قائمة المحطات المحفوظة."); }
      else $("#radio-grid").innerHTML = emptyState("تعذر جلب المحطات", "قد يكون المصدر متوقفاً أو الاتصال ضعيفاً.", retryButton("reload"));
    }
  });
});
on("click", "radio-play", (b) => radioPlay(RADIO.stations.find((s) => s.id === b.dataset.id)));
on("click", "radio-toggle", () => {
  if (!RADIO.current) { radioStep(1); return; }
  if (audioEl.src !== hrefOf(RADIO.current.url) || audioEl.ended) radioPlay(RADIO.current);
  else if (audioEl.paused) audioEl.play().catch(() => CTX.toast("اضغط تشغيل مرة أخرى."));
  else audioEl.pause();
});
on("click", "radio-next", () => radioStep(1));
on("click", "radio-prev", () => radioStep(-1));
on("click", "radio-more", () => { RADIO.limit += 48; drawRadioGrid(); });
on("click", "radio-tab", (b) => {
  RADIO.tab = b.dataset.v; RADIO.limit = 48;
  $$("#radio-chips .chip").forEach((c) => { const on = c === b; c.classList.toggle("on", on); c.setAttribute("aria-selected", String(on)); });
  drawRadioGrid();
});
function toggleRadioFav(id) {
  const f = radioFavs(), i = f.indexOf(id);
  if (i >= 0) f.splice(i, 1); else f.push(id);
  CTX.write(RADIO_FAV, f);
  if (RADIO.tab === "favs") drawRadioGrid(); else $$(`#radio-grid .st-fav[data-id="${CSS.escape(id)}"]`).forEach((el) => { el.classList.toggle("on", i < 0); el.setAttribute("aria-pressed", String(i < 0)); });
  syncRadio();
  CTX.toast(i >= 0 ? "أُزيلت من المفضلة." : "أُضيفت إلى المفضلة.");
}
on("click", "radio-fav", (b) => toggleRadioFav(b.dataset.id));
on("click", "radio-hfav", () => { if (RADIO.current) toggleRadioFav(RADIO.current.id); else CTX.toast("اختر محطة أولاً."); });
on("input", "radio-search", debounce((el) => { RADIO.q = el.value; RADIO.limit = 48; drawRadioGrid(); }));
on("input", "radio-vol", (el) => { audioEl.volume = Number(el.value); localStorage.setItem("qp-volume", el.value); });
