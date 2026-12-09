// Tafsir: verse navigator, several tafsir editions side by side, adjustable text size.
const TF = { s: 1, a: 1, eds: ["ar.muyassar"], all: [], chapters: [], size: 19, seq: 0 };
const TF_FALLBACK = [
  { identifier: "ar.muyassar", name: "التفسير الميسّر" }, { identifier: "ar.jalalayn", name: "تفسير الجلالين" },
  { identifier: "ar.qurtubi", name: "تفسير القرطبي" }, { identifier: "ar.baghawi", name: "تفسير البغوي" },
  { identifier: "ar.waseet", name: "التفسير الوسيط" }, { identifier: "ar.ibnkathir", name: "تفسير ابن كثير" },
];
const tfEdName = (id) => (TF.all.find((e) => e.identifier === id)?.name) || id;
const tfMax = () => TF.chapters[TF.s - 1]?.numberOfAyahs || 286;

function tfUpdateUrl() {
  const h = `#/tafsir?surah=${TF.s}&ayah=${TF.a}&edition=${encodeURIComponent(TF.eds[0] || "ar.muyassar")}`;
  if (location.hash !== h) history.replaceState(null, "", h);
}
function tfControls() {
  const { esc, digits } = CTX;
  $("#tf-surah").innerHTML = TF.chapters.map((c) => `<option value="${c.number}" ${c.number === TF.s ? "selected" : ""}>${digits(c.number)}. ${esc(c.name)}</option>`).join("");
  $("#tf-ayah").value = TF.a; $("#tf-ayah").max = tfMax();
  $("#tf-of").textContent = `من ${digits(tfMax())}`;
  const add = $("#tf-add");
  add.innerHTML = `<option value="">＋ أضف تفسيراً للمقارنة</option>` + TF.all.filter((e) => !TF.eds.includes(e.identifier)).map((e) => `<option value="${esc(e.identifier)}">${esc(e.name)}</option>`).join("");
  $("#tf-eds").innerHTML = TF.eds.map((id) => `<span class="chip on removable">${esc(tfEdName(id))}${TF.eds.length > 1 ? `<button data-q="tf-remove" data-id="${esc(id)}" aria-label="إزالة ${esc(tfEdName(id))}">${icon("close", 14)}</button>` : ""}</span>`).join("");
  const g = $("#tf-grid");
  if (g) g.innerHTML = Array.from({ length: tfMax() }, (_, i) => `<button class="num-btn ${i + 1 === TF.a ? "on" : ""}" data-q="tf-go" data-a="${i + 1}">${digits(i + 1)}</button>`).join("");
}
async function tfLoad() {
  const my = ++TF.seq, { esc, digits, route } = CTX, key = `${TF.s}:${TF.a}`;
  tfUpdateUrl(); tfControls();
  const body = $("#tf-body");
  body.innerHTML = skeletonGrid(1, "sk-hero");
  try {
    const eds = ["quran-uthmani", ...TF.eds];
    let data = await CTX.get(`${CTX.API.quran}/ayah/${key}/editions/${eds.map(encodeURIComponent).join(",")}`);
    if (!Array.isArray(data)) data = [data];
    if (my !== TF.seq || !$("#tf-body")) return;
    const verse = data[0], tafs = data.slice(1);
    const name = TF.chapters[TF.s - 1]?.name || "";
    body.innerHTML = `
      <article class="tf-verse card"><div class="tf-verse-head"><span class="eyebrow">${esc(name)} · الآية ${digits(TF.a)}</span>
        <div class="tf-verse-actions">
          <button class="round-btn sm" data-q="tf-play" aria-label="استمع إلى الآية">${icon("play", 16)}</button>
          <button class="round-btn sm" data-q="tf-copy" aria-label="نسخ الآية">${icon("copy", 16)}</button>
          <button class="round-btn sm" data-q="tf-save" aria-label="حفظ الآية في المحفوظات">${icon("bookmark", 16)}</button>
          <a class="round-btn sm" href="${route(`reader/${TF.s}?ayah=${TF.a}`)}" aria-label="افتح في المصحف">${icon("book", 16)}</a>
        </div></div>
        <p class="tf-verse-text" lang="ar">${esc(verse?.text || "")}</p></article>
      <div class="tf-panels">${tafs.map((t, i) => `<article class="card tf-panel"><h3>${esc(t.edition?.name || tfEdName(TF.eds[i]))}</h3>
        <p class="tf-text" style="font-size:${TF.size}px" lang="ar">${esc(t.text || "لا يتوفر نص لهذه الآية في هذا التفسير.")}</p></article>`).join("")}</div>
      <p class="source-note">المصدر: ${CTX.link("https://alquran.cloud/api", "Al Quran Cloud API")} · قد لا تغطي بعض الطبعات كل الآيات. <a href="${CTX.quranPage(TF.s, TF.a)}/tafsirs" target="_blank" rel="noopener noreferrer">تفاسير Quran.com ↗</a></p>`;
  } catch {
    if (my === TF.seq && $("#tf-body")) body.innerHTML = emptyState("تعذر جلب التفسير", "تحقق من الاتصال ثم أعد المحاولة.", `<button class="button" data-q="tf-retry">إعادة المحاولة</button> <a class="button secondary" href="${CTX.quranPage(TF.s, TF.a)}/tafsirs" target="_blank" rel="noopener noreferrer">Quran.com ↗</a>`);
  }
}

page("tafsir", (ctx, r) => {
  setTitle("التفسير");
  const q = r.query, saved = ctx.read("qp-x-tafsir-eds", null);
  TF.s = clamp(ctx.nparam(q.get("surah")), 1, 114); TF.a = ctx.nparam(q.get("ayah"));
  TF.size = clamp(Number(localStorage.getItem("qp-x-tafsir-size")) || 19, 15, 30);
  const wanted = q.get("edition");
  TF.eds = Array.isArray(saved) && saved.length ? saved.slice(0, 4) : ["ar.muyassar"];
  if (wanted && !TF.eds.includes(wanted)) TF.eds.unshift(wanted);
  mount(`${pageHead("التفسير", "اقرأ الآية بنصّها المصحفي ثم تفسيرها من عدة مصادر معتمدة، وقارن بينها في صفحة واحدة.")}
    <section class="tf-bar card" aria-label="اختيار الآية">
      <label class="tf-field"><span>السورة</span><select class="select-field" id="tf-surah" data-qc="tf-surah"></select></label>
      <div class="tf-field"><span>الآية</span>
        <div class="stepper"><button class="round-btn sm" data-q="tf-next" aria-label="الآية التالية">${icon("prev", 16)}</button>
          <input class="field num" id="tf-ayah" type="number" min="1" value="${TF.a}" data-qc="tf-ayah" inputmode="numeric" aria-label="رقم الآية">
          <button class="round-btn sm" data-q="tf-prev" aria-label="الآية السابقة">${icon("next", 16)}</button></div>
        <small class="muted" id="tf-of"></small></div>
      <div class="tf-field"><span>حجم الخط</span><div class="stepper"><button class="round-btn sm" data-q="tf-size" data-d="-1" aria-label="تصغير الخط">${icon("minus", 16)}</button><button class="round-btn sm" data-q="tf-size" data-d="1" aria-label="تكبير الخط">${icon("plus", 16)}</button></div></div>
    </section>
    <div class="tf-eds-row"><div class="chips" id="tf-eds"></div><select class="select-field" id="tf-add" data-qc="tf-add" aria-label="أضف تفسيراً للمقارنة"></select></div>
    <div id="tf-body">${skeletonGrid(1, "sk-hero")}</div>
    <details class="card tf-jump"><summary>انتقل إلى آية في السورة</summary><div class="num-grid" id="tf-grid"></div></details>
    <p class="muted kbd-hint">تلميح: استخدم مفتاحي ← و → للتنقل بين الآيات.</p>`,
  async (my) => {
    TF.chapters = await surahList();
    if (!alive(my)) return;
    TF.a = clamp(TF.a, 1, tfMax());
    try { const eds = await ctx.loadEditions("text", "ar"); TF.all = eds.filter((e) => e.type === "tafsir" && e.identifier && e.name); } catch { /* fall back below */ }
    if (!TF.all.length) TF.all = TF_FALLBACK;
    TF.eds = TF.eds.filter((id) => TF.all.some((e) => e.identifier === id));
    if (!TF.eds.length) TF.eds = [TF.all[0].identifier];
    if (!alive(my)) return;
    tfLoad();
  });
});
const tfSetEds = () => { CTX.write("qp-x-tafsir-eds", TF.eds); localStorage.setItem("qp-tafsir-edition", TF.eds[0]); };
function tfStep(d) {
  let s = TF.s, a = TF.a + d;
  if (a < 1) { if (s === 1) return; s--; a = TF.chapters[s - 1]?.numberOfAyahs || 1; }
  else if (a > tfMax()) { if (s === 114) return; s++; a = 1; }
  TF.s = s; TF.a = a; tfLoad();
}
on("click", "tf-next", () => tfStep(1));
on("click", "tf-prev", () => tfStep(-1));
on("click", "tf-retry", () => tfLoad());
on("click", "tf-go", (b) => { TF.a = Number(b.dataset.a); tfLoad(); window.scrollTo({ top: 0, behavior: "smooth" }); });
on("change", "tf-surah", (el) => { TF.s = Number(el.value); TF.a = 1; tfLoad(); });
on("change", "tf-ayah", (el) => { TF.a = clamp(Number(el.value) || 1, 1, tfMax()); tfLoad(); });
on("change", "tf-add", (el) => { if (el.value && TF.eds.length < 4) { TF.eds.push(el.value); tfSetEds(); tfLoad(); } });
on("click", "tf-remove", (b) => { TF.eds = TF.eds.filter((x) => x !== b.dataset.id); tfSetEds(); tfLoad(); });
on("click", "tf-size", (b) => {
  TF.size = clamp(TF.size + Number(b.dataset.d) * 2, 15, 30);
  localStorage.setItem("qp-x-tafsir-size", String(TF.size));
  $$(".tf-text").forEach((p) => { p.style.fontSize = `${TF.size}px`; });
});
on("click", "tf-play", () => CTX.playAyah(`${TF.s}:${TF.a}`));
on("click", "tf-copy", () => { const t = $(".tf-verse-text")?.textContent || ""; CTX.copyText(`${t} ﴿${TF.chapters[TF.s - 1]?.name || ""}: ${TF.a}﴾`); });
on("click", "tf-save", () => CTX.saveAyah(`${TF.s}:${TF.a}`));
document.addEventListener("keydown", (e) => {
  if (QPX.active !== "tafsir" || e.target.closest?.("input,select,textarea") || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === "ArrowLeft") { e.preventDefault(); tfStep(1); } else if (e.key === "ArrowRight") { e.preventDefault(); tfStep(-1); }
});
