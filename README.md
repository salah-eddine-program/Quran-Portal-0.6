# بوابة القرآن الكريم | Quran Portal

![Version](https://img.shields.io/badge/version-0.7-1f7a5c)
![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-Service%20Worker-5A0FC8)
![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub%20Pages-222222?logo=github)

بوابة عربية متجاوبة للقرآن الكريم: مصحف، وتلاوات، وإذاعة، وتفسير، ومكتبة حديث، ودروس، وأذكار، ومواقيت صلاة، وأدوات يومية. تعمل في المتصفح دون حساب أو خادم، وتحفظ بياناتك الشخصية على جهازك فقط.

> **English:** A responsive Arabic (RTL) Quran portal — mushaf, reciters, live radio, tafsir comparison, an in-site hadith library, built-in lessons, adhkar, prayer times and everyday tools. Built with Next.js 15 + TypeScript and exported as static files for GitHub Pages. No accounts, no backend; personal data stays on your device. [Jump to the English summary](#english-summary).

**المعاينة المباشرة:** <https://salah-eddine-program.github.io/Quran-Portal-0.5/>

---

## المحتويات

- [الميزات](#الميزات)
- [مصادر البيانات](#مصادر-البيانات)
- [التشغيل المحلي](#التشغيل-المحلي)
- [النشر](#النشر)
- [البنية المعمارية](#البنية-المعمارية)
- [التطوير والتوسعة](#التطوير-والتوسعة)
- [الاختبار](#الاختبار)
- [هيكل المشروع](#هيكل-المشروع)
- [الخصوصية](#الخصوصية)
- [حدود معروفة](#حدود-معروفة)
- [المساهمة](#المساهمة)
- [English summary](#english-summary)

---

## الميزات

### الرئيسية
- تحية وتاريخ هجري، وعدّاد تنازلي **للصلاة القادمة** بحسب مدينتك.
- **آية اليوم** مع الاستماع والتفسير والنسخ.
- بطاقات تقدّمك: ختمة القرآن، وصلوات اليوم، وأذكار اليوم، والدروس المكتملة، ومتابعة آخر قراءة.

### المصحف والقراءة
- فهرسة بالسور والأجزاء والأحزاب وأرباع الأحزاب وصفحات مصحف المدينة.
- انتقال مباشر إلى آية بصيغة `رقم السورة:رقم الآية` مثل `2:255`.
- حفظ موضع آخر قراءة، وتخصيص الخط والحجم وتباعد الأسطر.
- ترجمات لمعاني القرآن (الإنجليزية والفرنسية والإسبانية والأردية)، وحفظ السور المفتوحة للقراءة دون اتصال.

### التلاوات
- **دليل القرّاء:** بحث، وتصفية بالرواية (حفص، ورش، قالون، الدوري…)، ومفضلة، وترتيب.
- **صفحة لكل قارئ** (`#/reciter/ID`): قائمة سوره، وتشغيل الكل أو عشوائياً، وتكرار السورة (٣ / ٥ / حتى الإيقاف)، وتبديل المصحف إن تعدّدت مصاحفه.
- متابعة التشغيل من أزرار الوسائط في شاشة القفل.

### الإذاعة
- مشغّل رئيسي بمؤشر «مباشر» وموجات صوت متحركة، ومستوى الصوت.
- بطاقات محطات مع **تصنيف تلقائي** (إذاعات / قرّاء / تفسير ودروس) بحسب الاسم، وبحث، ومفضلة، وقائمة «الأخيرة».
- تبديل بين المحطات (السابق / التالي)، وإعادة محاولة عند انقطاع البث.

### التفسير
- قراءة الآية بنصّها ثم تفسيرها، والتنقل بين الآيات والسور بالأزرار أو مفتاحي `←` و`→`.
- **مقارنة حتى ٤ تفاسير** في صفحة واحدة، مع حجم خط قابل للتعديل.
- استماع للآية، ونسخ، وحفظ في المحفوظات، وفتحها في المصحف.

### المكتبة
- كتب الحديث تُقرأ **داخل الموقع** لا بروابط خارجية: صحيح البخاري، وصحيح مسلم، وسنن أبي داود، وجامع الترمذي، وسنن النسائي، وسنن ابن ماجه، وموطأ مالك، والأربعون النووية، والأربعون القدسية، وأربعون الدهلوي.
- تصفح بالأبواب، وبحث بالنص أو رقم الحديث، وعرض الدرجات كما وردت في المصدر، ونسخ ومشاركة وحفظ.
- بعد أول تحميل تُخزَّن الصفحة على جهازك فتُقرأ دون اتصال.
- **أسماء الله الحسنى** (٩٩ اسماً) مع البحث، و**أحاديثي المحفوظة**.

### الدروس
ثلاثة مقررات مدمجة، لكل درس شرح، وأمثلة قرآنية تُجلب آياتها من المصدر ويمكن سماعها، واختبار قصير، وتتبّع محلي للتقدم:

| المقرر | الدروس |
|---|---|
| أحكام التجويد المبسّطة | الإظهار، الإدغام، الإقلاب، الإخفاء، أحكام الميم الساكنة، المدود، القلقلة |
| أركان الإسلام والإيمان والإحسان | أركان الإسلام، أركان الإيمان، الإحسان |
| آداب تلاوة القرآن | الاستعاذة والترتيل، الإنصات والتدبر، فضل تعلم القرآن |

### الأدوات
| الأداة | الوصف |
|---|---|
| القبلة | زاوية القبلة لمدينتك، و**بوصلة حية** بحساسات الجهاز (دون إذن الموقع) مع تنبيه عند الاتجاه الصحيح |
| السبحة | أذكار جاهزة بأهداف (٣٣، ٣٤، ١٠٠) وتسبيح حر، وعدّاد اليوم، واهتزاز عند بلوغ الهدف |
| الزكاة | حاسبة بنصاب الذهب أو الفضة (٨٥ غ / ٥٩٥ غ) و٢٫٥٪ مع التنبيه لشرط الحول |
| الختمة | خطة بعدد الأيام، ورد يومي بالصفحات (٦٠٤ صفحات)، وتاريخ الانتهاء المتوقع، وزر «اقرأ الآن» |
| الصلوات | تسجيل الصلوات الخمس، وعرض آخر ٧ أيام، وسلسلة الأيام المتتالية |
| الهجري | تحويل ميلادي ↔ هجري (أم القرى)، والمناسبات القادمة، وتنبيه أيام الصيام المستحبة |

### الأذكار
- أقسام سريعة (الصباح والمساء، النوم، بعد الصلاة…) وقائمة بكل الأقسام، وبحث في النصوص.
- **وضع «تركيز»:** ذكر واحد في كل مرة بزر عدّ كبير وحلقة تقدّم، وينتقل للذكر التالي تلقائياً عند اكتمال العدد.
- عدّاد لكل ذكر يُحفظ لليوم، وتشغيل الصوت عند توفره، وحجم خط.

### المطوّر
- صفحة **المطوّر** (`#/developer`، ورابطها في الذيل وبطاقة في الرئيسية): نبذة عن المطوّر، وروابطه (موقعه الشخصي وGitHub وLinkedIn وبريده)، وزر لإرسال ملاحظة.
- لتغيير البيانات عدّل الثابت `DEV` في `src/features/85-developer.js` ثم شغّل `npm run sync`.

### المواقيت والتقويم
- مواقيت لأكثر من ٣٥ مدينة (منها ١١ مدينة جزائرية)، و١٧ طريقة حساب تُختار تلقائياً بحسب المدينة، والتقويم الهجري مع ضبط فرق اليوم.

### الحفظ والمراجعة والبحث
- خطة مراجعة يومية وأسبوعية وجدولة متباعدة، وتقييم المراجعة، واختبار ذاتي، وشارات تقدم.
- بحث عربي مطبَّع (يتجاوز التشكيل والهمزات والألف المقصورة)، وبطاقات صور للآيات، ونسخ احتياطي واستيراد.

### التجربة العامة
- مظهر ليلي ونهاري **يتبع إعداد النظام** حتى تختار مظهراً بنفسك، وواجهة مبسطة اختيارية، وتنسيق طباعة نظيف.
- PWA: تثبيت على الشاشة الرئيسية بأيقونات PNG وقابلة للاقتصاص، و٥ اختصارات، وService Worker («الشبكة أولاً» للصفحات و«قديم أثناء التحديث» للملفات الثابتة) لا يعترض طلبات الصوت.
- إعادة محاولة تلقائية عند الأخطاء العابرة، وسياسة `Content-Security-Policy` في النسخ المستقلة.

---

## مصادر البيانات

لا يتضمن المشروع نصاً قرآنياً أو حديثياً مكتوباً يدوياً؛ يُجلب المحتوى من مصادر خارجية، وتُكتب المواد التعليمية (الدروس) خصيصاً لهذه البوابة.

| المصدر | الاستخدام |
|---|---|
| [Al Quran Cloud API](https://alquran.cloud/api) | نص المصحف والترجمات والتفاسير وصوت الآيات والبحث وأمثلة الدروس |
| [MP3Quran API](https://www.mp3quran.net/ar/api) | القرّاء والسور الكاملة والإذاعات |
| [AlAdhan API](https://aladhan.com/prayer-times-api) | مواقيت الصلاة |
| [Islamic Pro — Azkar API](https://github.com/YousefAsalya/Islamic-Pro-azkar-API) | نصوص الأذكار وصوتها (ترخيص MIT)، نقلاً عن [حصن المسلم](https://hisnmuslim.com/i/ar/27) |
| [hadith-api](https://github.com/fawazahmed0/hadith-api) عبر [jsDelivr](https://www.jsdelivr.com/) | نصوص كتب الحديث في المكتبة |
| [Quranic Arabic Corpus](https://corpus.quran.com/) | تحليل كلمات الآية (يُفتح في صفحة خارجية) |

> راجع شروط استخدام كل واجهة وترخيص بياناتها وحقوق التلاوات قبل تغيير طريقة الاستخدام أو إعادة التوزيع. قد تختلف المواقيت المحسوبة عن مواقيت المسجد المحلي، والدرجات المعروضة على الأحاديث تنقل ما في المصدر؛ ارجع إلى أهل العلم عند الاستدلال.

---

## التشغيل المحلي

**المتطلبات:** Node.js 20.9 أو أحدث.

```bash
git clone https://github.com/salah-eddine-program/Quran-Portal-0.5.git
cd Quran-Portal-0.5
npm ci
npm run dev
```

ثم افتح <http://localhost:3000>.

### الأوامر

| الأمر | الوظيفة |
|---|---|
| `npm run dev` | تشغيل خادم التطوير |
| `npm run build:features` | تجميع وحدات `src/features/*.js` في `public/assets/js/features.js` |
| `npm run sync` | تجميع الوحدات ثم نسخ `public/` و`index.html` إلى كل المواضع التي تُنشر فيها |
| `npm run check:sync` | التحقق من أن `features.js` والنسخ المكررة محدّثة |
| `npm test` | فحوص خفيفة: صياغة `app.js` و`features.js`، وسلامة الـ manifest، وملفات الـ Service Worker، وروابط المسارات |
| `npm run lint` | فحص الكود بـ ESLint |
| `npm run typecheck` | فحص أنواع TypeScript |
| `npm run build` | بناء النسخة الثابتة في `out/` (يشغّل التجميع والمزامنة تلقائياً قبله) |
| `npm run check:export` | التحقق من الملفات المطلوبة وسلامة مسارات HTML بعد البناء |

لمعاينة `out/` محلياً بعد البناء: `npx serve out`.

> لا تفتح `index.html` مباشرة من القرص إن أردت ميزات الـ API والـ PWA؛ فالمتصفحات تقيّد الطلبات وتعطّل الـ Service Worker في هذه الحالة. استخدم خادماً محلياً أو HTTPS. وتتطلب بوصلة القبلة HTTPS وجهازاً بحساسات اتجاه.

---

## النشر

### GitHub Pages (الموصى به)

1. ارفع المشروع إلى فرع `main`.
2. من **Settings → Pages → Build and deployment** اختر **GitHub Actions**.
3. عند كل دفع يشغّل `.github/workflows/pages.yml`: التحقق من المزامنة، ثم `lint` و`typecheck`، ثم البناء وفحص التصدير، ثم النشر. وعند طلبات الدمج يعمل البناء والفحص دون نشر.

يضبط سير العمل `NEXT_PUBLIC_BASE_PATH` تلقائياً: مستودع عادي ينشر على `/<اسم-المستودع>`، ومستودع باسم `username.github.io` ينشر على الجذر.

### استضافة ثابتة أخرى

مجلد `HTML-Portable/` نسخة مستقلة بمسارات نسبية؛ ارفع محتواه إلى أي استضافة ثابتة تدعم HTTPS.

---

## البنية المعمارية

- **Next.js 15** بتصدير ثابت (`output: "export"`) يحمل غلاف الصفحة فقط، ومنطق الواجهة بجافاسكربت عادي يعتمد على التوجيه بالـ hash (مثل `#/quran` و`#/reciter/12` و`#/library/h/ara-nawawi`).
- **`app.js`:** النواة القديمة (المصحف، القارئ، المحفوظات، التقويم، البحث، المشغّل). تعرض لوحدات الإضافات سياقاً `ctx` يحوي الأدوات المشتركة (`get` مع مهلة وإعادة محاولة، `play`، `toast`، التخزين المؤقت، المدينة وطريقة الحساب…).
- **`src/features/`:** الصفحات الجديدة وحدات مستقلة تُجمَّع بالترتيب الأبجدي لأسماء ملفاتها في ملف واحد مولَّد:

| الملف | المحتوى |
|---|---|
| `00-core.js` | الأيقونات، والتوجيه والأحداث، ومزامنة الصوت، ومساعدات مشتركة |
| `10-home.js` | الرئيسية |
| `20-radio.js` | الإذاعة |
| `30-reciters.js` | دليل القرّاء وصفحة القارئ وطابور التشغيل |
| `40-tafsir.js` | التفسير والمقارنة |
| `50-library.js`، `51-names-data.js` | المكتبة وأسماء الله الحسنى |
| `60-lessons-data.js`، `61-lessons.js` | محتوى الدروس وعرضها |
| `70-tools.js` | الأدوات الست |
| `80-adhkar.js` | الأذكار ووضع التركيز |
| `85-developer.js` | صفحة المطوّر |
| `99-register.js` | تسجيل `window.QPX` وإطلاق حدث الجاهزية |

- **آلية التسجيل:** كل صفحة تُسجَّل بـ `page("اسم-المسار", (ctx, route) => …)` في `window.QPX.pages`. يستدعيها `app.js` قبل صفحاته القديمة، فتبقى القديمة احتياطاً إن تعذّر تحميل `features.js`. ويعمل ذلك بأي ترتيب تحميل للسكربتين.
- **مصدر وحيد للملفات الثابتة:** `public/` هو الأصل؛ و`assets/` و`HTML-Portable/` وجذر المشروع و`out/` و`src/app/globals.css` نسخ مولَّدة بـ `npm run sync`.

---

## التطوير والتوسعة

**إضافة صفحة جديدة:** أنشئ ملفاً في `src/features/` مثل `75-mypage.js` وسجّل الصفحة، ثم شغّل `npm run sync`:

```js
page("mypage", (ctx) => {
  setTitle("صفحتي");
  mount(`${pageHead("صفحتي", "وصف")}<button data-q="mypage-btn">اضغط</button><div id="out"></div>`, async (my) => {
    const data = await ctx.get("https://example.org/api");
    if (!alive(my)) return;           // المستخدم غادر الصفحة
    $("#out").textContent = JSON.stringify(data);
  });
});
on("click", "mypage-btn", () => CTX.toast("تم"));   // الأحداث بالتفويض عبر data-q
```

**إضافة مدينة للمواقيت:** عدّل المصفوفة `CITIES` في `public/assets/js/app.js` (الاسم، والإحداثيات، ورقم طريقة الحساب `m`).

**إضافة درس أو مقرر:** عدّل `src/features/60-lessons-data.js`. الآيات لا تُكتب في الملف؛ تُذكر بمفتاحها `"السورة:الآية"` وتُجلب من المصدر. ويفضَّل أن يراجع محتوى الدروس معلّم مجاز.

**إضافة كتاب حديث:** أضف عنصراً إلى `HADITH_BOOKS` في `50-library.js` (المعرّف كما في hadith-api، ونوعه `sections` أو `flat`).

بعد أي تعديل في `src/features/` أو `public/` شغّل `npm run sync` ثم `npm test` (ويتحقق CI من ذلك عبر `check:sync`).

---

## الاختبار

- `npm test` يتحقق من صياغة ملفات JS وسلامة الـ manifest وملفات الـ Service Worker والروابط.
- اختبارات الواجهة التي استُخدمت أثناء التطوير (Playwright مع ردود محاكاة للخدمات الخارجية) غير مضمّنة بعد في المستودع. وتغطي: التصفح، والتشغيل وطابور القرّاء، والتفضيل، والتفسير والمقارنة، وقراءة الحديث وحفظه، والاختبارات والتقدم، والأدوات، ووضع التركيز.
- **لم تُختبر بعد:** بوصلة القبلة على جهاز حقيقي، وتشغيل بث إذاعي حي، واستجابة خدمة الحديث الفعلية. جرّبها بعد النشر.

---

## هيكل المشروع

| المسار | الوظيفة |
|---|---|
| `src/app/` | جذر Next.js: `layout.tsx` و`page.tsx` و`globals.css` (مولَّد) |
| `src/features/` | وحدات الصفحات الجديدة (المصدر) |
| `public/` | **المصدر الوحيد** للسكربتات والأنماط والأيقونات والـ manifest والـ Service Worker |
| `assets/`، `HTML-Portable/`، `manifest.webmanifest`، `service-worker.js` | نسخ مولَّدة من `public/` للنسخة المستقلة |
| `index.html` | صفحة مستقلة بمسارات نسبية وسياسة CSP |
| `scripts/build-features.mjs` | تجميع `src/features` في `features.js` |
| `scripts/sync-assets.mjs` | المزامنة والتحقق من التباعد |
| `scripts/check-js.mjs`، `scripts/check-export.mjs` | فحوص خفيفة وفحص التصدير |
| `docs/reference-summary.md` | خلاصة متطلبات الدمج وحدود المصادر |
| `.github/workflows/pages.yml` | الفحص والبناء والنشر على GitHub Pages |
| `CHANGELOG.md` | سجل التغييرات |
| `out/` | ناتج البناء الثابت (يُولَّد بـ `npm run build`) |

---

## الخصوصية

- **لا حسابات ولا تتبع.** المفضلة وآخر قراءة والملاحظات والإعدادات وتقدّم الدروس والختمة وسجل الصلوات والأحاديث المحفوظة تبقى في المتصفح (`localStorage`، بمفاتيح تبدأ بـ `qp-`).
- السور المفتوحة وصوت الآيات المحفوظ صراحةً وصفحات المكتبة وقوائم القرّاء والإذاعات تُخزَّن في `IndexedDB` على جهازك. ويمكن مسحها من صفحة المحفوظات والإعدادات.
- **ما يُرسَل إلى جهات خارجية:** عبارة البحث إلى Al Quran Cloud، وإحداثيات المدينة المختارة (وليس موقعك) وطريقة الحساب إلى AlAdhan، وطلبات جلب المحتوى والصوت من الخدمات المذكورة (ومنها jsDelivr لنصوص الحديث وملف الأذكار من GitHub).
- صفحة المطوّر تحمّل صورته من موقعه الشخصي (`github.io`) وتعرض بدلها الأحرف الأولى إن تعذّر ذلك. ولا يظهر فيها رقم هاتف؛ التواصل عبر البريد والروابط.
- **لا يطلب التطبيق إذن تحديد الموقع.** بوصلة القبلة تقرأ حساس اتجاه الجهاز فقط (وقد يطلب نظام iOS إذنه)، ولا تُرسل قراءاتها إلى أي جهة.

---

## حدود معروفة

- النسخة ثابتة: لا تسجيل دخول ولا مزامنة سحابية ولا لوحة إدارة للمحتوى.
- **النسخة الاحتياطية** (تصدير/استيراد) لا تشمل بعد بيانات الأقسام الجديدة: مفضلة الإذاعة والقرّاء، والأحاديث المحفوظة، وتقدّم الدروس، وخطة الختمة، وسجل الصلوات، وإعدادات الأذكار والسبحة. تبقى هذه على الجهاز ما لم تُمسح بيانات المتصفح.
- تغيير القارئ يغيّر الصوت فقط ولا يغيّر رسم المصحف المعروض.
- تصنيف المحطات الإذاعية تقريبي (يعتمد على كلمات في الاسم)، وقد تتعذر محطات روابطها `http` بعد ترقيتها إلى `https`.
- بعض طبعات التفسير لا تغطي كل الآيات، وتقتصر المقارنة على ٤ تفاسير.
- محتوى الدروس موجز وللتعلّم الأولي؛ والتجويد يُؤخذ مشافهة من معلّم مجاز، ومقادير المدود المذكورة بحسب رواية حفص عن عاصم من طريق الشاطبية.
- مواعيد المناسبات الهجرية بحسب تقويم أم القرى وقد تختلف بيوم عن الرؤية المحلية.
- لم يُحدَّد بعد ترخيص لكود المشروع؛ أضف ملف `LICENSE` يناسب خطتك قبل الإعلان العام.

---

## المساهمة

المساهمات مرحب بها عبر [Issues](https://github.com/salah-eddine-program/Quran-Portal-0.5/issues) و[Pull requests](https://github.com/salah-eddine-program/Quran-Portal-0.5/pulls).

قبل فتح طلب دمج:

1. شغّل `npm run sync` و`npm test` و`npm run lint` و`npm run typecheck` و`npm run build` و`npm run check:export`.
2. لا تعدّل `public/assets/js/features.js` أو النسخ المولَّدة يدوياً؛ عدّل المصدر ثم شغّل `npm run sync`.
3. اقرأ `docs/reference-summary.md` لمعرفة حدود المصادر.
4. لا تُضِف نصوصاً قرآنية أو حديثية أو بيانات كتب أو تلاوات إلا من مصدر موثق بترخيص واضح، وبياناً لمصدرها.

---

## English summary

**Quran Portal** is a static, Arabic-first (RTL) web app for reading, listening to and studying the Quran.

- **Home:** greeting, Hijri date, next-prayer countdown, ayah of the day, personal progress cards.
- **Read:** browse by surah, juz, hizb, rub and Madinah page; deep links like `2:255`; typography settings; translations; offline reading for opened surahs.
- **Reciters & radio:** searchable reciter directory (filter by riwaya, favourites), a page per reciter with play-all / shuffle / repeat queue; live radio with categories, search, favourites and recents.
- **Tafsir:** verse navigator (buttons or arrow keys) with up to four tafsir editions side by side.
- **Library:** read hadith collections *inside* the site (Bukhari, Muslim, Abu Dawud, Tirmidhi, Nasa'i, Ibn Majah, Muwatta, the Nawawi/Qudsi/Dehlawi forties) with search, bookmarks and offline caching; the 99 names of Allah.
- **Lessons:** three built-in courses (tajweed, pillars of Islam/Iman/Ihsan, Quran recitation etiquette) with live Quran examples, quizzes and local progress.
- **Tools:** qibla compass (device sensors, no geolocation), tasbeeh, zakat calculator, khatma planner, prayer tracker, Hijri converter.
- **Adhkar:** categories, search, and a focus mode with a large tap counter.
- **Privacy:** no accounts or analytics; data stays in your browser. Note that the backup export does not yet include the newer sections' data (see *Known limits*).

**Quick start** (Node.js 20.9+):

```bash
npm ci
npm run dev        # http://localhost:3000
npm run sync       # rebuild features.js + copy shared assets
npm test           # lightweight checks
npm run build      # static export to out/
npm run check:export
```

Page modules live in `src/features/*.js` and are concatenated into `public/assets/js/features.js` (generated — edit the sources). Deploy with GitHub Pages: **Settings → Pages → Build and deployment → GitHub Actions**; the workflow in `.github/workflows/pages.yml` sets the base path automatically.

Quran text, translations, tafsir, hadith and audio come from third-party services (Al Quran Cloud, MP3Quran, AlAdhan, hadith-api via jsDelivr, Islamic Pro Azkar API); review their terms before reusing the data. No licence has been chosen yet for this project's code — add a `LICENSE` file before public release.
