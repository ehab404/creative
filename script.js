/* =========================================================
   بداية (Bidaya) — Multi-Vendor Arabic Marketplace Engine
   ========================================================= */

const STORAGE_KEY = "bidaya_marketplace_v1";
const FREE_SHIPPING_THRESHOLD = 600;
const STANDARD_SHIPPING_FEE = 50;
const EXPRESS_SHIPPING_FEE = 85;

const CATEGORIES = [
  "الكل",
  "عناية بالبشرة",
  "خزف وفخار",
  "قهوة مختصة",
  "شموع معطرة",
  "منسوجات يدوية",
  "إكسسوارات"
];

const ORDER_STATUSES = [
  "تم الاستلام",
  "قيد التجهيز",
  "خرج للتوصيل",
  "تم التسليم"
];

const ART_PRESETS = [
  { key: "oilBottle", label: "زجاجة زيت" },
  { key: "serumDropper", label: "سيروم قطارة" },
  { key: "pumpBottle", label: "عبوة بامب" },
  { key: "balmJar", label: "برطمان كريم" },
  { key: "ceramicMug", label: "كوب فخاري" },
  { key: "ceramicVase", label: "مزهرية خزف" },
  { key: "coffeeBag", label: "عبوة قهوة" },
  { key: "candleJar", label: "شمعة زجاجية" },
  { key: "linenStack", label: "منسوجات كتان" }
];

/* ---------- الرسومات المتجهة المدمجة (بدون صور خارجية) ---------- */
function getHeroArtwork() {
  return `
  <svg viewBox="0 0 800 720" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="wallGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#e3ded6"/>
        <stop offset="55%" stop-color="#cbc6be"/>
        <stop offset="100%" stop-color="#b4afa6"/>
      </linearGradient>
      <radialGradient id="sunWash" cx="35%" cy="22%" r="60%">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.48"/>
        <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="potGrad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#4e4742"/>
        <stop offset="50%" stop-color="#6b615a"/>
        <stop offset="100%" stop-color="#3c3531"/>
      </linearGradient>
      <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="16"/>
      </filter>
    </defs>
    <rect width="800" height="720" fill="url(#wallGrad)"/>
    <rect width="800" height="720" fill="url(#sunWash)"/>
    <!-- خطوط معمارية ناعمة -->
    <rect x="650" y="0" width="150" height="720" fill="#a8a39a" opacity="0.28"/>
    <line x1="650" y1="0" x2="650" y2="720" stroke="#7d776f" stroke-width="2" opacity="0.35"/>
    <rect x="0" y="590" width="800" height="130" fill="#aba49a" opacity="0.42"/>
    <ellipse cx="385" cy="610" rx="190" ry="26" fill="#3a332f" opacity="0.2" filter="url(#softShadow)"/>
    <!-- ظلال الأوراق على الجدار -->
    <g fill="#6d6860" opacity="0.14" transform="translate(-32,16)">
      <ellipse cx="355" cy="240" rx="95" ry="62" transform="rotate(-14 355 240)"/>
      <ellipse cx="450" cy="270" rx="80" ry="48" transform="rotate(18 450 270)"/>
      <ellipse cx="320" cy="310" rx="70" ry="44" transform="rotate(-22 320 310)"/>
    </g>
    <!-- الأصيص -->
    <path d="M295 535 L475 535 L455 618 C452 628 318 628 315 618 Z" fill="url(#potGrad)"/>
    <rect x="285" y="522" width="200" height="18" rx="6" fill="#5b534d"/>
    <!-- الجذع والأغصان -->
    <path d="M385 526 C380 460 398 410 388 355 C382 320 350 295 330 250 M388 390 C425 360 450 320 470 265 M382 420 C340 395 300 375 268 332 M392 340 C412 290 415 240 400 185"
          fill="none" stroke="#6d5d4e" stroke-width="11" stroke-linecap="round"/>
    <!-- الأوراق النباتية -->
    <g>
      <circle cx="330" cy="220" r="64" fill="#637659"/>
      <circle cx="405" cy="195" r="72" fill="#55684c"/>
      <circle cx="480" cy="255" r="66" fill="#687a5e"/>
      <circle cx="280" cy="300" r="62" fill="#5f7254"/>
      <circle cx="375" cy="275" r="78" fill="#738768"/>
      <circle cx="435" cy="315" r="56" fill="#4f6146"/>
      <circle cx="245" cy="335" r="44" fill="#7e9172"/>
      <circle cx="515" cy="295" r="46" fill="#586b4e"/>
      <circle cx="348" cy="168" r="44" fill="#829676"/>
      <circle cx="458" cy="175" r="40" fill="#788c6d"/>
      <!-- إضاءة خفيفة فوق الأوراق -->
      <circle cx="350" cy="200" r="10" fill="#b7c6a9" opacity="0.55"/>
      <circle cx="418" cy="170" r="12" fill="#c3d2b6" opacity="0.5"/>
      <circle cx="395" cy="255" r="14" fill="#b4c4a6" opacity="0.4"/>
      <circle cx="290" cy="285" r="11" fill="#c1cfb3" opacity="0.45"/>
      <circle cx="482" cy="238" r="10" fill="#aec0a0" opacity="0.45"/>
      <circle cx="318" cy="322" r="9" fill="#9fb292" opacity="0.5"/>
    </g>
    <!-- زجاجتان أنيقتان على الرف -->
    <g transform="translate(515, 495)">
      <rect x="0" y="34" width="54" height="86" rx="14" fill="#8f5d24" opacity="0.92"/>
      <rect x="6" y="54" width="42" height="36" rx="3" fill="#f3ece2"/>
      <rect x="17" y="14" width="20" height="20" rx="3" fill="#2e2228"/>
      <rect x="23" y="2" width="8" height="14" rx="4" fill="#2e2228"/>
    </g>
    <g transform="translate(585, 512)">
      <rect x="0" y="18" width="48" height="85" rx="12" fill="#f4eee6"/>
      <rect x="14" y="0" width="20" height="18" rx="4" fill="#2e2228"/>
      <rect x="6" y="42" width="36" height="30" rx="2" fill="#2e2228" opacity="0.1"/>
    </g>
  </svg>`;
}

function getProductSvg(artKey, bg = "#ece3d7", accent = "#8c5b24") {
  const baseDefs = `
    <defs>
      <linearGradient id="bg_${artKey}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bg}"/>
        <stop offset="100%" stop-color="#dfd3c3"/>
      </linearGradient>
    </defs>
    <rect width="400" height="420" fill="url(#bg_${artKey})"/>
    <ellipse cx="200" cy="348" rx="92" ry="18" fill="#2e2228" opacity="0.11"/>
  `;

  const scenes = {
    oilBottle: `
      <rect x="148" y="160" width="104" height="180" rx="26" fill="${accent}"/>
      <rect x="158" y="176" width="14" height="142" rx="7" fill="#fff" opacity="0.22"/>
      <rect x="156" y="218" width="88" height="72" rx="4" fill="#f6efe5"/>
      <text x="200" y="250" text-anchor="middle" font-family="serif" font-size="22" font-weight="700" fill="#2e2228">بداية</text>
      <text x="200" y="272" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#76686e">BOTANICAL OIL</text>
      <rect x="178" y="132" width="44" height="30" rx="6" fill="#2a2025"/>
      <path d="M192 132 L192 108 L156 108 L156 118 L184 118 L184 132 Z" fill="#2a2025"/>
      <rect x="176" y="102" width="48" height="12" rx="6" fill="#3a2e34"/>
      <path d="M278 290 C305 245 318 220 330 202" fill="none" stroke="#6c7f62" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="305" cy="242" rx="16" ry="7" transform="rotate(-35 305 242)" fill="#7f9374"/>
      <ellipse cx="322" cy="218" rx="14" ry="6" transform="rotate(-25 322 218)" fill="#6c7f62"/>
    `,
    serumDropper: `
      <rect x="154" y="178" width="92" height="162" rx="20" fill="${accent}"/>
      <rect x="164" y="190" width="12" height="132" rx="6" fill="#fff" opacity="0.24"/>
      <rect x="154" y="224" width="92" height="74" fill="#2b2126"/>
      <text x="200" y="256" text-anchor="middle" font-family="serif" font-size="18" fill="#f3e6d0">سيروم ليلي</text>
      <text x="200" y="276" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#c9baab">30 ML • PURE</text>
      <rect x="176" y="148" width="48" height="32" rx="5" fill="#241c20"/>
      <rect x="184" y="104" width="32" height="46" rx="16" fill="#1f171b"/>
      <circle cx="115" cy="312" r="24" fill="#d9c6af" opacity="0.7"/>
      <circle cx="290" cy="322" r="18" fill="#c9a579" opacity="0.6"/>
    `,
    pumpBottle: `
      <rect x="152" y="138" width="96" height="202" rx="24" fill="#fbf7f1"/>
      <rect x="152" y="138" width="96" height="202" rx="24" fill="none" stroke="#d9cdc0" stroke-width="2"/>
      <rect x="162" y="156" width="12" height="165" rx="6" fill="#fff" opacity="0.8"/>
      <text x="200" y="228" text-anchor="middle" font-family="serif" font-size="28" font-weight="700" fill="#2e2228">SR</text>
      <text x="200" y="254" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#76686e">OAT FLUID</text>
      <rect x="168" y="280" width="64" height="3" rx="2" fill="${accent}"/>
      <rect x="174" y="96" width="52" height="44" rx="10" fill="#ece3d8"/>
      <path d="M188 96 L188 86 L236 86 L236 96 Z" fill="#dfd2c3"/>
    `,
    balmJar: `
      <rect x="128" y="210" width="144" height="128" rx="22" fill="#463322"/>
      <rect x="138" y="226" width="16" height="94" rx="8" fill="#fff" opacity="0.16"/>
      <rect x="128" y="246" width="144" height="58" fill="#e9dfcc"/>
      <text x="200" y="274" text-anchor="middle" font-family="serif" font-size="20" font-weight="700" fill="#2e2228">بلسم مُرمم</text>
      <text x="200" y="292" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#706154">SHEA &amp; CALENDULA</text>
      <ellipse cx="200" cy="212" rx="74" ry="18" fill="${accent}"/>
      <circle cx="290" cy="296" r="46" fill="#d9c64b" stroke="#b9a533" stroke-width="5"/>
      <circle cx="290" cy="296" r="32" fill="none" stroke="#c8b43d" stroke-width="2"/>
    `,
    ceramicMug: `
      <path d="M140 198 L250 198 L242 325 C240 338 150 338 148 325 Z" fill="#f7f2ea" stroke="#d5c6b5" stroke-width="2"/>
      <path d="M248 220 C292 220 294 294 244 294" fill="none" stroke="#e9dfd0" stroke-width="18" stroke-linecap="round"/>
      <path d="M142 292 L248 292 L242 325 C240 338 150 338 148 325 Z" fill="${accent}"/>
      <ellipse cx="195" cy="198" rx="55" ry="12" fill="#e4d8c8"/>
      <ellipse cx="195" cy="198" rx="46" ry="8" fill="#6f4e37"/>
      <circle cx="174" cy="252" r="3" fill="#b8a898"/>
      <circle cx="212" cy="264" r="2.5" fill="#b8a898"/>
      <circle cx="190" cy="272" r="2" fill="#b8a898"/>
    `,
    ceramicVase: `
      <path d="M174 128 L226 128 L220 176 C268 205 276 292 246 334 L154 334 C124 292 132 205 180 176 Z" fill="${accent}"/>
      <ellipse cx="200" cy="128" rx="26" ry="7" fill="#3a2f29" opacity="0.35"/>
      <path d="M196 128 C190 88 214 70 228 52 M194 128 C182 95 162 80 148 64" fill="none" stroke="#6c7f62" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="222" cy="64" rx="18" ry="8" transform="rotate(-35 222 64)" fill="#7d9172"/>
      <ellipse cx="158" cy="74" rx="16" ry="7" transform="rotate(28 158 74)" fill="#6c7f62"/>
      <path d="M150 286 Q200 302 250 286" fill="none" stroke="#f5eee5" stroke-width="3" opacity="0.7"/>
    `,
    coffeeBag: `
      <path d="M126 112 L274 112 L286 332 L114 332 Z" fill="${accent}"/>
      <path d="M126 112 L274 112 L268 136 L132 136 Z" fill="#2b2025" opacity="0.24"/>
      <rect x="144" y="172" width="112" height="114" rx="8" fill="#f7f1e7"/>
      <circle cx="200" cy="206" r="14" fill="#6f4e37"/>
      <path d="M196 194 Q202 206 196 218" fill="none" stroke="#f7f1e7" stroke-width="2.5"/>
      <text x="200" y="246" text-anchor="middle" font-family="serif" font-size="20" font-weight="700" fill="#2e2228">محمصة فجر</text>
      <text x="200" y="268" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#76686e">SINGLE ORIGIN • 250G</text>
    `,
    candleJar: `
      <rect x="134" y="180" width="132" height="156" rx="16" fill="#f5ede3" opacity="0.88" stroke="#cbbba8" stroke-width="2"/>
      <rect x="134" y="218" width="132" height="118" rx="12" fill="${accent}" opacity="0.28"/>
      <ellipse cx="200" cy="182" rx="64" ry="12" fill="#fbf6ef"/>
      <line x1="200" y1="180" x2="200" y2="152" stroke="#2e2228" stroke-width="3"/>
      <path d="M200 108 C218 132 216 154 200 158 C184 154 182 132 200 108 Z" fill="#e6a244"/>
      <path d="M200 124 C208 136 208 148 200 152 C192 148 192 136 200 124 Z" fill="#fff3c4"/>
      <rect x="150" y="232" width="100" height="58" rx="4" fill="#fff"/>
      <text x="200" y="262" text-anchor="middle" font-family="serif" font-size="17" font-weight="700" fill="#2e2228">نور الشمع</text>
      <text x="200" y="279" text-anchor="middle" font-family="sans-serif" font-size="9" fill="#76686e">SOY WAX • FIG</text>
    `,
    linenStack: `
      <rect x="106" y="266" width="188" height="62" rx="14" fill="${accent}"/>
      <rect x="114" y="212" width="172" height="58" rx="14" fill="#e8ddd0"/>
      <rect x="122" y="162" width="156" height="54" rx="14" fill="#f7f2ea" stroke="#d9cdbe" stroke-width="2"/>
      <rect x="190" y="162" width="20" height="166" fill="#2e2228" opacity="0.22"/>
      <path d="M180 162 C182 142 200 146 200 162 C200 146 218 142 220 162" fill="none" stroke="#6c7f62" stroke-width="4" stroke-linecap="round"/>
    `
  };

  return `<svg viewBox="0 0 400 420" xmlns="http://www.w3.org/2000/svg">${baseDefs}${scenes[artKey] || scenes.oilBottle}</svg>`;
}

/* ---------- البيانات الافتراضية ---------- */
function createDefaultState() {
  return {
    activeStoreId: "s1",
    stores: [
      {
        id: "s1",
        name: "سُوريل للطبيعة",
        tagline: "زيوت نباتية معصورة على البارد وعناية هادئة للبشرة",
        city: "القاهرة",
        color: "#6c7f62",
        founded: "2025"
      },
      {
        id: "s2",
        name: "طين وروح",
        tagline: "خزف وفخار يدوي مشكّل بعناية لبيتك اليومي",
        city: "الفيوم",
        color: "#9a6648",
        founded: "2024"
      },
      {
        id: "s3",
        name: "محمصة فجر",
        tagline: "حبوب قهوة مختصة محمّصة محلياً بدفعات صغيرة",
        city: "الإسكندرية",
        color: "#5c4033",
        founded: "2025"
      },
      {
        id: "s4",
        name: "نور الشمع",
        tagline: "شموع شمع الصويا والعسل الطبيعي بروائح دافئة",
        city: "الجيزة",
        color: "#b78342",
        founded: "2026"
      },
      {
        id: "s5",
        name: "خيوط الدار",
        tagline: "مفارش ومنسوجات كتان طبيعي بألوان الأرض",
        city: "المنصورة",
        color: "#4d5e66",
        founded: "2025"
      }
    ],
    products: [
      {
        id: "p1", storeId: "s1", name: "زيت الجسم النباتي المعصور", category: "عناية بالبشرة",
        price: 420, oldPrice: 495, badge: "عرض", stock: 18, sold: 64, createdAt: 1001,
        short: "زيت جسم خفيف بزهرة النيرولي يمتص بسرعة ويمنح ترطيباً عميقاً طوال اليوم.",
        artKey: "oilBottle", bg: "#eee2cf", accent: "#a86f28",
        swatches: ["#2e2228", "#a86f28", "#d7c3a8"], imageUrl: ""
      },
      {
        id: "p2", storeId: "s1", name: "سيروم الورد البري الليلي", category: "عناية بالبشرة",
        price: 385, oldPrice: 0, badge: "جديد", stock: 14, sold: 41, createdAt: 1012,
        short: "تركيبة ليلية مركزة بفيتامينات طبيعية لتوحيد لون البشرة وتهدئة الاحمرار.",
        artKey: "serumDropper", bg: "#e8dfd5", accent: "#6d4822",
        swatches: ["#2e2228", "#b46d57", "#e3c9a8"], imageUrl: ""
      },
      {
        id: "p3", storeId: "s1", name: "كريم حليب الشوفان اليومي", category: "عناية بالبشرة",
        price: 290, oldPrice: 0, badge: "الأكثر مبيعاً", stock: 25, sold: 92, createdAt: 1005,
        short: "مرطب يومي خالٍ من العطور الصناعية في عبوة قابلة لإعادة التعبئة.",
        artKey: "pumpBottle", bg: "#e5e6de", accent: "#8c9c80",
        swatches: ["#e6dfd3", "#b8aa98", "#7d8f72"], imageUrl: ""
      },
      {
        id: "p4", storeId: "s1", name: "بلسم الكالينديولا المُرمم", category: "عناية بالبشرة",
        price: 240, oldPrice: 280, badge: "عرض", stock: 20, sold: 57, createdAt: 1008,
        short: "بلسم متعدد الاستخدامات للبشرة الجافة والشفاه بزبدة الشيا الخام.",
        artKey: "balmJar", bg: "#efe9d6", accent: "#cbb53e",
        swatches: ["#d8c34c", "#5b4129", "#ede3cc"], imageUrl: ""
      },
      {
        id: "p5", storeId: "s2", name: "كوب فخار يدوي ملمس حجري", category: "خزف وفخار",
        price: 210, oldPrice: 0, badge: "الأكثر مبيعاً", stock: 12, sold: 78, createdAt: 1003,
        short: "كوب قهوة سعة 220 مل مصنوع ومزجّج يدوياً بتفاصيل طبيعية فريدة.",
        artKey: "ceramicMug", bg: "#e9dfd3", accent: "#9a6648",
        swatches: ["#f5eee4", "#9a6648", "#655852"], imageUrl: ""
      },
      {
        id: "p6", storeId: "s2", name: "مزهرية خزف بلون الرمل", category: "خزف وفخار",
        price: 360, oldPrice: 430, badge: "عرض", stock: 7, sold: 33, createdAt: 1009,
        short: "قطعة ديكور بسيطة تناسب الغصون المجففة والطاولات الخشبية الدافئة.",
        artKey: "ceramicVase", bg: "#e4e0d8", accent: "#b89f82",
        swatches: ["#b89f82", "#756a62", "#efe9df"], imageUrl: ""
      },
      {
        id: "p7", storeId: "s3", name: "قهوة إثيوبية مختصة 250 جم", category: "قهوة مختصة",
        price: 315, oldPrice: 0, badge: "جديد", stock: 30, sold: 69, createdAt: 1011,
        short: "محمّصة حديثاً بإيحاءات الفواكه الحمراء والشوكولاتة الداكنة المتوازنة.",
        artKey: "coffeeBag", bg: "#e5dbd0", accent: "#5c4033",
        swatches: ["#5c4033", "#8c6148", "#2d211b"], imageUrl: ""
      },
      {
        id: "p8", storeId: "s3", name: "خلطة فجر للإسبريسو", category: "قهوة مختصة",
        price: 285, oldPrice: 330, badge: "عرض", stock: 22, sold: 84, createdAt: 1004,
        short: "قوام كريمي كثيف وحلاوة كراميل طبيعية مناسبة لمشروبات الحليب.",
        artKey: "coffeeBag", bg: "#e0d8cf", accent: "#78533e",
        swatches: ["#78533e", "#3c2b22"], imageUrl: ""
      },
      {
        id: "p9", storeId: "s4", name: "شمعة التين وخشب الأرز", category: "شموع معطرة",
        price: 270, oldPrice: 0, badge: "الأكثر مبيعاً", stock: 16, sold: 71, createdAt: 1006,
        short: "شمع صويا طبيعي بفتيل قطني يمنح حتى 45 ساعة من العطر الهادئ.",
        artKey: "candleJar", bg: "#ece4d9", accent: "#8d6b47",
        swatches: ["#f5eee4", "#8d6b47", "#5b6d54"], imageUrl: ""
      },
      {
        id: "p10", storeId: "s4", name: "شمعة الفانيليا واللافندر", category: "شموع معطرة",
        price: 255, oldPrice: 310, badge: "عرض", stock: 19, sold: 45, createdAt: 1010,
        short: "مثالية لطقوس المساء والاسترخاء داخل غرف النوم والمكاتب الصغيرة.",
        artKey: "candleJar", bg: "#e6e2e8", accent: "#7e6b88",
        swatches: ["#7e6b88", "#e5dcd0"], imageUrl: ""
      },
      {
        id: "p11", storeId: "s5", name: "طقم مناديل سفرة كتان طبيعي", category: "منسوجات يدوية",
        price: 340, oldPrice: 0, badge: "جديد", stock: 15, sold: 28, createdAt: 1013,
        short: "4 قطع من الكتان المغسول مسبقاً تزداد نعومة مع كل غسلة.",
        artKey: "linenStack", bg: "#e6e1d8", accent: "#6d7d6e",
        swatches: ["#6d7d6e", "#d6cbb9", "#f5efe6"], imageUrl: ""
      },
      {
        id: "p12", storeId: "s5", name: "مفرش طاولة بأطراف محاكة", category: "منسوجات يدوية",
        price: 490, oldPrice: 570, badge: "عرض", stock: 9, sold: 36, createdAt: 1007,
        short: "مفرش منسوج يدوياً بألوان أرضية دافئة يناسب طاولات 6 أشخاص.",
        artKey: "linenStack", bg: "#eae2d8", accent: "#9e7c5a",
        swatches: ["#9e7c5a", "#e8dfd2", "#4e443c"], imageUrl: ""
      }
    ],
    coupons: [
      { id: "c1", code: "BIDAYA10", type: "percent", value: 10, minOrder: 200, active: true },
      { id: "c2", code: "SAVE100", type: "fixed", value: 100, minOrder: 700, active: true },
      { id: "c3", code: "FREESHIP", type: "freeship", value: 0, minOrder: 250, active: true }
    ],
    orders: [
      {
        id: "BDY-1042",
        createdAt: "2026-12-21T14:30:00",
        status: "قيد التجهيز",
        customer: {
          name: "مريم حسن",
          phone: "01023456789",
          email: "mariam@example.com",
          gov: "القاهرة",
          address: "المعادي، شارع 9، عمارة 14",
          notes: ""
        },
        shippingSpeed: "standard",
        paymentMethod: "cod",
        couponCode: "BIDAYA10",
        subtotal: 630,
        discount: 63,
        shippingFee: 0,
        total: 567,
        items: [
          { productId: "p1", storeId: "s1", name: "زيت الجسم النباتي المعصور", price: 420, qty: 1 },
          { productId: "p5", storeId: "s2", name: "كوب فخار يدوي ملمس حجري", price: 210, qty: 1 }
        ]
      }
    ],
    cart: [],
    appliedCoupon: null
  };
}

let state = loadState();
let ui = {
  category: "الكل",
  storeFilter: null,
  offersOnly: false,
  search: "",
  sort: "featured",
  sellerTab: "overview",
  editingProductId: null,
  checkoutStep: 1,
  uploadedImageData: ""
};

/* ---------- التخزين والأدوات المساعدة ---------- */
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw);
    if (!parsed.stores || !parsed.products) return createDefaultState();
    return parsed;
  } catch {
    return createDefaultState();
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    showToast("تنبيه: مساحة التخزين المحلية ممتلئة. جرّب صورة أصغر حجماً.");
  }
}

function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatPrice(n) {
  return `${Math.round(Number(n) || 0).toLocaleString("en-US")} ج.م`;
}

function getStore(storeId) {
  return state.stores.find((s) => s.id === storeId) || { name: "متجر مستقل", color: "#6c7f62", city: "—" };
}

function renderMedia(product) {
  if (product.imageUrl) {
    return `<img src="${esc(product.imageUrl)}" alt="${esc(product.name)}" />`;
  }
  return getProductSvg(product.artKey || "oilBottle", product.bg || "#ece3d7", product.accent || "#8c5b24");
}

function showToast(msg) {
  const wrap = document.getElementById("toastContainer");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  wrap.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transition = "opacity 0.25s";
    setTimeout(() => el.remove(), 260);
  }, 2800);
}

/* ---------- حسابات السلة والكوبونات ---------- */
function calcCartTotals(shippingSpeed = "standard") {
  const cleanItems = state.cart
    .map((ci) => {
      const p = state.products.find((pr) => pr.id === ci.productId);
      if (!p) return null;
      return { ...ci, product: p };
    })
    .filter(Boolean);

  const subtotal = cleanItems.reduce((sum, x) => sum + x.product.price * x.qty, 0);
  let discount = 0;
  let freeShipByCoupon = false;
  let activeCoupon = null;

  if (state.appliedCoupon) {
    const c = state.coupons.find(
      (cp) => cp.code.toUpperCase() === state.appliedCoupon.toUpperCase() && cp.active
    );
    if (c && subtotal >= c.minOrder) {
      activeCoupon = c;
      if (c.type === "percent") discount = Math.round((subtotal * c.value) / 100);
      if (c.type === "fixed") discount = Math.min(subtotal, c.value);
      if (c.type === "freeship") freeShipByCoupon = true;
    }
  }

  let shippingFee = 0;
  if (subtotal > 0) {
    const baseFee = shippingSpeed === "express" ? EXPRESS_SHIPPING_FEE : STANDARD_SHIPPING_FEE;
    if (subtotal >= FREE_SHIPPING_THRESHOLD || freeShipByCoupon) {
      shippingFee = shippingSpeed === "express" ? EXPRESS_SHIPPING_FEE - STANDARD_SHIPPING_FEE : 0;
    } else {
      shippingFee = baseFee;
    }
  }

  const total = Math.max(0, subtotal - discount + shippingFee);
  const count = cleanItems.reduce((s, x) => s + x.qty, 0);

  return { items: cleanItems, subtotal, discount, shippingFee, total, count, activeCoupon };
}

/* ---------- العرض الرئيسي ---------- */
function renderHero() {
  //document.getElementById("heroArtStage").innerHTML = getHeroArtwork();
  document.getElementById("heroStoresCount").textContent = state.stores.length;
  document.getElementById("heroProductsCount").textContent = state.products.length;
}

function renderStores() {
  const grid = document.getElementById("storesGrid");
  const cards = state.stores
    .map((s) => {
      const count = state.products.filter((p) => p.storeId === s.id).length;
      const isActive = ui.storeFilter === s.id;
      const letter = (s.name || "ب").trim().charAt(0);
      return `
        <button type="button" class="store-card ${isActive ? "active" : ""}" data-store-filter="${esc(s.id)}">
          <div class="store-avatar" style="background:${esc(s.color || "#6c7f62")}">${esc(letter)}</div>
          <h3>${esc(s.name)}</h3>
          <p>${esc(s.tagline)}</p>
          <div class="store-meta">
            <span>${esc(s.city)}</span>
            <span>${count} منتجات</span>
          </div>
        </button>`;
    })
    .join("");

  const addCard = `
    <button type="button" class="store-card store-card-add" data-open="seller">
      <strong style="font-size:1.6rem;">+</strong>
      <h3>افتح متجرك هنا</h3>
      <p>انشر منتجاتك وضع أسعارك وعروضك الخاصة مجاناً.</p>
    </button>`;

  grid.innerHTML = cards + addCard;
}

function renderCategories() {
  const wrap = document.getElementById("categoryTabs");
  wrap.innerHTML = CATEGORIES.map(
    (c) => `<button type="button" class="cat-tab ${ui.category === c ? "active" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`
  ).join("");
}

function getFilteredProducts() {
  let list = [...state.products];

  if (ui.category !== "الكل") {
    list = list.filter((p) => p.category === ui.category);
  }
  if (ui.storeFilter) {
    list = list.filter((p) => p.storeId === ui.storeFilter);
  }
  if (ui.offersOnly) {
    list = list.filter((p) => p.oldPrice > p.price || p.badge === "عرض");
  }
  if (ui.search.trim()) {
    const q = ui.search.trim().toLowerCase();
    list = list.filter((p) => {
      const store = getStore(p.storeId);
      return (
        p.name.toLowerCase().includes(q) ||
        p.short.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        store.name.toLowerCase().includes(q)
      );
    });
  }

  switch (ui.sort) {
    case "price-asc":
      list.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      list.sort((a, b) => b.price - a.price);
      break;
    case "bestseller":
      list.sort((a, b) => (b.sold || 0) - (a.sold || 0));
      break;
    case "newest":
      list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      break;
    default:
      break;
  }

  return list;
}

function renderProducts() {
  const grid = document.getElementById("productsGrid");
  const list = getFilteredProducts();

  const note = document.getElementById("activeFilterNote");
  const notes = [];
  if (ui.storeFilter) notes.push(`المتجر: ${getStore(ui.storeFilter).name}`);
  if (ui.offersOnly) notes.push("العروض فقط");
  if (ui.search.trim()) notes.push(`بحث: "${ui.search.trim()}"`);

  if (notes.length) {
    note.hidden = false;
    document.getElementById("activeFilterLabel").textContent = notes.join(" • ");
  } else {
    note.hidden = true;
  }

  document.getElementById("offersOnlyBtn").classList.toggle("active", ui.offersOnly);

  if (!list.length) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1">لا توجد منتجات مطابقة لبحثك حالياً. جرّب إزالة التصفية.</div>`;
    return;
  }

  grid.innerHTML = list
    .map((p) => {
      const store = getStore(p.storeId);
      const badgeClass =
        p.badge === "عرض" || p.oldPrice > p.price ? "offer" : p.badge === "الأكثر مبيعاً" ? "best" : "";
      const discountPct =
        p.oldPrice > p.price ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100) : 0;
      const badgeText = discountPct > 0 ? `خصم ${discountPct}%` : p.badge;
      const swatches = (p.swatches || ["#2e2228", "#b9a896"])
        .slice(0, 3)
        .map((hex) => `<span class="swatch-dot" style="background:${esc(hex)}"></span>`)
        .join("");

      return `
        <article class="product-card">
          <div class="product-stage" data-quickview="${esc(p.id)}">
            ${badgeText ? `<span class="product-badge ${badgeClass}">${esc(badgeText)}</span>` : ""}
            ${renderMedia(p)}
          </div>
          <div class="product-body">
            <div class="product-swatches-row">
              <div class="swatches">${swatches}</div>
              <span class="product-store-tag">${esc(store.name)}</span>
            </div>
            <h3 class="product-title" data-quickview="${esc(p.id)}">${esc(p.name)}</h3>
            <p class="product-short">${esc(p.short)}</p>
            <div class="product-foot">
              <div class="price-block">
                <span class="price-now">${formatPrice(p.price)}</span>
                ${p.oldPrice > p.price ? `<span class="price-old">${formatPrice(p.oldPrice)}</span>` : ""}
              </div>
              <button type="button" class="add-cart-pill" data-add-cart="${esc(p.id)}">+ للسلة</button>
            </div>
          </div>
        </article>`;
    })
    .join("");
}

function renderCart() {
  const { items, subtotal, discount, shippingFee, total, count, activeCoupon } = calcCartTotals();

  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartDrawerCount").textContent = `${count} منتج`;
  document.getElementById("cartSubtotal").textContent = formatPrice(subtotal);
  document.getElementById("cartShipping").textContent = shippingFee === 0 && subtotal > 0 ? "مجاني" : formatPrice(shippingFee);
  document.getElementById("cartTotal").textContent = formatPrice(total);

  const discRow = document.getElementById("cartDiscountRow");
  if (discount > 0 && activeCoupon) {
    discRow.hidden = false;
    document.getElementById("appliedCouponBadge").textContent = `(${activeCoupon.code})`;
    document.getElementById("cartDiscount").textContent = `-${formatPrice(discount)}`;
  } else {
    discRow.hidden = true;
  }

  const leftForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const pct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  document.getElementById("freeShipFill").style.width = `${pct}%`;
  document.getElementById("freeShipText").textContent =
    leftForFree === 0 && subtotal > 0
      ? "تهانينا! حصلت على شحن عادي مجاني ✓"
      : `أضف منتجات بقيمة ${formatPrice(leftForFree)} للحصول على شحن مجاني`;

  const wrap = document.getElementById("cartItems");
  document.getElementById("btnStartCheckout").disabled = items.length === 0;

  if (!items.length) {
    wrap.innerHTML = `<div class="empty-state">سلتك فارغة حالياً.<br/>ابدأ بإضافة منتجات تعجبك!</div>`;
    return;
  }

  wrap.innerHTML = items
    .map(({ product, qty, swatch }) => {
      const store = getStore(product.storeId);
      return `
        <div class="cart-item">
          <div class="cart-thumb">${renderMedia(product)}</div>
          <div>
            <div class="cart-item-top">
              <div>
                <h4>${esc(product.name)}</h4>
                <span class="cart-item-store">${esc(store.name)}${swatch ? ` • اختيار لوني` : ""}</span>
              </div>
              <button type="button" class="btn-danger" data-remove-cart="${esc(product.id)}">حذف</button>
            </div>
            <div class="cart-item-bottom">
              <div class="qty-control">
                <button type="button" data-qty-delta="-1" data-pid="${esc(product.id)}">-</button>
                <span>${qty}</span>
                <button type="button" data-qty-delta="1" data-pid="${esc(product.id)}">+</button>
              </div>
              <strong>${formatPrice(product.price * qty)}</strong>
            </div>
          </div>
        </div>`;
    })
    .join("");
}

function renderPromoCoupon() {
  const firstActive = state.coupons.find((c) => c.active);
  if (firstActive) {
    document.getElementById("featuredCouponCode").textContent = firstActive.code;
  }
}

/* ---------- إدارة السلة ---------- */
function addToCart(productId, swatch = "") {
  const product = state.products.find((p) => p.id === productId);
  if (!product) return;
  const existing = state.cart.find((c) => c.productId === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ productId, qty: 1, swatch });
  }
  saveState();
  renderCart();
  showToast(`تمت إضافة "${product.name}" للسلة`);
}

function updateCartQty(productId, delta) {
  const item = state.cart.find((c) => c.productId === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((c) => c.productId !== productId);
  }
  saveState();
  renderCart();
}

function openCart() {
  document.getElementById("cartBackdrop").hidden = false;
  document.getElementById("cartDrawer").classList.add("open");
}

function closeCart() {
  document.getElementById("cartBackdrop").hidden = true;
  document.getElementById("cartDrawer").classList.remove("open");
}

/* ---------- النوافذ المنبثقة ---------- */
function openModal(id) {
  document.getElementById(id).hidden = false;
}

function closeModal(id) {
  document.getElementById(id).hidden = true;
}

function openQuickView(productId) {
  const p = state.products.find((x) => x.id === productId);
  if (!p) return;
  const store = getStore(p.storeId);
  const swatchesHtml = (p.swatches || ["#2e2228"])
    .map(
      (hex, i) =>
        `<button type="button" class="qv-swatch-btn ${i === 0 ? "active" : ""}" style="background:${esc(hex)}" data-qv-swatch="${esc(hex)}"></button>`
    )
    .join("");

  document.getElementById("productModalBody").innerHTML = `
    <div class="qv-grid">
      <div class="qv-art">${renderMedia(p)}</div>
      <div class="qv-info">
        <span class="product-store-tag">${esc(store.name)} • ${esc(store.city)}</span>
        <h2>${esc(p.name)}</h2>
        <p style="color:var(--muted);font-size:0.92rem;line-height:1.65;">${esc(p.short)}</p>
        <div class="qv-price-row">
          <span class="price-now">${formatPrice(p.price)}</span>
          ${p.oldPrice > p.price ? `<span class="price-old">${formatPrice(p.oldPrice)}</span>` : ""}
        </div>
        <div style="font-size:0.82rem;color:var(--muted);">المتوفر في المخزون: <strong>${p.stock}</strong> قطعة • التصنيف: ${esc(p.category)}</div>
        <div class="qv-swatches">${swatchesHtml}</div>
        <button type="button" class="btn-plum btn-block" data-qv-add="${esc(p.id)}">أضف إلى السلة ←</button>
      </div>
    </div>`;
  openModal("productModal");
}

/* ---------- إتمام الشراء (3 خطوات) ---------- */
function openCheckout() {
  closeCart();
  ui.checkoutStep = 1;
  document.getElementById("checkoutForm").hidden = false;
  document.getElementById("checkoutStepsBar").hidden = false;
  document.getElementById("checkoutReceipt").hidden = true;
  setCheckoutStep(1);
  renderPaymentExtra();
  openModal("checkoutModal");
}

function setCheckoutStep(step) {
  ui.checkoutStep = step;
  [1, 2, 3].forEach((n) => {
    document.getElementById(`checkoutStep${n}`).hidden = n !== step;
    document.querySelector(`.step-dot[data-step="${n}"]`).classList.toggle("active", n <= step);
  });
  if (step === 3) renderCheckoutSummary();
}

function renderPaymentExtra() {
  const method = document.querySelector('input[name="paymentMethod"]:checked')?.value || "cod";
  const box = document.getElementById("paymentExtraFields");
  if (method === "cod") {
    box.innerHTML = "سيتم تجهيز الطلب وإرساله لك، وتدفع المبلغ نقداً عند الاستلام بعد فحص المنتجات.";
  } else if (method === "instapay") {
    box.innerHTML = `
      <strong>بيانات التحويل (إنستاباي):</strong><br/>
      حوّل إلى: <code>bidaya@instapay</code> ثم اكتب رقم مرجع التحويل (اختياري للتجربة):
      <input type="text" id="payRefInput" placeholder="مثال: IPN-88412" style="width:100%;margin-top:0.5rem;padding:0.5rem;border-radius:8px;border:1px solid var(--border);"/>`;
  } else if (method === "wallet") {
    box.innerHTML = `
      <strong>المحفظة الإلكترونية:</strong><br/>
      حوّل إلى <code>0100-000-0000</code> وأدخل رقم المحفظة المُرسِل منها:
      <input type="tel" id="payRefInput" placeholder="01XXXXXXXXX" style="width:100%;margin-top:0.5rem;padding:0.5rem;border-radius:8px;border:1px solid var(--border);"/>`;
  } else {
    box.innerHTML = `
      <div class="form-grid">
        <div class="form-group full"><label>رقم البطاقة (محاكاة)</label><input type="text" placeholder="4532 XXXX XXXX 1234" /></div>
        <div class="form-group"><label>تاريخ الانتهاء</label><input type="text" placeholder="08/29" /></div>
        <div class="form-group"><label>CVV</label><input type="text" placeholder="123" /></div>
      </div>`;
  }
}

function renderCheckoutSummary() {
  const speed = document.querySelector('input[name="shippingSpeed"]:checked')?.value || "standard";
  const payMethod = document.querySelector('input[name="paymentMethod"]:checked')?.value || "cod";
  const payNames = {
    cod: "الدفع عند الاستلام",
    instapay: "إنستاباي (InstaPay)",
    wallet: "محفظة إلكترونية",
    card: "بطاقة بنكية"
  };
  const totals = calcCartTotals(speed);
  const name = document.getElementById("chkName").value.trim();
  const phone = document.getElementById("chkPhone").value.trim();
  const gov = document.getElementById("chkGov").value;
  const address = document.getElementById("chkAddress").value.trim();

  document.getElementById("checkoutSummary").innerHTML = `
    <div class="summary-box">
      <div><strong>العميل:</strong> ${esc(name)} — ${esc(phone)}</div>
      <div><strong>العنوان:</strong> ${esc(gov)}، ${esc(address)}</div>
      <div><strong>طريقة الدفع:</strong> ${payNames[payMethod]}</div>
      <div><strong>الشحن:</strong> ${speed === "express" ? "سريع (24 ساعة)" : "عادي (2-4 أيام)"} — ${totals.shippingFee === 0 ? "مجاني" : formatPrice(totals.shippingFee)}</div>
      <hr style="border:none;border-top:1px solid var(--border)"/>
      ${totals.items.map((x) => `<div style="display:flex;justify-content:space-between;"><span>${esc(x.product.name)} × ${x.qty}</span><strong>${formatPrice(x.product.price * x.qty)}</strong></div>`).join("")}
      ${totals.discount > 0 ? `<div style="display:flex;justify-content:space-between;color:#2f6b3d;"><span>الخصم (${esc(totals.activeCoupon.code)})</span><strong>-${formatPrice(totals.discount)}</strong></div>` : ""}
      <div style="display:flex;justify-content:space-between;font-size:1.1rem;color:var(--plum);padding-top:0.5rem;border-top:1px solid var(--border);">
        <strong>الإجمالي النهائي</strong><strong>${formatPrice(totals.total)}</strong>
      </div>
    </div>`;
}

function submitOrder(e) {
  e.preventDefault();
  const speed = document.querySelector('input[name="shippingSpeed"]:checked')?.value || "standard";
  const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked')?.value || "cod";
  const totals = calcCartTotals(speed);
  if (!totals.items.length) return;

  const orderId = `BDY-${Math.floor(1000 + Math.random() * 9000)}`;
  const order = {
    id: orderId,
    createdAt: new Date().toISOString(),
    status: "تم الاستلام",
    customer: {
      name: document.getElementById("chkName").value.trim(),
      phone: document.getElementById("chkPhone").value.trim(),
      email: document.getElementById("chkEmail").value.trim(),
      gov: document.getElementById("chkGov").value,
      address: document.getElementById("chkAddress").value.trim(),
      notes: document.getElementById("chkNotes").value.trim()
    },
    shippingSpeed: speed,
    paymentMethod,
    couponCode: totals.activeCoupon ? totals.activeCoupon.code : "",
    subtotal: totals.subtotal,
    discount: totals.discount,
    shippingFee: totals.shippingFee,
    total: totals.total,
    items: totals.items.map((x) => {
      const pr = state.products.find((p) => p.id === x.product.id);
      if (pr) {
        pr.stock = Math.max(0, pr.stock - x.qty);
        pr.sold = (pr.sold || 0) + x.qty;
      }
      return {
        productId: x.product.id,
        storeId: x.product.storeId,
        name: x.product.name,
        price: x.product.price,
        qty: x.qty
      };
    })
  };

  state.orders.unshift(order);
  state.cart = [];
  state.appliedCoupon = null;
  saveState();
  renderCart();
  renderProducts();
  renderReceipt(order);
  showToast(`تم تأكيد طلبك بنجاح: ${orderId}`);
}

function renderReceipt(order) {
  document.getElementById("checkoutForm").hidden = true;
  document.getElementById("checkoutStepsBar").hidden = true;
  const wrap = document.getElementById("checkoutReceipt");
  wrap.hidden = false;

  wrap.innerHTML = `
    <div class="receipt-box" id="printableInvoice">
      <div class="receipt-head">
        <div>
          <h3 style="font-family:var(--font-serif);color:var(--plum);font-size:1.7rem;">فاتورة طلب — بداية</h3>
          <p style="font-size:0.84rem;color:var(--muted);">شكراً لتسوقك ودعمك للمتاجر الناشئة</p>
        </div>
        <span class="receipt-code">${esc(order.id)}</span>
      </div>
      <div style="font-size:0.86rem;line-height:1.7;">
        <strong>العميل:</strong> ${esc(order.customer.name)} (${esc(order.customer.phone)})<br/>
        <strong>العنوان:</strong> ${esc(order.customer.gov)} — ${esc(order.customer.address)}
      </div>
      <table class="receipt-table">
        <thead><tr><th>المنتج</th><th>الكمية</th><th>السعر</th><th>الإجمالي</th></tr></thead>
        <tbody>
          ${order.items.map((it) => `<tr><td>${esc(it.name)}</td><td>${it.qty}</td><td>${formatPrice(it.price)}</td><td>${formatPrice(it.price * it.qty)}</td></tr>`).join("")}
        </tbody>
      </table>
      <div style="display:grid;gap:0.35rem;font-size:0.9rem;text-align:left;">
        <div>المجموع الفرعي: <strong>${formatPrice(order.subtotal)}</strong></div>
        ${order.discount > 0 ? `<div style="color:#2f6b3d;">الخصم: <strong>-${formatPrice(order.discount)}</strong></div>` : ""}
        <div>الشحن: <strong>${order.shippingFee === 0 ? "مجاني" : formatPrice(order.shippingFee)}</strong></div>
        <div style="font-size:1.15rem;color:var(--plum);">الإجمالي النهائي: <strong>${formatPrice(order.total)}</strong></div>
      </div>
    </div>
    <div class="step-actions no-print">
      <button type="button" class="btn-outline" id="btnPrintReceipt">طباعة الفاتورة</button>
      <div style="display:flex;gap:0.5rem;">
        <button type="button" class="btn-outline" data-track-code="${esc(order.id)}">تتبع الطلب</button>
        <button type="button" class="btn-plum" data-close="checkoutModal">إنهاء</button>
      </div>
    </div>`;
}

/* ---------- تتبع الطلب ---------- */
function openTracking(code = "") {
  renderRecentOrders();
  const input = document.getElementById("trackInput");
  input.value = code;
  if (code) showTrackedOrder(code);
  else document.getElementById("trackResult").innerHTML = "";
  openModal("trackModal");
}

function showTrackedOrder(code) {
  const order = state.orders.find((o) => o.id.toUpperCase() === code.trim().toUpperCase());
  const box = document.getElementById("trackResult");
  if (!order) {
    box.innerHTML = `<div class="empty-state">لم يتم العثور على طلب بهذا الرقم. جرّب <code>BDY-1042</code>.</div>`;
    return;
  }
  const idx = Math.max(0, ORDER_STATUSES.indexOf(order.status));
  box.innerHTML = `
    <div class="panel-card">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <strong>الطلب ${esc(order.id)}</strong>
        <span class="status-pill active">${esc(order.status)}</span>
      </div>
      <div class="track-timeline">
        ${ORDER_STATUSES.map((st, i) => `<div class="track-step ${i <= idx ? "done" : ""}">${st}</div>`).join("")}
      </div>
      <div style="font-size:0.84rem;color:var(--muted);">
        العميل: ${esc(order.customer.name)} • الإجمالي: <strong>${formatPrice(order.total)}</strong> • ${order.items.length} أصناف
      </div>
    </div>`;
}

function renderRecentOrders() {
  const box = document.getElementById("recentOrdersList");
  if (!state.orders.length) {
    box.innerHTML = `<span style="font-size:0.82rem;color:var(--muted);">لا توجد طلبات مسجلة بعد.</span>`;
    return;
  }
  box.innerHTML = state.orders
    .slice(0, 5)
    .map(
      (o) => `
      <button type="button" class="recent-order-chip" data-track-pick="${esc(o.id)}">
        <span><strong>${esc(o.id)}</strong> — ${esc(o.customer.name)}</span>
        <span class="status-pill active">${esc(o.status)}</span>
      </button>`
    )
    .join("");
}

/* ---------- لوحة البائع (Seller Studio) ---------- */
function openSellerStudio() {
  renderStoreSwitcher();
  renderSellerTab();
  openModal("sellerModal");
}

function renderStoreSwitcher() {
  const sel = document.getElementById("activeStoreSelect");
  if (!state.stores.some((s) => s.id === state.activeStoreId)) {
    state.activeStoreId = state.stores[0]?.id || "";
  }
  sel.innerHTML = state.stores
    .map((s) => `<option value="${esc(s.id)}" ${s.id === state.activeStoreId ? "selected" : ""}>${esc(s.name)}</option>`)
    .join("");
}

function renderSellerTab() {
  document.querySelectorAll(".seller-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === ui.sellerTab);
  });

  const body = document.getElementById("sellerTabContent");
  const storeId = state.activeStoreId;
  const activeStore = getStore(storeId);
  const storeProducts = state.products.filter((p) => p.storeId === storeId);
  const storeOrders = state.orders.filter((o) => o.items.some((it) => it.storeId === storeId));
  const storeSales = storeOrders.reduce(
    (sum, o) => sum + o.items.filter((i) => i.storeId === storeId).reduce((s, i) => s + i.price * i.qty, 0),
    0
  );

  if (ui.sellerTab === "overview") {
    body.innerHTML = `
      <div class="kpi-grid">
        <div class="kpi-card"><span>مبيعات ${esc(activeStore.name)}</span><strong>${formatPrice(storeSales)}</strong></div>
        <div class="kpi-card"><span>عدد الطلبات</span><strong>${storeOrders.length}</strong></div>
        <div class="kpi-card"><span>المنتجات المنشورة</span><strong>${storeProducts.length}</strong></div>
        <div class="kpi-card"><span>الكوبونات النشطة</span><strong>${state.coupons.filter((c) => c.active).length}</strong></div>
      </div>
      <div class="panel-card">
        <h4>إنشاء متجر جديد على المنصة</h4>
        <form id="createStoreForm" class="form-grid">
          <div class="form-group"><label>اسم المتجر *</label><input type="text" id="newStoreName" required placeholder="مثال: لمسة ورد" /></div>
          <div class="form-group"><label>المدينة *</label><input type="text" id="newStoreCity" required placeholder="مثال: القاهرة" /></div>
          <div class="form-group"><label>وصف مختصر *</label><input type="text" id="newStoreTagline" required placeholder="ماذا يقدم متجرك؟" /></div>
          <div class="form-group"><label>لون المتجر</label><input type="color" id="newStoreColor" value="#6c7f62" style="height:42px;padding:4px;" /></div>
          <div class="form-group full"><button type="submit" class="btn-plum">إنشاء المتجر الآن +</button></div>
        </form>
      </div>`;
    return;
  }

  if (ui.sellerTab === "products") {
    const editing = state.products.find((p) => p.id === ui.editingProductId);
    body.innerHTML = `
      <div class="panel-card">
        <h4>${editing ? `تعديل المنتج: ${esc(editing.name)}` : `إضافة منتج جديد لمتجر "${esc(activeStore.name)}"`}</h4>
        <form id="sellerProductForm" class="form-grid">
          <div class="form-group"><label>اسم المنتج *</label><input type="text" id="pfName" required value="${esc(editing?.name || "")}" placeholder="مثال: كريم ترطيب طبيعي" /></div>
          <div class="form-group">
            <label>التصنيف *</label>
            <select id="pfCategory">
              ${CATEGORIES.slice(1).map((c) => `<option value="${esc(c)}" ${editing?.category === c ? "selected" : ""}>${esc(c)}</option>`).join("")}
            </select>
          </div>
          <div class="form-group"><label>السعر الحالي (ج.م) *</label><input type="number" id="pfPrice" min="1" required value="${editing?.price || ""}" /></div>
          <div class="form-group"><label>السعر قبل الخصم (لعمل عرض)</label><input type="number" id="pfOldPrice" min="0" value="${editing?.oldPrice || 0}" /></div>
          <div class="form-group"><label>المخزون *</label><input type="number" id="pfStock" min="1" required value="${editing?.stock || 15}" /></div>
          <div class="form-group">
            <label>شارة المنتج</label>
            <select id="pfBadge">
              <option value="جديد" ${editing?.badge === "جديد" ? "selected" : ""}>جديد</option>
              <option value="عرض" ${editing?.badge === "عرض" ? "selected" : ""}>عرض</option>
              <option value="الأكثر مبيعاً" ${editing?.badge === "الأكثر مبيعاً" ? "selected" : ""}>الأكثر مبيعاً</option>
              <option value="" ${editing?.badge === "" ? "selected" : ""}>بدون شارة</option>
            </select>
          </div>
          <div class="form-group">
            <label>شكل العبوة الافتراضي</label>
            <select id="pfArtKey">
              ${ART_PRESETS.map((a) => `<option value="${a.key}" ${editing?.artKey === a.key ? "selected" : ""}>${a.label}</option>`).join("")}
            </select>
          </div>
          <div class="form-group">
            <label>رفع صورة حقيقية (اختياري)</label>
            <input type="file" id="pfImageFile" accept="image/*" />
          </div>
          <div class="form-group full"><label>وصف مختصر *</label><textarea id="pfShort" rows="2" required placeholder="اكتب مميزات المنتج باختصار...">${esc(editing?.short || "")}</textarea></div>
          <div class="form-group full" style="flex-direction:row;gap:0.6rem;">
            <button type="submit" class="btn-plum">${editing ? "حفظ التعديلات" : "نشر المنتج في المتجر +"}</button>
            ${editing ? `<button type="button" class="btn-outline" id="cancelEditProduct">إلغاء التعديل</button>` : ""}
          </div>
        </form>
      </div>
      <div class="panel-card">
        <h4>منتجات المتجر (${storeProducts.length})</h4>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr><th>الصورة</th><th>المنتج</th><th>السعر</th><th>المخزون</th><th>إجراء</th></tr></thead>
            <tbody>
              ${storeProducts
                .map(
                  (p) => `
                <tr>
                  <td><div class="table-thumb">${renderMedia(p)}</div></td>
                  <td><strong>${esc(p.name)}</strong><br/><small style="color:var(--muted)">${esc(p.category)}</small></td>
                  <td>${formatPrice(p.price)} ${p.oldPrice > p.price ? `<br/><small style="text-decoration:line-through;color:var(--muted)">${formatPrice(p.oldPrice)}</small>` : ""}</td>
                  <td>${p.stock}</td>
                  <td>
                    <div class="inline-actions">
                      <button type="button" class="btn-outline btn-sm" data-edit-prod="${esc(p.id)}">تعديل</button>
                      <button type="button" class="btn-danger" data-del-prod="${esc(p.id)}">حذف</button>
                    </div>
                  </td>
                </tr>`
                )
                .join("") || `<tr><td colspan="5">لا توجد منتجات في هذا المتجر بعد.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>`;
    return;
  }

  if (ui.sellerTab === "coupons") {
    body.innerHTML = `
      <div class="panel-card">
        <h4>إنشاء كود خصم / عرض جديد</h4>
        <form id="sellerCouponForm" class="form-grid">
          <div class="form-group"><label>كود الكوبون *</label><input type="text" id="cpCode" required placeholder="مثال: WELCOME15" /></div>
          <div class="form-group">
            <label>نوع العرض</label>
            <select id="cpType">
              <option value="percent">نسبة مئوية (%)</option>
              <option value="fixed">مبلغ ثابت (ج.م)</option>
              <option value="freeship">شحن مجاني</option>
            </select>
          </div>
          <div class="form-group"><label>قيمة الخصم</label><input type="number" id="cpValue" min="0" value="15" /></div>
          <div class="form-group"><label>الحد الأدنى للطلب (ج.م)</label><input type="number" id="cpMin" min="0" value="200" /></div>
          <div class="form-group full"><button type="submit" class="btn-plum">إضافة الكوبون +</button></div>
        </form>
      </div>
      <div class="panel-card">
        <h4>الكوبونات المتاحة على المنصة</h4>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr><th>الكود</th><th>الخصم</th><th>الحد الأدنى</th><th>الحالة</th><th>إجراء</th></tr></thead>
            <tbody>
              ${state.coupons
                .map(
                  (c) => `
                <tr>
                  <td><code>${esc(c.code)}</code></td>
                  <td>${c.type === "percent" ? `${c.value}%` : c.type === "fixed" ? formatPrice(c.value) : "شحن مجاني"}</td>
                  <td>${formatPrice(c.minOrder)}</td>
                  <td><span class="status-pill ${c.active ? "active" : "off"}">${c.active ? "مفعّل" : "متوقف"}</span></td>
                  <td>
                    <div class="inline-actions">
                      <button type="button" class="btn-outline btn-sm" data-toggle-coupon="${esc(c.id)}">${c.active ? "إيقاف" : "تفعيل"}</button>
                      <button type="button" class="btn-danger" data-del-coupon="${esc(c.id)}">حذف</button>
                    </div>
                  </td>
                </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>`;
    return;
  }

  if (ui.sellerTab === "orders") {
    body.innerHTML = `
      <div class="panel-card">
        <h4>الطلبات الواردة (${state.orders.length})</h4>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr><th>رقم الطلب</th><th>العميل</th><th>الإجمالي</th><th>الحالة</th><th>تحديث</th></tr></thead>
            <tbody>
              ${state.orders
                .map(
                  (o) => `
                <tr>
                  <td><code>${esc(o.id)}</code></td>
                  <td>${esc(o.customer.name)}<br/><small style="color:var(--muted)">${esc(o.customer.gov)} • ${esc(o.customer.phone)}</small></td>
                  <td>${formatPrice(o.total)}</td>
                  <td><span class="status-pill active">${esc(o.status)}</span></td>
                  <td>
                    <select class="sort-select" data-order-status="${esc(o.id)}">
                      ${ORDER_STATUSES.map((st) => `<option value="${st}" ${o.status === st ? "selected" : ""}>${st}</option>`).join("")}
                    </select>
                  </td>
                </tr>`
                )
                .join("") || `<tr><td colspan="5">لا توجد طلبات واردة بعد.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>`;
    return;
  }

  if (ui.sellerTab === "settings") {
    body.innerHTML = `
      <div class="panel-card">
        <h4>إعدادات متجر "${esc(activeStore.name)}"</h4>
        <form id="storeSettingsForm" class="form-grid">
          <div class="form-group"><label>اسم المتجر *</label><input type="text" id="stName" required value="${esc(activeStore.name)}" /></div>
          <div class="form-group"><label>المدينة *</label><input type="text" id="stCity" required value="${esc(activeStore.city)}" /></div>
          <div class="form-group full"><label>وصف المتجر *</label><input type="text" id="stTagline" required value="${esc(activeStore.tagline)}" /></div>
          <div class="form-group"><label>لون المتجر</label><input type="color" id="stColor" value="${esc(activeStore.color || "#6c7f62")}" style="height:42px;padding:4px;" /></div>
          <div class="form-group full"><button type="submit" class="btn-plum">حفظ إعدادات المتجر ✓</button></div>
        </form>
      </div>`;
  }
}

/* ---------- ربط الأحداث ---------- */
function bindEvents() {
  document.getElementById("mobileMenuBtn").addEventListener("click", () => {
    document.getElementById("navLinks").classList.toggle("open");
  });

  document.getElementById("navOffersLink").addEventListener("click", () => {
    ui.offersOnly = true;
    renderProducts();
  });

  document.getElementById("globalSearch").addEventListener("input", (e) => {
    ui.search = e.target.value;
    renderProducts();
  });

  document.getElementById("sortSelect").addEventListener("change", (e) => {
    ui.sort = e.target.value;
    renderProducts();
  });

  document.getElementById("offersOnlyBtn").addEventListener("click", () => {
    ui.offersOnly = !ui.offersOnly;
    renderProducts();
  });

  document.getElementById("clearFiltersBtn").addEventListener("click", () => {
    ui.category = "الكل";
    ui.storeFilter = null;
    ui.offersOnly = false;
    ui.search = "";
    document.getElementById("globalSearch").value = "";
    renderCategories();
    renderStores();
    renderProducts();
  });

  document.getElementById("copyCouponBtn").addEventListener("click", async () => {
    const code = document.getElementById("featuredCouponCode").textContent.trim();
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      /* fallback silent */
    }
    showToast(`تم نسخ الكوبون: ${code}`);
  });

  document.getElementById("cartBackdrop").addEventListener("click", closeCart);

  document.getElementById("couponForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const code = document.getElementById("couponInput").value.trim().toUpperCase();
    const msg = document.getElementById("couponMsg");
    if (!code) return;
    const found = state.coupons.find((c) => c.code.toUpperCase() === code && c.active);
    const { subtotal } = calcCartTotals();
    if (!found) {
      msg.className = "coupon-msg err";
      msg.textContent = "كود الخصم غير صحيح أو متوقف.";
      return;
    }
    if (subtotal < found.minOrder) {
      msg.className = "coupon-msg err";
      msg.textContent = `الحد الأدنى لاستخدام الكوبون هو ${formatPrice(found.minOrder)}.`;
      return;
    }
    state.appliedCoupon = found.code;
    saveState();
    renderCart();
    msg.className = "coupon-msg ok";
    msg.textContent = `تم تطبيق الكوبون ${found.code} بنجاح!`;
  });

  document.getElementById("btnStartCheckout").addEventListener("click", openCheckout);

  document.getElementById("toStep2Btn").addEventListener("click", () => {
    const name = document.getElementById("chkName").value.trim();
    const phone = document.getElementById("chkPhone").value.trim();
    const addr = document.getElementById("chkAddress").value.trim();
    if (!name || !phone || !addr) {
      showToast("يرجى استكمال الاسم ورقم الهاتف والعنوان أولاً.");
      return;
    }
    setCheckoutStep(2);
  });

  document.getElementById("backToStep1Btn").addEventListener("click", () => setCheckoutStep(1));
  document.getElementById("toStep3Btn").addEventListener("click", () => setCheckoutStep(3));
  document.getElementById("backToStep2Btn").addEventListener("click", () => setCheckoutStep(2));
  document.getElementById("checkoutForm").addEventListener("submit", submitOrder);

  document.getElementById("trackForm").addEventListener("submit", (e) => {
    e.preventDefault();
    showTrackedOrder(document.getElementById("trackInput").value);
  });

  document.getElementById("activeStoreSelect").addEventListener("change", (e) => {
    state.activeStoreId = e.target.value;
    ui.editingProductId = null;
    saveState();
    renderSellerTab();
  });

  document.getElementById("resetDemoBtn").addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY);
    state = createDefaultState();
    ui.storeFilter = null;
    ui.category = "الكل";
    ui.offersOnly = false;
    renderAll();
    showToast("تمت إعادة ضبط البيانات الافتراضية.");
  });

  /* أحداث مفوضة (Click Delegation) */
  document.addEventListener("click", (e) => {
    const openTarget = e.target.closest("[data-open]")?.dataset.open;
    if (openTarget === "cart") { openCart(); return; }
    if (openTarget === "seller") { openSellerStudio(); return; }
    if (openTarget === "track") { openTracking(); return; }

    const closeTarget = e.target.closest("[data-close]")?.dataset.close;
    if (closeTarget === "cart") { closeCart(); return; }
    if (closeTarget) { closeModal(closeTarget); return; }

    if (e.target.id === "btnPrintReceipt") { window.print(); return; }

    const trackCode = e.target.closest("[data-track-code]")?.dataset.trackCode;
    if (trackCode) {
      closeModal("checkoutModal");
      openTracking(trackCode);
      return;
    }

    const trackPick = e.target.closest("[data-track-pick]")?.dataset.trackPick;
    if (trackPick) {
      document.getElementById("trackInput").value = trackPick;
      showTrackedOrder(trackPick);
      return;
    }

    const cat = e.target.closest("[data-cat]")?.dataset.cat;
    if (cat) {
      ui.category = cat;
      renderCategories();
      renderProducts();
      return;
    }

    const storeFilter = e.target.closest("[data-store-filter]")?.dataset.storeFilter;
    if (storeFilter) {
      ui.storeFilter = ui.storeFilter === storeFilter ? null : storeFilter;
      renderStores();
      renderProducts();
      document.getElementById("shopSection").scrollIntoView({ behavior: "smooth" });
      return;
    }

    const addCartId = e.target.closest("[data-add-cart]")?.dataset.addCart;
    if (addCartId) { addToCart(addCartId); return; }

    const qvId = e.target.closest("[data-quickview]")?.dataset.quickview;
    if (qvId) { openQuickView(qvId); return; }

    const qvSwatch = e.target.closest("[data-qv-swatch]");
    if (qvSwatch) {
      document.querySelectorAll(".qv-swatch-btn").forEach((b) => b.classList.remove("active"));
      qvSwatch.classList.add("active");
      return;
    }

    const qvAdd = e.target.closest("[data-qv-add]")?.dataset.qvAdd;
    if (qvAdd) {
      const swatch = document.querySelector(".qv-swatch-btn.active")?.dataset.qvSwatch || "";
      addToCart(qvAdd, swatch);
      closeModal("productModal");
      return;
    }

    const remId = e.target.closest("[data-remove-cart]")?.dataset.removeCart;
    if (remId) {
      state.cart = state.cart.filter((c) => c.productId !== remId);
      saveState();
      renderCart();
      return;
    }

    const qtyBtn = e.target.closest("[data-qty-delta]");
    if (qtyBtn) {
      updateCartQty(qtyBtn.dataset.pid, Number(qtyBtn.dataset.qtyDelta));
      return;
    }

    const tabBtn = e.target.closest("[data-tab]");
    if (tabBtn) {
      ui.sellerTab = tabBtn.dataset.tab;
      ui.editingProductId = null;
      ui.uploadedImageData = "";
      renderSellerTab();
      return;
    }

    const editProdId = e.target.closest("[data-edit-prod]")?.dataset.editProd;
    if (editProdId) {
      ui.editingProductId = editProdId;
      ui.uploadedImageData = "";
      renderSellerTab();
      return;
    }

    if (e.target.id === "cancelEditProduct") {
      ui.editingProductId = null;
      ui.uploadedImageData = "";
      renderSellerTab();
      return;
    }

    const delProdId = e.target.closest("[data-del-prod]")?.dataset.delProd;
    if (delProdId) {
      state.products = state.products.filter((p) => p.id !== delProdId);
      state.cart = state.cart.filter((c) => c.productId !== delProdId);
      saveState();
      renderAll();
      renderSellerTab();
      showToast("تم حذف المنتج.");
      return;
    }

    const toggleC = e.target.closest("[data-toggle-coupon]")?.dataset.toggleCoupon;
    if (toggleC) {
      const c = state.coupons.find((x) => x.id === toggleC);
      if (c) c.active = !c.active;
      saveState();
      renderPromoCoupon();
      renderCart();
      renderSellerTab();
      return;
    }

    const delC = e.target.closest("[data-del-coupon]")?.dataset.delCoupon;
    if (delC) {
      state.coupons = state.coupons.filter((x) => x.id !== delC);
      saveState();
      renderPromoCoupon();
      renderCart();
      renderSellerTab();
      showToast("تم حذف الكوبون.");
    }
  });

  /* أحداث Change المفوضة */
  document.addEventListener("change", (e) => {
    if (e.target.name === "paymentMethod") renderPaymentExtra();

    if (e.target.dataset.orderStatus) {
      const order = state.orders.find((o) => o.id === e.target.dataset.orderStatus);
      if (order) {
        order.status = e.target.value;
        saveState();
        showToast(`تم تحديث حالة ${order.id} إلى "${order.status}"`);
      }
    }

    if (e.target.id === "pfImageFile" && e.target.files?.[0]) {
      const file = e.target.files[0];
      if (file.size > 1024 * 1024) {
        showToast("يفضل استخدام صورة أصغر من 1 ميجابايت لتناسب التخزين المحلي.");
      }
      const reader = new FileReader();
      reader.onload = () => {
        ui.uploadedImageData = String(reader.result || "");
        showToast("تم تحميل الصورة وجاهزة للحفظ.");
      };
      reader.readAsDataURL(file);
    }
  });

  /* نماذج لوحة البائع المفوضة */
  document.addEventListener("submit", (e) => {
    if (e.target.id === "createStoreForm") {
      e.preventDefault();
      const store = {
        id: `s${Date.now()}`,
        name: document.getElementById("newStoreName").value.trim(),
        city: document.getElementById("newStoreCity").value.trim(),
        tagline: document.getElementById("newStoreTagline").value.trim(),
        color: document.getElementById("newStoreColor").value,
        founded: "2026"
      };
      state.stores.push(store);
      state.activeStoreId = store.id;
      saveState();
      renderAll();
      renderStoreSwitcher();
      renderSellerTab();
      showToast(`تم إنشاء متجر "${store.name}" بنجاح!`);
      return;
    }

    if (e.target.id === "sellerProductForm") {
      e.preventDefault();
      const existing = state.products.find((p) => p.id === ui.editingProductId);
      const data = {
        name: document.getElementById("pfName").value.trim(),
        category: document.getElementById("pfCategory").value,
        price: Number(document.getElementById("pfPrice").value),
        oldPrice: Number(document.getElementById("pfOldPrice").value) || 0,
        stock: Number(document.getElementById("pfStock").value) || 1,
        badge: document.getElementById("pfBadge").value,
        artKey: document.getElementById("pfArtKey").value,
        short: document.getElementById("pfShort").value.trim()
      };

      if (existing) {
        Object.assign(existing, data);
        if (ui.uploadedImageData) existing.imageUrl = ui.uploadedImageData;
        showToast("تم تحديث المنتج بنجاح.");
      } else {
        state.products.unshift({
          id: `p${Date.now()}`,
          storeId: state.activeStoreId,
          sold: 0,
          createdAt: Date.now(),
          bg: "#ebe2d6",
          accent: getStore(state.activeStoreId).color || "#8c5b24",
          swatches: ["#2e2228", getStore(state.activeStoreId).color || "#6c7f62"],
          imageUrl: ui.uploadedImageData || "",
          ...data
        });
        showToast("تم نشر المنتج الجديد في المتجر!");
      }

      ui.editingProductId = null;
      ui.uploadedImageData = "";
      saveState();
      renderAll();
      renderSellerTab();
      return;
    }

    if (e.target.id === "sellerCouponForm") {
      e.preventDefault();
      const code = document.getElementById("cpCode").value.trim().toUpperCase().replace(/\s+/g, "");
      if (state.coupons.some((c) => c.code.toUpperCase() === code)) {
        showToast("هذا الكود موجود بالفعل.");
        return;
      }
      state.coupons.unshift({
        id: `c${Date.now()}`,
        code,
        type: document.getElementById("cpType").value,
        value: Number(document.getElementById("cpValue").value) || 0,
        minOrder: Number(document.getElementById("cpMin").value) || 0,
        active: true
      });
      saveState();
      renderPromoCoupon();
      renderSellerTab();
      showToast(`تم إنشاء الكوبون ${code} بنجاح!`);
      return;
    }

    if (e.target.id === "storeSettingsForm") {
      e.preventDefault();
      const st = state.stores.find((s) => s.id === state.activeStoreId);
      if (!st) return;
      st.name = document.getElementById("stName").value.trim();
      st.city = document.getElementById("stCity").value.trim();
      st.tagline = document.getElementById("stTagline").value.trim();
      st.color = document.getElementById("stColor").value;
      saveState();
      renderAll();
      renderStoreSwitcher();
      renderSellerTab();
      showToast("تم حفظ إعدادات المتجر.");
    }
  });
}

function renderAll() {
  renderHero();
  renderStores();
  renderCategories();
  renderProducts();
  renderCart();
  renderPromoCoupon();
}

/* ---------- التشغيل ---------- */
bindEvents();
renderAll();
const siteHeaderEl = document.getElementById("siteHeader");
if (siteHeaderEl) {
  const toggleHeaderBg = () => siteHeaderEl.classList.toggle("scrolled", window.scrollY > 40);
  toggleHeaderBg();
  window.addEventListener("scroll", toggleHeaderBg, { passive: true });
}