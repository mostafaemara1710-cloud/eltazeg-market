// بيانات المنتجات والتصنيفات — سوبر ماركت الطازج
// يمكنك تعديل الأسعار أو إضافة منتجات جديدة مباشرة من هنا

window.STORE_CONFIG = {
  name: "ماركت الطازج",
  freeDeliveryThreshold: 300,
  deliveryFee: 20,
  currency: "ج.م",
};

window.CATEGORIES = [
  { id: "all", label: "الكل" },
  { id: "cheese", label: "الأجبان" },
  { id: "dairy", label: "الألبان والبيض" },
  { id: "bakery", label: "المخبوزات" },
  { id: "grocery", label: "البقالة" },
  { id: "drinks", label: "المشروبات" },
];

window.PRODUCTS = [
  // الأجبان
  {
    id: "ch-1",
    name: "جبنة رومي قديم فاخر",
    brand: "ألبان الطازج",
    category: "cheese",
    unit: "250 جم",
    price: 88,
    oldPrice: 105,
    fresh: true,
    featured: true,
    art: "cheese-roumi",
    bg: "#fff6db",
    description: "جبنة رومي مصرية معتقة بطعم غني ومتوازن، مقطعة شرائح طازجة ومناسبة للسندوتشات والفطار.",
    storage: "تحفظ في الثلاجة (2–6°م)",
    origin: "إنتاج محلي ممتاز",
  },
  {
    id: "ch-2",
    name: "جبنة فيتا طبيعي بالكريمة",
    brand: "دومتي",
    category: "cheese",
    unit: "500 جم",
    price: 68,
    oldPrice: 80,
    fresh: false,
    featured: true,
    art: "cheese-feta",
    bg: "#eef7ff",
    description: "جبنة فيتا ناعمة بقوام كريمي لذيذ، قليلة الملوحة ومناسبة للسلطات والسندوتشات اليومية.",
    storage: "تحفظ مبردة بعد الفتح",
    origin: "مصر",
  },
  {
    id: "ch-3",
    name: "جبنة موزاريلا مبشورة",
    brand: "باندا",
    category: "cheese",
    unit: "300 جم",
    price: 79,
    oldPrice: null,
    fresh: false,
    featured: true,
    art: "cheese-mozzarella",
    bg: "#f4f6fb",
    description: "جبنة موزاريلا طبيعية سريعة الذوبان وتمنح مطة ممتازة للبيتزا والمكرونة البشاميل.",
    storage: "تحفظ مجمدة أو مبردة",
    origin: "مصر",
  },
  {
    id: "ch-4",
    name: "جبنة قريش بلدي طازجة",
    brand: "ألبان الطازج",
    category: "cheese",
    unit: "500 جم",
    price: 52,
    oldPrice: 60,
    fresh: true,
    featured: true,
    art: "cheese-kareesh",
    bg: "#f1f9f4",
    description: "جبنة قريش طازجة يومياً، قليلة الدسم وغنية بالبروتين، مثالية للدايت والفطار الصحي.",
    storage: "تحفظ مبردة وتستهلك خلال 5 أيام",
    origin: "مزارع دلتا مصر",
  },
  {
    id: "ch-5",
    name: "جبنة شيدر أحمر شرائح",
    brand: "ألبان المراعي",
    category: "cheese",
    unit: "200 جم",
    price: 72,
    oldPrice: null,
    fresh: false,
    featured: false,
    art: "cheese-cheddar",
    bg: "#fff1e6",
    description: "شرائح جبنة شيدر حمراء لذيذة للبرجر والسندوتشات الساخنة والباردة.",
    storage: "تحفظ في الثلاجة",
    origin: "مصر",
  },
  {
    id: "ch-6",
    name: "جبنة إسطنبولي بالفلفل",
    brand: "ألبان الطازج",
    category: "cheese",
    unit: "250 جم",
    price: 44,
    oldPrice: null,
    fresh: true,
    featured: false,
    art: "cheese-feta",
    bg: "#f0faf5",
    description: "جبنة إسطنبولي بيضاء بطعم حار خفيف مع قطع الفلفل الأخضر الطازج.",
    storage: "تحفظ في ماء مالح بالثلاجة",
    origin: "إنتاج محلي",
  },
  {
    id: "ch-7",
    name: "جبنة كريمي بالمربعات",
    brand: "كيري",
    category: "cheese",
    unit: "12 مربع",
    price: 94,
    oldPrice: 108,
    fresh: false,
    featured: true,
    art: "cheese-cream",
    bg: "#edf4ff",
    description: "مربعات جبنة كريمية ناعمة محبوبة للأطفال والكبار، سريعة الفرد وغنية بالكالسيوم.",
    storage: "تحفظ في الثلاجة",
    origin: "مستورد",
  },
  {
    id: "ch-8",
    name: "لبنة تركي كريمي طازجة",
    brand: "لبنة الطازج",
    category: "cheese",
    unit: "400 جم",
    price: 69,
    oldPrice: null,
    fresh: true,
    featured: false,
    art: "cheese-cream",
    bg: "#f5fbf7",
    description: "لبنة كريمية ناعمة بقوام كثيف ومذاق منعش مع زيت الزيتون والزعتر.",
    storage: "تحفظ مبردة (2–5°م)",
    origin: "إنتاج محلي",
  },

  // الألبان والبيض
  {
    id: "dr-1",
    name: "لبن كامل الدسم",
    brand: "جهينة",
    category: "dairy",
    unit: "1 لتر",
    price: 46,
    oldPrice: 52,
    fresh: true,
    featured: true,
    art: "milk",
    bg: "#ebf5ff",
    description: "حليب طبيعي معبأ كامل الدسم غني بالكالسيوم والفيتامينات، مناسب للشرب والمشروبات والحلويات.",
    storage: "يحفظ بارداً بعد الفتح ويستهلك خلال 3 أيام",
    origin: "مصر",
  },
  {
    id: "dr-2",
    name: "لبن خالي الدسم",
    brand: "المراعي",
    category: "dairy",
    unit: "1 لتر",
    price: 48,
    oldPrice: null,
    fresh: false,
    featured: false,
    art: "milk",
    bg: "#eefaf8",
    description: "لبن نقي خالي من الدسم مناسب لأنظمة الدايت والحفاظ على الوزن.",
    storage: "يحفظ مبرداً بعد الفتح",
    origin: "مصر",
  },
  {
    id: "dr-3",
    name: "زبادي طبيعي كامل الدسم",
    brand: "المراعي",
    category: "dairy",
    unit: "عبوة 6 × 105 جم",
    price: 42,
    oldPrice: 49,
    fresh: true,
    featured: true,
    art: "yogurt",
    bg: "#f0f7ff",
    description: "زبادي كريمي طبيعي 100% بدون مواد حافظة، خفيف على المعدة ومنعش طوال اليوم.",
    storage: "يحفظ في الثلاجة",
    origin: "مصر",
  },
  {
    id: "dr-4",
    name: "زبادي يوناني سادة",
    brand: "يوناني",
    category: "dairy",
    unit: "180 جم",
    price: 34,
    oldPrice: null,
    fresh: true,
    featured: false,
    art: "yogurt",
    bg: "#f3f0ff",
    description: "زبادي يوناني كثيف عالي البروتين وقليل السكر، ممتاز مع العسل والشوفان والفواكه.",
    storage: "يحفظ مبرداً",
    origin: "مصر",
  },
  {
    id: "dr-5",
    name: "رايب طبيعي طازج",
    brand: "جهينة",
    category: "dairy",
    unit: "440 مل",
    price: 26,
    oldPrice: null,
    fresh: true,
    featured: false,
    art: "milk",
    bg: "#eaf8f2",
    description: "لبن رايب طبيعي منعش ومساعد على الهضم، مثالي بعد الوجبات أو على السحور.",
    storage: "يحفظ مبرداً",
    origin: "مصر",
  },
  {
    id: "dr-6",
    name: "زبدة طبيعية غير مملحة",
    brand: "فيرن",
    category: "dairy",
    unit: "500 جم",
    price: 112,
    oldPrice: 128,
    fresh: false,
    featured: true,
    art: "butter",
    bg: "#fff8db",
    description: "زبدة طبيعية ممتازة للطهي والحلويات والمعجنات بنكهة غنية وقوام ناعم.",
    storage: "تحفظ في الثلاجة أو الفريزر",
    origin: "مصر",
  },
  {
    id: "dr-7",
    name: "سمنة بلدي جاموسي",
    brand: "مزارع الطازج",
    category: "dairy",
    unit: "500 جم",
    price: 195,
    oldPrice: 225,
    fresh: true,
    featured: true,
    art: "ghee",
    bg: "#fff5d6",
    description: "سمنة بلدي جاموسي صافية برائحة ومذاق فلاحي أصيل لجميع الأكلات والحلويات الشرقية.",
    storage: "تحفظ في مكان بارد وجاف",
    origin: "مزارع مصرية",
  },
  {
    id: "dr-8",
    name: "قشطة بلدي طازجة",
    brand: "ألبان الطازج",
    category: "dairy",
    unit: "250 جم",
    price: 66,
    oldPrice: null,
    fresh: true,
    featured: false,
    art: "yogurt",
    bg: "#fffaf0",
    description: "قشطة طبيعية سميكة من وش اللبن الطازج، لذيذة مع العسل الأبيض والفطير.",
    storage: "تحفظ مبردة وتستهلك خلال 4 أيام",
    origin: "إنتاج محلي",
  },
  {
    id: "dr-9",
    name: "بيض أبيض طازج (كرتونة)",
    brand: "مزارع الطازج",
    category: "dairy",
    unit: "30 بيضة",
    price: 158,
    oldPrice: 175,
    fresh: true,
    featured: true,
    art: "eggs",
    bg: "#fdf6ec",
    description: "كرتونة بيض أبيض طازج ومفروز يومياً بحجم كبير وجودة عالية.",
    storage: "يحفظ في الثلاجة",
    origin: "مزارع مصرية",
  },
  {
    id: "dr-10",
    name: "بيض أحمر بلدي",
    brand: "مزارع الطازج",
    category: "dairy",
    unit: "15 بيضة",
    price: 92,
    oldPrice: null,
    fresh: true,
    featured: false,
    art: "eggs",
    bg: "#fff0eb",
    description: "بيض أحمر طازج بقشرة قوية وصفار غني باللون والنكهة.",
    storage: "يحفظ في مكان بارد أو بالثلاجة",
    origin: "مزارع مصرية",
  },

  // المخبوزات
  {
    id: "bk-1",
    name: "توست أبيض طازج",
    brand: "ريتش بيك",
    category: "bakery",
    unit: "كيس 500 جم",
    price: 39,
    oldPrice: null,
    fresh: true,
    featured: true,
    art: "bread",
    bg: "#fff4e5",
    description: "شرائح توست أبيض هش وطري ومقطع بالتساوي، مثالي للفطار والتوست المحمص.",
    storage: "يحفظ محكم الغلق في مكان جاف",
    origin: "مصر",
  },
  {
    id: "bk-2",
    name: "توست أسمر بالردة",
    brand: "ريتش بيك",
    category: "bakery",
    unit: "كيس 500 جم",
    price: 42,
    oldPrice: 48,
    fresh: true,
    featured: false,
    art: "bread",
    bg: "#f7eee5",
    description: "توست قمح كامل غني بالألياف ومناسب للوجبات الصحية والدايت.",
    storage: "يحفظ محكم الغلق في مكان جاف",
    origin: "مصر",
  },
  {
    id: "bk-3",
    name: "عيش فينو طازج",
    brand: "مخبز الطازج",
    category: "bakery",
    unit: "10 أرغفة",
    price: 25,
    oldPrice: null,
    fresh: true,
    featured: false,
    art: "croissant",
    bg: "#fff6e6",
    description: "فينو مخبوز طازج يومياً بقشرة خفيفة وقلب طري مناسب لسندوتشات المدارس.",
    storage: "يفضل استهلاكه طازجاً",
    origin: "مخبز محلي",
  },
  {
    id: "bk-4",
    name: "كرواسون بالزبدة",
    brand: "مخبز الطازج",
    category: "bakery",
    unit: "4 قطع",
    price: 54,
    oldPrice: 65,
    fresh: true,
    featured: true,
    art: "croissant",
    bg: "#fff2dc",
    description: "كرواسون مورق بالزبدة الطبيعية، مقرمش من الخارج وهش من الداخل.",
    storage: "يحفظ في علبة محكمة الغلق",
    origin: "مخبز محلي",
  },

  // البقالة
  {
    id: "gr-1",
    name: "أرز مصري فاخر",
    brand: "الساعة",
    category: "grocery",
    unit: "1 كجم",
    price: 38,
    oldPrice: 43,
    fresh: false,
    featured: true,
    art: "grocery",
    bg: "#f4f6f0",
    description: "أرز مصري أبيض حبة عريضة، نقي ومنقى بعناية وسريع الطهي.",
    storage: "يحفظ في مكان جاف",
    origin: "مصر",
  },
  {
    id: "gr-2",
    name: "زيت عباد الشمس نقي",
    brand: "كريستال",
    category: "grocery",
    unit: "800 مل",
    price: 78,
    oldPrice: 88,
    fresh: false,
    featured: true,
    art: "oil",
    bg: "#fff9dc",
    description: "زيت عباد شمس خفيف ونقي للطبخ والقلي بدون رائحة.",
    storage: "يحفظ بعيداً عن الحرارة المباشرة",
    origin: "مصر",
  },
  {
    id: "gr-3",
    name: "مكرونة بينا إيطالي",
    brand: "الملكة",
    category: "grocery",
    unit: "400 جم",
    price: 19,
    oldPrice: null,
    fresh: false,
    featured: false,
    art: "pasta",
    bg: "#fff5ea",
    description: "مكرونة قمح صلب ممتازة لا تعجن ومناسبة للمكرونة بالصلصة والبشاميل.",
    storage: "تحفظ في مكان جاف",
    origin: "مصر",
  },
  {
    id: "gr-4",
    name: "شاي أسود ناعم",
    brand: "العروسة",
    category: "grocery",
    unit: "250 جم",
    price: 58,
    oldPrice: null,
    fresh: false,
    featured: false,
    art: "tea",
    bg: "#fdf2f0",
    description: "شاي أسود فاخر بلون أحمر غني ونكهة مصرية أصيلة.",
    storage: "يحفظ في عبوة محكمة الغلق",
    origin: "كيني معبأ في مصر",
  },
  {
    id: "gr-5",
    name: "سكر أبيض ناعم",
    brand: "الأسرة",
    category: "grocery",
    unit: "1 كجم",
    price: 36,
    oldPrice: null,
    fresh: false,
    featured: false,
    art: "grocery",
    bg: "#f1f5f9",
    description: "سكر أبيض نقي سريع الذوبان للمشروبات والحلويات.",
    storage: "يحفظ في مكان جاف",
    origin: "مصر",
  },
  {
    id: "gr-6",
    name: "صلصة طماطم مركزة",
    brand: "هاينز",
    category: "grocery",
    unit: "برطمان 360 جم",
    price: 32,
    oldPrice: 38,
    fresh: false,
    featured: false,
    art: "sauce",
    bg: "#ffeded",
    description: "معجون طماطم طبيعية 100% لإضافة لون ومذاق غني للطبخ.",
    storage: "تحفظ بالثلاجة بعد الفتح",
    origin: "مصر",
  },

  // المشروبات
  {
    id: "dk-1",
    name: "عصير برتقال طبيعي 100%",
    brand: "جهينة",
    category: "drinks",
    unit: "1 لتر",
    price: 44,
    oldPrice: 52,
    fresh: false,
    featured: true,
    art: "juice",
    bg: "#fff3e0",
    description: "عصير برتقال طبيعي منعش بدون سكر مضاف، غني بفيتامين C.",
    storage: "يحفظ بارداً بعد الفتح",
    origin: "مصر",
  },
  {
    id: "dk-2",
    name: "عصير مانجو طبيعي",
    brand: "بيتي",
    category: "drinks",
    unit: "1 لتر",
    price: 42,
    oldPrice: null,
    fresh: false,
    featured: false,
    art: "juice",
    bg: "#fff7db",
    description: "عصير مانجو غني بقوام ثقيل ومذاق طبيعي منعش.",
    storage: "يرج جيداً ويحفظ بارداً بعد الفتح",
    origin: "مصر",
  },
  {
    id: "dk-3",
    name: "قهوة سريعة الذوبان",
    brand: "نسكافيه جولد",
    category: "drinks",
    unit: "100 جم",
    price: 148,
    oldPrice: 170,
    fresh: false,
    featured: true,
    art: "coffee",
    bg: "#f6efe9",
    description: "قهوة سريعة التحضير بنكهة محمصة متوازنة ورغوة غنية.",
    storage: "تحفظ محكمة الغلق في مكان جاف",
    origin: "مستورد",
  },
  {
    id: "dk-4",
    name: "مياه معدنية طبيعية",
    brand: "بركة",
    category: "drinks",
    unit: "6 × 1.5 لتر",
    price: 54,
    oldPrice: null,
    fresh: false,
    featured: false,
    art: "water",
    bg: "#e8f6ff",
    description: "كرتونة مياه معدنية طبيعية متوازنة الأملاح ومناسبة لجميع أفراد الأسرة.",
    storage: "تحفظ بعيداً عن أشعة الشمس",
    origin: "مصر",
  },
];

// رسومات SVG مخصصة وأنيقة للمنتجات (تعمل بدون إنترنت ولا تنكسر أبداً)
window.PRODUCT_SVGS = {
  "cheese-roumi": `
    <svg viewBox="0 0 120 120" fill="none">
      <ellipse cx="60" cy="96" rx="40" ry="8" fill="#E5C77A" opacity="0.45"/>
      <path d="M18 76 62 28l40 24v32L58 94 18 76Z" fill="#F4B93B"/>
      <path d="M18 76 62 28l40 24-44 18L18 76Z" fill="#FFD56B"/>
      <path d="M58 70 102 52v32L58 94V70Z" fill="#E39D22"/>
      <circle cx="54" cy="54" r="6" fill="#E39D22"/>
      <circle cx="38" cy="66" r="4" fill="#E39D22"/>
      <circle cx="72" cy="74" r="5" fill="#C98312"/>
      <circle cx="88" cy="66" r="4" fill="#C98312"/>
      <circle cx="44" cy="80" r="3.5" fill="#D48F17"/>
    </svg>`,
  "cheese-feta": `
    <svg viewBox="0 0 120 120" fill="none">
      <ellipse cx="60" cy="97" rx="36" ry="7" fill="#9BB8D3" opacity="0.35"/>
      <rect x="24" y="34" width="72" height="58" rx="10" fill="#FFFFFF" stroke="#2563EB" stroke-width="3"/>
      <rect x="24" y="34" width="72" height="20" rx="8" fill="#2563EB"/>
      <rect x="34" y="64" width="52" height="18" rx="5" fill="#EAF2FF"/>
      <path d="M40 73h40" stroke="#2563EB" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="60" cy="44" r="4.5" fill="#FFFFFF"/>
    </svg>`,
  "cheese-mozzarella": `
    <svg viewBox="0 0 120 120" fill="none">
      <ellipse cx="60" cy="98" rx="34" ry="7" fill="#9CA3AF" opacity="0.32"/>
      <rect x="30" y="22" width="60" height="74" rx="12" fill="#FFFFFF" stroke="#0D7A4A" stroke-width="3"/>
      <path d="M30 42h60" stroke="#0D7A4A" stroke-width="3"/>
      <circle cx="60" cy="66" r="16" fill="#FEF08A" stroke="#EAB308" stroke-width="2.5"/>
      <path d="M51 64c4-4 14-4 18 0M53 71c3 2.5 11 2.5 14 0" stroke="#CA8A04" stroke-width="2.5" stroke-linecap="round"/>
      <rect x="44" y="29" width="32" height="7" rx="3.5" fill="#0D7A4A"/>
    </svg>`,
  "cheese-kareesh": `
    <svg viewBox="0 0 120 120" fill="none">
      <ellipse cx="60" cy="94" rx="40" ry="8" fill="#86C5A4" opacity="0.35"/>
      <ellipse cx="60" cy="80" rx="38" ry="12" fill="#FFFFFF" stroke="#D1D5DB" stroke-width="2"/>
      <rect x="32" y="52" width="56" height="28" rx="10" fill="#F9FAFB" stroke="#E5E7EB" stroke-width="2"/>
      <path d="M38 60c8 3 14-3 22 0s14-3 22 0" stroke="#D1D5DB" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M62 40c5-10 15-10 16-2-6 5-12 5-16 2Z" fill="#16A34A"/>
      <path d="M62 40c-5-8-14-7-15 0 5 4 11 4 15 0Z" fill="#22C55E"/>
    </svg>`,
  "cheese-cheddar": `
    <svg viewBox="0 0 120 120" fill="none">
      <ellipse cx="60" cy="96" rx="38" ry="7" fill="#EA580C" opacity="0.25"/>
      <rect x="24" y="42" width="66" height="44" rx="7" fill="#FB923C"/>
      <rect x="30" y="34" width="66" height="44" rx="7" fill="#F97316"/>
      <rect x="36" y="48" width="54" height="16" rx="5" fill="#FDBA74" opacity="0.5"/>
      <circle cx="52" cy="70" r="3" fill="#C2410C"/>
      <circle cx="76" cy="64" r="3.5" fill="#C2410C"/>
    </svg>`,
  "cheese-cream": `
    <svg viewBox="0 0 120 120" fill="none">
      <ellipse cx="60" cy="94" rx="38" ry="8" fill="#60A5FA" opacity="0.28"/>
      <path d="M26 56h68l-6 30a6 6 0 0 1-5.9 5H37.9a6 6 0 0 1-5.9-5L26 56Z" fill="#FFFFFF" stroke="#3B82F6" stroke-width="3"/>
      <rect x="22" y="44" width="76" height="14" rx="7" fill="#3B82F6"/>
      <rect x="34" y="34" width="52" height="12" rx="6" fill="#DBEAFE"/>
      <rect x="42" y="68" width="36" height="11" rx="5.5" fill="#EFF6FF"/>
    </svg>`,
  milk: `
    <svg viewBox="0 0 120 120" fill="none">
      <ellipse cx="60" cy="99" rx="28" ry="6" fill="#60A5FA" opacity="0.3"/>
      <path d="M40 36h40l-4-14H44l-4 14Z" fill="#BFDBFE" stroke="#2563EB" stroke-width="2.5" stroke-linejoin="round"/>
      <rect x="36" y="36" width="48" height="60" rx="6" fill="#FFFFFF" stroke="#2563EB" stroke-width="3"/>
      <rect x="36" y="54" width="48" height="24" fill="#3B82F6"/>
      <circle cx="60" cy="66" r="7" fill="#FFFFFF"/>
      <rect x="52" y="16" width="16" height="7" rx="3" fill="#1D4ED8"/>
    </svg>`,
  yogurt: `
    <svg viewBox="0 0 120 120" fill="none">
      <ellipse cx="60" cy="95" rx="32" ry="7" fill="#60A5FA" opacity="0.3"/>
      <path d="M28 48h64l-8 42a6 6 0 0 1-5.9 5H41.9a6 6 0 0 1-5.9-5L28 48Z" fill="#FFFFFF" stroke="#0EA5E9" stroke-width="3"/>
      <rect x="24" y="38" width="72" height="12" rx="6" fill="#0EA5E9"/>
      <path d="M44 68c4-6 10-8 16-8s12 2 16 8" stroke="#0EA5E9" stroke-width="3" stroke-linecap="round"/>
      <circle cx="60" cy="76" r="4" fill="#38BDF8"/>
    </svg>`,
  butter: `
    <svg viewBox="0 0 120 120" fill="none">
      <ellipse cx="60" cy="94" rx="40" ry="8" fill="#EAB308" opacity="0.28"/>
      <rect x="18" y="70" width="84" height="14" rx="7" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2.5"/>
      <rect x="28" y="46" width="54" height="28" rx="6" fill="#FDE047" stroke="#EAB308" stroke-width="2.5"/>
      <rect x="74" y="54" width="18" height="20" rx="4" fill="#FEF08A" stroke="#EAB308" stroke-width="2.5"/>
    </svg>`,
  ghee: `
    <svg viewBox="0 0 120 120" fill="none">
      <ellipse cx="60" cy="96" rx="30" ry="7" fill="#D97706" opacity="0.3"/>
      <rect x="30" y="38" width="60" height="54" rx="14" fill="#FCD34D" stroke="#B45309" stroke-width="3"/>
      <rect x="36" y="24" width="48" height="16" rx="5" fill="#B45309"/>
      <rect x="38" y="54" width="44" height="22" rx="6" fill="#FFFBEB"/>
      <circle cx="60" cy="65" r="5" fill="#D97706"/>
    </svg>`,
  eggs: `
    <svg viewBox="0 0 120 120" fill="none">
      <ellipse cx="60" cy="94" rx="42" ry="8" fill="#D97706" opacity="0.2"/>
      <rect x="20" y="64" width="80" height="24" rx="8" fill="#E5C39C" stroke="#B08968" stroke-width="2.5"/>
      <ellipse cx="38" cy="54" rx="12" ry="16" fill="#FFFFFF" stroke="#D1D5DB" stroke-width="2"/>
      <ellipse cx="60" cy="48" rx="13" ry="18" fill="#FFF8EE" stroke="#E5D5C0" stroke-width="2"/>
      <ellipse cx="82" cy="54" rx="12" ry="16" fill="#FFFFFF" stroke="#D1D5DB" stroke-width="2"/>
    </svg>`,
  bread: `
    <svg viewBox="0 0 120 120" fill="none">
      <ellipse cx="60" cy="94" rx="38" ry="8" fill="#B45309" opacity="0.25"/>
      <path d="M28 52c0-14 14-24 32-24s32 10 32 24c0 6-3 10-7 12v22a6 6 0 0 1-6 6H41a6 6 0 0 1-6-6V64c-4-2-7-6-7-12Z" fill="#D97706"/>
      <path d="M36 52c0-10 10-18 24-18s24 8 24 18c0 4-2 7-5 9v24H41V61c-3-2-5-5-5-9Z" fill="#FEF3C7"/>
      <circle cx="52" cy="58" r="2.5" fill="#F59E0B" opacity="0.5"/>
      <circle cx="66" cy="70" r="2.5" fill="#F59E0B" opacity="0.5"/>
    </svg>`,
  croissant: `
    <svg viewBox="0 0 120 120" fill="none">
      <ellipse cx="60" cy="88" rx="40" ry="8" fill="#B45309" opacity="0.25"/>
      <path d="M18 72c4-22 22-36 42-36s38 14 42 36c-4 10-16 14-22 8-4-4-8-14-20-14s-16 10-20 14c-6 6-18 2-22-8Z" fill="#F59E0B" stroke="#B45309" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M44 40c2 12 2 22 0 32M76 40c-2 12-2 22 0 32" stroke="#B45309" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,
  grocery: `
    <svg viewBox="0 0 120 120" fill="none">
      <ellipse cx="60" cy="96" rx="34" ry="7" fill="#64748B" opacity="0.25"/>
      <path d="M32 30h56l6 62H26l6-62Z" fill="#FFFFFF" stroke="#0D7A4A" stroke-width="3" stroke-linejoin="round"/>
      <rect x="32" y="24" width="56" height="10" rx="4" fill="#0D7A4A"/>
      <circle cx="60" cy="64" r="14" fill="#E6F4EC"/>
      <path d="M53 64c2.5-5 11.5-5 14 0-2.5 5-11.5 5-14 0Z" fill="#0D7A4A"/>
    </svg>`,
  oil: `
    <svg viewBox="0 0 120 120" fill="none">
      <ellipse cx="60" cy="98" rx="26" ry="6" fill="#CA8A04" opacity="0.3"/>
      <path d="M48 28h24l4 16c6 4 10 11 10 20v24a8 8 0 0 1-8 8H42a8 8 0 0 1-8-8V64c0-9 4-16 10-20l4-16Z" fill="#FACC15" stroke="#CA8A04" stroke-width="3"/>
      <rect x="50" y="18" width="20" height="10" rx="3" fill="#DC2626"/>
      <rect x="42" y="58" width="36" height="22" rx="5" fill="#FFFFFF"/>
      <circle cx="60" cy="69" r="5" fill="#EAB308"/>
    </svg>`,
  pasta: `
    <svg viewBox="0 0 120 120" fill="none">
      <ellipse cx="60" cy="96" rx="34" ry="7" fill="#D97706" opacity="0.25"/>
      <rect x="32" y="24" width="56" height="68" rx="10" fill="#2563EB"/>
      <rect x="40" y="40" width="40" height="36" rx="7" fill="#FEF08A"/>
      <path d="M48 44v28M56 44v28M64 44v28M72 44v28" stroke="#D97706" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,
  tea: `
    <svg viewBox="0 0 120 120" fill="none">
      <ellipse cx="60" cy="95" rx="34" ry="7" fill="#991B1B" opacity="0.25"/>
      <rect x="28" y="30" width="64" height="60" rx="10" fill="#DC2626"/>
      <rect x="36" y="42" width="48" height="30" rx="6" fill="#FEE2E2"/>
      <path d="M52 57c3-6 13-6 16 0-3 6-13 6-16 0Z" fill="#15803D"/>
    </svg>`,
  sauce: `
    <svg viewBox="0 0 120 120" fill="none">
      <ellipse cx="60" cy="96" rx="28" ry="6" fill="#DC2626" opacity="0.28"/>
      <rect x="36" y="36" width="48" height="54" rx="12" fill="#EF4444" stroke="#B91C1C" stroke-width="3"/>
      <rect x="40" y="22" width="40" height="14" rx="4" fill="#FDE047" stroke="#CA8A04" stroke-width="2.5"/>
      <rect x="42" y="54" width="36" height="22" rx="5" fill="#FFFFFF"/>
      <circle cx="60" cy="65" r="5" fill="#EF4444"/>
    </svg>`,
  juice: `
    <svg viewBox="0 0 120 120" fill="none">
      <ellipse cx="60" cy="98" rx="28" ry="6" fill="#EA580C" opacity="0.28"/>
      <rect x="36" y="28" width="48" height="66" rx="8" fill="#FB923C" stroke="#EA580C" stroke-width="3"/>
      <rect x="52" y="18" width="16" height="10" rx="3" fill="#EA580C"/>
      <circle cx="60" cy="62" r="15" fill="#FFFFFF"/>
      <circle cx="60" cy="62" r="10" fill="#FACC15"/>
      <path d="M60 52c2-4 7-5 9-2-3 4-7 4-9 2Z" fill="#16A34A"/>
    </svg>`,
  coffee: `
    <svg viewBox="0 0 120 120" fill="none">
      <ellipse cx="60" cy="96" rx="30" ry="7" fill="#78350F" opacity="0.28"/>
      <rect x="34" y="36" width="52" height="56" rx="14" fill="#78350F"/>
      <rect x="40" y="22" width="40" height="14" rx="4" fill="#D97706"/>
      <rect x="42" y="50" width="36" height="26" rx="6" fill="#FDE68A"/>
      <circle cx="60" cy="63" r="6" fill="#78350F"/>
    </svg>`,
  water: `
    <svg viewBox="0 0 120 120" fill="none">
      <ellipse cx="60" cy="98" rx="26" ry="6" fill="#0284C7" opacity="0.25"/>
      <rect x="40" y="30" width="40" height="64" rx="12" fill="#E0F2FE" stroke="#0284C7" stroke-width="3"/>
      <rect x="50" y="18" width="20" height="12" rx="3" fill="#0284C7"/>
      <rect x="40" y="54" width="40" height="22" fill="#0EA5E9"/>
      <path d="M60 58c4 5 6 7 6 10a6 6 0 1 1-12 0c0-3 2-5 6-10Z" fill="#FFFFFF"/>
    </svg>`,
};
