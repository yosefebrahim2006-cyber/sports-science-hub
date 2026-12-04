/* =====================================================================
   ملف البيانات: هنا بتضيف الأبحاث.
   لإضافة بحث جديد: انسخ أي بحث من الأسفل (من { لحد }, ) والصقه في آخر القائمة وعدّل عليه.

   الحقول:
   id        رقم/اسم فريد بالإنجليزي بدون مسافات (بيظهر في رابط الصفحة)
   category  واحد من: biomechanics | physiology | strength | nutrition | injuries
   title     عنوان البحث (عربي)         titleEn  العنوان الأصلي بالإنجليزي
   authors   قائمة المؤلفين             year     سنة النشر (رقم)
   keywords  كلمات مفتاحية للبحث
   summary   ملخص عربي مبسط             findings أهم النتائج (قائمة)
   application التطبيق العملي للمدرب
   source    رابط المصدر أو DOI (مثال: "10.xxxx/xxxx" أو "https://...")
   sample    true للبيانات التجريبية فقط. احذفه من الأبحاث الحقيقية.

   مهم: انقل بيانات البحث من المصدر الأصلي بنفسك وراجعها. لا تكتب أرقام أو نتائج من الذاكرة.
   ===================================================================== */

window.CATEGORIES = {
  biomechanics: { ar: "الميكانيكا الحيوية", en: "Biomechanics",          color: "#2F7DA6" },
  physiology:   { ar: "فسيولوجيا الجهد",     en: "Exercise Physiology",   color: "#C2504A" },
  strength:     { ar: "القوة والإعداد البدني", en: "Strength & Conditioning", color: "#5C8B34" },
  nutrition:    { ar: "التغذية الرياضية",     en: "Sports Nutrition",      color: "#B98414" },
  injuries:     { ar: "الإصابات الرياضية",    en: "Sports Injuries",       color: "#7C5CAA" }
};

window.PAPERS = [
  {
    id: "sample-1",
    sample: true,
    category: "biomechanics",
    title: "[بيانات تجريبية] عنوان بحث تجريبي في الميكانيكا الحيوية",
    titleEn: "Sample Title: A Placeholder Biomechanics Study",
    authors: ["اسم باحث تجريبي ١", "اسم باحث تجريبي ٢"],
    year: 2024,
    keywords: ["ميكانيكا حيوية", "biomechanics", "تجريبي"],
    summary: "هذا نص تجريبي يوضح مكان الملخص العربي المبسط للبحث. استبدله بملخص حقيقي كتبته بعد قراءة البحث الأصلي.",
    findings: ["نتيجة تجريبية أولى (استبدلها بنتيجة حقيقية).", "نتيجة تجريبية ثانية."],
    application: "هنا تكتب كيف يستفيد المدرب عمليًا من نتائج البحث في التمرين أو التقييم.",
    source: ""
  },
  {
    id: "sample-2",
    sample: true,
    category: "physiology",
    title: "[بيانات تجريبية] عنوان بحث تجريبي في فسيولوجيا الجهد",
    titleEn: "Sample Title: A Placeholder Exercise Physiology Study",
    authors: ["اسم باحث تجريبي ٣"],
    year: 2023,
    keywords: ["فسيولوجيا", "تحمل", "endurance", "تجريبي"],
    summary: "نص تجريبي لمكان الملخص. الغرض منه اختبار شكل الصفحة والبحث والتصفية فقط.",
    findings: ["نتيجة تجريبية.", "نتيجة تجريبية أخرى."],
    application: "مكان التطبيق العملي للمدرب (نص تجريبي).",
    source: ""
  },
  {
    id: "sample-3",
    sample: true,
    category: "strength",
    title: "[بيانات تجريبية] عنوان بحث تجريبي في القوة والإعداد البدني",
    titleEn: "Sample Title: A Placeholder Strength & Conditioning Study",
    authors: ["اسم باحث تجريبي ٤", "اسم باحث تجريبي ٥", "اسم باحث تجريبي ٦"],
    year: 2024,
    keywords: ["قوة", "أحمال", "strength", "load", "تجريبي"],
    summary: "نص تجريبي لمكان الملخص. استبدله بملخص حقيقي.",
    findings: ["نتيجة تجريبية."],
    application: "مكان التطبيق العملي (نص تجريبي).",
    source: ""
  },
  {
    id: "sample-4",
    sample: true,
    category: "nutrition",
    title: "[بيانات تجريبية] عنوان بحث تجريبي في التغذية الرياضية",
    titleEn: "Sample Title: A Placeholder Sports Nutrition Study",
    authors: ["اسم باحث تجريبي ٧"],
    year: 2022,
    keywords: ["تغذية", "nutrition", "تجريبي"],
    summary: "نص تجريبي لمكان الملخص.",
    findings: ["نتيجة تجريبية أولى.", "نتيجة تجريبية ثانية.", "نتيجة تجريبية ثالثة."],
    application: "مكان التطبيق العملي (نص تجريبي).",
    source: ""
  },
  {
    id: "sample-5",
    sample: true,
    category: "injuries",
    title: "[بيانات تجريبية] عنوان بحث تجريبي في الإصابات الرياضية",
    titleEn: "Sample Title: A Placeholder Sports Injuries Study",
    authors: ["اسم باحث تجريبي ٨", "اسم باحث تجريبي ٩"],
    year: 2021,
    keywords: ["إصابات", "وقاية", "injury", "prevention", "تجريبي"],
    summary: "نص تجريبي لمكان الملخص.",
    findings: ["نتيجة تجريبية."],
    application: "مكان التطبيق العملي (نص تجريبي).",
    source: ""
  }
];
