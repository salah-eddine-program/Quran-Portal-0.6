<div dir="rtl" align="right">

# بوابة القرآن الكريم | Quran Portal

![Version](https://img.shields.io/badge/version-0.7.3-1f7a5c)
![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-149eca?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-Service%20Worker-5A0FC8)
![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub%20Pages-222222?logo=github)

بوابة إسلامية عربية متجاوبة (`RTL`) للقرآن الكريم والحديث النبوي والمحتوى اليومي، مصممة للعمل مباشرة في المتصفح دون الحاجة إلى خادم خلفي أو إنشاء حساب، مع حفظ الإعدادات والأحاديث المفضلة محلياً على جهاز المستخدم.

---

## المحتويات

- [الميزات الرئيسية](#الميزات-الرئيسية)
- [المكتبة وكتب الحديث](#المكتبة-وكتب-الحديث)
- [هيكلة المشروع](#هيكلة-المشروع)
- [التشغيل المحلي والبناء](#التشغيل-المحلي-والبناء)
- [النشر على GitHub Pages](#النشر-على-github-pages)
- [المساهمة والرخصة](#المساهمة-والرخصة)
- [English Summary](#english-summary)

---

## الميزات الرئيسية

- **المصحف والتلاوات**: قراءة وتصفح السور مع الاستماع للقراء ومزايا التحكم السلس في التشغيل.
- **إذاعة القرآن الكريم**: بث صوتي مباشر ضمن واجهة متجاوبة وخفيفة.
- **التفسير**: استعراض التفاسير ومقارنتها بوضوح وراحة للقراءة.
- **المكتبة الإسلامية**: تصفح كتب الحديث بأغلفتها، وعرض ملفات `PDF` المدمجة محلياً أو المرتبطة بـ Google Drive، بالإضافة إلى البحث في الأبواب والأحاديث النصية وحفظ المفضلة.
- **الأذكار والأسماء والدروس**: أقسام متكاملة للأذكار، وأسماء الله الحسنى، والدروس، والأدوات اليومية.
- **المظهر والوصولية**: دعم الوضع الفاتح والوضع المظلم عالي التباين، وتجربة قابلة للتثبيت كتطبيق ويب تقدمي (`PWA`).

---

## المكتبة وكتب الحديث

تضم المكتبة أمهات كتب الحديث والمختصرات، وتدعم:

1. عرض ملفات `PDF` المدمجة ضمن المشروع أو المرتبطة بمجلدات Google Drive.
2. التبديل بين الأجزاء والملفات للكتب متعددة الأجزاء، وفتح الملفات في نافذة مستقلة أو تنزيلها.
3. تصفح الأبواب والأحاديث النصية، والبحث بالكلمات أو الأرقام، وتعديل حجم الخط، وحفظ الأحاديث المفضلة محلياً.

---

## هيكلة المشروع

```text
Quran-Portal-0.7/
├── src/
│   ├── app/              # صفحات وتنسيقات Next.js App Router
│   └── features/         # وحدات الميزات (المصحف، التلاوات، الإذاعة، التفسير، المكتبة، الأذكار...)
├── public/               # الملفات العامة والأصول الموزعة (CSS, JS, PDF, Icons, Service Worker)
├── HTML-Portable/        # نسخة محمولة جاهزة للنشر الثابت
├── out/                  # مخرجات التصدير الثابت (Static Export)
└── scripts/              # سكربتات البناء والمزامنة والفحص
```

---

## التشغيل المحلي والبناء

تأكد من تثبيت **Node.js** ثم نفّذ الأوامر التالية من مجلد المشروع:

```bash
# تثبيت الاعتماديات
npm install

# بناء ومزامنة ملفات الميزات والأصول
npm run sync

# تشغيل بيئة التطوير
npm run dev
```

### أوامر إضافية مفيدة:

- `npm run build` — بناء المشروع وتصديره.
- `npm run typecheck` — فحص أنواع TypeScript.
- `npm run lint` — فحص جودة الكود عبر ESLint.
- `npm run check:sync` — التحقق من تطابق ملفات البناء والمزامنة.

---

## النشر على GitHub Pages

يحتوي المشروع على إعدادات النشر التلقائي عبر GitHub Actions في `.github/workflows/pages.yml`، كما يدعم النشر الثابت لمجلدي `out/` أو `HTML-Portable/` على أي استضافة ويب ثابتة.

> **ملاحظة:** يُفضّل تشغيل المشروع عبر خادم محلي (`http://localhost`) أو استضافة ويب بدلاً من فتحه مباشرة عبر `file://` لضمان عمل ملفات `PDF` والطلبات الداخلية بسلاسة.

---

## المساهمة والرخصة

نرحب بالمساهمات والتحسينات عبر فتح Issue أو إرسال Pull Request على المستودع. يُرجى الالتزام بأمانة النقل في النصوص الشرعية ومصادرها.

---

## English Summary

**Quran Portal** is a responsive Arabic (`RTL`) Islamic portal built with **Next.js 15**, **React 19**, and **TypeScript**. It features Mushaf browsing, reciters, live Quran radio, tafsir, a hadith library (with local and Google Drive PDFs plus searchable chapters/hadiths), adhkar, 99 Names of Allah, and PWA support—with no backend required and personal bookmarks stored locally on the user's device.

</div>
