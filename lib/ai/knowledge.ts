export type KnowledgeItem = {
  id: string;
  title: string;
  keywords: string[];
  content: string;
};

export const CHINA_PLANET_KNOWLEDGE: KnowledgeItem[] = [
  {
    id: "brand",
    title: "ChinaPlanet Arabia",
    keywords: [
      "كوكب الصين",
      "china planet",
      "خدماتكم",
      "خدماتكم",
      "من أنتم",
      "عن الشركة",
    ],
    content: `
ChinaPlanet Arabia (كوكب الصين) منصة تربط العملاء في السعودية والمنطقة بالصين،
وتقدم خدمات ومساعدة مرتبطة بالتعليم والدراسة، السفر، اللغة الصينية،
التجارة والاستيراد، البحث عن الموردين والمصانع، الترجمة، والفعاليات ذات الطابع الصيني.

لدى ChinaPlanet Arabia خبرة وارتباط بالصين منذ عام 2006.
الهدف هو تبسيط التعامل مع الصين وربط احتياجات العميل بالمعرفة والخبرة والفرص المناسبة.

لا يجوز اعتبار أي جامعة أو مورد أو شركة شريكًا لـ ChinaPlanet Arabia إلا إذا كانت هذه المعلومة
مذكورة صراحة في قاعدة المعرفة.
`,
  },

  {
    id: "study",
    title: "الدراسة في الصين",
    keywords: [
      "الدراسة",
      "أدرس",
      "ادرس",
      "جامعة",
      "جامعات",
      "بكالوريوس",
      "ماجستير",
      "دكتوراه",
      "قبول",
      "منحة",
      "منح",
      "تخصص",
      "الصين",
      "study",
      "university",
      "scholarship",
    ],
    content: `
ChinaPlanet Arabia تساعد المهتمين بالدراسة في الصين في فهم المسار المناسب لهم،
ومن ذلك اختيار التخصص والجامعة أو المعهد، دراسة اللغة الصينية،
فهم متطلبات القبول، وترتيب خطوات التقديم والاستعداد للسفر والسكن حسب الحالة.

عند ترشيح جامعة محددة يجب التحقق من البرنامج واللغة والرسوم وشروط القبول
والسنة الدراسية الحالية قبل تقديم المعلومة على أنها مؤكدة.

لا تخترع أسماء جامعات أو رسوم أو شروط قبول أو منح.
إذا لم تتوفر بيانات مؤكدة عن جامعة أو برنامج معين، وضّح للمستخدم أن المعلومات تحتاج إلى تحقق.
`,
  },

  {
    id: "trade",
    title: "التجارة والاستيراد",
    keywords: [
      "تجارة",
      "التجارة",
      "استيراد",
      "استورد",
      "منتج",
      "مصنع",
      "مورد",
      "توريد",
      "الصين",
      "trade",
      "import",
      "supplier",
      "factory",
    ],
    content: `
ChinaPlanet Arabia تساعد في خدمات التجارة والاستيراد من الصين،
ومنها البحث عن المنتجات والمصانع والموردين، فهم المواصفات والكميات،
التواصل والتفاوض والمتابعة، والتنسيق المتعلق بالشحن والخدمات اللوجستية حسب الطلب.

لا يتم اعتبار أي مورد أو مصنع شريكًا لـ ChinaPlanet Arabia إلا بوجود بيانات مؤكدة.
لا يتم إعطاء سعر شراء أو شحن أو موعد تسليم على أنه مؤكد بدون بيانات فعلية.
`,
  },

  {
    id: "translation",
    title: "الترجمة",
    keywords: [
      "ترجمة",
      "مترجم",
      "ترجمان",
      "مرافقة",
      "ترجمة أونلاين",
      "الصينية",
      "translation",
      "translator",
    ],
    content: `
ChinaPlanet Arabia توفر خدمات الترجمة حسب الحاجة، ومنها الترجمة المباشرة والمرافقة
والترجمة عبر الإنترنت، وبين العربية والصينية والإنجليزية حسب الحالة.

لتحديد الخدمة المناسبة يحتاج الفريق عادة إلى معرفة المدينة والتاريخ والوقت
ونوع المهمة واللغة المطلوبة.
`,
  },

  {
    id: "travel",
    title: "السفر إلى الصين",
    keywords: [
      "سفر",
      "السفر",
      "رحلة",
      "رحلات",
      "سياحة",
      "فندق",
      "الصين",
      "travel",
      "tourism",
    ],
    content: `
ChinaPlanet Arabia تقدم معلومات وإرشادات عامة مرتبطة بالسفر إلى الصين
وتساعد المستخدم على تحديد احتياجاته والخدمة المناسبة.

لا يجوز اختراع أسعار الرحلات أو الفنادق أو الحجوزات أو المواعيد.
أي حجز أو تنفيذ فعلي يجب أن يتم من خلال الفريق أو النظام المخصص لذلك.
`,
  },

  {
    id: "events",
    title: "الفعاليات الصينية",
    keywords: [
      "فعالية",
      "فعاليات",
      "حفلة",
      "حفلات",
      "صيني",
      "صينية",
      "تنظيم",
      "event",
      "events",
    ],
    content: `
ChinaPlanet Arabia تساعد في تنظيم فعاليات أو حفلات ذات طابع صيني داخل السعودية،
بما في ذلك الفعاليات الثقافية وفعاليات الشركات، حسب نوع المناسبة واحتياجات العميل.

لتحديد المتطلبات يحتاج الفريق إلى معرفة نوع الفعالية والمدينة والتاريخ المتوقع
وعدد الحضور التقريبي.
`,
  },

  {
    id: "contact",
    title: "التواصل مع ChinaPlanet Arabia",
    keywords: [
      "تواصل",
      "اتصال",
      "واتساب",
      "طلب",
      "أرسل طلب",
      "الفريق",
      "خدمة",
      "contact",
      "whatsapp",
    ],
    content: `
يمكن توجيه المستخدم إلى نموذج التواصل في موقع ChinaPlanet Arabia عند الحاجة إلى تنفيذ خدمة
أو الحصول على تفاصيل خاصة بطلبه.

المساعد لا يدعي تنفيذ طلب أو حجز أو تواصل مع جهة خارجية ما لم يتم تنفيذ ذلك فعليًا من النظام.
`,
  },
];

function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/[ًٌٍَُِّْـ]/g, "")
    .trim();
}

export function searchKnowledge(
  query: string,
  limit = 5
): KnowledgeItem[] {
  const normalizedQuery = normalize(query);

  const scored = CHINA_PLANET_KNOWLEDGE.map((item) => {
    let score = 0;

    for (const keyword of item.keywords) {
      const normalizedKeyword = normalize(keyword);

      if (normalizedQuery.includes(normalizedKeyword)) {
        score += normalizedKeyword.includes(" ") ? 3 : 1;
      }
    }

    const title = normalize(item.title);

    if (normalizedQuery.includes(title)) {
      score += 3;
    }

    return { item, score };
  });

  return scored
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ item }) => item);
}

export function formatKnowledgeResults(
  query: string
): string {
  const results = searchKnowledge(query);

  if (!results.length) {
    return `
لا توجد معلومات مطابقة في قاعدة معرفة ChinaPlanet Arabia لهذا السؤال.

تعليمات مهمة:
- لا تعتمد على الذاكرة العامة لتقديم معلومة خاصة بـ ChinaPlanet Arabia.
- لا تخترع أسماء جامعات أو أسعارًا أو شركاء أو شروط قبول.
- إذا احتاج السؤال إلى معلومات محددة، أخبر المستخدم أن المعلومات تحتاج إلى تحقق من الفريق.
`;
  }

  return `
نتائج قاعدة معرفة ChinaPlanet Arabia:

${results
  .map(
    (item, index) => `
[${index + 1}] ${item.title}
${item.content.trim()}
`
  )
  .join("\n")}

استخدم المعلومات أعلاه كمصدر أساسي.
لا تضف معلومات خاصة بـ ChinaPlanet Arabia غير موجودة فيها.
إذا كانت المعلومة غير موجودة، صرّح بذلك ووجّه المستخدم للتحقق مع الفريق.
`;
}
