# بوابة القرآن الكريم | Quran Portal

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-Enabled-5A0FC8)
![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub%20Pages-222222?logo=github)

**بوابة القرآن الكريم** منصة ويب عربية متجاوبة تجمع أدوات قراءة القرآن الكريم والاستماع إليه والبحث في محتواه، إلى جانب التفسير والأذكار والمكتبة والدروس ومواقيت الصلاة. صُممت لتعمل مباشرة من المتصفح دون الحاجة إلى إنشاء حساب.

> **English:** Quran Portal is a responsive, Arabic-first (RTL) web application for reading and listening to the Quran, exploring tafsir, adhkar, learning resources and prayer-time tools. It is built with Next.js, React and TypeScript and deployed as a static website.

<p align="center">
  <a href="https://salah-eddine-program.github.io/Quran-Portal-0.5/"><strong>🌐 تجربة البوابة مباشرة</strong></a>
  ·
  <a href="https://github.com/salah-eddine-program/Quran-Portal-0.5"><strong>مستودع GitHub</strong></a>
</p>

---

## المحتويات

- [الأقسام والميزات](#الأقسام-والميزات)
- [التقنيات](#التقنيات)
- [مصادر البيانات](#مصادر-البيانات)
- [التشغيل المحلي](#التشغيل-المحلي)
- [أوامر المشروع](#أوامر-المشروع)
- [النشر](#النشر)
- [بنية المشروع](#بنية-المشروع)
- [الخصوصية](#الخصوصية)
- [ملاحظات مهمة](#ملاحظات-مهمة)
- [المساهمة](#المساهمة)
- [English](#english)

---

## الأقسام والميزات

### 📖 المصحف والقراءة
- تصفح سور القرآن الكريم والتنقل بين السور والآيات.
- الوصول المباشر إلى آية باستخدام صيغة رقم السورة ورقم الآية، مثل `2:255`.
- خيارات لتخصيص تجربة القراءة وحفظ التفضيلات وموضع القراءة محلياً.
- الاستفادة من خدمات البحث والترجمات والتفاسير المتاحة عبر مصادر المشروع.

### 🎧 التلاوات والقراء
- استعراض القراء والبحث في قائمة التلاوات.
- تصفية القراء بحسب الرواية عند توفر بياناتها.
- صفحة مخصصة للقارئ للوصول إلى قائمة سوره والتحكم في التشغيل.

### 📻 إذاعة القرآن الكريم
- استعراض محطات إذاعية قرآنية وتشغيل البث المباشر.
- البحث والتصنيف وإدارة المفضلة وسجل الاستماع.
- مشغل صوت موحد مع أدوات للتحكم في مستوى الصوت والتنقل بين المحطات.

### 📚 التفسير والمكتبة
- قسم للتفسير مع التنقل بين الآيات والسور.
- إمكانية عرض ومقارنة أكثر من مصدر للتفسير بحسب المصادر المتاحة.
- مكتبة للمحتوى الإسلامي تشمل كتب حديث وأسماء الله الحسنى، مع عرض ملفات PDF محلياً أو عبر Google Drive، وتصفح الأبواب والأحاديث مع البحث والحفظ.

### 🎓 الدروس والأذكار
- دروس تعليمية في موضوعات إسلامية، مع أمثلة واختبارات قصيرة وتتبع للتقدم.
- أذكار مصنفة مع البحث وأدوات لتسهيل متابعة التكرار.

### 🧭 التقويم والأدوات
- مواقيت الصلاة لمدن متعددة، تشمل مدناً جزائرية، مع عدّاد للصلاة القادمة.
- دعم طرق حساب مختلفة واختيار طريقة الحساب المناسبة للمدينة.
- التقويم الهجري.
- أدوات مساعدة مثل اتجاه القبلة والسبحة وخطة الختمة وغيرها من الأدوات المتاحة داخل قسم الأدوات.

### 📱 تجربة الاستخدام
- واجهة عربية من اليمين إلى اليسار (RTL) ومتجاوبة مع الهاتف والحاسوب.
- مظهر ليلي ونهاري.
- إمكانية تثبيت البوابة كتطبيق ويب تقدمي (PWA) على الأجهزة والمتصفحات المدعومة.
- دعم التخزين المؤقت لبعض الموارد لتسهيل العودة إلى البوابة عند ضعف الاتصال.

> قد تعتمد بعض الأقسام والبيانات على اتصال الإنترنت وخدمات خارجية؛ لذلك لا يعني دعم PWA أن جميع وظائف البوابة تعمل دون اتصال.

---

## التقنيات

| التقنية | الاستخدام |
|---|---|
| Next.js 15 | إطار تطبيق الويب والتصدير الثابت |
| React 19 | بناء واجهة المستخدم |
| TypeScript 5 | إعدادات وفحوص TypeScript |
| JavaScript | منطق عدد من وحدات وميزات البوابة |
| CSS | تصميم الواجهة والتجاوب |
| Service Worker | التخزين المؤقت وتجربة PWA |
| GitHub Pages | استضافة النسخة المنشورة |

---

## مصادر البيانات

تستفيد البوابة من واجهات ومصادر خارجية ومجلدات مرتبطة لتوفير بعض النصوص والبيانات والخدمات:

| المصدر | الاستخدام |
|---|---|
| [Al Quran Cloud API](https://alquran.cloud/api) | بيانات القرآن والترجمات والتفاسير والصوت والبحث |
| [MP3Quran API](https://www.mp3quran.net/ar/api) | بيانات القراء والسور والإذاعات |
| [AlAdhan API](https://aladhan.com/prayer-times-api) | مواقيت الصلاة والتقويم |
| [Islamic Pro — Azkar API](https://github.com/YousefAsalya/Islamic-Pro-azkar-API) | بيانات الأذكار |
| [Quranic Arabic Corpus](https://corpus.quran.com/) | تحليل الكلمات القرآنية عند استخدام الرابط المخصص |
| Google Drive & Local PDF Assets | ملفات ومجلدات كتب الحديث بصيغة PDF إلى جانب فهارس الأحاديث |

يرجى مراجعة شروط الاستخدام والتراخيص الخاصة بكل مصدر قبل إعادة استخدام بياناته أو إعادة توزيعها. وقد تختلف مواقيت الصلاة المحسوبة عن التوقيت المعتمد لدى المسجد المحلي.

---

## التشغيل المحلي

### المتطلبات
- [Node.js](https://nodejs.org/) إصدار **20.9 أو أحدث**.
- Git.

### تنزيل المشروع وتشغيله

```bash
git clone https://github.com/salah-eddine-program/Quran-Portal-0.5.git
cd Quran-Portal-0.5
npm ci
npm run dev
```

افتح بعد ذلك:

```text
http://localhost:3000
```

### بناء النسخة الثابتة

```bash
npm run build
```

ينتج البناء ملفات الموقع الثابتة داخل مجلد `out/`. لمعاينتها محلياً يمكن استخدام خادم ملفات ثابتة، مثلاً:

```bash
npx serve out
```

لا يُنصح بفتح ملف HTML مباشرة باستخدام `file://`؛ استخدم خادماً محلياً أو استضافة HTTPS حتى تعمل طلبات الشبكة وملفات PDF وميزات PWA وفق قيود المتصفح.

---

## أوامر المشروع

| الأمر | الوظيفة |
|---|---|
| `npm run dev` | تشغيل خادم التطوير |
| `npm run build` | تجهيز نسخة الإنتاج والتصدير الثابت |
| `npm run start` | تشغيل خادم Next.js عند الحاجة |
| `npm run lint` | فحص جودة وصياغة الكود |
| `npm run typecheck` | فحص أنواع TypeScript |
| `npm test` | تشغيل الفحوص الخفيفة للمشروع |
| `npm run sync` | بناء وحدات الميزات ومزامنة الملفات الثابتة |
| `npm run check:sync` | التحقق من تطابق الملفات المولّدة |
| `npm run build:features` | تجميع وحدات الميزات |
| `npm run check:export` | التحقق من ملفات التصدير الثابت |

---

## النشر

الموقع منشور على **GitHub Pages**:

[https://salah-eddine-program.github.io/Quran-Portal-0.5/](https://salah-eddine-program.github.io/Quran-Portal-0.5/)

لنشر تحديثات المشروع:

1. ارفع التغييرات إلى المستودع على GitHub.
2. تأكد من إعداد **Settings → Pages** وفق طريقة النشر المعتمدة في المستودع.
3. شغّل فحوص المشروع والبناء قبل اعتماد التحديث.
4. بعد اكتمال النشر، افتح رابط الموقع للتحقق من النسخة المنشورة.

يستخدم المشروع إعداد `output: "export"` في Next.js، ويُضبط `basePath` من خلال المتغير `NEXT_PUBLIC_BASE_PATH` عند الحاجة إلى النشر داخل مسار مستودع GitHub Pages.

---

## بنية المشروع

| المسار | الوظيفة |
|---|---|
| `src/app/` | نقطة دخول تطبيق Next.js والبيانات الوصفية والأنماط العامة |
| `src/features/` | وحدات الميزات والأقسام المستقلة |
| `public/` | المصدر الأساسي للملفات الثابتة |
| `public/assets/js/` | ملفات JavaScript، بما فيها ملفات الميزات المولّدة |
| `public/assets/css/` | ملفات التنسيق |
| `public/assets/pdf/` | ملفات PDF المحلية لكتب الحديث |
| `scripts/` | سكربتات البناء والمزامنة والتحقق |
| `HTML-Portable/` | نسخة HTML محمولة |
| `out/` | ناتج التصدير الثابت بعد البناء |
| `next.config.ts` | إعداد Next.js ومسار النشر |

**ملاحظة للمطورين:** بعض ملفات الأصول في مجلدات النشر ملفات مولّدة. عدّل ملفات المصدر المناسبة ثم استخدم أوامر المزامنة والبناء بدلاً من تعديل النسخ المولّدة يدوياً.

---

## الخصوصية

- لا يتطلب استخدام البوابة إنشاء حساب.
- تُحفظ التفضيلات والمحفوظات وبعض بيانات الاستخدام محلياً في المتصفح بحسب القسم والميزة.
- تتصل بعض الأقسام بخدمات خارجية لجلب بيانات القرآن والتلاوات ومواقيت الصلاة وغيرها.
- قد تُرسل عبارة البحث إلى مصدر البحث عند استخدام البحث في الآيات.
- تُرسل بيانات المدينة المختارة إلى خدمة مواقيت الصلاة لحساب الأوقات؛ راجع إعدادات المدينة وطريقة الحساب.
- لا تمنح هذه النقاط ضماناً بأن كل ميزة تعمل محلياً أو دون اتصال؛ راجع سلوك كل قسم ومصدره.

---

## ملاحظات مهمة

- البوابة مشروع ويب ثابت، ولا تتضمن في بنيتها الحالية نظام حسابات أو مزامنة سحابية للمستخدمين.
- توافر المحتوى الصوتي والبيانات يعتمد على الخدمات الخارجية واستقرارها.
- قد تختلف طرق الحساب ومواقيت الصلاة باختلاف المدينة والإعدادات والمصدر.
- يجب الرجوع إلى المصادر الأصلية للتحقق من النصوص والبيانات، واحترام تراخيص المحتوى الصوتي والكتب والبيانات الخارجية.

---

## المساهمة

نرحب بالاقتراحات والإبلاغ عن الأخطاء والمساهمات البرمجية من خلال:

- [فتح Issue](https://github.com/salah-eddine-program/Quran-Portal-0.5/issues)
- [إرسال Pull Request](https://github.com/salah-eddine-program/Quran-Portal-0.5/pulls)

قبل إرسال مساهمة، يُرجى:
1. توضيح المشكلة أو الميزة المقترحة.
2. تشغيل الفحوص المناسبة، مثل `npm run lint` و`npm run typecheck` و`npm test`.
3. التأكد من نجاح `npm run build` و`npm run check:export`.
4. استخدام مصادر موثوقة وموثقة لأي نصوص قرآنية أو بيانات دينية أو ملفات صوتية جديدة.

---

## English

**Quran Portal** is a responsive Arabic-first web application that brings Quran reading, recitations, tafsir, radio, Islamic library resources, lessons, adhkar, prayer times and useful tools together in one place.

### Main sections
- **Quran:** browse surahs and verses, navigate to a verse and use available reading preferences.
- **Recitations:** explore reciters and their available recordings.
- **Tafsir:** navigate Quranic verses and consult available tafsir sources.
- **Radio:** listen to Quran radio stations and manage stations and favorites.
- **Library & Lessons:** access Islamic learning resources, hadith books (PDF & chapters) and lessons.
- **Adhkar & Tools:** use remembrance sections, prayer-time information, Hijri calendar and other utilities.
- **PWA:** install the website on supported devices and benefit from selected cached resources.

### Tech stack
Next.js 15, React 19, TypeScript 5, JavaScript, CSS and Service Worker. The project is configured for static export and GitHub Pages hosting.

### Run locally

```bash
git clone https://github.com/salah-eddine-program/Quran-Portal-0.5.git
cd Quran-Portal-0.5
npm ci
npm run dev
```

Open `http://localhost:3000`.

### Build

```bash
npm run build
npm run check:export
```

Live website: https://salah-eddine-program.github.io/Quran-Portal-0.5/

Quran data, recitations, prayer times and other resources may be provided by third-party services. Please review their terms and licenses before reusing their content.
