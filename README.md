# RAZHRAN.CV — V1.0.0

موقع رائد الزهراني الشخصي. واجهة بروفايل للجوال وبورتفوليو للكمبيوتر والآيباد، بالعربية والإنجليزية. موقع ثابت بلا باك إند أو خطوة بناء.

## التشغيل والنشر
- افتح `index.html` أو شغّل `python -m http.server 8000` من هذا المجلد ثم افتح `http://localhost:8000`.
- للنشر ارفع **محتويات هذا المجلد** إلى جذر الاستضافة الثابتة (GitHub Pages أو Cloudflare Pages مثلًا). لا ترفع ملف المعاينة المستقل بدل ملفات الموقع.
- اربط الدومين `razhran.cv` من إعدادات الاستضافة بعد النشر، وفعّل HTTPS.

## هيكلة المشروع

```text
index.html             HTML structure and routing anchors
data/
  projects.js          بيانات المشاريع
  designs.js           بيانات التصاميم والصور والتصنيفات
  certificates.js      السيرة المهنية والشهادات
styles/
  base.css             Layout, themes, navigation, responsive home
  projects.css         Project cards and mobile carousel
  gallery.css          Masonry, filters and image viewer
  credentials.css      Professional profile and credentials
  calendar.css         Featured academic calendar collection
scripts/
  projects.js          Project rendering
  gallery.js           Gallery, filtering, gestures and viewer
  credentials.js       CV and certificate rendering
  app.js               Preferences, language, contact, routing
assets/
  brand/               Signature logo
  projects/            Project covers
  designs/
    thumbnails/        Lightweight WebP previews
    originals/         Optimized high-resolution WebP viewing copies
docs/
  CONTENT.md            Content editing guide
  CHANGELOG.md          Release notes
```

## ملاحظات قبل النشر
- بيانات المشاريع وأغلفتها الحالية أولية؛ استبدلها من `data/projects.js` عند اعتماد النصوص والأغلفة. معرض التصاميم يحتوي أعمالك الحقيقية.
- خط ثمانية يستخدم النسخة المثبتة محليًا إن وجدت؛ يوجد خط بديل تلقائي، ولا توجد ملفات خطوط مرفقة.
- رقم الهاتف والبريد في الموقع قابلان للاطلاع من المصدر. إخفاء الرقم في الشخصي ليس حماية أمنية. لا توجد وثائق شهادات أصلية مرفقة.
- الثيم واللغة محفوظان في `localStorage` على نفس أصل الموقع. التحكم بالثيم للجوال فقط، والتفضيل المحفوظ يطبّق على كل المقاسات.
- روابط الأقسام داخل الموقع تعتمد على hash مثل `#designs`، فلا تحتاج قواعد إعادة توجيه خاصة بالخادم.
