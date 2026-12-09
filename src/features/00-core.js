// Shared helpers for every feature page. Fragments are concatenated into one scope.
const QPX = { pages: {}, active: "" };
let CTX = null;
let token = 0;
let audioSync = null;

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const appEl = document.getElementById("main");
const audioEl = document.getElementById("audio-element");

/* ---------- Icons (24x24 stroke icons) ---------- */
const ICONS = {
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2z"/><path d="M19 18v3H6a2 2 0 0 1-2-2"/><path d="M9 8h6"/>',
  headphones: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="7" rx="1.5"/><rect x="17" y="14" width="4" height="7" rx="1.5"/>',
  radio: '<rect x="3" y="8" width="18" height="12" rx="3"/><circle cx="9" cy="14" r="2.5"/><path d="M14 12h4M14 16h4M7 8l10-5"/>',
  library: '<rect x="4" y="4" width="4" height="16" rx="1"/><rect x="10" y="4" width="4" height="16" rx="1"/><path d="m16.5 5.5 3.2.9-3.8 13.6-3.2-.9z" transform="translate(0 0)"/>',
  cap: '<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11.5V16c3.5 3 8.5 3 12 0v-4.5"/><path d="M22 9v6"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>',
  moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/>',
  heart: '<path d="M12 20s-7.5-4.6-9-9.5C2 7 4.2 4.5 7 4.5c1.9 0 3.2 1 5 3 1.8-2 3.1-3 5-3 2.8 0 5 2.5 4 6C19.5 15.4 12 20 12 20z"/>',
  star: '<path d="m12 3 2.7 5.7 6.3.8-4.6 4.3 1.2 6.2L12 17l-5.6 3 1.2-6.2L3 9.5l6.3-.8z"/>',
  play: '<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>',
  pause: '<rect x="6" y="4.5" width="4" height="15" rx="1" fill="currentColor"/><rect x="14" y="4.5" width="4" height="15" rx="1" fill="currentColor"/>',
  next: '<path d="M6 5v14l9-7zM18 5v14" stroke-linecap="round"/>',
  prev: '<path d="M18 5v14L9 12zM6 5v14" stroke-linecap="round"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>',
  share: '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="m8.2 10.8 7.6-3.6M8.2 13.2l7.6 3.6"/>',
  bookmark: '<path d="M6 3.5h12v17l-6-4-6 4z"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  shuffle: '<path d="M3 7h3.5c5 0 5 10 10 10H21M3 17h3.5c1.6 0 2.7-.9 3.6-2.2M13.5 9.2C14.4 7.9 15.5 7 17 7h4"/><path d="m18.5 4.5 2.5 2.5-2.5 2.5M18.5 14.5l2.5 2.5-2.5 2.5"/>',
  repeat: '<path d="M4 11V9a3 3 0 0 1 3-3h13M20 13v2a3 3 0 0 1-3 3H4"/><path d="m17 3 3 3-3 3M7 21l-3-3 3-3"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  chevron: '<path d="m15 5-7 7 7 7"/>',
  calc: '<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M8.5 7.5h7M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01"/>',
  beads: '<circle cx="12" cy="5" r="2"/><circle cx="18" cy="9" r="2"/><circle cx="18" cy="16" r="2"/><circle cx="12" cy="20" r="2"/><circle cx="6" cy="16" r="2"/><circle cx="6" cy="9" r="2"/>',
  flag: '<path d="M5 21V4M5 5h12l-2.5 4 2.5 4H5"/>',
  mosque: '<path d="M4 21V12a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v9"/><path d="M12 9V6a2.5 2.5 0 1 1 5 0M12 3v1.5"/><path d="M10 21v-4a2 2 0 0 1 4 0v4"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  filter: '<path d="M4 5h16l-6 8v6l-4-2v-4z"/>',
};
function icon(name, size = 22, cls = "") {
  return `<svg class="ico ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ""}</svg>`;
}

/* ---------- Generic helpers ---------- */
const hueOf = (s) => { let h = 7; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) % 360; return h; };
const avatarBg = (s) => `background:linear-gradient(135deg,hsl(${hueOf(s)} 42% 34%),hsl(${(hueOf(s) + 45) % 360} 48% 20%))`;
const initials = (name) => {
  const words = String(name || "").replace(/[\u064B-\u065F\u0670]/g, "").split(/\s+/).filter((w) => w && !/^(الشيخ|د\.|الدكتور|الإمام|أبو|ابو)$/.test(w));
  return (words[0]?.[0] || "؟") + (words[1]?.[0] || "");
};
const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
const pad3 = (n) => String(n).padStart(3, "0");
const debounce = (fn, ms = 180) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };
const isRead = (v) => v !== undefined && v !== null;

function pageHead(title, desc, actions = "", eyebrow = "بوابة القرآن الكريم") {
  const { esc } = CTX;
  return `<header class="qx-head"><div><span class="eyebrow">${esc(eyebrow)}</span><h1>${esc(title)}</h1>${desc ? `<p>${esc(desc)}</p>` : ""}</div>${actions ? `<div class="heading-actions">${actions}</div>` : ""}</header>`;
}
function skeletonGrid(n = 6, cls = "sk-card") {
  return `<div class="sk-grid" aria-hidden="true">${Array.from({ length: n }, () => `<div class="${cls}"></div>`).join("")}</div>`;
}
function emptyState(title, detail = "", actionHtml = "") {
  return `<div class="empty-state"><strong>${CTX.esc(title)}</strong>${detail ? `<span>${CTX.esc(detail)}</span>` : ""}${actionHtml ? `<p>${actionHtml}</p>` : ""}</div>`;
}
const retryButton = (name, label = "إعادة المحاولة") => `<button class="button" data-q="${name}">${label}</button>`;

/* A page renders HTML into <main>, then runs `init(myToken)` asynchronously. */
function mount(html, init) {
  const my = ++token;
  audioSync = null;
  CTX.app.innerHTML = html;
  if (init) {
    Promise.resolve().then(() => init(my)).catch((error) => {
      console.error(error);
      if (my === token) { const box = $("#qx-body") || CTX.app; box.innerHTML = emptyState("حدث خطأ غير متوقع", "حاول مرة أخرى.", retryButton("reload")); }
    });
  }
  return my;
}
const alive = (my) => my === token && CTX.app.isConnected;
function page(name, fn) {
  QPX.pages[name] = (ctx, route) => { CTX = ctx; QPX.active = name; fn(ctx, route); };
}
function setTitle(t) { document.title = `${t} — بوابة القرآن`; }

/* ---------- Event delegation (one listener per event type on <main>) ---------- */
const handlers = { click: {}, input: {}, change: {}, keydown: {} };
const on = (type, name, fn) => { handlers[type][name] = fn; };
const attrFor = { click: "q", input: "qi", change: "qc", keydown: "qk" };
for (const type of ["click", "input", "change", "keydown"]) {
  appEl.addEventListener(type, (event) => {
    const el = event.target.closest?.(`[data-${attrFor[type]}]`);
    if (!el || !appEl.contains(el)) return;
    const fn = handlers[type][el.dataset[attrFor[type]]];
    if (fn) fn(el, event);
  });
}
on("click", "reload", () => CTX.render());

/* ---------- Audio helpers ---------- */
const hrefOf = (url) => { try { return new URL(url, location.href).href; } catch { return ""; } };
const isPlaying = (url) => !!url && !audioEl.paused && audioEl.src === hrefOf(url);
for (const ev of ["play", "playing", "pause", "ended", "emptied"]) audioEl.addEventListener(ev, () => { if (audioSync) audioSync(); });
const setAudioSync = (fn) => { audioSync = fn; };
{
  const v = Number(localStorage.getItem("qp-volume"));
  if (Number.isFinite(v) && v >= 0 && v <= 1 && localStorage.getItem("qp-volume") !== null) audioEl.volume = v;
}
function mediaNav(next, prev) {
  if (!("mediaSession" in navigator)) return;
  try { navigator.mediaSession.setActionHandler("nexttrack", next || null); } catch { /* unsupported */ }
  try { navigator.mediaSession.setActionHandler("previoustrack", prev || null); } catch { /* unsupported */ }
}

/* ---------- Data shared by several pages ---------- */
async function surahList() {
  try { return await CTX.chapters(); } catch { return []; }
}
const surahName = (list, n) => list?.[n - 1]?.name || `السورة ${CTX.digits(n)}`;
async function timingsForToday() {
  const c = CTX.city(), key = `${CTX.dateKey()}|${c.id}|${CTX.methodId()}`;
  const cached = CTX.read("qp-x-timings", null);
  if (cached?.key === key) return cached.data;
  const d = new Date(), date = `${String(d.getDate()).padStart(2, "0")}-${String(d.getMonth() + 1).padStart(2, "0")}-${d.getFullYear()}`;
  const data = await CTX.get(`${CTX.API.aladhan}/timings/${date}?latitude=${c.lat}&longitude=${c.lon}&method=${CTX.methodId()}`);
  CTX.write("qp-x-timings", { key, data });
  return data;
}
function hijriNow(offset = 0) {
  const d = new Date(Date.now() + offset * 864e5);
  try { return new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura", { day: "numeric", month: "long", year: "numeric" }).format(d); } catch { return ""; }
}
function copyAndToast(text) { return CTX.copyText(text); }
