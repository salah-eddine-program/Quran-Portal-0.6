// Tools hub: qibla compass, tasbeeh, zakat, khatma planner, prayer tracker, hijri converter.
const TOOL_TABS = [["qibla", "compass", "القبلة"], ["tasbeeh", "beads", "السبحة"], ["zakat", "calc", "الزكاة"], ["khatma", "book", "الختمة"], ["prayers", "mosque", "الصلوات"], ["hijri", "calendar", "الهجري"]];
const HIJRI_MONTHS = ["محرم", "صفر", "ربيع الأول", "ربيع الآخر", "جمادى الأولى", "جمادى الآخرة", "رجب", "شعبان", "رمضان", "شوال", "ذو القعدة", "ذو الحجة"];
const PRAYER_NAMES = ["الفجر", "الظهر", "العصر", "المغرب", "العشاء"];

page("services", (ctx, r) => {
  const tab = TOOL_TABS.some(([k]) => k === r.query.get("tab")) ? r.query.get("tab") : "qibla";
  setTitle("الأدوات");
  stopCompass();
  mount(`${pageHead("الأدوات الإسلامية", "أدوات يومية تعمل على جهازك مباشرة وتحفظ بياناتها محلياً دون حساب.")}
    <nav class="tabs" role="tablist" aria-label="الأدوات">${TOOL_TABS.map(([k, ic, l]) => `<a class="tab ${k === tab ? "on" : ""}" role="tab" aria-selected="${k === tab}" href="${ctx.route(`services?tab=${k}`)}">${icon(ic, 18)}<span>${l}</span></a>`).join("")}</nav>
    <div id="tool-body" class="tool-body"></div>`, () => ({ qibla: toolQibla, tasbeeh: toolTasbeeh, zakat: toolZakat, khatma: toolKhatma, prayers: toolPrayers, hijri: toolHijri })[tab]());
});
const toolBody = () => $("#tool-body");

/* ---------- Qibla ---------- */
let compass = { on: false, heading: null, bearing: 0, aligned: false };
function stopCompass() {
  window.removeEventListener("deviceorientationabsolute", onOrient, true);
  window.removeEventListener("deviceorientation", onOrient, true);
  compass.on = false; compass.heading = null;
}
function onOrient(e) {
  if (QPX.active !== "services") { stopCompass(); return; }
  let h;
  if (typeof e.webkitCompassHeading === "number") h = e.webkitCompassHeading;
  else if ((e.absolute || e.type === "deviceorientationabsolute") && e.alpha !== null) h = 360 - e.alpha;
  else return;
  compass.heading = (h + 360) % 360;
  drawCompass();
}
function drawCompass() {
  const dial = $("#cp-dial"), needle = $("#cp-needle"), msg = $("#cp-msg");
  if (!dial) return;
  const h = compass.heading, { digits } = CTX;
  dial.style.transform = `rotate(${h === null ? 0 : -h}deg)`;
  needle.style.transform = `rotate(${compass.bearing}deg)`;
  if (h === null) { msg.textContent = `القبلة ${digits(compass.bearing.toFixed(1))}° من الشمال`; return; }
  const diff = ((compass.bearing - h + 540) % 360) - 180, ok = Math.abs(diff) < 5;
  $("#cp-wrap").classList.toggle("aligned", ok);
  msg.textContent = ok ? "أنت متجه نحو القبلة ✓" : `أدر الجهاز ${digits(Math.abs(Math.round(diff)))}° نحو ${diff > 0 ? "اليمين" : "اليسار"}`;
  if (ok && !compass.aligned && navigator.vibrate) navigator.vibrate(60);
  compass.aligned = ok;
}
function toolQibla() {
  const { esc } = CTX, c = CTX.city();
  compass.bearing = CTX.qiblaBearing(c.lat, c.lon);
  toolBody().innerHTML = `<section class="card qibla-pro"><div class="qibla-side">
      <label class="tf-field"><span>مدينتك</span><select class="select-field" data-qc="tool-city">${CTX.CITIES.map((x) => `<option value="${esc(x.id)}" ${x.id === c.id ? "selected" : ""}>${esc(x.label)}</option>`).join("")}</select></label>
      <p class="muted" id="cp-msg" aria-live="polite"></p>
      <button class="button" data-q="cp-start">${icon("compass", 18)} تفعيل البوصلة</button>
      <p class="source-note">تعمل البوصلة بحساسات هاتفك فقط (لا نطلب موقعك الجغرافي)؛ حرّك الهاتف على شكل ٨ لمعايرته وأبعده عن المعادن. الاتجاه محسوب لمدينتك المختارة وهو تقريبي.</p></div>
    <div class="compass" id="cp-wrap"><div class="cp-dial" id="cp-dial"><span class="n">ش</span><span class="e">شـ</span><span class="s">ج</span><span class="w">غ</span></div>
      <div class="cp-needle" id="cp-needle"><span class="kaaba"><svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8l9-4 9 4v10l-9 4-9-4z" fill="#1d1d1d"/><path d="M3 11.5l9-4 9 4" stroke="#d9bc7e" stroke-width="1.8" fill="none"/></svg></span><i></i></div><span class="cp-center"></span></div></section>`;
  drawCompass();
}
on("change", "tool-city", (el) => { localStorage.setItem(CTX.K.city, el.value); toolQibla(); });
on("click", "cp-start", async () => {
  try {
    if (typeof DeviceOrientationEvent === "undefined") throw Error("unsupported");
    if (typeof DeviceOrientationEvent.requestPermission === "function") { const r = await DeviceOrientationEvent.requestPermission(); if (r !== "granted") { CTX.toast("لم يُمنح إذن حساس الاتجاه."); return; } }
    window.addEventListener("deviceorientationabsolute", onOrient, true);
    window.addEventListener("deviceorientation", onOrient, true);
    compass.on = true; CTX.toast("حرّك الهاتف ليبدأ المؤشر بالدوران.");
  } catch { CTX.toast("جهازك أو متصفحك لا يدعم قراءة البوصلة. اتبع الزاوية المعروضة من الشمال."); }
});

/* ---------- Tasbeeh ---------- */
const DHIKR = [["sub", "سبحان الله", 33], ["hamd", "الحمد لله", 33], ["akbar", "الله أكبر", 34], ["tahlil", "لا إله إلا الله", 100], ["istighfar", "أستغفر الله", 100], ["salawat", "اللهم صلِّ على محمد", 100], ["free", "تسبيح حر", 0]];
const tbState = () => CTX.read("qp-x-tasbeeh", { id: "sub", counts: {}, day: { date: "", n: 0 } });
function drawTasbeeh() {
  const s = tbState(), d = DHIKR.find((x) => x[0] === s.id) || DHIKR[0], n = s.counts[s.id] || 0, goal = d[2], { digits } = CTX;
  const pct = goal ? Math.min(100, (n / goal) * 100) : 0, today = s.day.date === CTX.dateKey() ? s.day.n : 0;
  $("#tb-count").textContent = digits(n);
  $("#tb-ring").style.setProperty("--p", pct);
  $("#tb-goal").textContent = goal ? `الهدف ${digits(goal)}${n >= goal ? " ✓" : ""}` : "بلا هدف";
  $("#tb-today").textContent = `اليوم: ${digits(today)} تسبيحة`;
  $("#tb-name").textContent = d[1];
}
function toolTasbeeh() {
  const s = tbState();
  toolBody().innerHTML = `<section class="card tb-card"><div class="chips" aria-label="اختر الذكر">${DHIKR.map(([id, name]) => `<button class="chip ${id === s.id ? "on" : ""}" data-q="tb-pick" data-id="${id}">${CTX.esc(name)}</button>`).join("")}</div>
    <div class="tb-stage"><div class="tb-ring" id="tb-ring"><button class="tb-btn" data-q="tb-tap" aria-label="سبّح"><span id="tb-count" aria-live="polite">٠</span><small id="tb-name"></small></button></div>
    <p class="muted" id="tb-goal"></p><p class="muted" id="tb-today"></p>
    <div class="heading-actions"><button class="button secondary" data-q="tb-reset">${icon("repeat", 18)} تصفير هذا الذكر</button></div></div></section>`;
  drawTasbeeh();
}
on("click", "tb-pick", (b) => { const s = tbState(); s.id = b.dataset.id; CTX.write("qp-x-tasbeeh", s); toolTasbeeh(); });
on("click", "tb-tap", () => {
  const s = tbState(), d = DHIKR.find((x) => x[0] === s.id) || DHIKR[0];
  s.counts[s.id] = (s.counts[s.id] || 0) + 1;
  if (s.day.date !== CTX.dateKey()) s.day = { date: CTX.dateKey(), n: 0 };
  s.day.n++;
  CTX.write("qp-x-tasbeeh", s);
  localStorage.setItem(CTX.K.tasbeeh, String((Number(localStorage.getItem(CTX.K.tasbeeh)) || 0) + 1));
  if (navigator.vibrate) navigator.vibrate(d[2] && s.counts[s.id] === d[2] ? [80, 60, 80] : 12);
  drawTasbeeh();
});
on("click", "tb-reset", () => { if (!confirm("تصفير عدّاد هذا الذكر؟")) return; const s = tbState(); s.counts[s.id] = 0; CTX.write("qp-x-tasbeeh", s); drawTasbeeh(); });

/* ---------- Zakat ---------- */
const ZK_FIELDS = [["cash", "النقد والأرصدة"], ["gold", "الذهب المدّخر (غرام)"], ["silver", "الفضة المدّخرة (غرام)"], ["trade", "عروض التجارة (قيمتها)"], ["recv", "ديون مرجوّة السداد لك"], ["debt", "ديون حالّة عليك"], ["pgold", "سعر غرام الذهب اليوم"], ["psilver", "سعر غرام الفضة اليوم"]];
function toolZakat() {
  const saved = CTX.read("qp-x-zakat", {});
  toolBody().innerHTML = `<section class="card zk-card"><p class="muted">أدخل المبالغ بعملة واحدة. النصاب ٨٥ غراماً من الذهب أو ٥٩٥ غراماً من الفضة، والواجب ٢٫٥٪ بعد تمام الحول. الحاسبة للتقدير؛ راجع من تثق بعلمه في مسائلك الخاصة.</p>
    <div class="zk-grid">${ZK_FIELDS.map(([k, l]) => `<label class="tf-field"><span>${l}</span><input class="field" type="number" min="0" step="any" inputmode="decimal" data-qi="zk" data-k="${k}" value="${saved[k] ?? ""}"></label>`).join("")}
      <label class="tf-field"><span>أساس النصاب</span><select class="select-field" data-qc="zk-basis"><option value="gold" ${saved.basis !== "silver" ? "selected" : ""}>الذهب (٨٥ غ)</option><option value="silver" ${saved.basis === "silver" ? "selected" : ""}>الفضة (٥٩٥ غ)</option></select></label></div>
    <div class="zk-result" id="zk-result" aria-live="polite"></div></section>`;
  calcZakat();
}
function calcZakat() {
  const v = CTX.read("qp-x-zakat", {}), n = (k) => Math.max(0, Number(v[k]) || 0), { digits } = CTX, f = (x) => digits(x.toLocaleString("en-US", { maximumFractionDigits: 2 }));
  const assets = n("cash") + n("gold") * n("pgold") + n("silver") * n("psilver") + n("trade") + n("recv"), net = assets - n("debt");
  const price = v.basis === "silver" ? n("psilver") : n("pgold"), nisab = (v.basis === "silver" ? 595 : 85) * price;
  const box = $("#zk-result");
  if (!box) return;
  if (!price) { box.innerHTML = `<p class="muted">أدخل سعر غرام ${v.basis === "silver" ? "الفضة" : "الذهب"} لحساب النصاب.</p><p>صافي مالك: <strong>${f(net)}</strong></p>`; return; }
  const due = net >= nisab && net > 0;
  box.innerHTML = `<div class="zk-row"><span>صافي المال</span><strong>${f(net)}</strong></div><div class="zk-row"><span>النصاب</span><strong>${f(nisab)}</strong></div>
    <div class="zk-total ${due ? "due" : ""}">${due ? `الزكاة الواجبة: <strong>${f(net * 0.025)}</strong>` : "لم يبلغ مالك النصاب، فلا زكاة عليك الآن."}</div>${due ? `<p class="source-note">بشرط أن يكون المال قد مرّ عليه حول هجري كامل.</p>` : ""}`;
}
on("input", "zk", (el) => { const v = CTX.read("qp-x-zakat", {}); v[el.dataset.k] = el.value; CTX.write("qp-x-zakat", v); calcZakat(); });
on("change", "zk-basis", (el) => { const v = CTX.read("qp-x-zakat", {}); v.basis = el.value; CTX.write("qp-x-zakat", v); calcZakat(); });

/* ---------- Khatma planner ---------- */
function toolKhatma() {
  const plan = CTX.read("qp-x-khatma", null), { digits, route, esc } = CTX;
  if (!plan) {
    toolBody().innerHTML = `<section class="card"><h2>ابدأ خطة ختمة</h2><p class="muted">المصحف ٦٠٤ صفحات. اختر مدة الختم وسنحسب وردك اليومي.</p>
      <div class="chips">${[30, 60, 90, 180].map((d) => `<button class="chip" data-q="kh-start" data-days="${d}">${digits(d)} يوماً</button>`).join("")}</div>
      <label class="tf-field"><span>أو مدة مخصصة بالأيام</span><div class="stepper"><input class="field num" id="kh-days" type="number" min="1" max="730" value="45"><button class="button" data-q="kh-custom">ابدأ</button></div></label></section>`;
    return;
  }
  const done = clamp(plan.page, 0, 604), perDay = plan.perDay, left = 604 - done, daysLeft = Math.ceil(left / perDay), pct = Math.round((done / 604) * 100);
  const end = new Date(Date.now() + daysLeft * 864e5), nextFrom = done + 1, nextTo = Math.min(604, done + perDay);
  toolBody().innerHTML = `<section class="card kh-card"><div class="kh-top"><span class="ring big" style="--p:${pct}"><b>${digits(pct)}٪</b></span>
      <div><h2>${left ? "وردك القادم" : "بارك الله فيك، أتممت الختمة 🎉"}</h2>${left ? `<p class="kh-range">من صفحة ${digits(nextFrom)} إلى ${digits(nextTo)}</p><p class="muted">${digits(perDay)} صفحة يومياً · يتبقى ${digits(left)} صفحة (≈ ${digits(daysLeft)} يوماً) · الانتهاء نحو ${esc(new Intl.DateTimeFormat("ar", { dateStyle: "long" }).format(end))}</p>` : ""}</div></div>
      <div class="bar"><span style="width:${pct}%"></span></div>
      <div class="heading-actions">${left ? `<a class="button" href="${route(`page/${nextFrom}`)}">${icon("book", 18)} اقرأ الآن</a><button class="button secondary" data-q="kh-done">${icon("check", 18)} أتممت وردي</button>` : ""}<button class="button ghost" data-q="kh-reset">خطة جديدة</button></div></section>`;
}
const khSave = (days) => { CTX.write("qp-x-khatma", { start: CTX.dateKey(), days, perDay: Math.ceil(604 / days), page: 0 }); toolKhatma(); };
on("click", "kh-start", (b) => khSave(Number(b.dataset.days)));
on("click", "kh-custom", () => khSave(clamp(Number($("#kh-days").value) || 30, 1, 730)));
on("click", "kh-done", () => { const p = CTX.read("qp-x-khatma", null); if (!p) return; p.page = Math.min(604, p.page + p.perDay); CTX.write("qp-x-khatma", p); toolKhatma(); });
on("click", "kh-reset", () => { if (confirm("حذف الخطة الحالية وبدء خطة جديدة؟")) { localStorage.removeItem("qp-x-khatma"); toolKhatma(); } });

/* ---------- Prayer tracker ---------- */
const dayKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
function toolPrayers() {
  const log = CTX.read("qp-x-prayers", {}), { digits } = CTX, today = new Date();
  const days = Array.from({ length: 7 }, (_, i) => new Date(today.getFullYear(), today.getMonth(), today.getDate() - i));
  const full = (d) => (log[dayKey(d)] || []).filter(Boolean).length === 5;
  let streak = 0; for (let i = full(days[0]) ? 0 : 1; ; i++) { const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i); if (full(d)) streak++; else break; if (i > 365) break; }
  const t = log[dayKey(today)] || [];
  toolBody().innerHTML = `<section class="card"><div class="qx-section-head"><h2>صلوات اليوم</h2><span class="badge">سلسلة ${digits(streak)} يوماً</span></div>
    <div class="pr-today">${PRAYER_NAMES.map((n, i) => `<button class="pr-btn ${t[i] ? "on" : ""}" data-q="pr-toggle" data-i="${i}" aria-pressed="${!!t[i]}">${icon("check", 18)}<span>${n}</span></button>`).join("")}</div></section>
    <section class="card"><h3>آخر ٧ أيام</h3><div class="pr-week">${days.map((d) => { const a = log[dayKey(d)] || []; return `<div class="pr-day"><small>${new Intl.DateTimeFormat("ar", { weekday: "short" }).format(d)}</small><span class="ring sm" style="--p:${a.filter(Boolean).length * 20}"><b>${digits(a.filter(Boolean).length)}</b></span></div>`; }).join("")}</div>
    <p class="source-note">يُحفظ السجل على جهازك فقط، وهو عون على المحاسبة والمداومة لا أكثر.</p></section>`;
}
on("click", "pr-toggle", (b) => { const log = CTX.read("qp-x-prayers", {}), k = dayKey(new Date()), a = log[k] || [false, false, false, false, false]; a[Number(b.dataset.i)] = !a[Number(b.dataset.i)]; log[k] = a; CTX.write("qp-x-prayers", log); toolPrayers(); });

/* ---------- Hijri converter ---------- */
const hFmt = (() => { try { return new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", { day: "numeric", month: "numeric", year: "numeric" }); } catch { return null; } })();
function toHijri(date) {
  if (!hFmt) return null;
  const p = Object.fromEntries(hFmt.formatToParts(date).filter((x) => x.type !== "literal").map((x) => [x.type, Number(x.value)]));
  return { y: p.year, m: p.month, d: p.day };
}
function toGregorian(y, m, d) {
  const guess = Math.round((y - 1) * 354.367 / 365.2425 + 622.54), start = Date.UTC(guess - 2, 0, 1);
  for (let i = 0; i < 1900; i++) { const dt = new Date(start + i * 864e5), h = toHijri(dt); if (h && h.y === y && h.m === m && h.d === d) return dt; }
  return null;
}
const fmtG = (d) => new Intl.DateTimeFormat("ar", { dateStyle: "full", timeZone: "UTC" }).format(d);
function upcomingOccasions() {
  const h = toHijri(new Date());
  if (!h) return [];
  const defs = [["رأس السنة الهجرية", 1, 1], ["يوم عاشوراء", 1, 10], ["أول رمضان", 9, 1], ["عيد الفطر", 10, 1], ["يوم عرفة", 12, 9], ["عيد الأضحى", 12, 10]];
  const now = Date.now() - 864e5;
  return defs.flatMap(([name, m, d]) => [h.y, h.y + 1].map((y) => ({ name, date: toGregorian(y, m, d) }))).filter((x) => x.date && x.date.getTime() >= now).sort((a, b) => a.date - b.date).slice(0, 4);
}
function fastingHint(date) {
  const h = toHijri(date), day = date.getDay(), tips = [];
  if (!h) return "";
  if (h.m === 9) tips.push("شهر رمضان: صيام الفريضة");
  else if (h.m === 10 && h.d === 1 || h.m === 12 && h.d >= 10 && h.d <= 13) tips.push("يوم عيد أو تشريق: يحرم صيامه");
  else {
    if (h.d >= 13 && h.d <= 15) tips.push("من الأيام البيض (١٣–١٥)");
    if (day === 1 || day === 4) tips.push(day === 1 ? "يوم الاثنين" : "يوم الخميس");
    if (h.m === 12 && h.d === 9) tips.push("يوم عرفة");
    if (h.m === 1 && (h.d === 9 || h.d === 10)) tips.push("عاشوراء");
  }
  return tips.join(" · ");
}
function toolHijri() {
  const now = new Date(), h = toHijri(now), { digits, esc } = CTX, iso = dayKey(now);
  const occ = upcomingOccasions(), hint = fastingHint(now);
  toolBody().innerHTML = `<section class="card hj-card"><span class="eyebrow">اليوم</span><h2>${esc(hijriNow(0))}</h2><p class="muted">${esc(fmtG(new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()))))}</p>${hint ? `<p class="badge">${esc(hint)}</p>` : ""}</section>
    <div class="grid grid-2"><section class="card"><h3>من الميلادي إلى الهجري</h3><input class="field" type="date" value="${iso}" data-qc="hj-g2h"><p class="hj-out" id="hj-out1"></p></section>
    <section class="card"><h3>من الهجري إلى الميلادي</h3><div class="hj-in"><input class="field num" id="hj-y" type="number" value="${h?.y || 1447}" min="1300" max="1600" aria-label="السنة"><select class="select-field" id="hj-m" aria-label="الشهر">${HIJRI_MONTHS.map((m, i) => `<option value="${i + 1}" ${h && h.m === i + 1 ? "selected" : ""}>${m}</option>`).join("")}</select><input class="field num" id="hj-d" type="number" value="${h?.d || 1}" min="1" max="30" aria-label="اليوم"></div><button class="button" data-q="hj-h2g">حوّل</button><p class="hj-out" id="hj-out2"></p></section></div>
    <section class="card"><h3>مناسبات قادمة</h3><ul class="occ">${occ.map((o) => `<li><strong>${esc(o.name)}</strong><span>${esc(fmtG(o.date))}</span></li>`).join("") || "<li>غير متاح في هذا المتصفح</li>"}</ul>
    <p class="source-note">التواريخ بحسب تقويم أم القرى وقد تختلف بيوم عن الرؤية المحلية في بلدك.</p></section>`;
  const out = $("#hj-out1"); if (h && out) out.textContent = `${digits(h.d)} ${HIJRI_MONTHS[h.m - 1]} ${digits(h.y)} هـ`;
}
on("change", "hj-g2h", (el) => {
  const [y, m, d] = el.value.split("-").map(Number), h = y ? toHijri(new Date(Date.UTC(y, m - 1, d, 12))) : null;
  $("#hj-out1").textContent = h ? `${CTX.digits(h.d)} ${HIJRI_MONTHS[h.m - 1]} ${CTX.digits(h.y)} هـ` : "تاريخ غير صالح";
});
on("click", "hj-h2g", () => {
  const g = toGregorian(Number($("#hj-y").value), Number($("#hj-m").value), Number($("#hj-d").value));
  $("#hj-out2").textContent = g ? fmtG(g) : "تعذر التحويل؛ تحقق من القيم.";
});
