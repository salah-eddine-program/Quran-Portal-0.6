// In-site library: hadith books linked directly to the user's Google Drive PDFs & folders, with real cover images, embedded Drive preview, and chapter/hadith browser.
const HADITH_CDN = "https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions";
const DRIVE_ROOT_URL = "https://drive.google.com/drive/folders/14YHLY-CjBacBZtyZ3selQ3Bk7I1XuCxO";

const HADITH_BOOKS = [
  {
    id: "ara-bukhari",
    title: "صحيح البخاري",
    author: "الإمام محمد بن إسماعيل البخاري",
    edition: "الجامع المسند الصحيح المختصر — طبعة بولاق الأميرية (٩ أجزاء + المجلد الكامل)",
    kind: "sections",
    hue: 152,
    cover: "https://archive.org/services/img/waq79565",
    driveFolderUrl: "https://drive.google.com/drive/folders/10sSsZc-5cjZrVXtI2WkkZLS8IaScIYiw",
    driveFiles: [
      { label: "الكتاب الكامل (albukhari01.pdf)", fileId: "1b8hvi4t-K45YzT6LlvUbyZV-EursxZXs", viewUrl: "https://drive.google.com/file/d/1b8hvi4t-K45YzT6LlvUbyZV-EursxZXs/view" },
      { label: "الجزء الأول (١ - ٨٧٥)", fileId: "1d9PTxwuRy79lxjFRm6ddMtDnseicG_Fv", viewUrl: "https://drive.google.com/file/d/1d9PTxwuRy79lxjFRm6ddMtDnseicG_Fv/view" },
      { label: "الجزء الثاني (٨٧٦ - ١٧٧٢)", fileId: "1tWQNiCnQ9EAs4hnij9GE_Xun_xHM9Slf", viewUrl: "https://drive.google.com/file/d/1tWQNiCnQ9EAs4hnij9GE_Xun_xHM9Slf/view" },
      { label: "الجزء الثالث (١٧٧٣ - ٢٧٣٧)", fileId: "1NRetg35upBQzh8qc8OhKU38Jdb_y8Qgg", viewUrl: "https://drive.google.com/file/d/1NRetg35upBQzh8qc8OhKU38Jdb_y8Qgg/view" },
      { label: "الجزء الخامس (٢٧٣٨ - ٣٦٤٨)", fileId: "1AB32nLNHpqfKbNDIGV4Tkon5dqTp_QwV", viewUrl: "https://drive.google.com/file/d/1AB32nLNHpqfKbNDIGV4Tkon5dqTp_QwV/view" },
      { label: "الجزء الخامس (٣٦٤٩ - ٤٤١٤)", fileId: "1-zoboPHiSBcOc88h6I1FfWFak130CNtk", viewUrl: "https://drive.google.com/file/d/1-zoboPHiSBcOc88h6I1FfWFak130CNtk/view" },
      { label: "الجزء السادس (٤٤١٥ - ٥٠٦٢)", fileId: "11xTWXDAUV4grbzSTEiRxznMOl9urh0su", viewUrl: "https://drive.google.com/file/d/11xTWXDAUV4grbzSTEiRxznMOl9urh0su/view" },
      { label: "الجزء السابع (٥٠٦٣ - ٥٩٦٩)", fileId: "1DQkO3GEB_mItskK87HulhYbPmlardcZV", viewUrl: "https://drive.google.com/file/d/1DQkO3GEB_mItskK87HulhYbPmlardcZV/view" },
      { label: "الجزء الثامن (٥٩٧٠ - ٦٨٦٠)", fileId: "1PliN_pPEt3Gsc7rZvTWRN46rPaqJl8qt", viewUrl: "https://drive.google.com/file/d/1PliN_pPEt3Gsc7rZvTWRN46rPaqJl8qt/view" },
      { label: "الجزء التاسع (٦٨٦١ - ٧٥٦٣)", fileId: "1Jaw9_BgVmu_y-yxK7LigWqUuLwL-NmaM", viewUrl: "https://drive.google.com/file/d/1Jaw9_BgVmu_y-yxK7LigWqUuLwL-NmaM/view" },
    ],
  },
  {
    id: "ara-muslim",
    title: "صحيح مسلم",
    author: "الإمام مسلم بن الحجاج",
    edition: "المسند الصحيح المختصر بنقل العدل عن العدل إلى رسول الله ﷺ",
    kind: "sections",
    hue: 28,
    cover: "https://archive.org/services/img/20191210_20191210_1203",
    driveFolderUrl: "https://drive.google.com/drive/folders/1nSw-FrdyIJWi-uOr9TaqiZ8Bjf_5ZmvB",
    driveFiles: [
      { label: "صحيح مسلم.pdf", fileId: "1lSm62W9vqrP7mJfNv12LnrOHKYkMIRVJ", viewUrl: "https://drive.google.com/file/d/1lSm62W9vqrP7mJfNv12LnrOHKYkMIRVJ/view" },
    ],
  },
  {
    id: "ara-abudawud",
    title: "سنن أبي داود",
    author: "الإمام أبو داود السجستاني",
    edition: "سنن أبي داود — أصول الأحاديث النبوية",
    kind: "sections",
    hue: 205,
    cover: "https://archive.org/services/img/sunan-abu-dawood-arabic",
    driveFolderUrl: "https://drive.google.com/drive/folders/19WTiRRDg0mfdDA2Kf1d4e2SWiDN-ckis",
    driveFiles: [
      { label: "سنن أبي داود.pdf", fileId: "1pGrhHwuDSrKW0WsPBp3XjDA8ce6DnRfS", viewUrl: "https://drive.google.com/file/d/1pGrhHwuDSrKW0WsPBp3XjDA8ce6DnRfS/view" },
    ],
  },
  {
    id: "ara-tirmidhi",
    title: "جامع الترمذي",
    author: "الإمام أبو عيسى الترمذي",
    edition: "الجامع الكبير — طبعة دار السلام",
    kind: "sections",
    hue: 275,
    cover: "https://archive.org/services/img/termizi-dar-alsalam",
    driveFolderUrl: "https://drive.google.com/drive/folders/1r2607pEUz75RzLxy9vLRPhaHQn2-sxsr",
    driveFiles: [
      { label: "جامع الترمذي - ط دار السلام.pdf", fileId: "1Y_qZRfHbDAVFYutHmY1ron5xjBZ0hQYO", viewUrl: "https://drive.google.com/file/d/1Y_qZRfHbDAVFYutHmY1ron5xjBZ0hQYO/view" },
    ],
  },
  {
    id: "ara-nasai",
    title: "سنن النسائي",
    author: "الإمام أحمد بن شعيب النسائي",
    edition: "سنن النسائي المجتبى — طبعة الرسالة",
    kind: "sections",
    hue: 340,
    cover: "https://archive.org/services/img/144381",
    driveFolderUrl: "https://drive.google.com/drive/folders/1KRBM6q0rbZ4WAt_zGU0hOQgcHq80abl-",
    driveFiles: [
      { label: "سنن النسائي المجتبى 1.pdf", fileId: "16K_63gNFRtVM8SOROgBmw03A9wz2oGtf", viewUrl: "https://drive.google.com/file/d/16K_63gNFRtVM8SOROgBmw03A9wz2oGtf/view" },
      { label: "الأرشيف الكامل (sunan-alnsaie-alresala.zip)", fileId: "1cAtsAzcSoogKqpoIgqcHxcWKvW75-g0W", viewUrl: "https://drive.google.com/file/d/1cAtsAzcSoogKqpoIgqcHxcWKvW75-g0W/view", isZip: true },
    ],
  },
  {
    id: "ara-ibnmajah",
    title: "سنن ابن ماجه",
    author: "الإمام ابن ماجه القزويني",
    edition: "سنن ابن ماجه — أحد الكتب الستة",
    kind: "sections",
    hue: 95,
    cover: "https://archive.org/services/img/SunanIbnMajahBashar",
    driveFolderUrl: "https://drive.google.com/drive/folders/10VsMyXTHfGVP943_lcMDpyn5PtlT6B2E",
    driveFiles: [
      { label: "سنن ابن ماجة.pdf", fileId: "17ABOmFtltwZktP49U3m4lL4mc91u2mRZ", viewUrl: "https://drive.google.com/file/d/17ABOmFtltwZktP49U3m4lL4mc91u2mRZ/view" },
    ],
  },
  {
    id: "ara-malik",
    title: "موطأ الإمام مالك",
    author: "الإمام مالك بن أنس",
    edition: "الموطأ — من أوائل دواوين الحديث والفقه",
    kind: "sections",
    hue: 45,
    cover: "https://archive.org/services/img/66073",
    driveFolderUrl: "https://drive.google.com/drive/folders/1hWZuNaLiSan6WhHCt5he96Mfa6rKFJ50",
    driveFiles: [
      { label: "موطأ الإمام مالك.pdf", fileId: "19BrK7EUGF3CFAMA7sk1HE-3OybmAOiUL", viewUrl: "https://drive.google.com/file/d/19BrK7EUGF3CFAMA7sk1HE-3OybmAOiUL/view" },
    ],
  },
  {
    id: "ara-nawawi",
    title: "الأربعون النووية",
    author: "الإمام يحيى بن شرف النووي",
    edition: "متن الأربعين النووية من الأحاديث الصحيحة النبوية",
    kind: "flat",
    hue: 170,
    cover: "https://archive.org/services/img/arbaoon-nawawi-darul-minhaj",
    driveFolderUrl: "https://drive.google.com/drive/folders/1gWv9zAhhfSgG8yvw1c8OXXis3awNTZqz",
    driveFiles: [
      { label: "الأربعون النووية.pdf", fileId: "1toxo41Nj0M1STZndn3tsnB0Hu2EZC4lC", viewUrl: "https://drive.google.com/file/d/1toxo41Nj0M1STZndn3tsnB0Hu2EZC4lC/view" },
    ],
  },
];

const bookById = (id) => HADITH_BOOKS.find((b) => b.id === id);
const HM_KEY = "qp-x-hadith-marks";
const HL = { q: "", limit: 30, list: [], book: null, title: "", activePdfId: "", activeFileIdx: 0 };
const GRADE_AR = { sahih: "صحيح", hasan: "حسن", daif: "ضعيف", "da'if": "ضعيف", "hasan sahih": "حسن صحيح", "sahih lighairihi": "صحيح لغيره", "hasan lighairihi": "حسن لغيره", maqtu: "مقطوع", mawquf: "موقوف" };
const gradeAr = (g) => GRADE_AR[String(g || "").trim().toLowerCase()] || String(g || "").trim();

function bookCoverMarkup(b) {
  const { esc } = CTX;
  return `<span class="book-cover has-img">
    <img class="book-cover-img" src="${esc(b.cover)}" alt="غلاف ${esc(b.title)}" loading="lazy" onerror="this.remove();this.parentElement.classList.remove('has-img')">
    <span class="book-title">${esc(b.title)}</span>
    <span class="book-orn" aria-hidden="true">۞</span>
    <span class="book-cover-shade"><strong>${esc(b.title)}</strong></span>
  </span>`;
}

function pdfViewerMarkup(b, standalone = false) {
  if (!b) return "";
  const { esc, route } = CTX;
  const files = b.driveFiles || [];
  const idx = clamp(HL.activeFileIdx || 0, 0, Math.max(0, files.length - 1));
  const cur = files[idx] || files[0];
  const previewUrl = cur ? `https://drive.google.com/file/d/${cur.fileId}/preview` : "";
  const downloadUrl = cur ? `https://drive.google.com/uc?export=download&id=${cur.fileId}` : b.driveFolderUrl;

  return `<section class="pdf-viewer-box" id="pdf-viewer-box" aria-label="عارض PDF لكتاب ${esc(b.title)}">
    <div class="pdf-viewer-head">
      <div class="pdf-viewer-title">
        <img class="pdf-viewer-thumb" src="${esc(b.cover)}" alt="${esc(b.title)}" onerror="this.style.display='none'">
        <div>
          <strong>${esc(b.title)} — ${esc(cur ? cur.label : "")}</strong>
          <small>${esc(b.author)} · من مجلدك في Google Drive</small>
        </div>
      </div>
      <div class="pdf-viewer-tools">
        ${cur ? `<a class="button small" href="${esc(cur.viewUrl)}" target="_blank" rel="noopener">فتح في Google Drive ↗</a>` : ""}
        <a class="button small secondary" href="${esc(downloadUrl)}" target="_blank" rel="noopener">تنزيل PDF ⬇</a>
        <a class="button small secondary" href="${esc(b.driveFolderUrl)}" target="_blank" rel="noopener">مجلد الكتاب ↗</a>
        <a class="button small ghost" href="${route(`library/h/${b.id}`)}">الأبواب والأحاديث</a>
        ${standalone ? "" : `<button class="button small ghost" type="button" data-q="close-pdf">إغلاق ✕</button>`}
      </div>
    </div>
    ${files.length > 1 ? `<div class="pdf-reader-stage" style="padding-bottom:8px">
      <div class="drive-parts-grid">
        ${files.map((f, i) => `<button type="button" class="drive-part-card ${i === idx ? "active" : ""}" data-q="drive-part" data-id="${esc(b.id)}" data-idx="${i}">
          <span>${esc(f.label)}</span>
          <span>${i === idx ? "●" : "↗"}</span>
        </button>`).join("")}
      </div>
    </div>` : ""}
    <div class="pdf-viewer-frame-wrap">
      ${cur && !cur.isZip ? `<iframe class="drive-iframe" src="${esc(previewUrl)}" title="${esc(b.title)} - ${esc(cur.label)}" allow="autoplay" loading="lazy"></iframe>` : ""}
    </div>
    <div class="pdf-viewer-note">
      <span>مرتبط مباشرة بملفاتك في Google Drive (${esc(cur ? cur.label : b.title)}). إذا لم يظهر الإطار في متصفحك اضغط «فتح في Google Drive ↗» أو «تنزيل PDF ⬇».</span>
      <a class="link-button" href="${esc(DRIVE_ROOT_URL)}" target="_blank" rel="noopener">فتح مجلد المكتبة الكامل في Drive ↗</a>
    </div>
  </section>`;
}

async function hjson(path, key) {
  const cached = await CTX.cacheGet(key);
  if (cached) return cached;
  const data = await CTX.get(HADITH_CDN + path);
  if (!data || typeof data !== "object") throw Error("Bad hadith data");
  CTX.cachePut(key, data);
  return data;
}
async function hSections(id) {
  const j = await hjson(`/${id}/sections/1.json`, `h:${id}:s1`);
  const meta = j.metadata || {}, names = meta.section || {}, det = meta.section_detail || meta.section_details || {};
  const out = Object.keys(names).filter((k) => Number(k) > 0 && String(names[k] || "").trim()).map((k) => ({
    n: Number(k), name: String(names[k]).trim(), first: det[k]?.hadithnumber_first, last: det[k]?.hadithnumber_last,
  })).sort((a, b) => a.n - b.n);
  if (!out.length) throw Error("No sections");
  return out;
}
const marks = () => CTX.read(HM_KEY, []);
const hKey = (id, h) => `${id}:${h.hadithnumber ?? h.arabicnumber}`;

function hadithCard(book, h) {
  const { esc, digits } = CTX, key = hKey(book.id, h), saved = marks().some((m) => m.k === key);
  const grades = (h.grades || []).filter((g) => g && g.grade).slice(0, 3).map((g) => `<span class="grade">${esc(g.name ? `${g.name}: ` : "")}${esc(gradeAr(g.grade))}</span>`).join("");
  return `<article class="hd-card">
    <div class="hd-top"><span class="hd-num">${digits(h.arabicnumber ?? h.hadithnumber)}</span>${grades ? `<span class="hd-grades">${grades}</span>` : ""}
      <span class="hd-actions">
        <button class="round-btn sm ${saved ? "on" : ""}" data-q="hd-save" data-key="${esc(key)}" aria-pressed="${saved}" aria-label="حفظ الحديث">${icon("bookmark", 16)}</button>
        <button class="round-btn sm" data-q="hd-copy" data-key="${esc(key)}" aria-label="نسخ الحديث">${icon("copy", 16)}</button>
        <button class="round-btn sm" data-q="hd-share" data-key="${esc(key)}" aria-label="مشاركة الحديث">${icon("share", 16)}</button></span></div>
    <p class="hd-text" lang="ar" style="font-size:${HD_SIZE()}px">${esc(h.text || "")}</p>
    <small class="muted">${esc(book.title)} · حديث رقم ${digits(h.arabicnumber ?? h.hadithnumber)}</small></article>`;
}
const HD_SIZE = () => clamp(Number(localStorage.getItem("qp-x-hadith-size")) || 20, 16, 30);
const hdIndex = new Map();

function drawHadithList() {
  const box = $("#hd-list");
  if (!box) return;
  const q = CTX.normaliseSearch(HL.q);
  const rows = HL.list.filter((h) => !q || CTX.normaliseSearch(h.text).includes(q) || String(h.arabicnumber ?? h.hadithnumber) === HL.q.trim());
  const shown = rows.slice(0, HL.limit);
  shown.forEach((h) => hdIndex.set(hKey(HL.book.id, h), { book: HL.book, h }));
  $("#hd-count").textContent = `${CTX.digits(rows.length)} حديث`;
  box.innerHTML = shown.length ? shown.map((h) => hadithCard(HL.book, h)).join("") + (rows.length > shown.length ? `<button class="button secondary st-more" data-q="hd-more">عرض المزيد (${CTX.digits(rows.length - shown.length)})</button>` : "")
    : emptyState("لا نتائج مطابقة", "جرّب كلمة أخرى.");
}
function hadithToolbar() {
  return `<div class="qx-toolbar"><label class="search-box">${icon("search", 18)}<input class="field" type="search" placeholder="ابحث في النص أو برقم الحديث…" data-qi="hd-search" aria-label="بحث في الأحاديث"></label>
    <div class="stepper"><button class="round-btn sm" data-q="hd-size" data-d="-1" aria-label="تصغير الخط">${icon("minus", 16)}</button><button class="round-btn sm" data-q="hd-size" data-d="1" aria-label="تكبير الخط">${icon("plus", 16)}</button></div>
    <span class="muted" id="hd-count"></span></div><div id="hd-list" class="hd-list"></div>`;
}
const HADITH_SOURCE = `<p class="source-note">جميع ملفات PDF ومجلدات الكتب مرتبطة مباشرة بمجلدك في Google Drive، مع إتاحة تصفح الأبواب والأحاديث النصية والبحث فيها.</p>`;

page("library", (ctx, r) => {
  const parts = r.parts || [], sub = parts[1] || "", bid = parts[2], sec = parts[3] || "";
  setTitle("المكتبة");
  const back = (to, label) => `<a class="back-link" href="${ctx.route(to)}">→ ${ctx.esc(label)}</a>`;

  if (sub === "names") {
    mount(`${back("library", "المكتبة")}${pageHead("أسماء الله الحسنى", "قال تعالى: ﴿وَلِلَّهِ الْأَسْمَاءُ الْحُسْنَىٰ فَادْعُوهُ بِهَا﴾ [الأعراف: ١٨٠]. القائمة المشهورة برواية الترمذي، وللعلماء اجتهاد في تعيينها.")}
      <div class="qx-toolbar"><label class="search-box">${icon("search", 18)}<input class="field" type="search" placeholder="ابحث عن اسم…" data-qi="names-search" aria-label="ابحث عن اسم"></label></div>
      <div class="names-grid" id="names-grid"></div>`, () => drawNames(""));
    return;
  }

  if (sub === "saved") {
    const list = marks();
    mount(`${back("library", "المكتبة")}${pageHead("أحاديثي المحفوظة", "الأحاديث التي حفظتها على هذا الجهاز.")}
      <div class="hd-list">${list.length ? list.map((m) => `<article class="hd-card"><div class="hd-top"><span class="hd-num">${ctx.digits(m.num)}</span><span class="hd-actions">
        <button class="round-btn sm" data-q="hd-unsave" data-key="${ctx.esc(m.k)}" aria-label="إزالة">${icon("close", 16)}</button>
        <button class="round-btn sm" data-q="hd-copy-saved" data-key="${ctx.esc(m.k)}" aria-label="نسخ">${icon("copy", 16)}</button></span></div>
        <p class="hd-text" lang="ar" style="font-size:${HD_SIZE()}px">${ctx.esc(m.text)}</p><small class="muted">${ctx.esc(m.book)} · حديث رقم ${ctx.digits(m.num)}</small></article>`).join("") : emptyState("لا أحاديث محفوظة بعد", "اضغط على علامة الحفظ في أي حديث لتجده هنا.")}</div>`);
    return;
  }

  const book = bid && sub === "h" ? bookById(bid) : null;
  if (book) {
    HL.book = book; HL.q = ""; HL.limit = 30; HL.list = [];
    const pdfAction = `<div class="row">
      <a class="button small ${sec === "pdf" ? "" : "secondary"}" href="${ctx.route(sec === "pdf" ? `library/h/${book.id}` : `library/h/${book.id}/pdf`)}">${sec === "pdf" ? "عرض الفهرس والأحاديث" : "قراءة PDF من Drive"}</a>
      <a class="button small ghost" href="${ctx.esc(book.driveFolderUrl)}" target="_blank" rel="noopener">مجلد Drive ↗</a>
    </div>`;

    if (sec === "pdf") {
      mount(`${back(`library/h/${book.id}`, book.title)}${pageHead(book.title, `${book.author} — ${book.edition}`, pdfAction)}${pdfViewerMarkup(book, true)}${HADITH_SOURCE}`);
      return;
    }

    const secNum = Number(sec) || 0;
    if (book.kind === "flat" || secNum) {
      mount(`${back(book.kind === "flat" ? "library" : `library/h/${book.id}`, book.kind === "flat" ? "المكتبة" : book.title)}${pageHead(book.title, book.author, pdfAction)}<div id="qx-body">${hadithToolbar()}</div>${HADITH_SOURCE}`, async (my) => {
        $("#hd-list").innerHTML = skeletonGrid(4, "sk-hero");
        try {
          const j = book.kind === "flat" ? await hjson(`/${book.id}.json`, `h:${book.id}:all`) : await hjson(`/${book.id}/sections/${secNum}.json`, `h:${book.id}:s${secNum}`);
          if (!alive(my)) return;
          HL.list = (j.hadiths || []).filter((h) => h && h.text);
          if (!HL.list.length) throw Error("empty");
          drawHadithList();
        } catch { if (alive(my)) $("#hd-list").innerHTML = emptyState("تعذر تحميل الأحاديث", "تحقق من الاتصال ثم أعد المحاولة. بعد أول تحميل ناجح تُحفظ نسخة على جهازك.", retryButton("reload")); }
      });
    } else {
      mount(`${back("library", "المكتبة")}${pageHead(book.title, `${book.author} — اختر الباب أو اقرأ الكتاب PDF من Google Drive`, pdfAction)}
        <div class="qx-toolbar"><label class="search-box">${icon("search", 18)}<input class="field" type="search" placeholder="ابحث في الأبواب…" data-qi="sec-search" aria-label="ابحث في الأبواب"></label></div>
        <div id="sec-list" class="sec-list">${skeletonGrid(8, "sk-row")}</div>${HADITH_SOURCE}`, async (my) => {
        try {
          const secs = await hSections(book.id);
          if (!alive(my)) return;
          HL.secs = secs; drawSections();
        } catch { if (alive(my)) $("#sec-list").innerHTML = emptyState("تعذر تحميل فهرس الكتاب", "تحقق من الاتصال ثم أعد المحاولة.", retryButton("reload")); }
      });
    }
    return;
  }

  const count = marks().length;
  const activePdfBook = HL.activePdfId ? bookById(HL.activePdfId) : null;
  mount(`${pageHead("المكتبة الإسلامية", "تصفح كتب الحديث الثمانية المرتبطة مباشرة بملفاتك في Google Drive بأغلفتها الحقيقية، أو تصفح أبوابها وأحاديثها.", `<a class="button small secondary" href="${ctx.esc(DRIVE_ROOT_URL)}" target="_blank" rel="noopener">مجلد الكتب في Drive ↗</a>`)}
    <section class="qx-section"><div class="qx-section-head"><h2>كتب الحديث</h2><span class="muted">اضغط «قراءة PDF» لعرض الملف من Google Drive أو اضغط على الكتاب للأبواب</span></div>
      <div id="shelf-pdf-slot">${pdfViewerMarkup(activePdfBook, false)}</div>
      <div class="book-grid">${HADITH_BOOKS.map((b) => `<div class="book-item" style="--h:${b.hue}">
        <a class="book-link" href="${ctx.route(`library/h/${b.id}`)}">${bookCoverMarkup(b)}<strong>${ctx.esc(b.title)}</strong><small>${ctx.esc(b.author)}</small></a>
        <div class="book-actions-row">
          <button type="button" class="book-pdf-btn" data-q="open-pdf" data-id="${ctx.esc(b.id)}">${icon("book", 15)} قراءة PDF</button>
          <a class="book-pdf-btn" href="${ctx.esc(b.driveFolderUrl)}" target="_blank" rel="noopener">Drive ↗</a>
        </div>
      </div>`).join("")}</div></section>
    <section class="qx-section"><div class="qx-section-head"><h2>مراجع سريعة</h2></div>
      <div class="qx-tiles">
        <a class="qx-tile" href="${ctx.route("library/names")}"><span class="qx-tile-ico">${icon("star", 26)}</span><strong>أسماء الله الحسنى</strong><small>٩٩ اسماً مع البحث</small></a>
        <a class="qx-tile" href="${ctx.route("library/saved")}"><span class="qx-tile-ico">${icon("bookmark", 26)}</span><strong>أحاديثي المحفوظة</strong><small>${ctx.digits(count)} محفوظ</small></a>
        <a class="qx-tile" href="${ctx.route("tafsir")}"><span class="qx-tile-ico">${icon("cap", 26)}</span><strong>التفسير</strong><small>تفاسير متعددة ومقارنة</small></a>
        <a class="qx-tile" href="${ctx.route("adhkar")}"><span class="qx-tile-ico">${icon("sun", 26)}</span><strong>حصن المسلم</strong><small>الأذكار والأدعية</small></a>
      </div></section>${HADITH_SOURCE}`);
});

function drawSections() {
  const box = $("#sec-list");
  if (!box || !HL.secs) return;
  const q = CTX.normaliseSearch(HL.q), { esc, digits, route } = CTX;
  const rows = HL.secs.filter((s) => !q || CTX.normaliseSearch(s.name).includes(q) || String(s.n) === HL.q.trim());
  box.innerHTML = rows.length ? rows.map((s) => `<a class="sec-row" href="${route(`library/h/${HL.book.id}/${s.n}`)}"><span class="sr-num">${digits(s.n)}</span><span class="sr-meta"><strong>${esc(s.name)}</strong>${isRead(s.first) && isRead(s.last) ? `<small>الأحاديث ${digits(s.first)} – ${digits(s.last)}</small>` : ""}</span><span class="chev">${icon("chevron", 18)}</span></a>`).join("") : emptyState("لا نتائج");
}
function drawNames(q) {
  const box = $("#names-grid");
  if (!box) return;
  const nq = CTX.normaliseSearch(q), { esc, digits } = CTX;
  const rows = NAMES_OF_ALLAH.map((n, i) => [i + 1, n]).filter(([, n]) => !nq || CTX.normaliseSearch(n).includes(nq));
  box.innerHTML = rows.length ? rows.map(([i, n]) => `<button class="name-card" data-q="name-copy" data-name="${esc(n)}" aria-label="${esc(n)}، انسخ"><span class="name-i">${digits(i)}</span><strong>${esc(n)}</strong></button>`).join("") : emptyState("لا نتائج");
}
function rerenderPdfBox(book) {
  const box = $("#pdf-viewer-box");
  if (!box || !book) return;
  const tmp = document.createElement("div");
  tmp.innerHTML = pdfViewerMarkup(book, !$("#shelf-pdf-slot"));
  box.replaceWith(tmp.firstElementChild);
}
on("click", "open-pdf", (b) => {
  const book = bookById(b.dataset.id);
  if (!book) return;
  HL.activePdfId = book.id;
  HL.activeFileIdx = 0;
  const slot = $("#shelf-pdf-slot");
  if (slot) {
    slot.innerHTML = pdfViewerMarkup(book, false);
    slot.scrollIntoView({ behavior: "smooth", block: "start" });
  }
});
on("click", "drive-part", (b) => {
  const book = bookById(b.dataset.id) || HL.book || (HL.activePdfId ? bookById(HL.activePdfId) : null);
  if (!book) return;
  HL.activeFileIdx = Number(b.dataset.idx) || 0;
  rerenderPdfBox(book);
});
on("click", "close-pdf", () => {
  HL.activePdfId = "";
  const slot = $("#shelf-pdf-slot");
  if (slot) slot.innerHTML = "";
});
on("input", "names-search", debounce((el) => drawNames(el.value)));
on("click", "name-copy", (b) => CTX.copyText(b.dataset.name));
on("input", "hd-search", debounce((el) => { HL.q = el.value; HL.limit = 30; drawHadithList(); }));
on("input", "sec-search", debounce((el) => { HL.q = el.value; drawSections(); }));
on("click", "hd-more", () => { HL.limit += 30; drawHadithList(); });
on("click", "hd-size", (b) => { localStorage.setItem("qp-x-hadith-size", String(clamp(HD_SIZE() + Number(b.dataset.d) * 2, 16, 30))); $$(".hd-text").forEach((p) => { p.style.fontSize = `${HD_SIZE()}px`; }); });
const hdText = (e) => `${e.h.text}\n— ${e.book.title}، حديث رقم ${e.h.arabicnumber ?? e.h.hadithnumber}`;
on("click", "hd-copy", (b) => { const e = hdIndex.get(b.dataset.key); if (e) CTX.copyText(hdText(e)); });
on("click", "hd-share", (b) => { const e = hdIndex.get(b.dataset.key); if (e) CTX.share(hdText(e), e.book.title); });
on("click", "hd-save", (b) => {
  const e = hdIndex.get(b.dataset.key);
  if (!e) return;
  const list = marks(), i = list.findIndex((m) => m.k === b.dataset.key);
  if (i >= 0) list.splice(i, 1); else list.unshift({ k: b.dataset.key, book: e.book.title, num: e.h.arabicnumber ?? e.h.hadithnumber, text: e.h.text });
  CTX.write(HM_KEY, list.slice(0, 500));
  b.classList.toggle("on", i < 0); b.setAttribute("aria-pressed", String(i < 0));
  CTX.toast(i >= 0 ? "أُزيل الحديث من المحفوظات." : "حُفظ الحديث على جهازك.");
});
on("click", "hd-unsave", (b) => { CTX.write(HM_KEY, marks().filter((m) => m.k !== b.dataset.key)); CTX.render(); });
on("click", "hd-copy-saved", (b) => { const m = marks().find((x) => x.k === b.dataset.key); if (m) CTX.copyText(`${m.text}\n— ${m.book}، حديث رقم ${m.num}`); });
