import type { Language } from "./i18n";

export type ServiceSlug = "business" | "travel" | "study" | "trade";

export type Article = {
  slug: string;
  title: Record<Language, string>;
  excerpt: Record<Language, string>;
  image: string;
};

export type ServiceContent = {
  slug: ServiceSlug;
  title: Record<Language, string>;
  description: Record<Language, string>;
  heroImage: string;
  articles: Article[];
  options: Record<Language, { title: string; description: string }[]>;
};

export const servicesContent: ServiceContent[] = [
  {
    slug: "business",
    title: {
      ar: "حلول الأعمال",
      en: "Business Solutions",
      zh: "商业解决方案",
    },
    description: {
      ar: "استشارات السوق، الوفود، المعارض والترجمة.",
      en: "Market consulting, delegations, exhibitions and translation.",
      zh: "市场咨询、商务考察、展会与翻译。",
    },
    heroImage: "/cities/photos/shenzhen.jpg",
    options: {
      "ar": [
        {
          "title": "استشارات الأعمال",
          "description": "تحديد احتياجك وفهم خيارات السوق والشركاء المحتملين."
        },
        {
          "title": "الوفود والمعارض",
          "description": "إعداد خطة الزيارات والاجتماعات وتنظيم التواصل مع الأطراف المعنية."
        },
        {
          "title": "الترجمة والتواصل",
          "description": "المساعدة في التواصل بالعربية والصينية والإنجليزية وتحديد نوع الترجمة المطلوبة."
        }
      ],
      "en": [
        {
          "title": "Business consulting",
          "description": "Define your needs and understand market options and potential partners."
        },
        {
          "title": "Delegations and fairs",
          "description": "Plan visits and meetings and coordinate communication with relevant parties."
        },
        {
          "title": "Translation and communication",
          "description": "Get help communicating in Arabic, Chinese and English and defining the type of translation needed."
        }
      ],
      "zh": [
        {
          "title": "商务咨询",
          "description": "明确您的需求，了解市场选择和潜在合作伙伴。"
        },
        {
          "title": "考察团与展会",
          "description": "规划访问及会议，并协调与相关方的沟通。"
        },
        {
          "title": "翻译与沟通",
          "description": "协助阿拉伯语、中文和英语沟通，明确所需翻译类型。"
        }
      ]
    },
    articles: [
      {
        slug: "market-entry",
        title: {
          ar: "كيف تبدأ دخول السوق الصيني؟",
          en: "How to Enter the Chinese Market",
          zh: "如何进入中国市场？",
        },
        excerpt: {
          ar: "أهم الخطوات التي تحتاج إلى معرفتها قبل بدء نشاطك التجاري في الصين.",
          en: "The key steps to understand before starting your business journey in China.",
          zh: "开始中国商业之旅前需要了解的关键步骤。",
        },
        image: "/cities/photos/shanghai-2.jpg",
      },
      {
        slug: "chinese-partners",
        title: {
          ar: "كيف تختار شريكًا تجاريًا في الصين؟",
          en: "How to Choose a Chinese Business Partner",
          zh: "如何选择中国商业伙伴？",
        },
        excerpt: {
          ar: "نقاط مهمة تساعدك على تقييم الشريك المناسب وبناء علاقة طويلة الأمد.",
          en: "Important points for evaluating the right partner and building a long-term relationship.",
          zh: "帮助您评估合适伙伴并建立长期合作关系。",
        },
        image: "/cities/photos/guangzhou-2.jpg",
      },
    ],
  },

  {
    slug: "travel",
    title: {
      ar: "السفر والسياحة",
      en: "Travel & Tourism",
      zh: "旅游与旅行",
    },
    description: {
      ar: "تخطيط الرحلات، اختيار المدن والإرشادات قبل السفر.",
      en: "Travel planning, city selection and pre-travel guidance.",
      zh: "行程规划、城市选择与出行前指导。",
    },
    heroImage: "/cities/photos/chengdu-2.jpg",
    options: {
      "ar": [
        {
          "title": "رحلات فردية وعائلية",
          "description": "خطة مدن ومعالم مناسبة لعدد المسافرين ومدة الرحلة وميزانيتك."
        },
        {
          "title": "رحلات الأعمال والمجموعات",
          "description": "ترتيب مسار مقترح للزيارات والمعارض والوقت المتاح."
        },
        {
          "title": "إرشادات قبل السفر",
          "description": "معلومات عن التنقل والحجوزات والوثائق المطلوبة، وفق ظروف رحلتك."
        }
      ],
      "en": [
        {
          "title": "Individual and family trips",
          "description": "A city and sightseeing itinerary based on group size, travel duration and budget."
        },
        {
          "title": "Business and group trips",
          "description": "An outline for visits, exhibitions and the time you have available."
        },
        {
          "title": "Pre-travel guidance",
          "description": "Information on transport, reservations and required documents for your circumstances."
        }
      ],
      "zh": [
        {
          "title": "个人与家庭旅行",
          "description": "根据人数、行程天数及预算规划城市与景点。"
        },
        {
          "title": "商务与团体旅行",
          "description": "根据可用时间规划访问和展会行程。"
        },
        {
          "title": "出行前指导",
          "description": "结合您的情况提供交通、预订及所需文件的信息。"
        }
      ]
    },
    articles: [
      {
        slug: "beijing",
        title: {
          ar: "دليل المسافر إلى بكين",
          en: "A Traveler's Guide to Beijing",
          zh: "北京旅行指南",
        },
        excerpt: {
          ar: "أهم ما تحتاج معرفته قبل زيارة العاصمة الصينية.",
          en: "What you should know before visiting China's capital.",
          zh: "前往中国首都前需要了解的重要信息。",
        },
        image: "/cities/photos/beijing.jpg",
      },
      {
        slug: "shanghai",
        title: {
          ar: "دليل المسافر إلى شنغهاي",
          en: "A Traveler's Guide to Shanghai",
          zh: "上海旅行指南",
        },
        excerpt: {
          ar: "مدينة تجمع بين الأعمال والتسوق والثقافة والحياة العصرية.",
          en: "A city where business, shopping, culture, and modern life meet.",
          zh: "融合商务、购物、文化与现代生活的国际都市。",
        },
        image: "/cities/photos/shanghai.jpg",
      },
    ],
  },

  {
    slug: "study",
    title: {
      ar: "الدراسة واللغة",
      en: "Study & Chinese Language",
      zh: "留学与中文",
    },
    description: {
      ar: "الجامعات، المنح وتعلم اللغة الصينية.",
      en: "Universities, scholarships and Chinese language learning.",
      zh: "院校、奖学金与中文学习。",
    },
    heroImage: "/cities/photos/beijing-2.jpg",
    options: {
      "ar": [
        {
          "title": "اختيار الجامعة والتخصص",
          "description": "مقارنة البرامج والمدن ومتطلبات القبول وفق هدفك الدراسي."
        },
        {
          "title": "ملفات التقديم والمنح",
          "description": "مراجعة المتطلبات والوثائق وخيارات المنح، دون ضمان القبول."
        },
        {
          "title": "تعلم الصينية وHSK",
          "description": "تحديد المستوى والهدف واختيار مسار تعلم يناسبك."
        }
      ],
      "en": [
        {
          "title": "University and program selection",
          "description": "Compare programs, cities and admission requirements based on your goals."
        },
        {
          "title": "Applications and scholarships",
          "description": "Review requirements, documents and funding options, without guaranteeing admission."
        },
        {
          "title": "Chinese language and HSK",
          "description": "Define your level and goals and choose a suitable learning path."
        }
      ],
      "zh": [
        {
          "title": "院校与专业选择",
          "description": "根据学习目标比较课程、城市及录取要求。"
        },
        {
          "title": "申请与奖学金",
          "description": "核对要求、申请材料及奖学金选择，不保证录取。"
        },
        {
          "title": "中文与HSK",
          "description": "确定当前水平与学习目标，选择适合的学习路径。"
        }
      ]
    },
    articles: [
      {
        slug: "universities",
        title: {
          ar: "كيف تختار الجامعة المناسبة في الصين؟",
          en: "How to Choose a University in China",
          zh: "如何选择适合的中国大学？",
        },
        excerpt: {
          ar: "أهم المعايير التي يجب التفكير فيها قبل اختيار الجامعة.",
          en: "The most important factors to consider before choosing a university.",
          zh: "选择大学前需要考虑的重要因素。",
        },
        image: "/cities/photos/tianjin.jpg",
      },
      {
        slug: "chinese-language",
        title: {
          ar: "تعلم اللغة الصينية في الصين",
          en: "Learning Chinese in China",
          zh: "在中国学习中文",
        },
        excerpt: {
          ar: "لماذا يمكن أن تكون دراسة اللغة داخل الصين تجربة مختلفة؟",
          en: "Why studying Chinese in China can offer a different learning experience.",
          zh: "为什么在中国学习中文可能带来不同的学习体验？",
        },
        image: "/cities/photos/nanjing.jpg",
      },
    ],
  },

  {
    slug: "trade",
    title: {
      ar: "التجارة والتوريد",
      en: "Trade & Sourcing",
      zh: "贸易与采购",
    },
    description: {
      ar: "الموردون، المصانع، متابعة الجودة والشحن.",
      en: "Suppliers, factories, quality follow-up and shipping.",
      zh: "供应商、工厂、质量跟进与运输。",
    },
    heroImage: "/cities/photos/guangzhou.jpg",
    options: {
      "ar": [
        {
          "title": "البحث عن الموردين والمصانع",
          "description": "تحديد المنتج والمواصفات والكمية لمقارنة الخيارات والموردين."
        },
        {
          "title": "مراجعة العينات والجودة",
          "description": "تنسيق المتابعة والتحقق من المعلومات وتحديد احتياج الفحص المستقل."
        },
        {
          "title": "الشحن والاستيراد",
          "description": "مقارنة خيارات الشحن والتنسيق مع الجهات المختصة بحسب الطلب."
        }
      ],
      "en": [
        {
          "title": "Supplier and factory research",
          "description": "Specify products, requirements and quantities to compare supplier options."
        },
        {
          "title": "Samples and quality checks",
          "description": "Coordinate follow-up, verify information and determine independent inspection needs."
        },
        {
          "title": "Shipping and importing",
          "description": "Compare shipping options and coordinate with specialist providers based on the request."
        }
      ],
      "zh": [
        {
          "title": "供应商与工厂调研",
          "description": "明确产品、规格与数量，比较供应商选择。"
        },
        {
          "title": "样品与质量核查",
          "description": "协调跟进、核实信息，并明确独立检验需求。"
        },
        {
          "title": "运输与进口",
          "description": "根据需求比较运输方案并协调专业服务机构。"
        }
      ]
    },
    articles: [
      {
        slug: "factories",
        title: {
          ar: "كيف تجد المصنع المناسب في الصين؟",
          en: "How to Find the Right Factory in China",
          zh: "如何找到合适的中国工厂？",
        },
        excerpt: {
          ar: "خطوات عملية تساعدك على البحث والمقارنة قبل اختيار المصنع.",
          en: "Practical steps for researching and comparing factories before making a choice.",
          zh: "选择工厂前进行搜索和比较的实用步骤。",
        },
        image: "/cities/photos/yiwu.jpg",
      },
      {
        slug: "suppliers",
        title: {
          ar: "كيف تتحقق من المورد الصيني؟",
          en: "How to Verify a Chinese Supplier",
          zh: "如何核实中国供应商？",
        },
        excerpt: {
          ar: "أهم النقاط التي يجب التحقق منها قبل بدء التعاون.",
          en: "Key points to verify before starting a supplier relationship.",
          zh: "开始供应商合作前需要核实的重要事项。",
        },
        image: "/cities/photos/shenzhen-2.jpg",
      },
    ],
  },
];

export function getService(slug: string) {
  return servicesContent.find((service) => service.slug === slug);
}

export function getArticle(serviceSlug: string, articleSlug: string) {
  return getService(serviceSlug)?.articles.find(
    (article) => article.slug === articleSlug,
  );
}
