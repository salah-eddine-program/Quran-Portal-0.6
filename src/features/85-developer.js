// Developer page: about the developer (profile, links, feedback).
// Edit DEV below to change the profile; nothing else needs to change.
const PORTAL_VERSION = "0.7";
const DEV = {
  name: "صلاح الدين بن التواتي",
  nameEn: "Salah Eddine Benettouati",
  role: "مطوّر «بوابة القرآن الكريم»",
  tagline: "مهندس إلكترونيك من الجزائر",
  bio: "بنيتُ «بوابة القرآن الكريم» لتكون مكاناً واحداً هادئاً للقراءة والاستماع والتفسير والأذكار والمواقيت، بواجهة عربية واضحة وخصوصية كاملة: بلا حسابات ولا تتبّع. أسأل الله أن ينفع بها، وأرحّب بملاحظاتكم وتصحيحكم.",
  site: "https://salah-eddine-program.github.io/bt-salahdine.com/",
  linkedin: "https://www.linkedin.com/in/salah-eddin-benettouati-98a101310/",
  github: "https://github.com/salah-eddine-program",
  email: "benettouati.salah.eddin@gmail.com",
  repo: "https://github.com/salah-eddine-program/Quran-Portal-0.5",
};
function devExternal(url, label, cls = "button secondary small") {
  return `<a class="${cls}" href="${CTX.esc(url)}" target="_blank" rel="noopener noreferrer">${label}<span class="visually-hidden"> (يفتح في نافذة جديدة)</span></a>`;
}

page("developer", (ctx) => {
  const { esc } = ctx;
  setTitle("المطوّر");
  const subject = encodeURIComponent(`ملاحظات على بوابة القرآن الكريم (v${PORTAL_VERSION})`);
  const body = encodeURIComponent("السلام عليكم،\n\nملاحظتي:\n\n\n(نوع الجهاز والمتصفح إن كانت المشكلة تقنية):");
  mount(`
    <section class="dev-hero card" aria-labelledby="dev-name">
      <span class="dev-avatar" aria-hidden="false"><span class="dev-initials" aria-hidden="true">SB</span><img id="dev-photo" src="${esc(DEV.site)}images/profile.png" alt="صورة ${esc(DEV.name)}" width="150" height="150" loading="lazy" referrerpolicy="no-referrer"></span>
      <div class="dev-info">
        <span class="eyebrow">عن المطوّر</span>
        <h1 id="dev-name">${esc(DEV.name)}</h1>
        <p class="dev-role">${esc(DEV.role)} · ${esc(DEV.tagline)} <span class="dev-en" dir="ltr">${esc(DEV.nameEn)}</span></p>
        <p class="dev-bio">${esc(DEV.bio)}</p>
        <div class="dev-links">
          ${devExternal(DEV.site, `${icon("user", 16)} موقعي الشخصي`, "button small")}
          ${devExternal(DEV.github, `${icon("book", 16)} GitHub`)}
          ${devExternal(DEV.linkedin, `${icon("share", 16)} LinkedIn`)}
          <a class="button secondary small" href="mailto:${esc(DEV.email)}?subject=${subject}&body=${body}">${icon("share", 16)} راسلني</a>
        </div>
      </div>
    </section>

    <section class="dev-cta card">
      <div><h2>رأيك يصنع الفرق</h2><p class="muted">وجدت خطأً في نص أو ميزة لا تعمل؟ أو لديك فكرة؟ أرسلها وستصل إلى المطوّر مباشرة.</p></div>
      <div class="dev-links"><a class="button" href="mailto:${esc(DEV.email)}?subject=${subject}&body=${body}">${icon("share", 16)} أرسل ملاحظة</a>${devExternal(DEV.repo + "/issues/new", "افتح مشكلة على GitHub")}</div>
    </section>`,
  () => {
    const img = $("#dev-photo");
    if (img) img.addEventListener("error", () => img.remove(), { once: true });
  });
});
