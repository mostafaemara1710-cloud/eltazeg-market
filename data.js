// بيانات المنتجات والتصنيفات — سوبر ماركت الطازج
// محدثة بالكامل وفقاً لملف بيانات منتجات وأسعار السوبر ماركت (42 صنفاً)

window.STORE_CONFIG = {
  name: "ماركت الطازج",
  freeDeliveryThreshold: 300,
  deliveryFee: 20,
  currency: "ج.م",
};

window.CATEGORIES = [
  { id: "all", label: "الكل" },
  { id: "cheese", label: "جبن" },
  { id: "dairy", label: "ألبان وزبادي" },
  { id: "grocery", label: "بقالة وسلع أساسية" },
  { id: "drinks", label: "مشروبات وسناكس" },
  { id: "cleaning", label: "منظفات" },
];

window.PRODUCTS = [
  // ================= جبن (11 صنف) =================
  {
    id: "CH-001",
    name: "جبنة فيتا",
    brand: "دومتي",
    category: "cheese",
    unit: "500 جم",
    price: 48,
    oldPrice: null,
    stock: 45,
    status: "متوفر",
    fresh: false,
    featured: true,
    art: "cheese-feta",
    bg: "#eef7ff",
    description: "جبنة فيتا ناعمة بقوام كريمي متوازن، مناسبة للفطار والسندوتشات اليومية.",
    storage: "تحفظ مبردة بعد الفتح",
    origin: "مصر",
  },
  {
    id: "CH-002",
    name: "جبنة فيتا لايت",
    brand: "دومتي",
    category: "cheese",
    unit: "250 جم",
    price: 27,
    oldPrice: null,
    stock: 30,
    status: "متوفر",
    fresh: false,
    featured: false,
    art: "cheese-feta",
    bg: "#e9f9f6",
    description: "جبنة فيتا خفيفة الدسم مناسبة للدايت والأكل الصحي.",
    storage: "تحفظ مبردة بعد الفتح",
    origin: "مصر",
  },
  {
    id: "CH-003",
    name: "جبنة براميلي",
    brand: "عبور لاند",
    category: "cheese",
    unit: "500 جم",
    price: 52,
    oldPrice: null,
    stock: 40,
    status: "متوفر",
    fresh: false,
    featured: true,
    art: "cheese-feta",
    bg: "#f0f9f4",
    description: "جبنة براميلي بطعم مصري أصيل وملوحة متوازنة.",
    storage: "تحفظ في الثلاجة",
    origin: "مصر",
  },
  {
    id: "CH-004",
    name: "جبنة اسطنبولي",
    brand: "عبور لاند",
    category: "cheese",
    unit: "500 جم",
    price: 50,
    oldPrice: null,
    stock: 35,
    status: "متوفر",
    fresh: false,
    featured: false,
    art: "cheese-feta",
    bg: "#eefbf3",
    description: "جبنة اسطنبولي غنية المذاق مثالية للسندوتشات والسلطات.",
    storage: "تحفظ في الثلاجة",
    origin: "مصر",
  },
  {
    id: "CH-005",
    name: "جبنة رومي قديم",
    brand: "بلدي / وزن",
    category: "cheese",
    unit: "1 كجم",
    price: 285,
    oldPrice: null,
    stock: 12,
    status: "متوفر",
    fresh: true,
    featured: true,
    art: "cheese-roumi",
    bg: "#fff6db",
    description: "جبنة رومي مصرية معتقة فاخرة بالوزن، بطعم قوي ومميز.",
    storage: "تحفظ في الثلاجة (2–6°م)",
    origin: "مصر",
  },
  {
    id: "CH-006",
    name: "جبنة شيدر أحمر",
    brand: "مستورد / وزن",
    category: "cheese",
    unit: "250 جم",
    price: 115,
    oldPrice: null,
    stock: 18,
    status: "متوفر",
    fresh: false,
    featured: true,
    art: "cheese-cheddar",
    bg: "#fff1e6",
    description: "جبنة شيدر حمراء مستوردة بالوزن، ممتازة للسندوتشات والبرجر.",
    storage: "تحفظ في الثلاجة",
    origin: "مستورد",
  },
  {
    id: "CH-007",
    name: "جبنة موزاريلا طبيعي",
    brand: "باندا",
    category: "cheese",
    unit: "300 جم",
    price: 110,
    oldPrice: null,
    stock: 25,
    status: "متوفر",
    fresh: false,
    featured: true,
    art: "cheese-mozzarella",
    bg: "#f4f6fb",
    description: "جبنة موزاريلا طبيعية سريعة الذوبان ومثالية للبيتزا والمعجنات.",
    storage: "تحفظ مجمدة أو مبردة",
    origin: "مصر",
  },
  {
    id: "CH-008",
    name: "جبنة مثلثات (8 قطع)",
    brand: "لاباش كيري",
    category: "cheese",
    unit: "120 جم",
    price: 46,
    oldPrice: null,
    stock: 60,
    status: "متوفر",
    fresh: false,
    featured: false,
    art: "cheese-cream",
    bg: "#edf4ff",
    description: "مثلثات جبنة كريمية ناعمة محبوبة لجميع أفراد الأسرة.",
    storage: "تحفظ في الثلاجة",
    origin: "مصر",
  },
  {
    id: "CH-009",
    name: "جبنة مربعات (6 قطع)",
    brand: "كيري",
    category: "cheese",
    unit: "108 جم",
    price: 68,
    oldPrice: null,
    stock: 32,
    status: "متوفر",
    fresh: false,
    featured: true,
    art: "cheese-cream",
    bg: "#eaf2ff",
    description: "مربعات جبنة كيري الكريمية الغنية بالكالسيوم.",
    storage: "تحفظ في الثلاجة",
    origin: "مستورد",
  },
  {
    id: "CH-010",
    name: "جبنة قريش طازجة",
    brand: "مزارع دينا",
    category: "cheese",
    unit: "500 جم",
    price: 58,
    oldPrice: null,
    stock: 15,
    status: "محدود",
    fresh: true,
    featured: true,
    art: "cheese-kareesh",
    bg: "#f1f9f4",
    description: "جبنة قريش طازجة غنية بالبروتين وقليلة الدسم.",
    storage: "تحفظ مبردة وتستهلك خلال أيام",
    origin: "مزارع دينا - مصر",
  },
  {
    id: "CH-011",
    name: "جبنة كريمي بطعم القشطة",
    brand: "بريزيدون",
    category: "cheese",
    unit: "240 جم",
    price: 92,
    oldPrice: null,
    stock: 20,
    status: "متوفر",
    fresh: false,
    featured: false,
    art: "cheese-cream",
    bg: "#f0f5ff",
    description: "جبنة كريمية سريعة الفرد بطعم القشطة الطبيعي.",
    storage: "تحفظ في الثلاجة",
    origin: "مصر",
  },

  // ================= ألبان وزبادي (10 أصناف) =================
  {
    id: "DR-001",
    name: "حليب كامل الدسم",
    brand: "جهينة",
    category: "dairy",
    unit: "1 لتر",
    price: 46,
    oldPrice: null,
    stock: 80,
    status: "متوفر",
    fresh: false,
    featured: true,
    art: "milk",
    bg: "#ebf5ff",
    description: "حليب كامل الدسم معبأ غني بالكالسيوم والفيتامينات.",
    storage: "يحفظ بارداً بعد الفتح",
    origin: "مصر",
  },
  {
    id: "DR-002",
    name: "حليب خالي الدسم",
    brand: "المراعي",
    category: "dairy",
    unit: "1 لتر",
    price: 49,
    oldPrice: null,
    stock: 50,
    status: "متوفر",
    fresh: false,
    featured: false,
    art: "milk",
    bg: "#eefaf8",
    description: "حليب نقي خالي الدسم مناسب للأنظمة الصحية.",
    storage: "يحفظ مبرداً بعد الفتح",
    origin: "مصر",
  },
  {
    id: "DR-003",
    name: "حليب طازج كامل الدسم",
    brand: "مزارع دينا",
    category: "dairy",
    unit: "850 مل",
    price: 54,
    oldPrice: null,
    stock: 25,
    status: "متوفر",
    fresh: true,
    featured: true,
    art: "milk",
    bg: "#f0faf4",
    description: "حليب بقري طازج طبيعي من مزارع دينا.",
    storage: "يحفظ مبرداً في الثلاجة",
    origin: "مزارع دينا - مصر",
  },
  {
    id: "DR-004",
    name: "حليب كامل الدسم",
    brand: "بخيره",
    category: "dairy",
    unit: "500 مل",
    price: 23,
    oldPrice: null,
    stock: 90,
    status: "متوفر",
    fresh: false,
    featured: false,
    art: "milk",
    bg: "#eef6ff",
    description: "حليب بخيره كامل الدسم بحجم اقتصادي يومي.",
    storage: "يحفظ بارداً بعد الفتح",
    origin: "مصر",
  },
  {
    id: "DR-005",
    name: "زبادي طبيعي (عبوة 6)",
    brand: "جهينة",
    category: "dairy",
    unit: "6×105 جم",
    price: 45,
    oldPrice: null,
    stock: 40,
    status: "متوفر",
    fresh: true,
    featured: true,
    art: "yogurt",
    bg: "#f0f7ff",
    description: "عبوة عائلية 6 أكواب من الزبادي الطبيعي الطازج.",
    storage: "يحفظ في الثلاجة",
    origin: "مصر",
  },
  {
    id: "DR-006",
    name: "زبادي يوناني سادة",
    brand: "المراعي",
    category: "dairy",
    unit: "150 جم",
    price: 28,
    oldPrice: null,
    stock: 22,
    status: "متوفر",
    fresh: true,
    featured: false,
    art: "yogurt",
    bg: "#f3f0ff",
    description: "زبادي يوناني كريمي عالي البروتين وقليل السكر.",
    storage: "يحفظ مبرداً",
    origin: "مصر",
  },
  {
    id: "DR-007",
    name: "رايب طبيعي",
    brand: "جهينة",
    category: "dairy",
    unit: "440 جم",
    price: 26,
    oldPrice: null,
    stock: 35,
    status: "متوفر",
    fresh: true,
    featured: false,
    art: "milk",
    bg: "#eaf8f2",
    description: "لبن رايب طبيعي منعش وخفيف على المعدة.",
    storage: "يحفظ مبرداً",
    origin: "مصر",
  },
  {
    id: "DR-008",
    name: "كريمة طهي",
    brand: "جهينة",
    category: "dairy",
    unit: "200 مل",
    price: 55,
    oldPrice: null,
    stock: 28,
    status: "متوفر",
    fresh: false,
    featured: false,
    art: "yogurt",
    bg: "#fffaf0",
    description: "كريمة طهي ناعمة للمكرونة والشوربات والصلصات الكريمية.",
    storage: "تحفظ مبردة بعد الفتح",
    origin: "مصر",
  },
  {
    id: "DR-009",
    name: "زبدة طبيعي غير مملحة",
    brand: "لورباك",
    category: "dairy",
    unit: "200 جم",
    price: 185,
    oldPrice: null,
    stock: 14,
    status: "محدود",
    fresh: false,
    featured: true,
    art: "butter",
    bg: "#fff8db",
    description: "زبدة لورباك الطبيعية غير المملحة للحلويات والطهي الفاخر.",
    storage: "تحفظ في الثلاجة أو الفريزر",
    origin: "مستورد",
  },
  {
    id: "DR-010",
    name: "سمن طبيعي بقري",
    brand: "شيراتون",
    category: "dairy",
    unit: "800 جم",
    price: 360,
    oldPrice: null,
    stock: 10,
    status: "متوفر",
    fresh: false,
    featured: true,
    art: "ghee",
    bg: "#fff5d6",
    description: "سمن طبيعي بقري نقي بنكهة غنية لجميع الأكلات والحلويات.",
    storage: "يحفظ في مكان بارد وجاف",
    origin: "مصر",
  },

  // ================= بقالة وسلع أساسية (10 أصناف) =================
  {
    id: "GR-001",
    name: "أرز مصري فاخر",
    brand: "الضحى",
    category: "grocery",
    unit: "1 كجم",
    price: 42,
    oldPrice: null,
    stock: 100,
    status: "متوفر",
    fresh: false,
    featured: true,
    art: "grocery",
    bg: "#f4f6f0",
    description: "أرز مصري أبيض حبة عريضة منقى بعناية وجودة عالية.",
    storage: "يحفظ في مكان جاف",
    origin: "مصر",
  },
  {
    id: "GR-002",
    name: "مكرونة أقلام",
    brand: "الملكة",
    category: "grocery",
    unit: "400 جم",
    price: 18,
    oldPrice: null,
    stock: 120,
    status: "متوفر",
    fresh: false,
    featured: false,
    art: "pasta",
    bg: "#fff5ea",
    description: "مكرونة أقلام مثالية للبشاميل والطواجن.",
    storage: "تحفظ في مكان جاف",
    origin: "مصر",
  },
  {
    id: "GR-003",
    name: "مكرونة اسباجتي",
    brand: "إيطاليانو",
    category: "grocery",
    unit: "400 جم",
    price: 25,
    oldPrice: null,
    stock: 85,
    status: "متوفر",
    fresh: false,
    featured: false,
    art: "pasta",
    bg: "#eef4ff",
    description: "مكرونة اسباجتي من قمح صلب ممتاز لا تعجن.",
    storage: "تحفظ في مكان جاف",
    origin: "مصر",
  },
  {
    id: "GR-004",
    name: "زيت ذرة نقي",
    brand: "عافية",
    category: "grocery",
    unit: "800 مل",
    price: 92,
    oldPrice: null,
    stock: 60,
    status: "متوفر",
    fresh: false,
    featured: true,
    art: "oil",
    bg: "#fff9dc",
    description: "زيت ذرة نقي وخفيف وصحي للطبخ والقلي.",
    storage: "يحفظ بعيداً عن الحرارة",
    origin: "مصر",
  },
  {
    id: "GR-005",
    name: "زيت عباد شمس",
    brand: "كريستال",
    category: "grocery",
    unit: "800 مل",
    price: 84,
    oldPrice: null,
    stock: 65,
    status: "متوفر",
    fresh: false,
    featured: true,
    art: "oil",
    bg: "#fff7d1",
    description: "زيت عباد شمس صافي مثالي لجميع الاستخدامات اليومية.",
    storage: "يحفظ بعيداً عن الحرارة المباشرة",
    origin: "مصر",
  },
  {
    id: "GR-006",
    name: "سكر أبيض ناعم",
    brand: "الأسرة",
    category: "grocery",
    unit: "1 كجم",
    price: 38,
    oldPrice: null,
    stock: 150,
    status: "متوفر",
    fresh: false,
    featured: false,
    art: "grocery",
    bg: "#f1f5f9",
    description: "سكر أبيض نقي سريع الذوبان للمشروبات والحلويات.",
    storage: "يحفظ في مكان جاف",
    origin: "مصر",
  },
  {
    id: "GR-007",
    name: "دقيق أبيض فاخر",
    brand: "الضحى",
    category: "grocery",
    unit: "1 كجم",
    price: 34,
    oldPrice: null,
    stock: 70,
    status: "متوفر",
    fresh: false,
    featured: false,
    art: "flour",
    bg: "#faf5ef",
    description: "دقيق أبيض فاخر لجميع المخبوزات والحلويات المنزلية.",
    storage: "يحفظ في مكان جاف وبارد",
    origin: "مصر",
  },
  {
    id: "GR-008",
    name: "تونة قطعة واحدة",
    brand: "صن شاين",
    category: "grocery",
    unit: "185 جم",
    price: 68,
    oldPrice: null,
    stock: 55,
    status: "متوفر",
    fresh: false,
    featured: true,
    art: "tuna",
    bg: "#e6f5fc",
    description: "تونة قطعة واحدة غنية بالأوميجا 3 وجاهزة للتقديم.",
    storage: "تحفظ مبردة بعد الفتح",
    origin: "مستورد",
  },
  {
    id: "GR-009",
    name: "صلصة طماطم",
    brand: "هاينز",
    category: "grocery",
    unit: "360 جم",
    price: 28,
    oldPrice: null,
    stock: 75,
    status: "متوفر",
    fresh: false,
    featured: false,
    art: "sauce",
    bg: "#ffeded",
    description: "معجون طماطم طبيعية مركزة لإضافة مذاق ولون غني.",
    storage: "تحفظ بالثلاجة بعد الفتح",
    origin: "مصر",
  },
  {
    id: "GR-010",
    name: "فول مدمس سادة",
    brand: "أمريكانا",
    category: "grocery",
    unit: "400 جم",
    price: 24,
    oldPrice: null,
    stock: 60,
    status: "متوفر",
    fresh: false,
    featured: false,
    art: "beans",
    bg: "#f5efe6",
    description: "فول مدمس سادة جاهز للتسخين والتتبيل على طريقتك.",
    storage: "يحفظ في مكان بارد وجاف",
    origin: "مصر",
  },

  // ================= مشروبات وسناكس (7 أصناف) =================
  {
    id: "BV-001",
    name: "شاي أسود ناعم",
    brand: "العروسة",
    category: "drinks",
    unit: "250 جم",
    price: 62,
    oldPrice: null,
    stock: 90,
    status: "متوفر",
    fresh: false,
    featured: true,
    art: "tea",
    bg: "#fdf2f0",
    description: "شاي أسود ناعم بمذاق مصري أصيل ولون غني.",
    storage: "يحفظ محكم الغلق",
    origin: "كيني معبأ في مصر",
  },
  {
    id: "BV-002",
    name: "نسكافيه كلاسيك",
    brand: "نستله",
    category: "drinks",
    unit: "95 جم",
    price: 145,
    oldPrice: null,
    stock: 35,
    status: "متوفر",
    fresh: false,
    featured: true,
    art: "coffee",
    bg: "#f6efe9",
    description: "قهوة سريعة الذوبان بنكهة كلاسيكية غنية ورائحة مميزة.",
    storage: "تحفظ محكمة الغلق في مكان جاف",
    origin: "مصر",
  },
  {
    id: "BV-003",
    name: "مياه معدنية (كرتونة 12)",
    brand: "نستله",
    category: "drinks",
    unit: "12×1.5 لتر",
    price: 110,
    oldPrice: null,
    stock: 40,
    status: "متوفر",
    fresh: false,
    featured: false,
    art: "water",
    bg: "#e8f6ff",
    description: "كرتونة مياه معدنية طبيعية متوازنة الأملاح (12 زجاجة).",
    storage: "تحفظ بعيداً عن أشعة الشمس",
    origin: "مصر",
  },
  {
    id: "BV-004",
    name: "عصير تفاح طبيعي",
    brand: "جهينة بيور",
    category: "drinks",
    unit: "1 لتر",
    price: 42,
    oldPrice: null,
    stock: 45,
    status: "متوفر",
    fresh: false,
    featured: false,
    art: "juice",
    bg: "#f2fae9",
    description: "عصير تفاح طبيعي 100% منعش بدون سكر مضاف.",
    storage: "يحفظ بارداً بعد الفتح",
    origin: "مصر",
  },
  {
    id: "BV-005",
    name: "توست قمح كامل",
    brand: "ريتش بيك",
    category: "drinks",
    unit: "380 جم",
    price: 36,
    oldPrice: null,
    stock: 28,
    status: "متوفر",
    fresh: true,
    featured: false,
    art: "bread",
    bg: "#f7eee5",
    description: "توست قمح كامل غني بالألياف ومناسب للفطار الصحي.",
    storage: "يحفظ محكم الغلق في مكان جاف",
    origin: "مصر",
  },
  {
    id: "BV-006",
    name: "بيض أبيض (كرتونة)",
    brand: "مزارع",
    category: "drinks",
    unit: "30 بيضة",
    price: 170,
    oldPrice: null,
    stock: 25,
    status: "متوفر",
    fresh: true,
    featured: true,
    art: "eggs",
    bg: "#fdf6ec",
    description: "كرتونة بيض أبيض طازج ومفروز يومياً (30 بيضة).",
    storage: "يحفظ في الثلاجة",
    origin: "مزارع مصرية",
  },
  {
    id: "BV-007",
    name: "رقائق شيبس عائلي",
    brand: "شيبسي",
    category: "drinks",
    unit: "110 جم",
    price: 18,
    oldPrice: null,
    stock: 80,
    status: "متوفر",
    fresh: false,
    featured: false,
    art: "chips",
    bg: "#fff4e0",
    description: "رقائق بطاطس مقرمشة بحجم عائلي لذيذ.",
    storage: "تحفظ في مكان جاف",
    origin: "مصر",
  },

  // ================= منظفات (4 أصناف) =================
  {
    id: "CL-001",
    name: "مسحوق غسيل أوتوماتيك",
    brand: "أريال",
    category: "cleaning",
    unit: "2.5 كجم",
    price: 245,
    oldPrice: null,
    stock: 30,
    status: "متوفر",
    fresh: false,
    featured: true,
    art: "detergent",
    bg: "#e9f6f2",
    description: "مسحوق غسيل أوتوماتيك بتركيبة قوية لإزالة البقع العنيدة.",
    storage: "يحفظ في مكان جاف بعيداً عن الأطفال",
    origin: "مصر",
  },
  {
    id: "CL-002",
    name: "سائل غسيل أطباق",
    brand: "بريل",
    category: "cleaning",
    unit: "1 لتر",
    price: 56,
    oldPrice: null,
    stock: 50,
    status: "متوفر",
    fresh: false,
    featured: false,
    art: "dishsoap",
    bg: "#e9f8ee",
    description: "سائل غسيل أطباق قوي على الدهون ولطيف على اليدين.",
    storage: "يحفظ بعيداً عن متناول الأطفال",
    origin: "مصر",
  },
  {
    id: "CL-003",
    name: "مناديل وجه (550 منديل)",
    brand: "فاين",
    category: "cleaning",
    unit: "3 علب",
    price: 95,
    oldPrice: null,
    stock: 45,
    status: "متوفر",
    fresh: false,
    featured: false,
    art: "tissues",
    bg: "#eef7ff",
    description: "عرض 3 علب مناديل وجه ناعمة ومعقمة (550 منديل للعلبة).",
    storage: "تحفظ في مكان جاف",
    origin: "مصر",
  },
  {
    id: "CL-004",
    name: "مبيض ومطهر ملابس",
    brand: "كلوركس",
    category: "cleaning",
    unit: "1 لتر",
    price: 38,
    oldPrice: null,
    stock: 40,
    status: "متوفر",
    fresh: false,
    featured: false,
    art: "bleach",
    bg: "#eef2ff",
    description: "مبيض ومطهر فعال لتنظيف الملابس البيضاء والأسطح.",
    storage: "يحفظ محكم الغلق بعيداً عن الأطفال",
    origin: "مصر",
  },
];

// رسومات SVG مخصصة وأنيقة للمنتجات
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
  grocery: `
    <svg viewBox="0 0 120 120" fill="none">
      <ellipse cx="60" cy="96" rx="34" ry="7" fill="#64748B" opacity="0.25"/>
      <path d="M32 30h56l6 62H26l6-62Z" fill="#FFFFFF" stroke="#0D7A4A" stroke-width="3" stroke-linejoin="round"/>
      <rect x="32" y="24" width="56" height="10" rx="4" fill="#0D7A4A"/>
      <circle cx="60" cy="64" r="14" fill="#E6F4EC"/>
      <path d="M53 64c2.5-5 11.5-5 14 0-2.5 5-11.5 5-14 0Z" fill="#0D7A4A"/>
    </svg>`,
  flour: `
    <svg viewBox="0 0 120 120" fill="none">
      <ellipse cx="60" cy="96" rx="34" ry="7" fill="#A16207" opacity="0.22"/>
      <path d="M30 28h60l6 64H24l6-64Z" fill="#FFFBEB" stroke="#B45309" stroke-width="3" stroke-linejoin="round"/>
      <rect x="30" y="22" width="60" height="10" rx="4" fill="#D97706"/>
      <circle cx="60" cy="62" r="15" fill="#FEF3C7"/>
      <path d="M60 51v22M52 57l8-6 8 6M52 66l8-6 8 6" stroke="#B45309" stroke-width="2.2" stroke-linecap="round"/>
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
  tuna: `
    <svg viewBox="0 0 120 120" fill="none">
      <ellipse cx="60" cy="92" rx="40" ry="8" fill="#0284C7" opacity="0.25"/>
      <rect x="20" y="44" width="80" height="42" rx="12" fill="#0284C7"/>
      <ellipse cx="60" cy="44" rx="40" ry="12" fill="#E0F2FE" stroke="#0369A1" stroke-width="2.5"/>
      <rect x="34" y="58" width="52" height="16" rx="6" fill="#FFFFFF"/>
      <path d="M48 66c6-5 14-5 20 0-6 5-14 5-20 0Zm20 0 6-4v8l-6-4Z" fill="#0284C7"/>
    </svg>`,
  beans: `
    <svg viewBox="0 0 120 120" fill="none">
      <ellipse cx="60" cy="96" rx="28" ry="6" fill="#78350F" opacity="0.25"/>
      <rect x="34" y="30" width="52" height="60" rx="8" fill="#D97706" stroke="#92400E" stroke-width="2.5"/>
      <ellipse cx="60" cy="30" rx="26" ry="7" fill="#E5E7EB" stroke="#9CA3AF" stroke-width="2"/>
      <rect x="34" y="50" width="52" height="26" fill="#FFFBEB"/>
      <ellipse cx="52" cy="63" rx="6" ry="4" fill="#92400E"/>
      <ellipse cx="68" cy="63" rx="6" ry="4" fill="#78350F"/>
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
      <ellipse cx="60" cy="98" rx="28" ry="6" fill="#16A34A" opacity="0.25"/>
      <rect x="36" y="28" width="48" height="66" rx="8" fill="#84CC16" stroke="#4D7C0F" stroke-width="3"/>
      <rect x="52" y="18" width="16" height="10" rx="3" fill="#4D7C0F"/>
      <circle cx="60" cy="62" r="15" fill="#FFFFFF"/>
      <circle cx="60" cy="63" r="9" fill="#EF4444"/>
      <path d="M60 54c2-4 7-5 9-2-3 4-7 4-9 2Z" fill="#16A34A"/>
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
  chips: `
    <svg viewBox="0 0 120 120" fill="none">
      <ellipse cx="60" cy="98" rx="34" ry="7" fill="#DC2626" opacity="0.24"/>
      <path d="M28 24h64l-6 70H34l-6-70Z" fill="#F59E0B" stroke="#B45309" stroke-width="3" stroke-linejoin="round"/>
      <rect x="26" y="20" width="68" height="10" rx="5" fill="#DC2626"/>
      <circle cx="60" cy="60" r="18" fill="#FEF08A"/>
      <path d="M50 62c6-8 14-8 20 0-6 6-14 6-20 0Z" fill="#EA580C"/>
    </svg>`,
  detergent: `
    <svg viewBox="0 0 120 120" fill="none">
      <ellipse cx="60" cy="96" rx="34" ry="7" fill="#0D7A4A" opacity="0.25"/>
      <rect x="28" y="24" width="64" height="68" rx="10" fill="#10B981" stroke="#047857" stroke-width="3"/>
      <circle cx="60" cy="60" r="18" fill="#FFFFFF"/>
      <circle cx="60" cy="60" r="11" fill="#34D399"/>
      <circle cx="60" cy="60" r="5" fill="#FFFFFF"/>
      <rect x="44" y="32" width="32" height="7" rx="3.5" fill="#FEF08A"/>
    </svg>`,
  dishsoap: `
    <svg viewBox="0 0 120 120" fill="none">
      <ellipse cx="60" cy="98" rx="26" ry="6" fill="#16A34A" opacity="0.25"/>
      <path d="M44 36h32l8 22v28a10 10 0 0 1-10 10H46a10 10 0 0 1-10-10V58l8-22Z" fill="#22C55E" stroke="#15803D" stroke-width="3"/>
      <rect x="48" y="20" width="24" height="16" rx="5" fill="#15803D"/>
      <rect x="42" y="58" width="36" height="22" rx="6" fill="#FFFFFF"/>
      <circle cx="60" cy="69" r="6" fill="#FACC15"/>
    </svg>`,
  tissues: `
    <svg viewBox="0 0 120 120" fill="none">
      <ellipse cx="60" cy="94" rx="40" ry="8" fill="#2563EB" opacity="0.22"/>
      <path d="M48 48c0-16 8-24 12-24s12 8 12 24H48Z" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
      <rect x="20" y="48" width="80" height="40" rx="10" fill="#3B82F6" stroke="#1D4ED8" stroke-width="3"/>
      <rect x="34" y="60" width="52" height="16" rx="6" fill="#DBEAFE"/>
    </svg>`,
  bleach: `
    <svg viewBox="0 0 120 120" fill="none">
      <ellipse cx="60" cy="98" rx="26" ry="6" fill="#4F46E5" opacity="0.25"/>
      <path d="M46 34h28l6 20v32a10 10 0 0 1-10 10H50a10 10 0 0 1-10-10V54l6-20Z" fill="#E0E7FF" stroke="#4338CA" stroke-width="3"/>
      <rect x="49" y="18" width="22" height="16" rx="4" fill="#4338CA"/>
      <rect x="42" y="56" width="36" height="24" rx="6" fill="#4F46E5"/>
      <path d="M60 61l3 6 6 1-4.5 4 1 6L60 75l-5.5 3 1-6L51 68l6-1 3-6Z" fill="#FFFFFF"/>
    </svg>`,
};
