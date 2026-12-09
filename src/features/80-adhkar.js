// Adhkar: category browser, list mode and a focus mode with a large counter. Progress shares storage with the legacy page.
const AD = { cats: [], cat: null, q: "", focus: false, idx: 0, size: 22 };
const AD_URL = "https://raw.githubusercontent.com/YousefAsalya/Islamic-Pro-azkar-API/main/data/ar.json";
const AD_QUICK = [[/الصباح|المساء/, "sun", "الصباح والمساء"], [/النوم/, "moon", "النوم"], [/الاستيقاظ/, "sun", "الاستيقاظ"], [/بعد الصلاة|السلام من الصلاة|بعد السلام/, "mosque", "بعد الصلاة"], [/المسجد/, "mosque", "المسجد"], [/الطعام|الأكل/, "heart", "الطعام"], [/السفر/, "compass", "السفر"], [/الكرب|الهم|الحزن/, "heart", "الكرب"]];

async function adLoad() {
  if (CTX.state.adhkar) return CTX.state.adhkar;
  let data = navigator.onLine === false ? await CTX.cacheGet("adhkar-ar") : null;
  try {
    if (!data) { data = await CTX.get(AD_URL); if (!Array.isArray(data)) throw Error("bad"); CTX.cachePut("adhkar-ar", data); }
  } catch (e) { data = await CTX.cacheGet("adhkar-ar"); if (!data) throw e; CTX.toast("تعذر الاتصال؛ عُرضت النسخة المحفوظة."); }
  CTX.state.adhkar = data;
  return data;
}
function adProgress() {
  let p = CTX.read(CTX.K.adhkarProgress, { date: CTX.dateKey(), items: {} });
  if (p.date !== CTX.dateKey()) { p = { date: CTX.dateKey(), items: {} }; CTX.write(CTX.K.adhkarProgress, p); }
  return p;
}
function adItems() {
  const cat = AD.cat, p = adProgress(), q = CTX.normaliseSearch(AD.q);
  if (!cat) return [];
  return (cat.array || []).filter((x) => !q || CTX.normaliseSearch(x.text).includes(q)).map((x) => {
    const key = `${cat.id}:${x.id}`, target = clamp(Number(x.count) || 1, 1, 1000);
    return { x, key, target, done: clamp(Number(p.items[key]) || 0, 0, target), audio: x.audio || cat.audio || "" };
  });
}
const adBump = (key, target) => { const p = adProgress(); p.items[key] = Math.min(target, (Number(p.items[key]) || 0) + 1); CTX.write(CTX.K.adhkarProgress, p); return p.items[key]; };

function adDraw() {
  const box = $("#ad-main");
  if (!box) return;
  const { esc, digits } = CTX, items = adItems(), total = items.reduce((a, i) => a + i.target, 0), done = items.reduce((a, i) => a + i.done, 0);
  const pct = total ? Math.round((done / total) * 100) : 0;
  $("#ad-progress").style.width = `${pct}%`;
  $("#ad-progress-label").textContent = `${digits(pct)}٪ · ${digits(done)} من ${digits(total)}`;
  $$("#ad-mode .chip").forEach((c) => c.classList.toggle("on", (c.dataset.v === "focus") === AD.focus));
  if (!items.length) { box.innerHTML = emptyState("لا توجد أذكار مطابقة", "جرّب عبارة أخرى أو قسماً مختلفاً."); return; }
  const style = `font-size:${AD.size}px`;
  if (AD.focus) {
    AD.idx = clamp(AD.idx, 0, items.length - 1);
    const it = items[AD.idx], complete = it.done >= it.target;
    box.innerHTML = `<article class="ad-focus card ${complete ? "complete" : ""}"><div class="ad-focus-top"><span class="badge">${digits(AD.idx + 1)} / ${digits(items.length)}</span>
        ${it.audio ? `<button class="round-btn sm" data-q="ad-audio" data-src="${esc(it.audio)}" aria-label="استمع">${icon("play", 16)}</button>` : ""}
        <button class="round-btn sm" data-q="ad-copy" data-i="${AD.idx}" aria-label="نسخ">${icon("copy", 16)}</button></div>
      <p class="ad-text" lang="ar" dir="rtl" style="${style}">${esc(it.x.text || "")}</p>
      <button class="ad-tap ${complete ? "done" : ""}" data-q="ad-tap" data-i="${AD.idx}" aria-label="سجّل تكراراً"><span class="ad-n">${digits(it.done)}</span><small>من ${digits(it.target)}</small><i style="--p:${(it.done / it.target) * 100}"></i></button>
      <div class="ad-nav"><button class="button secondary" data-q="ad-step" data-d="-1" ${AD.idx === 0 ? "disabled" : ""}>→ السابق</button><button class="button" data-q="ad-step" data-d="1" ${AD.idx === items.length - 1 ? "disabled" : ""}>التالي ←</button></div></article>`;
  } else {
    box.innerHTML = items.map((it, i) => `<article class="card adhkar-card ad-item ${it.done >= it.target ? "complete" : ""}"><div class="ad-item-top"><span class="badge">التكرار ${digits(it.target)}</span>
        <span class="ad-item-actions">${it.audio ? `<button class="round-btn sm" data-q="ad-audio" data-src="${esc(it.audio)}" aria-label="استمع">${icon("play", 16)}</button>` : ""}<button class="round-btn sm" data-q="ad-copy" data-i="${i}" aria-label="نسخ">${icon("copy", 16)}</button></span></div>
      <p class="ad-text" lang="ar" dir="rtl" style="${style}">${esc(it.x.text || "")}</p>
      <div class="ad-item-bottom"><div class="bar"><span style="width:${(it.done / it.target) * 100}%"></span></div>
        <button class="button small ${it.done >= it.target ? "secondary" : ""}" data-q="ad-count" data-i="${i}" ${it.done >= it.target ? "disabled" : ""}>${it.done >= it.target ? `${icon("check", 16)} اكتمل` : `${digits(it.done)}/${digits(it.target)} · سجّل`}</button></div></article>`).join("");
  }
}
function adSelect(id) {
  AD.cat = AD.cats.find((c) => String(c.id) === String(id)) || AD.cats[0]; AD.idx = 0;
  $("#ad-cat").value = String(AD.cat.id);
  $$("#ad-quick .chip").forEach((c) => c.classList.toggle("on", c.dataset.id === String(AD.cat.id)));
  localStorage.setItem("qp-x-adhkar-cat", String(AD.cat.id));
  adDraw();
}

page("adhkar", (ctx) => {
  setTitle("الأذكار");
  AD.q = ""; AD.focus = localStorage.getItem("qp-x-adhkar-focus") === "1"; AD.size = clamp(Number(localStorage.getItem("qp-x-adhkar-size")) || 22, 16, 36);
  mount(`${pageHead("الأذكار والأدعية", "أذكار حصن المسلم مع عدّاد لكل ذكر يُحفظ لهذا اليوم. جرّب وضع التركيز ليظهر ذكر واحد في كل مرة.")}
    <div class="chips" id="ad-quick" aria-label="أقسام سريعة"></div>
    <div class="qx-toolbar"><select class="select-field" id="ad-cat" data-qc="ad-cat" aria-label="القسم"><option>جارٍ التحميل…</option></select>
      <label class="search-box">${icon("search", 18)}<input class="field" type="search" placeholder="ابحث في نصوص القسم…" data-qi="ad-search" aria-label="ابحث في الأذكار"></label>
      <div class="chips mini" id="ad-mode"><button class="chip" data-q="ad-mode" data-v="list">قائمة</button><button class="chip" data-q="ad-mode" data-v="focus">تركيز</button></div>
      <div class="stepper"><button class="round-btn sm" data-q="ad-size" data-d="-1" aria-label="تصغير الخط">${icon("minus", 16)}</button><button class="round-btn sm" data-q="ad-size" data-d="1" aria-label="تكبير الخط">${icon("plus", 16)}</button></div></div>
    <div class="ad-overall"><div class="bar"><span id="ad-progress" style="width:0"></span></div><small class="muted" id="ad-progress-label"></small>
      <button class="link-button" data-q="ad-reset">إعادة تعيين القسم</button></div>
    <div id="ad-main" class="ad-main">${skeletonGrid(3, "sk-hero")}</div>
    <p class="source-note">المصدر النصي: ${ctx.link("https://github.com/YousefAsalya/Islamic-Pro-azkar-API", "Islamic Pro — Azkar API")} (ترخيص MIT) نقلاً عن «حصن المسلم» للشيخ سعيد بن علي بن وهف القحطاني. راجع ${ctx.link("https://hisnmuslim.com/i/ar/27", "المصدر المرجعي")} عند اختلاف نص أو عدد.</p>`,
  async (my) => {
    try {
      const data = await adLoad();
      if (!alive(my)) return;
      AD.cats = data.filter((c) => Array.isArray(c.array) && c.array.length);
      $("#ad-cat").innerHTML = AD.cats.map((c) => `<option value="${ctx.esc(c.id)}">${ctx.esc(c.category || "قسم")}</option>`).join("");
      const quick = AD_QUICK.map(([re, ic, label]) => { const c = AD.cats.find((x) => re.test(x.category || "")); return c ? { c, ic, label } : null; }).filter(Boolean);
      const seen = new Set();
      $("#ad-quick").innerHTML = quick.filter(({ c }) => !seen.has(c.id) && seen.add(c.id)).map(({ c, ic, label }) => `<button class="chip" data-q="ad-quick" data-id="${ctx.esc(c.id)}">${icon(ic, 16)} ${ctx.esc(label)}</button>`).join("");
      const q = ctx.current().query.get("cat"), last = localStorage.getItem("qp-x-adhkar-cat");
      adSelect(q || last || quick[0]?.c.id || AD.cats[0]?.id);
    } catch { if (alive(my)) $("#ad-main").innerHTML = emptyState("تعذر تحميل الأذكار", "تحقق من الاتصال ثم أعد المحاولة.", `${retryButton("reload")} <a class="button secondary" href="https://hisnmuslim.com/i/ar/27" target="_blank" rel="noopener noreferrer">حصن المسلم ↗</a>`); }
  });
});
on("change", "ad-cat", (el) => adSelect(el.value));
on("click", "ad-quick", (b) => adSelect(b.dataset.id));
on("input", "ad-search", debounce((el) => { AD.q = el.value; AD.idx = 0; adDraw(); }));
on("click", "ad-mode", (b) => { AD.focus = b.dataset.v === "focus"; localStorage.setItem("qp-x-adhkar-focus", AD.focus ? "1" : "0"); adDraw(); });
on("click", "ad-size", (b) => { AD.size = clamp(AD.size + Number(b.dataset.d) * 2, 16, 36); localStorage.setItem("qp-x-adhkar-size", String(AD.size)); adDraw(); });
on("click", "ad-step", (b) => { AD.idx += Number(b.dataset.d); adDraw(); });
on("click", "ad-count", (b) => { const it = adItems()[Number(b.dataset.i)]; if (it) { adBump(it.key, it.target); adDraw(); } });
on("click", "ad-tap", (b) => {
  const items = adItems(), it = items[Number(b.dataset.i)];
  if (!it || it.done >= it.target) return;
  const n = adBump(it.key, it.target);
  if (navigator.vibrate) navigator.vibrate(n >= it.target ? [60, 40, 60] : 10);
  adDraw();
  if (n >= it.target && AD.idx < items.length - 1) setTimeout(() => { if (QPX.active === "adhkar" && AD.focus) { AD.idx++; adDraw(); } }, 650);
});
on("click", "ad-audio", (b) => CTX.play(b.dataset.src, "ذكر", AD.cat?.category || "حصن المسلم"));
on("click", "ad-copy", (b) => { const it = adItems()[Number(b.dataset.i)]; if (it) CTX.copyText(it.x.text || ""); });
on("click", "ad-reset", () => {
  if (!AD.cat || !confirm("إعادة تعيين عدّادات هذا القسم لهذا اليوم؟")) return;
  const p = adProgress(); Object.keys(p.items).filter((k) => k.startsWith(`${AD.cat.id}:`)).forEach((k) => delete p.items[k]);
  CTX.write(CTX.K.adhkarProgress, p); AD.idx = 0; adDraw();
});
