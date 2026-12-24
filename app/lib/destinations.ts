import type { Language } from "./i18n";
import credits from "./destination-photos.json";

export type DestinationCategory = "tourism" | "study" | "trade";
export const categoryLabels: Record<DestinationCategory, Record<Language, string>> = {
  tourism: { ar: "السياحة", en: "Tourism", zh: "旅游" },
  study: { ar: "الدراسة", en: "Study", zh: "留学" },
  trade: { ar: "التجارة والأعمال", en: "Trade & business", zh: "贸易与商务" },
};
export type PhotoCredit = { title: string; source: string; license: string; licenseUrl: string; author: string };
export const destinationCredits = credits as Record<string, PhotoCredit>;


export type Destination = {
  slug: string;
  title: {
    ar: string;
    en: string;
    zh: string;
  };
  subtitle: {
    ar: string;
    en: string;
    zh: string;
  };
  description: {
    ar: string;
    en: string;
    zh: string;
  };
  details: {
    ar: string[];
    en: string[];
    zh: string[];
  };
  image: string;
  categories: DestinationCategory[];
};

export const destinations: Destination[] = [
  {
    slug: "beijing",
    title: { ar: "بكين", en: "Beijing", zh: "北京" },
    subtitle: {
      ar: "قلب الصين السياسي والثقافي",
      en: "The political and cultural heart of China",
      zh: "中国的政治与文化中心",
    },
    description: {
      ar: "اكتشف بكين، المدينة التي تجمع بين التاريخ الإمبراطوري والحياة العصرية.",
      en: "Discover Beijing, a city where imperial history meets modern Chinese life.",
      zh: "探索北京，一座将悠久历史与现代生活完美融合的城市。",
    },
    details: {
      ar: ["سور الصين العظيم", "المدينة المحرمة", "القصر الصيفي", "الأسواق والأحياء التاريخية"],
      en: ["Great Wall of China", "Forbidden City", "Summer Palace", "Historic markets and neighborhoods"],
      zh: ["长城", "故宫", "颐和园", "历史街区与传统市场"],
    },
    image: "/cities/photos/beijing.jpg",
    categories: ["tourism", "study", "trade"],
  },
  {
    slug: "shanghai",
    title: { ar: "شنغهاي", en: "Shanghai", zh: "上海" },
    subtitle: {
      ar: "المدينة التي تلتقي فيها الحداثة بالتاريخ",
      en: "Where modernity meets history",
      zh: "现代与历史交汇的城市",
    },
    description: {
      ar: "شنغهاي وجهة مثالية للأعمال والسياحة، وتتميز بأفقها العصري وواجهتها البحرية.",
      en: "Shanghai is an ideal destination for business and tourism, known for its modern skyline and waterfront.",
      zh: "上海是商务与旅游的理想目的地，以现代天际线和滨水景观闻名。",
    },
    details: {
      ar: ["واجهة البوند", "برج شنغهاي", "حديقة يو", "الأسواق والمناطق التجارية"],
      en: ["The Bund", "Shanghai Tower", "Yu Garden", "Markets and business districts"],
      zh: ["外滩", "上海中心大厦", "豫园", "市场与商业区"],
    },
    image: "/cities/photos/shanghai.jpg",
    categories: ["tourism", "study", "trade"],
  },
  {
    slug: "guangzhou",
    title: { ar: "قوانغتشو", en: "Guangzhou", zh: "广州" },
    subtitle: {
      ar: "بوابة التجارة والأعمال",
      en: "A gateway to trade and business",
      zh: "贸易与商业的重要门户",
    },
    description: {
      ar: "وجهة رئيسية للتجارة والاستيراد والتوريد، وتتمتع بتاريخ وثقافة جنوب الصين.",
      en: "A major destination for trade, sourcing, and business with a rich southern Chinese heritage.",
      zh: "中国南方重要的贸易、采购与商业中心，拥有深厚的文化底蕴。",
    },
    details: {
      ar: ["معرض كانتون", "أسواق الجملة", "برج كانتون", "نهر اللؤلؤ"],
      en: ["Canton Fair", "Wholesale markets", "Canton Tower", "Pearl River"],
      zh: ["广交会", "批发市场", "广州塔", "珠江"],
    },
    image: "/cities/photos/guangzhou.jpg",
    categories: ["tourism", "study", "trade"],
  },
  {
    slug: "shenzhen",
    title: { ar: "شينزن", en: "Shenzhen", zh: "深圳" },
    subtitle: {
      ar: "عاصمة الابتكار والتقنية",
      en: "China's innovation powerhouse",
      zh: "中国创新科技之都",
    },
    description: {
      ar: "مدينة عالمية للتقنية والتصنيع وريادة الأعمال، ومركز مهم لسلاسل التوريد.",
      en: "A global center for technology, manufacturing, entrepreneurship, and supply chains.",
      zh: "全球重要的科技、制造、创业与供应链中心。",
    },
    details: {
      ar: ["مراكز التقنية", "أسواق الإلكترونيات", "التصنيع", "المناطق التجارية"],
      en: ["Technology hubs", "Electronics markets", "Manufacturing", "Business districts"],
      zh: ["科技园区", "电子市场", "制造业", "商业区"],
    },
    image: "/cities/photos/shenzhen.jpg",
    categories: ["trade", "study", "tourism"],
  },
  {
    slug: "chengdu",
    title: { ar: "تشنغدو", en: "Chengdu", zh: "成都" },
    subtitle: {
      ar: "ثقافة وطبيعة بإيقاع مختلف",
      en: "Culture and nature at a different pace",
      zh: "独特节奏的文化与自然",
    },
    description: {
      ar: "ثقافة محلية، طبيعة، وتجربة مختلفة في غرب الصين.",
      en: "Local culture, nature, and a different side of China.",
      zh: "体验中国西部独特的文化与自然。",
    },
    details: {
      ar: ["الباندا العملاقة", "شارع جينلي", "قاعدة أبحاث الباندا", "المطبخ المحلي"],
      en: ["Giant pandas", "Jinli Street", "Panda Research Base", "Sichuan cuisine"],
      zh: ["大熊猫", "锦里古街", "大熊猫繁育研究基地", "四川美食"],
    },
    image: "/cities/photos/chengdu.jpg",
    categories: ["tourism", "study", "trade"],
  },

  {
    slug: "yiwu",
    title: { ar: "إيوو", en: "Yiwu", zh: "义乌" },
    subtitle: {
      ar: "مدينة الأسواق والتوريد العالمي",
      en: "The world's sourcing marketplace",
      zh: "全球采购之都",
    },
    description: {
      ar: "واحدة من أهم الوجهات العالمية للشراء بالجملة والتوريد والاستيراد.",
      en: "One of the world's most important destinations for wholesale sourcing and importing.",
      zh: "全球重要的批发采购、供应与进口目的地。",
    },
    details: {
      ar: ["سوق فوتيان", "المنتجات بالجملة", "الموردون", "الشحن والتوريد"],
      en: ["Futian Market", "Wholesale products", "Suppliers", "Shipping and sourcing"],
      zh: ["义乌国际商贸城", "批发商品", "供应商", "物流与采购"],
    },
    image: "/cities/photos/yiwu.jpg",
    categories: ["trade"],
  },
  {
    slug: "hangzhou",
    title: { ar: "هانغتشو", en: "Hangzhou", zh: "杭州" },
    subtitle: {
      ar: "الطبيعة والأعمال في مكان واحد",
      en: "Nature, culture, and business",
      zh: "自然、文化与商业的融合",
    },
    description: {
      ar: "مدينة تجمع بين الطبيعة الجميلة، الثقافة، والتقنية الحديثة.",
      en: "A city combining beautiful nature, culture, and modern technology.",
      zh: "自然风光、文化底蕴与现代科技相结合的城市。",
    },
    details: {
      ar: ["البحيرة الغربية", "مزارع الشاي", "مراكز التقنية", "المناطق التاريخية"],
      en: ["West Lake", "Tea plantations", "Technology centers", "Historic areas"],
      zh: ["西湖", "茶园", "科技中心", "历史街区"],
    },
    image: "/cities/photos/hangzhou.jpg",
    categories: ["tourism", "study", "trade"],
  },
  {
    "slug": "xian",
    "title": {
      "ar": "شيآن",
      "en": "Xi'an",
      "zh": "西安"
    },
    "subtitle": {
      "ar": "عاصمة تاريخية على طريق الحرير",
      "en": "Historic Silk Road capital",
      "zh": "丝绸之路历史名城"
    },
    "description": {
      "ar": "تجمع المدينة بين آثار الإمبراطوريات القديمة ومؤسسات التعليم والهندسة.",
      "en": "Explore ancient imperial heritage alongside a modern education and engineering hub.",
      "zh": "这里融合古代帝国遗产与现代高等教育及工程发展。"
    },
    "details": {
      "ar": [
        "جيش التيراكوتا",
        "سور المدينة",
        "جامعة شيآن جياوتونغ"
      ],
      "en": [
        "Terracotta Army",
        "Xi'an City Wall",
        "Xi'an Jiaotong University"
      ],
      "zh": [
        "兵马俑",
        "西安城墙",
        "西安交通大学"
      ]
    },
    "image": "/cities/photos/xian.jpg",
    "categories": [
      "tourism",
      "study"
    ]
  },
  {
    "slug": "chongqing",
    "title": {
      "ar": "تشونغتشينغ",
      "en": "Chongqing",
      "zh": "重庆"
    },
    "subtitle": {
      "ar": "مدينة الجبال والأنهار",
      "en": "Mountain and river metropolis",
      "zh": "山水之城"
    },
    "description": {
      "ar": "تتميز بموقعها عند التقاء نهري اليانغتسي وجيالينغ، ومشهد صناعي وتجاري واسع.",
      "en": "Known for the Yangtze and Jialing rivers, dramatic terrain and a major industrial economy.",
      "zh": "长江与嘉陵江交汇于此，山城景观与现代工业并存。"
    },
    "details": {
      "ar": [
        "هونغيا دونغ",
        "منطقة جيفانغبي",
        "قطاع السيارات والتصنيع"
      ],
      "en": [
        "Hongyadong",
        "Jiefangbei",
        "Automotive and manufacturing sectors"
      ],
      "zh": [
        "洪崖洞",
        "解放碑",
        "汽车与制造业"
      ]
    },
    "image": "/cities/photos/chongqing.jpg",
    "categories": [
      "tourism",
      "trade"
    ]
  },
  {
    "slug": "nanjing",
    "title": {
      "ar": "نانجينغ",
      "en": "Nanjing",
      "zh": "南京"
    },
    "subtitle": {
      "ar": "تاريخ طويل وتعليم عالٍ",
      "en": "History and higher education",
      "zh": "历史文化与高等教育"
    },
    "description": {
      "ar": "عاصمة تاريخية سابقة تضم معالم ثقافية وجامعات بارزة.",
      "en": "A former imperial capital with cultural landmarks and major universities.",
      "zh": "古都南京拥有丰富的文化遗产和多所知名高校。"
    },
    "details": {
      "ar": [
        "سور المدينة",
        "معبد كونفوشيوس",
        "جامعة نانجينغ"
      ],
      "en": [
        "City Wall",
        "Confucius Temple",
        "Nanjing University"
      ],
      "zh": [
        "南京城墙",
        "夫子庙",
        "南京大学"
      ]
    },
    "image": "/cities/photos/nanjing.jpg",
    "categories": [
      "tourism",
      "study"
    ]
  },
  {
    "slug": "suzhou",
    "title": {
      "ar": "سوتشو",
      "en": "Suzhou",
      "zh": "苏州"
    },
    "subtitle": {
      "ar": "حدائق كلاسيكية وصناعة متقدمة",
      "en": "Classical gardens and advanced industry",
      "zh": "古典园林与先进制造"
    },
    "description": {
      "ar": "تشتهر سوتشو بقنواتها وحدائقها التاريخية وبمناطق التصنيع الحديثة.",
      "en": "Historic canals and gardens meet modern manufacturing districts.",
      "zh": "苏州以古典园林、水乡风貌和现代制造业闻名。"
    },
    "details": {
      "ar": [
        "الحدائق الكلاسيكية",
        "شارع بينغجيانغ",
        "مجمع سوتشو الصناعي"
      ],
      "en": [
        "Classical gardens",
        "Pingjiang Road",
        "Suzhou Industrial Park"
      ],
      "zh": [
        "苏州园林",
        "平江路",
        "苏州工业园区"
      ]
    },
    "image": "/cities/photos/suzhou.jpg",
    "categories": [
      "tourism",
      "trade"
    ]
  },
  {
    "slug": "wuhan",
    "title": {
      "ar": "ووهان",
      "en": "Wuhan",
      "zh": "武汉"
    },
    "subtitle": {
      "ar": "مركز جامعي وصناعي في وسط الصين",
      "en": "Central China's university and industry hub",
      "zh": "中国中部科教与产业中心"
    },
    "description": {
      "ar": "مدينة كبرى على نهر اليانغتسي، مع جامعات ومناطق أعمال ومعالم ثقافية.",
      "en": "A major Yangtze River city with universities, business districts and cultural landmarks.",
      "zh": "长江沿岸重要城市，汇聚高校、商业区和文化地标。"
    },
    "details": {
      "ar": [
        "برج الرافعة الصفراء",
        "جامعة ووهان",
        "البحيرة الشرقية"
      ],
      "en": [
        "Yellow Crane Tower",
        "Wuhan University",
        "East Lake"
      ],
      "zh": [
        "黄鹤楼",
        "武汉大学",
        "东湖"
      ]
    },
    "image": "/cities/photos/wuhan.jpg",
    "categories": [
      "study",
      "trade",
      "tourism"
    ]
  },
  {
    "slug": "qingdao",
    "title": {
      "ar": "تشينغداو",
      "en": "Qingdao",
      "zh": "青岛"
    },
    "subtitle": {
      "ar": "مدينة ساحلية وميناء تجاري",
      "en": "Coastal city and commercial port",
      "zh": "海滨城市与贸易港口"
    },
    "description": {
      "ar": "تجمع تشينغداو الشواطئ والعمارة التاريخية مع ميناء مهم للتجارة الدولية.",
      "en": "Beaches and historic architecture coexist with an important international trade port.",
      "zh": "青岛拥有海滨风光、历史建筑和重要的国际贸易港口。"
    },
    "details": {
      "ar": [
        "باداغوان",
        "جسر تشان",
        "ميناء تشينغداو"
      ],
      "en": [
        "Badaguan",
        "Zhanqiao Pier",
        "Port of Qingdao"
      ],
      "zh": [
        "八大关",
        "栈桥",
        "青岛港"
      ]
    },
    "image": "/cities/photos/qingdao.jpg",
    "categories": [
      "tourism",
      "trade"
    ]
  },
  {
    "slug": "xiamen",
    "title": {
      "ar": "شيامن",
      "en": "Xiamen",
      "zh": "厦门"
    },
    "subtitle": {
      "ar": "مدينة ساحلية للثقافة والتجارة",
      "en": "A coastal city of culture and trade",
      "zh": "海滨文化与贸易之城"
    },
    "description": {
      "ar": "تشتهر شيامن بأحيائها الساحلية وتراثها المعماري وجامعتها ومينائها.",
      "en": "Known for coastal neighborhoods, architectural heritage, its university and port.",
      "zh": "厦门以滨海街区、建筑文化、大学和港口闻名。"
    },
    "details": {
      "ar": [
        "جزيرة قولانغيو",
        "جامعة شيامن",
        "ميناء شيامن"
      ],
      "en": [
        "Gulangyu Island",
        "Xiamen University",
        "Port of Xiamen"
      ],
      "zh": [
        "鼓浪屿",
        "厦门大学",
        "厦门港"
      ]
    },
    "image": "/cities/photos/xiamen.jpg",
    "categories": [
      "tourism",
      "study",
      "trade"
    ]
  },
  {
    "slug": "harbin",
    "title": {
      "ar": "هاربين",
      "en": "Harbin",
      "zh": "哈尔滨"
    },
    "subtitle": {
      "ar": "ثقافة الشتاء والهندسة",
      "en": "Winter culture and engineering",
      "zh": "冰雪文化与工程教育"
    },
    "description": {
      "ar": "تتميز هاربين بعمارتها التاريخية وفعاليات الجليد الموسمية ومؤسسات التعليم الهندسي.",
      "en": "Harbin is known for historic architecture, seasonal ice festivals and engineering education.",
      "zh": "哈尔滨以特色历史建筑、季节性冰雪节庆和工程教育闻名。"
    },
    "details": {
      "ar": [
        "شارع تشونغيانغ",
        "مهرجان الجليد والثلج الموسمي",
        "معهد هاربين للتكنولوجيا"
      ],
      "en": [
        "Central Street",
        "Seasonal ice and snow festival",
        "Harbin Institute of Technology"
      ],
      "zh": [
        "中央大街",
        "季节性冰雪节",
        "哈尔滨工业大学"
      ]
    },
    "image": "/cities/photos/harbin.jpg",
    "categories": [
      "tourism",
      "study"
    ]
  },
  {
    "slug": "guilin",
    "title": {
      "ar": "قويلين",
      "en": "Guilin",
      "zh": "桂林"
    },
    "subtitle": {
      "ar": "مناظر طبيعية على نهر لي",
      "en": "Scenery along the Li River",
      "zh": "漓江山水"
    },
    "description": {
      "ar": "تشتهر قويلين بتلالها الكارستية ونهر لي والرحلات إلى يانغشو.",
      "en": "Guilin is celebrated for karst hills, the Li River and trips to Yangshuo.",
      "zh": "桂林以喀斯特峰林、漓江景观和阳朔风光闻名。"
    },
    "details": {
      "ar": [
        "نهر لي",
        "تل خرطوم الفيل",
        "يانغشو"
      ],
      "en": [
        "Li River",
        "Elephant Trunk Hill",
        "Yangshuo"
      ],
      "zh": [
        "漓江",
        "象鼻山",
        "阳朔"
      ]
    },
    "image": "/cities/photos/guilin.jpg",
    "categories": [
      "tourism"
    ]
  },
  {
    "slug": "tianjin",
    "title": {
      "ar": "تيانجين",
      "en": "Tianjin",
      "zh": "天津"
    },
    "subtitle": {
      "ar": "ميناء الشمال ومدينة الجامعات",
      "en": "Northern port and university city",
      "zh": "北方港口与高校之城"
    },
    "description": {
      "ar": "تجمع تيانجين التراث المعماري ومؤسسات التعليم والتصنيع والتجارة البحرية.",
      "en": "Tianjin brings together architectural heritage, higher education, manufacturing and maritime trade.",
      "zh": "天津融合建筑文化、高等教育、制造业及海运贸易。"
    },
    "details": {
      "ar": [
        "شارع الثقافة القديمة",
        "جامعة تيانجين",
        "ميناء تيانجين"
      ],
      "en": [
        "Ancient Culture Street",
        "Tianjin University",
        "Port of Tianjin"
      ],
      "zh": [
        "古文化街",
        "天津大学",
        "天津港"
      ]
    },
    "image": "/cities/photos/tianjin.jpg",
    "categories": [
      "tourism",
      "study",
      "trade"
    ]
  },
];
