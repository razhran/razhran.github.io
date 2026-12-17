/* Public archive: 9000+ reserved for examples. ISO dates control UI visibility only. */
const ARCHIVE_ENDPOINT = 'https://razhran-control.rudyzhrani.workers.dev/api/v1/status';
const ARCHIVE_CONTENT = [
 {code:'9001',type:'file',title:{ar:'دفتر أفكار المصمم',en:'Designer’s idea notebook'},description:{ar:'ملف نصي بسيط لتدوين فكرة المشروع والجمهور والهدف.',en:'A simple text worksheet for your project idea, audience and goal.'},file:{name:'design-notes.txt',format:'TXT',url:'assets/archive/sample.txt'},buttons:[{ar:'تحميل الدفتر',en:'Download notebook',url:'assets/archive/sample.txt',download:true}]},
 {code:'9002',type:'article',title:{ar:'كيف تبدأ فكرة منصة طلابية؟',en:'How does a student platform begin?'},description:{ar:'من الفكرة الأولى إلى تجربة قابلة للاستخدام.',en:'From the first idea to a usable experience.'},blocks:[{text:{ar:'أول خطوة هي تحديد المشكلة التي تستحق الحل، ثم رسم تصور بسيط للواجهة قبل بناء أي ميزة.',en:'Start with a problem worth solving, then sketch the interface before building features.'}},{image:'assets/designs/thumbnails/portal-prototype-1.webp',caption:{ar:'تصور مبكر لمنصة مدخل',en:'An early Portal concept'}},{heading:{ar:'التفاصيل تصنع الفرق',en:'Details make the difference'}},{text:{ar:'اختبر ترتيب المعلومات مع المستخدمين، وراجع النتيجة في كل مرحلة. الهدف أن يصل الطالب إلى ما يحتاجه بأقل خطوات.',en:'Test the information hierarchy with users and refine each iteration. The goal is fewer steps to useful information.'}},{image:'assets/designs/thumbnails/portal-platform-1.webp',caption:{ar:'من أعمال الهوية والواجهات',en:'From the interface and identity collection'}}],buttons:[{ar:'زيارة مدخل',en:'Visit Portal',url:'https://juportal.online'}]},
 {code:'9003',type:'application',title:{ar:'دراهم',en:'Darahim'},description:{ar:'مدير مصروفات شخصي بسيط يساعدك على ترتيب دخلك ومصروفاتك.',en:'A simple personal finance manager for organizing income and expenses.'},icon:'assets/archive/darahim-demo.svg',version:'Beta 3.6',category:{ar:'إدارة مالية',en:'Personal finance'},features:{ar:['محافظ متعددة','تقارير المصروفات','حفظ البيانات محليًا'],en:['Multiple wallets','Expense reports','Local storage']},buttons:[{ar:'المستودع',en:'Repository',url:'https://github.com/razhran/Darahim'}]},
 {code:'9004',type:'links',title:{ar:'روابط للمصممين',en:'Design resources'},description:{ar:'ثلاثة مصادر مفيدة للإلهام والأيقونات والخطوط.',en:'Three useful sources for inspiration, icons and typography.'},buttons:[{ar:'Flaticon',en:'Flaticon',url:'https://www.flaticon.com/'},{ar:'Google Fonts',en:'Google Fonts',url:'https://fonts.google.com/'},{ar:'Behance',en:'Behance',url:'https://www.behance.net/'}]},
 {code:'9005',type:'gallery',title:{ar:'توزيع الأسابيع — مختارات',en:'Academic calendars — selection'},description:{ar:'ثلاثة أغلفة من أعمالي الطلابية، اضغط على أي صورة للعرض الموسّع.',en:'Three covers from my student work. Tap an image to inspect it.'},images:['assets/designs/originals/cal461.webp','assets/designs/originals/cal471.webp','assets/designs/originals/cal481.webp']},
 {code:'9006',type:'page',title:{ar:'تجربة مستقلة',en:'A separate experience'},description:{ar:'صفحة صغيرة مستقلة عن واجهة الأرشيف.',en:'A small experience outside the archive layout.'},buttons:[{ar:'فتح التجربة',en:'Open experience',url:'assets/archive/sample-page.html'}]},
 {code:'9007',type:'video',title:{ar:'تجربة حركية',en:'Motion study'},description:{ar:'مقطع قصير تجريبي لانتقال لوني.',en:'A short experimental color transition.'},video:'assets/archive/motion-demo.mp4',cover:'assets/archive/motion-poster.webp'},
 {code:'9008',type:'collection',title:{ar:'حزمة البداية',en:'Starter kit'},description:{ar:'ملفات وروابط لتجهيز فكرة تصميم جديدة.',en:'Files and links to prepare a new design idea.'},resources:[{title:{ar:'دفتر الأفكار',en:'Idea notebook'},meta:'TXT',url:'assets/archive/sample.txt',download:true},{title:{ar:'خطوط مجانية',en:'Free fonts'},meta:'WEB',url:'https://fonts.google.com/'},{title:{ar:'تجربة الصفحة',en:'Page demo'},meta:'HTML',url:'assets/archive/sample-page.html'}]},
 {code:'9009',type:'tool',title:{ar:'مختبر الألوان',en:'Color lab'},description:{ar:'اختر لونًا وعاين درجته وانسخ رمز HEX.',en:'Pick a color, preview it and copy its HEX value.'},tool:'color'},
 
{
  code: '8001',
  type: 'application',
  title: {
    ar: 'تَمّ | TAMM',
    en: 'TAMM | Browser Extension'
  },
  description: {
    ar: 'إضافة متصفح ذكية لتعبئة بياناتك الشخصية والتعليمية في النماذج محليًا، الهدف منها تقليص الوقت المطلوب في تعبئة نماذج التوظيف.',
    en: 'A smart browser extension for locally autofilling personal and educational form fields, with review before filling.'
  },
  version: '1.5',
  category: {
    ar: 'إضافة متصفح · Chrome وEdge',
    en: 'Browser Extension · Chrome & Edge'
  },
  features: {
    ar: [
      'تدعم الإضافة Microsoft Edge وGoogle Chrome.',
      'حمّل ملف ZIP من زر التحميل أدناه.',
      'فك ضغط الملف واحتفظ بالمجلد في مكان ثابت على جهازك.',
      'افتح صفحة الإضافات: edge://extensions أو chrome://extensions.',
      'فعّل وضع المطوّر (Developer mode).',
      'اضغط Load unpacked.',
      'اختر مجلد TAMM',
      'ثبّت الإضافة في شريط المتصفح، ثم افتحها وأدخل بياناتك.',
      'بعد الانتهاء من تعبئة بياناتك, سو تصدير نسخة احتياطية.',
      'ابدأ باستخدام الفحص والمراجعة قبل تعبئة النماذج.'
    ],
    en: [
      'Supports Microsoft Edge and Google Chrome.',
      'Download the ZIP file below.',
      'Extract it and keep the folder in a permanent location.',
      'Open edge://extensions or chrome://extensions.',
      'Enable Developer mode.',
      'Click Load unpacked.',
      'Select the extracted TAMM folder containing manifest.json.',
      'Pin the extension and enter your personal details.',
      'Start scanning and reviewing fields before autofilling.'
    ]
  },
  blocks: [
    {
      heading: {
        ar: 'ملاحظة مهمة',
        en: 'Important note'
      },
      text: {
        ar: 'لازم تفك الضغط عن الملف بعد تحميله. تعديل اسم المجلد قد يؤثر على الاداة',
        en: 'Do not select the ZIP file directly. Extract it first and select the folder containing manifest.json.'
      }
    }
  ],
  buttons: [
    {
      ar: 'تحميل TAMM (ZIP)',
      en: 'Download TAMM (ZIP)',
      url: 'data/files/TAMM.zip',
      download: true
    },
    {
      ar: 'صفحة المشروع على GitHub',
      en: 'View project on GitHub',
      url: 'https://github.com/razhran/TAMM'
    }
  ]
},

];
