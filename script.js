/* =========================================================
   Creative. — Multi-Vendor Arabic Marketplace Engine (Full)
   ========================================================= */

const STORAGE_KEY = "creative_marketplace_v2";
const RATINGS_KEY = "creative_ratings_v1";
const FREE_SHIPPING_THRESHOLD = 600;
const STANDARD_SHIPPING_FEE = 50;
const EXPRESS_SHIPPING_FEE = 85;

const INSTAPAY_HANDLE = "creative@instapay";
const WALLET_NUMBER = "0100-000-0000";

const CATEGORIES = [
  "الكل",
  "عناية بالبشرة",
  "خزف وفخار",
  "قهوة مختصة",
  "شموع معطرة",
  "منسوجات يدوية",
  "إكسسوارات",
  "أخرى"
];

const ORDER_STATUSES = [
  "تم الاستلام",
  "قيد التجهيز",
  "خرج للتوصيل",
  "تم التسليم"
];

const WALLET_PROVIDERS = [
  "فودافون كاش",
  "أورنج كاش",
  "اتصالات كاش",
  "WE Pay"
];

const PAYMENT_NAMES = {
  cod: "الدفع عند الاستلام",
  instapay: "إنستاباي (InstaPay)",
  wallet: "محفظة إلكترونية",
  card: "بطاقة بنكية"
};

const STAR_LABELS = [
  "اختر عدد النجوم",
  "سيء",
  "مقبول",
  "جيد",
  "ممتاز",
  "رائع جداً ★"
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

/* ---------- رسومات افتراضية عند عدم رفع صورة ---------- */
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
      <text x="200" y="250" text-anchor="middle" font-family="Georgia, serif" font-size="16" font-weight="700" letter-spacing="0.8" fill="#2e2228">Creative</text>
      <text x="200" y="272" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#76686e">BOTANICAL OIL</text>
      <rect x="178" y="132" width="44" height="30" rx="6" fill="#2a2025"/>
      <path d="M192 132 L192 108 L156 108 L156 118 L184 118 L184 132 Z" fill="#2a2025"/>
      <rect x="176" y="102" width="48" height="12" rx="6" fill="#3a2e34"/>
    `,
    serumDropper: `
      <rect x="154" y="178" width="92" height="162" rx="20" fill="${accent}"/>
      <rect x="164" y="190" width="12" height="132" rx="6" fill="#fff" opacity="0.24"/>
      <rect x="154" y="224" width="92" height="74" fill="#2b2126"/>
      <text x="200" y="256" text-anchor="middle" font-family="Georgia, serif" font-size="15" fill="#f3e6d0">Creative</text>
      <text x="200" y="276" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#c9baab">SERUM • 30 ML</text>
      <rect x="176" y="148" width="48" height="32" rx="5" fill="#241c20"/>
      <rect x="184" y="104" width="32" height="46" rx="16" fill="#1f171b"/>
    `,
    pumpBottle: `
      <rect x="152" y="138" width="96" height="202" rx="24" fill="#fbf7f1" stroke="#d9cdc0" stroke-width="2"/>
      <text x="200" y="228" text-anchor="middle" font-family="Georgia, serif" font-size="24" font-weight="700" fill="#2e2228">C.</text>
      <text x="200" y="254" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#76686e">CREATIVE</text>
      <rect x="168" y="278" width="64" height="3" rx="2" fill="${accent}"/>
      <rect x="174" y="96" width="52" height="44" rx="10" fill="#ece3d8"/>
      <path d="M188 96 L188 86 L236 86 L236 96 Z" fill="#dfd2c3"/>
    `,
    balmJar: `
      <rect x="128" y="210" width="144" height="128" rx="22" fill="#463322"/>
      <rect x="128" y="246" width="144" height="58" fill="#e9dfcc"/>
      <text x="200" y="274" text-anchor="middle" font-family="Georgia, serif" font-size="18" font-weight="700" fill="#2e2228">Creative</text>
      <text x="200" y="292" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#706154">HANDCRAFTED</text>
      <ellipse cx="200" cy="212" rx="74" ry="18" fill="${accent}"/>
    `,
    ceramicMug: `
      <path d="M140 198 L250 198 L242 325 C240 338 150 338 148 325 Z" fill="#f7f2ea" stroke="#d5c6b5" stroke-width="2"/>
      <path d="M248 220 C292 220 294 294 244 294" fill="none" stroke="#e9dfd0" stroke-width="18" stroke-linecap="round"/>
      <path d="M142 292 L248 292 L242 325 C240 338 150 338 148 325 Z" fill="${accent}"/>
      <ellipse cx="195" cy="198" rx="55" ry="12" fill="#e4d8c8"/>
    `,
    ceramicVase: `
      <path d="M174 128 L226 128 L220 176 C268 205 276 292 246 334 L154 334 C124 292 132 205 180 176 Z" fill="${accent}"/>
      <ellipse cx="200" cy="128" rx="26" ry="7" fill="#3a2f29" opacity="0.35"/>
      <path d="M150 286 Q200 302 250 286" fill="none" stroke="#f5eee5" stroke-width="3" opacity="0.7"/>
    `,
    coffeeBag: `
      <path d="M126 112 L274 112 L286 332 L114 332 Z" fill="${accent}"/>
      <rect x="144" y="172" width="112" height="114" rx="8" fill="#f7f1e7"/>
      <text x="200" y="232" text-anchor="middle" font-family="Georgia, serif" font-size="16" font-weight="700" fill="#2e2228">Creative</text>
      <text x="200" y="254" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#76686e">ROASTERY</text>
    `,
    candleJar: `
      <rect x="134" y="180" width="132" height="156" rx="16" fill="#f5ede3" opacity="0.9" stroke="#cbbba8" stroke-width="2"/>
      <rect x="134" y="218" width="132" height="118" rx="12" fill="${accent}" opacity="0.28"/>
      <path d="M200 108 C218 132 216 154 200 158 C184 154 182 132 200 108 Z" fill="#e6a244"/>
      <rect x="150" y="232" width="100" height="58" rx="4" fill="#fff"/>
      <text x="200" y="264" text-anchor="middle" font-family="Georgia, serif" font-size="15" font-weight="700" fill="#2e2228">Creative</text>
    `,
    linenStack: `
      <rect x="106" y="266" width="188" height="62" rx="14" fill="${accent}"/>
      <rect x="114" y="212" width="172" height="58" rx="14" fill="#e8ddd0"/>
      <rect x="122" y="162" width="156" height="54" rx="14" fill="#f7f2ea" stroke="#d9cdbe" stroke-width="2"/>
      <rect x="190" y="162" width="20" height="166" fill="#2e2228" opacity="0.22"/>
    `
  };

  return `<svg viewBox="0 0 400 420" xmlns="http://www.w3.org/2000/svg">${baseDefs}${scenes[artKey] || scenes.oilBottle}</svg>`;
}

/* ---------- الحالة الابتدائية الفارغة ---------- */
function createEmptyState() {
  return {
    activeStoreId: "",
    stores: [],
    products: [],
    orders: [],
    cart: []
  };
}

let state = loadState();
let ratings = loadRatings();

let ui = {
  category: "الكل",
  storeFilter: null,
  offersOnly: false,
  search: "",
  sort: "featured",
  sellerTab: "overview",
  editingProductId: null,
  checkoutStep: 1,
  uploadedImageData: "",
  uploadedStoreImage: "",
  uploadedEditStoreImage: "",
  removeStoreImage: false,
  selectedStars: 0,
  walletProvider: WALLET_PROVIDERS[0],
  paymentRef: "",
  card: {
    number: "",
    holder: "",
    expiry: "",
    cvv: ""
  },
  resetConfirmTimer: null,
  resetArmed: false,
  deleteStoreArmed: false
};

/* ---------- التخزين والأدوات المساعدة ---------- */
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyState();
    const parsed = JSON.parse(raw);
    return {
      activeStoreId: parsed.activeStoreId || "",
      stores: Array.isArray(parsed.stores) ? parsed.stores : [],
      products: Array.isArray(parsed.products) ? parsed.products : [],
      orders: Array.isArray(parsed.orders) ? parsed.orders : [],
      cart: Array.isArray(parsed.cart) ? parsed.cart : []
    };
  } catch {
    return createEmptyState();
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    showToast("تنبيه: مساحة التخزين المحلية ممتلئة، جرّب صورة أصغر حجماً.");
  }
}

function loadRatings() {
  try {
    const raw = localStorage.getItem(RATINGS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((r) => r && Number(r.stars) >= 1 && Number(r.stars) <= 5);
  } catch {
    return [];
  }
}

function saveRatings() {
  try {
    localStorage.setItem(RATINGS_KEY, JSON.stringify(ratings));
  } catch {
    showToast("تعذر حفظ التقييم محلياً.");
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
  return state.stores.find((s) => s.id === storeId) || { name: "متجر", color: "#6c7f62", city: "—", imageUrl: "" };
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

function compressImage(file, maxW = 720) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onerror = () => resolve("");
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => resolve(String(reader.result || ""));
      img.onload = () => {
        const scale = Math.min(1, maxW / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      img.src = String(reader.result || "");
    };
    reader.readAsDataURL(file);
  });
}

/* ---------- حسابات السلة ---------- */
function calcCartTotals(shippingSpeed = "standard") {
  const cleanItems = state.cart
    .map((ci) => {
      const p = state.products.find((pr) => pr.id === ci.productId);
      if (!p) return null;
      return { ...ci, product: p };
    })
    .filter(Boolean);

  const subtotal = cleanItems.reduce((sum, x) => sum + x.product.price * x.qty, 0);
  const savings = cleanItems.reduce((sum, x) => {
    const diff = x.product.oldPrice > x.product.price ? x.product.oldPrice - x.product.price : 0;
    return sum + diff * x.qty;
  }, 0);

  let shippingFee = 0;
  if (subtotal > 0) {
    if (shippingSpeed === "express") {
      shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD
        ? EXPRESS_SHIPPING_FEE - STANDARD_SHIPPING_FEE
        : EXPRESS_SHIPPING_FEE;
    } else {
      shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
    }
  }

  const total = Math.max(0, subtotal + shippingFee);
  const count = cleanItems.reduce((s, x) => s + x.qty, 0);

  return { items: cleanItems, subtotal, savings, shippingFee, total, count };
}

/* ---------- نظام التقييم التفاعلي للعملاء ---------- */
function formatRatingCount(n) {
  if (n === 0) return "لا توجد تقييمات بعد";
  if (n === 1) return "بناءً على تقييم واحد";
  if (n === 2) return "بناءً على تقييمين";
  if (n <= 10) return `بناءً على ${n} تقييمات`;
  return `بناءً على ${n} تقييماً`;
}

function paintStars(containerSelector, btnAttr, activeVal) {
  document.querySelectorAll(`${containerSelector} [${btnAttr}]`).forEach((btn) => {
    const val = Number(btn.getAttribute(btnAttr));
    btn.classList.toggle("filled", val <= activeVal);
  });
}

function renderRatingsUI() {
  const count = ratings.length;
  const sum = ratings.reduce((s, r) => s + Number(r.stars), 0);
  const avg = count ? sum / count : 0;
  const pct = count ? Math.round((avg / 5) * 100) : 0;

  const heroPctEl = document.getElementById("heroRatingPct");
  const heroAvgEl = document.getElementById("heroRatingAvg");
  const heroCountEl = document.getElementById("heroRatingCount");

  if (heroPctEl) heroPctEl.textContent = count ? `${pct}%` : "—";
  if (heroAvgEl) heroAvgEl.textContent = count ? `${avg.toFixed(1)} / 5` : "0.0 / 5";
  if (heroCountEl) heroCountEl.textContent = count ? formatRatingCount(count) : "كن أول من يقيّم";

  paintStars("#heroQuickStars", "data-quick-star", Math.round(avg));

  const modalPctEl = document.getElementById("ratingModalPct");
  const modalAvgEl = document.getElementById("ratingModalAvg");
  const modalCountEl = document.getElementById("ratingModalCount");
  const barsEl = document.getElementById("ratingBars");
  const listEl = document.getElementById("ratingsList");

  if (modalPctEl) modalPctEl.textContent = count ? `${pct}%` : "—";
  if (modalAvgEl) modalAvgEl.textContent = count ? `${avg.toFixed(1)} من 5` : "0.0 من 5";
  if (modalCountEl) modalCountEl.textContent = formatRatingCount(count);

  if (barsEl) {
    barsEl.innerHTML = [5, 4, 3, 2, 1]
      .map((star) => {
        const hits = ratings.filter((r) => Number(r.stars) === star).length;
        const width = count ? (hits / count) * 100 : 0;
        return `
          <div class="rating-bar-row">
            <span>${star} ★</span>
            <div class="rating-bar-track"><div class="rating-bar-fill" style="width:${width}%"></div></div>
            <span>${hits}</span>
          </div>`;
      })
      .join("");
  }

  if (listEl) {
    if (!count) {
      listEl.innerHTML = `<div class="empty-state">لا توجد تعليقات بعد — ابدأ بأول تقييم.</div>`;
    } else {
      listEl.innerHTML = ratings
        .map((r) => {
          const starsText = "★".repeat(r.stars) + "☆".repeat(5 - r.stars);
          const dateStr = new Date(r.createdAt).toLocaleDateString("ar-EG", {
            year: "numeric",
            month: "short",
            day: "numeric"
          });
          return `
            <article class="rating-item">
              <div class="rating-item-head">
                <strong>${esc(r.name || "عميل Creative")}</strong>
                <span class="rating-item-stars" aria-label="${r.stars} من 5">${starsText}</span>
              </div>
              <div class="rating-item-meta">${esc(dateStr)} · <button type="button" class="rating-del-btn" data-del-rating="${esc(r.id)}">حذف</button></div>
              ${r.comment ? `<p>${esc(r.comment)}</p>` : ""}
            </article>`;
        })
        .join("");
    }
  }
}

function openRatingsModal(preselectStars = 0) {
  ui.selectedStars = preselectStars >= 1 && preselectStars <= 5 ? preselectStars : 0;
  paintStars("#modalStarPicker", "data-modal-star", ui.selectedStars);
  const labelEl = document.getElementById("modalStarLabel");
  if (labelEl) labelEl.textContent = STAR_LABELS[ui.selectedStars] || STAR_LABELS[0];
  renderRatingsUI();
  openModal("ratingsModal");
  if (ui.selectedStars) {
    setTimeout(() => document.getElementById("rateComment")?.focus(), 80);
  }
}

/* ---------- العرض الرئيسي ---------- */
function renderHero() {
  document.getElementById("heroStoresCount").textContent = state.stores.length;
  document.getElementById("heroProductsCount").textContent = state.products.length;
}

function renderStores() {
  const grid = document.getElementById("storesGrid");

  if (!state.stores.length) {
    grid.innerHTML = `
      <div class="empty-banner">
        <div class="empty-icon-circle">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 9l1-5h16l1 5M5 9v10a1 1 0 001 1h12a1 1 0 001-1V9M9 20v-6h6v6"/></svg>
        </div>
        <h3>لا توجد متاجر مضافة بعد</h3>
        <p>المنصة نظيفة وجاهزة لبدايتك — أنشئ متجرك الأول الآن وأضف صورته واسمه ومدينته وهويته خلال ثوانٍ.</p>
        <button type="button" class="btn-plum" data-open="seller">إنشاء أول متجر +</button>
      </div>`;
    return;
  }

  const cards = state.stores
    .map((s) => {
      const count = state.products.filter((p) => p.storeId === s.id).length;
      const isActive = ui.storeFilter === s.id;
      const letter = (s.name || "C").trim().charAt(0);
      const avatarHtml = s.imageUrl
        ? `<img src="${esc(s.imageUrl)}" alt="${esc(s.name)}" />`
        : esc(letter);

      return `
        <button type="button" class="store-card ${isActive ? "active" : ""}" data-store-filter="${esc(s.id)}">
          <div class="store-avatar" style="background:${esc(s.color || "#6c7f62")}">${avatarHtml}</div>
          <h3>${esc(s.name)}</h3>
          <p>${esc(s.tagline)}</p>
          <div class="store-meta">
            <span>${esc(s.city)}</span>
            <span>${count} ${count === 1 ? "منتج" : "منتجات"}</span>
          </div>
        </button>`;
    })
    .join("");

  const addCard = `
    <button type="button" class="store-card store-card-add" data-open="seller">
      <strong style="font-size:1.7rem;">+</strong>
      <h3>أضف متجراً جديداً</h3>
      <p>ارفع شعارك وانشر منتجاتك والتخفيضات المباشرة.</p>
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
    default:
      list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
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
  if (ui.offersOnly) notes.push("التخفيضات فقط");
  if (ui.search.trim()) notes.push(`بحث: "${ui.search.trim()}"`);

  if (notes.length) {
    note.hidden = false;
    document.getElementById("activeFilterLabel").textContent = notes.join(" • ");
  } else {
    note.hidden = true;
  }

  document.getElementById("offersOnlyBtn").classList.toggle("active", ui.offersOnly);

  if (!state.products.length) {
    grid.innerHTML = `
      <div class="empty-banner">
        <div class="empty-icon-circle">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 7h12l-1 13H7L6 7z"/><path d="M9 7V5a3 3 0 016 0v2"/></svg>
        </div>
        <h3>المعرض جاهز لاستقبال أول منتج</h3>
        <p>${state.stores.length ? "متجرك جاهز — افتح لوحة البائع لنشر أول منتج بصورته وسعره." : "ابدأ بإنشاء متجرك ثم انشر منتجاتك وأسعارك والتخفيضات المباشرة."}</p>
        <button type="button" class="btn-plum" data-open-tab="${state.stores.length ? "products" : "overview"}">
          ${state.stores.length ? "إضافة منتج جديد +" : "ابدأ بإنشاء متجرك +"}
        </button>
      </div>`;
    return;
  }

  if (!list.length) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1">لا توجد منتجات مطابقة للتصفية الحالية.</div>`;
    return;
  }

  grid.innerHTML = list
    .map((p) => {
      const store = getStore(p.storeId);
      const discountPct =
        p.oldPrice > p.price ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100) : 0;
      const badgeClass =
        discountPct > 0 || p.badge === "عرض" ? "offer" : p.badge === "الأكثر مبيعاً" ? "best" : "";
      const badgeText = discountPct > 0 ? `خصم ${discountPct}%` : p.badge;
      const swatches = (p.swatches || ["#2e2228", "#6c7f62"])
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
              <button type="button" class="add-cart-pill" data-add-cart="${esc(p.id)}" ${p.stock <= 0 ? "disabled" : ""}>
                ${p.stock <= 0 ? "نفذت الكمية" : "+ للسلة"}
              </button>
            </div>
          </div>
        </article>`;
    })
    .join("");
}

function renderCart() {
  const { items, subtotal, savings, shippingFee, total, count } = calcCartTotals();

  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartDrawerCount").textContent = `${count} ${count === 1 ? "منتج" : "منتجات"}`;
  document.getElementById("cartSubtotal").textContent = formatPrice(subtotal);
  document.getElementById("cartShipping").textContent =
    subtotal === 0 ? "0 ج.م" : shippingFee === 0 ? "مجاني" : formatPrice(shippingFee);
  document.getElementById("cartTotal").textContent = formatPrice(total);

  const savRow = document.getElementById("cartSavingsRow");
  if (savings > 0) {
    savRow.hidden = false;
    document.getElementById("cartSavings").textContent = formatPrice(savings);
  } else {
    savRow.hidden = true;
  }

  const leftForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const pct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  document.getElementById("freeShipFill").style.width = `${pct}%`;
  document.getElementById("freeShipText").textContent =
    subtotal > 0 && leftForFree === 0
      ? "تهانينا! حصلت على شحن عادي مجاني ✓"
      : `أضف منتجات بقيمة ${formatPrice(leftForFree)} للحصول على شحن عادي مجاني`;

  const wrap = document.getElementById("cartItems");
  document.getElementById("btnStartCheckout").disabled = items.length === 0;

  if (!items.length) {
    wrap.innerHTML = `<div class="empty-state">سلتك فارغة حالياً.<br/>أضف منتجات من المعرض لإتمام الشراء.</div>`;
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
                <span class="cart-item-store">${esc(store.name)}${swatch ? ` • لون محدد` : ""}</span>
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

/* ---------- إدارة السلة ---------- */
function addToCart(productId, swatch = "") {
  const product = state.products.find((p) => p.id === productId);
  if (!product || product.stock <= 0) return;
  const existing = state.cart.find((c) => c.productId === productId);
  if (existing) {
    if (existing.qty >= product.stock) {
      showToast(`المتاح في المخزون ${product.stock} قطعة فقط.`);
      return;
    }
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
  const product = state.products.find((p) => p.id === productId);
  if (!item) return;
  const next = item.qty + delta;
  if (next <= 0) {
    state.cart = state.cart.filter((c) => c.productId !== productId);
  } else if (product && next > product.stock) {
    showToast(`المتاح في المخزون ${product.stock} قطعة فقط.`);
    return;
  } else {
    item.qty = next;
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
  const el = document.getElementById(id);
  if (el) el.hidden = false;
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.hidden = true;
}

function openQuickView(productId) {
  const p = state.products.find((x) => x.id === productId);
  if (!p) return;
  const store = getStore(p.storeId);
  const swatchesHtml = (p.swatches || ["#2e2228"])
    .map(
      (hex, i) =>
        `<button type="button" class="qv-swatch-btn ${i === 0 ? "active" : ""}" style="background:${esc(hex)}" data-qv-swatch="${esc(hex)}" aria-label="اختيار لون"></button>`
    )
    .join("");

  document.getElementById("productModalBody").innerHTML = `
    <div class="qv-grid">
      <div class="qv-art">${renderMedia(p)}</div>
      <div class="qv-info">
        <span class="product-store-tag">${esc(store.name)} • ${esc(store.city)}</span>
        <h2>${esc(p.name)}</h2>
        <p style="color:var(--muted);font-size:0.92rem;line-height:1.68;">${esc(p.short)}</p>
        <div class="qv-price-row">
          <span class="price-now">${formatPrice(p.price)}</span>
          ${p.oldPrice > p.price ? `<span class="price-old">${formatPrice(p.oldPrice)}</span>` : ""}
        </div>
        <div style="font-size:0.82rem;color:var(--muted);">المتوفر: <strong>${p.stock}</strong> قطعة • التصنيف: ${esc(p.category)}</div>
        <div class="qv-swatches">${swatchesHtml}</div>
        <button type="button" class="btn-plum btn-block" data-qv-add="${esc(p.id)}" ${p.stock <= 0 ? "disabled" : ""}>
          ${p.stock <= 0 ? "نفذت الكمية" : "أضف إلى السلة ←"}
        </button>
      </div>
    </div>`;
  openModal("productModal");
}

/* ---------- إتمام الشراء المطوّر ---------- */
function openCheckout() {
  closeCart();
  ui.checkoutStep = 1;
  document.getElementById("checkoutModalTitle").textContent = "إتمام عملية الشراء";
  document.getElementById("checkoutMainGrid").hidden = false;
  document.getElementById("checkoutStepsBar").hidden = false;
  document.getElementById("checkoutReceipt").hidden = true;
  renderCheckoutSidebar();
  setCheckoutStep(1);
  renderPaymentExtra();
  openModal("checkoutModal");
}

function getSelectedShippingSpeed() {
  return document.querySelector('input[name="shippingSpeed"]:checked')?.value || "standard";
}

function getSelectedPaymentMethod() {
  return document.querySelector('input[name="paymentMethod"]:checked')?.value || "cod";
}

function renderCheckoutSidebar() {
  const speed = getSelectedShippingSpeed();
  const { items, subtotal, savings, shippingFee, total } = calcCartTotals(speed);

  const stdLabel = document.getElementById("stdShipLabel");
  if (stdLabel) {
    stdLabel.textContent = subtotal >= FREE_SHIPPING_THRESHOLD ? "مجاني" : `${STANDARD_SHIPPING_FEE} ج.م`;
  }

  document.getElementById("checkoutSidebarSummary").innerHTML = `
    <h4 class="sidebar-title">ملخص طلبك (${items.reduce((s, i) => s + i.qty, 0)})</h4>
    <div class="side-items-list">
      ${items
        .map(
          (x) => `
        <div class="side-item">
          <div class="side-thumb">${renderMedia(x.product)}</div>
          <div>
            <strong style="display:block;color:var(--plum);">${esc(x.product.name)}</strong>
            <small style="color:var(--muted);">${esc(getStore(x.product.storeId).name)} • ×${x.qty}</small>
          </div>
          <strong>${formatPrice(x.product.price * x.qty)}</strong>
        </div>`
        )
        .join("")}
    </div>
    <div class="totals-list" style="margin-bottom:0;">
      <div><span>المجموع الفرعي</span><strong>${formatPrice(subtotal)}</strong></div>
      ${savings > 0 ? `<div><span>وفّرت</span><strong class="discount-text">${formatPrice(savings)}</strong></div>` : ""}
      <div><span>الشحن</span><strong>${shippingFee === 0 ? "مجاني" : formatPrice(shippingFee)}</strong></div>
      <div class="total-grand"><span>الإجمالي</span><strong>${formatPrice(total)}</strong></div>
    </div>
    <div class="trust-row">
      <div><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg><span>تجربة دفع آمنة ومرتّبة (محاكاة محلية)</span></div>
      <div><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12l5 5L20 7"/></svg><span>فاتورة فورية قابلة للطباعة برقم تتبع</span></div>
      <div><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg><span>متابعة حالة الطلب خطوة بخطوة</span></div>
    </div>`;
}

function setCheckoutStep(step) {
  ui.checkoutStep = step;
  const fillPct = step === 1 ? "0%" : step === 2 ? "50%" : "100%";
  document.getElementById("checkoutProgressFill").style.width = fillPct;

  [1, 2, 3].forEach((n) => {
    document.getElementById(`checkoutStep${n}`).hidden = n !== step;
    document.querySelector(`.step-dot[data-step="${n}"]`).classList.toggle("active", n <= step);
  });

  renderCheckoutSidebar();
  if (step === 3) renderCheckoutSummary();
}

function formatCardDisplay(raw) {
  const digits = (raw || "").replace(/\D/g, "").slice(0, 16);
  const groups = digits.match(/.{1,4}/g) || [];
  return groups.join(" ");
}

function detectCardBrand(num) {
  const clean = (num || "").replace(/\D/g, "");
  if (clean.startsWith("4")) return "VISA";
  if (/^5[1-5]/.test(clean) || /^2[2-7]/.test(clean)) return "MASTERCARD";
  return "CREATIVE CARD";
}

function updateLiveCardPreview() {
  const numEl = document.getElementById("vcNumDisplay");
  const nameEl = document.getElementById("vcNameDisplay");
  const expEl = document.getElementById("vcExpDisplay");
  const cvvEl = document.getElementById("vcCvvDisplay");
  const brandEl = document.getElementById("vcBrandDisplay");
  if (!numEl) return;

  const formatted = formatCardDisplay(ui.card.number);
  numEl.textContent = formatted || "•••• •••• •••• ••••";
  nameEl.textContent = (ui.card.holder || "YOUR NAME").toUpperCase();
  expEl.textContent = ui.card.expiry || "MM/YY";
  cvvEl.textContent = ui.card.cvv ? ui.card.cvv : "•••";
  brandEl.textContent = detectCardBrand(ui.card.number);
}

function renderPaymentExtra() {
  const method = getSelectedPaymentMethod();
  const box = document.getElementById("paymentExtraFields");

  if (method === "cod") {
    box.innerHTML = `
      <strong style="color:var(--plum);">الدفع نقداً عند الاستلام</strong>
      <p style="margin-top:0.35rem;color:var(--muted);">لا حاجة لأي بيانات بنكية الآن. سيتم تجهيز طلبك وإرساله لعنوانك، وتدفع المبلغ للمندوب بعد معاينة المنتجات.</p>`;
    return;
  }

  if (method === "instapay") {
    box.innerHTML = `
      <strong style="color:var(--plum);">التحويل عبر إنستاباي (InstaPay)</strong>
      <div class="transfer-card">
        <div>
          <small style="display:block;color:var(--muted);">عنوان الدفع</small>
          <code dir="ltr">${INSTAPAY_HANDLE}</code>
        </div>
        <button type="button" class="btn-outline btn-sm" data-copy-text="${INSTAPAY_HANDLE}">نسخ العنوان</button>
      </div>
      <div class="form-group">
        <label for="payRefInput">رقم مرجع التحويل (اختياري للتجربة)</label>
        <input type="text" id="payRefInput" dir="ltr" value="${esc(ui.paymentRef)}" placeholder="مثال: IPN-88412" />
      </div>`;
    return;
  }

  if (method === "wallet") {
    box.innerHTML = `
      <strong style="color:var(--plum);">اختر مزوّد المحفظة الإلكترونية</strong>
      <div class="provider-chips">
        ${WALLET_PROVIDERS.map(
          (prov) => `<button type="button" class="provider-chip ${ui.walletProvider === prov ? "active" : ""}" data-wallet-provider="${esc(prov)}">${esc(prov)}</button>`
        ).join("")}
      </div>
      <div class="transfer-card">
        <div>
          <small style="display:block;color:var(--muted);">رقم التحويل</small>
          <code dir="ltr">${WALLET_NUMBER}</code>
        </div>
        <button type="button" class="btn-outline btn-sm" data-copy-text="${WALLET_NUMBER}">نسخ الرقم</button>
      </div>
      <div class="form-group">
        <label for="payRefInput">رقم المحفظة المُرسِل منها</label>
        <input type="tel" id="payRefInput" dir="ltr" value="${esc(ui.paymentRef)}" placeholder="01XXXXXXXXX" />
      </div>`;
    return;
  }

  box.innerHTML = `
    <div class="vcard-scene" dir="ltr">
      <div class="vcard-inner" id="virtualCardInner">
        <div class="vcard-face vcard-front">
          <div class="vcard-top">
            <div class="vcard-chip"></div>
            <span class="vcard-brand" id="vcBrandDisplay">${detectCardBrand(ui.card.number)}</span>
          </div>
          <div class="vcard-number" id="vcNumDisplay">${formatCardDisplay(ui.card.number) || "•••• •••• •••• ••••"}</div>
          <div class="vcard-bottom">
            <div>
              <span class="vcard-label">Card Holder</span>
              <span class="vcard-val" id="vcNameDisplay">${esc((ui.card.holder || "YOUR NAME").toUpperCase())}</span>
            </div>
            <div style="text-align:right;">
              <span class="vcard-label">Expires</span>
              <span class="vcard-val" id="vcExpDisplay">${esc(ui.card.expiry || "MM/YY")}</span>
            </div>
          </div>
        </div>
        <div class="vcard-face vcard-back">
          <div class="vcard-stripe"></div>
          <div class="vcard-cvv-strip">
            <span>CVV</span>
            <strong id="vcCvvDisplay">${esc(ui.card.cvv || "•••")}</strong>
          </div>
        </div>
      </div>
    </div>

    <div class="form-grid">
      <div class="form-group full">
        <label for="cardNumInput">رقم البطاقة *</label>
        <input type="text" id="cardNumInput" dir="ltr" inputmode="numeric" maxlength="19" value="${esc(formatCardDisplay(ui.card.number))}" placeholder="4532 0000 0000 1234" />
      </div>
      <div class="form-group full">
        <label for="cardHolderInput">الاسم المطبوع على البطاقة *</label>
        <input type="text" id="cardHolderInput" dir="ltr" value="${esc(ui.card.holder)}" placeholder="AHMED MAHMOUD" />
      </div>
      <div class="form-group">
        <label for="cardExpInput">تاريخ الانتهاء *</label>
        <input type="text" id="cardExpInput" dir="ltr" inputmode="numeric" maxlength="5" value="${esc(ui.card.expiry)}" placeholder="08/29" />
      </div>
      <div class="form-group">
        <label for="cardCvvInput">رمز الأمان CVV *</label>
        <input type="password" id="cardCvvInput" dir="ltr" inputmode="numeric" maxlength="4" value="${esc(ui.card.cvv)}" placeholder="123" />
      </div>
    </div>
    <p class="sim-note">
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/></svg>
      <span>نموذج محاكاة بصري للعرض فقط — لا يتم إرسال أو حفظ أي بيانات بنكية.</span>
    </p>`;
}

function renderCheckoutSummary() {
  const speed = getSelectedShippingSpeed();
  const payMethod = getSelectedPaymentMethod();
  const totals = calcCartTotals(speed);
  const name = document.getElementById("chkName").value.trim();
  const phone = document.getElementById("chkPhone").value.trim();
  const gov = document.getElementById("chkGov").value;
  const address = document.getElementById("chkAddress").value.trim();

  let payDetail = PAYMENT_NAMES[payMethod];
  if (payMethod === "wallet") payDetail += ` (${ui.walletProvider})`;
  if (payMethod === "card") {
    const clean = ui.card.number.replace(/\D/g, "");
    if (clean.length >= 4) payDetail += ` — •••• ${clean.slice(-4)}`;
  } else if (ui.paymentRef) {
    payDetail += ` — مرجع: ${ui.paymentRef}`;
  }

  document.getElementById("checkoutSummary").innerHTML = `
    <div class="summary-box">
      <div><strong>العميل:</strong> ${esc(name)} — <span dir="ltr">${esc(phone)}</span></div>
      <div><strong>عنوان التوصيل:</strong> ${esc(gov)}، ${esc(address)}</div>
      <div><strong>طريقة الدفع:</strong> ${esc(payDetail)}</div>
      <div><strong>التوصيل:</strong> ${speed === "express" ? "سريع (خلال 24 ساعة)" : "عادي (2 – 4 أيام عمل)"} — ${totals.shippingFee === 0 ? "مجاني" : formatPrice(totals.shippingFee)}</div>
      <hr style="border:none;border-top:1px solid var(--border)" />
      ${totals.items.map((x) => `<div style="display:flex;justify-content:space-between;"><span>${esc(x.product.name)} × ${x.qty}</span><strong>${formatPrice(x.product.price * x.qty)}</strong></div>`).join("")}
      <div style="display:flex;justify-content:space-between;font-size:1.12rem;color:var(--plum);padding-top:0.55rem;border-top:1px solid var(--border);">
        <strong>الإجمالي النهائي</strong><strong>${formatPrice(totals.total)}</strong>
      </div>
    </div>`;
}

function submitOrder(e) {
  e.preventDefault();
  const speed = getSelectedShippingSpeed();
  const paymentMethod = getSelectedPaymentMethod();
  const totals = calcCartTotals(speed);
  if (!totals.items.length) return;

  const orderId = `CRV-${Math.floor(1000 + Math.random() * 9000)}`;
  let paymentNote = PAYMENT_NAMES[paymentMethod];
  if (paymentMethod === "wallet") paymentNote += ` (${ui.walletProvider})`;
  if (paymentMethod === "card") {
    const digits = ui.card.number.replace(/\D/g, "");
    if (digits.length >= 4) paymentNote += ` •••• ${digits.slice(-4)}`;
  }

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
    paymentNote,
    subtotal: totals.subtotal,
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
  ui.card = { number: "", holder: "", expiry: "", cvv: "" };
  ui.paymentRef = "";
  saveState();
  renderCart();
  renderProducts();
  renderReceipt(order);
  showToast(`تم تأكيد طلبك بنجاح: ${orderId}`);
}

function renderReceipt(order) {
  document.getElementById("checkoutModalTitle").textContent = "تم تأكيد طلبك بنجاح ✓";
  document.getElementById("checkoutMainGrid").hidden = true;
  document.getElementById("checkoutStepsBar").hidden = true;
  const wrap = document.getElementById("checkoutReceipt");
  wrap.hidden = false;

  wrap.innerHTML = `
    <div class="receipt-box" id="printableInvoice">
      <div class="receipt-head">
        <div>
          <h3 style="font-family:var(--font-serif);color:var(--plum);font-size:1.75rem;">فاتورة طلب — Creative.</h3>
          <p style="font-size:0.84rem;color:var(--muted);">شكراً لتسوقك ودعمك للمشاريع الإبداعية</p>
        </div>
        <span class="receipt-code">${esc(order.id)}</span>
      </div>
      <div style="font-size:0.86rem;line-height:1.75;">
        <strong>العميل:</strong> ${esc(order.customer.name)} (<span dir="ltr">${esc(order.customer.phone)}</span>)<br />
        <strong>العنوان:</strong> ${esc(order.customer.gov)} — ${esc(order.customer.address)}<br />
        <strong>طريقة الدفع:</strong> ${esc(order.paymentNote || PAYMENT_NAMES[order.paymentMethod])}
      </div>
      <table class="receipt-table">
        <thead><tr><th>المنتج</th><th>الكمية</th><th>السعر</th><th>الإجمالي</th></tr></thead>
        <tbody>
          ${order.items.map((it) => `<tr><td>${esc(it.name)}</td><td>${it.qty}</td><td>${formatPrice(it.price)}</td><td>${formatPrice(it.price * it.qty)}</td></tr>`).join("")}
        </tbody>
      </table>
      <div style="display:grid;gap:0.35rem;font-size:0.9rem;text-align:left;">
        <div>المجموع الفرعي: <strong>${formatPrice(order.subtotal)}</strong></div>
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
    box.innerHTML = `<div class="empty-state">لم يتم العور على طلب بهذا الرقم. تأكد من كتابة الرقم بشكل صحيح.</div>`;
    return;
  }
  const idx = Math.max(0, ORDER_STATUSES.indexOf(order.status));
  box.innerHTML = `
    <div class="panel-card">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <strong>الطلب <code dir="ltr">${esc(order.id)}</code></strong>
        <span class="status-pill active">${esc(order.status)}</span>
      </div>
      <div class="track-timeline">
        ${ORDER_STATUSES.map((st, i) => `<div class="track-step ${i <= idx ? "done" : ""}">${st}</div>`).join("")}
      </div>
      <div style="font-size:0.84rem;color:var(--muted);">
        العميل: ${esc(order.customer.name)} • الإجمالي: <strong>${formatPrice(order.total)}</strong> • ${order.items.length} ${order.items.length === 1 ? "صنف" : "أصناف"}
      </div>
    </div>`;
}

function renderRecentOrders() {
  const box = document.getElementById("recentOrdersList");
  if (!state.orders.length) {
    box.innerHTML = `<span style="font-size:0.82rem;color:var(--muted);">لا توجد طلبات مسجّلة على هذا الجهاز بعد.</span>`;
    return;
  }
  box.innerHTML = state.orders
    .slice(0, 6)
    .map(
      (o) => `
      <button type="button" class="recent-order-chip" data-track-pick="${esc(o.id)}">
        <span><strong dir="ltr">${esc(o.id)}</strong> — ${esc(o.customer.name)}</span>
        <span class="status-pill active">${esc(o.status)}</span>
      </button>`
    )
    .join("");
}

/* ---------- لوحة البائع (تتضمن رفع صورة المتجر والمنتجات) ---------- */
function clearSellerUploadFlags() {
  ui.uploadedImageData = "";
  ui.uploadedStoreImage = "";
  ui.uploadedEditStoreImage = "";
  ui.removeStoreImage = false;
  ui.deleteStoreArmed = false;
}

function openSellerStudio(tab = "overview") {
  ui.sellerTab = tab;
  ui.editingProductId = null;
  clearSellerUploadFlags();
  renderStoreSwitcher();
  renderSellerTab();
  openModal("sellerModal");
}

function renderStoreSwitcher() {
  const sel = document.getElementById("activeStoreSelect");
  if (!state.stores.length) {
    sel.innerHTML = `<option value="">لا يوجد متجر بعد</option>`;
    sel.disabled = true;
    state.activeStoreId = "";
    return;
  }
  sel.disabled = false;
  if (!state.stores.some((s) => s.id === state.activeStoreId)) {
    state.activeStoreId = state.stores[0].id;
  }
  sel.innerHTML = state.stores
    .map((s) => `<option value="${esc(s.id)}" ${s.id === state.activeStoreId ? "selected" : ""}>${esc(s.name)}</option>`)
    .join("");
}

function renderNeedStorePrompt(body) {
  body.innerHTML = `
    <div class="empty-banner">
      <h3>أنشئ متجرك الأول للبدء</h3>
      <p>أضف اسم متجرك وشعاره ومدينته ووصفه من تبويب «نظرة عامة» لتتمكن من نشر منتجاتك وإدارة طلباتك.</p>
      <button type="button" class="btn-plum" data-tab="overview">الذهاب لإنشاء متجر +</button>
    </div>`;
}

function renderSellerTab() {
  document.querySelectorAll(".seller-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === ui.sellerTab);
  });

  const body = document.getElementById("sellerTabContent");
  const hasStore = state.stores.length > 0 && state.stores.some((s) => s.id === state.activeStoreId);
  const storeId = hasStore ? state.activeStoreId : "";
  const activeStore = hasStore ? getStore(storeId) : null;
  const storeProducts = hasStore ? state.products.filter((p) => p.storeId === storeId) : [];
  const storeOrders = hasStore ? state.orders.filter((o) => o.items.some((it) => it.storeId === storeId)) : [];
  const storeSales = hasStore
    ? storeOrders.reduce(
        (sum, o) => sum + o.items.filter((i) => i.storeId === storeId).reduce((s, i) => s + i.price * i.qty, 0),
        0
      )
    : 0;

  if (ui.sellerTab === "overview") {
    body.innerHTML = `
      <div class="kpi-grid">
        <div class="kpi-card"><span>${activeStore ? `مبيعات ${esc(activeStore.name)}` : "إجمالي المبيعات"}</span><strong>${formatPrice(storeSales)}</strong></div>
        <div class="kpi-card"><span>عدد الطلبات</span><strong>${hasStore ? storeOrders.length : state.orders.length}</strong></div>
        <div class="kpi-card"><span>المنتجات المنشورة</span><strong>${hasStore ? storeProducts.length : state.products.length}</strong></div>
      </div>
      <div class="panel-card">
        <h4>${hasStore ? "إنشاء متجر إضافي على Creative." : "افتح متجرك الأول على Creative."}</h4>
        <form id="createStoreForm" class="form-grid">
          <div class="form-group"><label for="newStoreName">اسم المتجر *</label><input type="text" id="newStoreName" required placeholder="مثال: لمسة فن" /></div>
          <div class="form-group"><label for="newStoreCity">المدينة *</label><input type="text" id="newStoreCity" required placeholder="مثال: القاهرة" /></div>
          <div class="form-group"><label for="newStoreTagline">وصف مختصر *</label><input type="text" id="newStoreTagline" required placeholder="ماذا يميّز منتجاتك؟" /></div>
          <div class="form-group"><label for="newStoreColor">لون المتجر</label><input type="color" id="newStoreColor" value="#6c7f62" style="height:42px;padding:4px;" /></div>
          <div class="form-group full">
            <label for="newStoreImageFile">صورة أو شعار المتجر (اختياري)</label>
            <input type="file" id="newStoreImageFile" accept="image/*" />
            <div id="newStoreImgPreviewWrap" class="store-img-preview-wrap" ${ui.uploadedStoreImage ? "" : "hidden"}>
              <img id="newStoreImgPreview" src="${esc(ui.uploadedStoreImage || "")}" alt="معاينة شعار المتجر" class="store-img-preview" />
              <button type="button" class="btn-danger" id="clearNewStoreImgBtn">إزالة الصورة</button>
            </div>
          </div>
          <div class="form-group full"><button type="submit" class="btn-plum">إنشاء المتجر الآن +</button></div>
        </form>
      </div>`;
    return;
  }

  if (ui.sellerTab === "products") {
    if (!hasStore) {
      renderNeedStorePrompt(body);
      return;
    }
    const editing = state.products.find((p) => p.id === ui.editingProductId);
    body.innerHTML = `
      <div class="panel-card">
        <h4>${editing ? `تعديل المنتج: ${esc(editing.name)}` : `إضافة منتج جديد لمتجر "${esc(activeStore.name)}"`}</h4>
        <form id="sellerProductForm" class="form-grid">
          <div class="form-group"><label for="pfName">اسم المنتج *</label><input type="text" id="pfName" required value="${esc(editing?.name || "")}" placeholder="مثال: كوب فخار يدوي" /></div>
          <div class="form-group">
            <label for="pfCategory">التصنيف *</label>
            <select id="pfCategory">
              ${CATEGORIES.slice(1).map((c) => `<option value="${esc(c)}" ${editing?.category === c ? "selected" : ""}>${esc(c)}</option>`).join("")}
            </select>
          </div>
          <div class="form-group"><label for="pfPrice">السعر الحالي (ج.م) *</label><input type="number" id="pfPrice" min="1" required value="${editing?.price || ""}" /></div>
          <div class="form-group"><label for="pfOldPrice">السعر قبل التخفيض (اختياري)</label><input type="number" id="pfOldPrice" min="0" value="${editing?.oldPrice || 0}" /></div>
          <div class="form-group"><label for="pfStock">الكمية المتاحة *</label><input type="number" id="pfStock" min="0" required value="${editing?.stock ?? 10}" /></div>
          <div class="form-group">
            <label for="pfBadge">شارة المنتج</label>
            <select id="pfBadge">
              <option value="جديد" ${editing?.badge === "جديد" ? "selected" : ""}>جديد</option>
              <option value="عرض" ${editing?.badge === "عرض" ? "selected" : ""}>عرض</option>
              <option value="الأكثر مبيعاً" ${editing?.badge === "الأكثر مبيعاً" ? "selected" : ""}>الأكثر مبيعاً</option>
              <option value="" ${editing?.badge === "" ? "selected" : ""}>بدون شارة</option>
            </select>
          </div>
          <div class="form-group">
            <label for="pfArtKey">شكل افتراضي (إذا لم ترفع صورة)</label>
            <select id="pfArtKey">
              ${ART_PRESETS.map((a) => `<option value="${a.key}" ${editing?.artKey === a.key ? "selected" : ""}>${a.label}</option>`).join("")}
            </select>
          </div>
          <div class="form-group">
            <label for="pfImageFile">رفع صورة المنتج (اختياري)</label>
            <input type="file" id="pfImageFile" accept="image/*" />
          </div>
          <div class="form-group">
            <label>ألوان الخيارات المتاحة</label>
            <div class="swatch-pick-row">
              <input type="color" id="pfSwatch1" value="${esc(editing?.swatches?.[0] || "#2e2228")}" />
              <input type="color" id="pfSwatch2" value="${esc(editing?.swatches?.[1] || activeStore.color || "#6c7f62")}" />
              <input type="color" id="pfSwatch3" value="${esc(editing?.swatches?.[2] || "#d8a256")}" />
            </div>
          </div>
          <div class="form-group full"><label for="pfShort">وصف مختصر *</label><textarea id="pfShort" rows="2" required placeholder="اكتب مميزات المنتج والخامة والمقاس باختصار...">${esc(editing?.short || "")}</textarea></div>
          <div class="form-group full" style="flex-direction:row;gap:0.6rem;flex-wrap:wrap;">
            <button type="submit" class="btn-plum">${editing ? "حفظ التعديلات" : "نشر المنتج في المعرض +"}</button>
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
                  <td><strong>${esc(p.name)}</strong><br /><small style="color:var(--muted)">${esc(p.category)}</small></td>
                  <td>${formatPrice(p.price)}${p.oldPrice > p.price ? `<br /><small style="text-decoration:line-through;color:var(--muted)">${formatPrice(p.oldPrice)}</small>` : ""}</td>
                  <td>${p.stock}</td>
                  <td>
                    <div class="inline-actions">
                      <button type="button" class="btn-outline btn-sm" data-edit-prod="${esc(p.id)}">تعديل</button>
                      <button type="button" class="btn-danger" data-del-prod="${esc(p.id)}">حذف</button>
                    </div>
                  </td>
                </tr>`
                )
                .join("") || `<tr><td colspan="5">لم تضف أي منتجات لهذا المتجر بعد.</td></tr>`}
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
            <thead><tr><th>رقم الطلب</th><th>العميل</th><th>الدفع</th><th>الإجمالي</th><th>الحالة</th><th>تحديث</th></tr></thead>
            <tbody>
              ${state.orders
                .map(
                  (o) => `
                <tr>
                  <td><code dir="ltr">${esc(o.id)}</code></td>
                  <td>${esc(o.customer.name)}<br /><small style="color:var(--muted)">${esc(o.customer.gov)} • <span dir="ltr">${esc(o.customer.phone)}</span></small></td>
                  <td><small>${esc(o.paymentNote || PAYMENT_NAMES[o.paymentMethod])}</small></td>
                  <td>${formatPrice(o.total)}</td>
                  <td><span class="status-pill active">${esc(o.status)}</span></td>
                  <td>
                    <select class="sort-select" data-order-status="${esc(o.id)}">
                      ${ORDER_STATUSES.map((st) => `<option value="${st}" ${o.status === st ? "selected" : ""}>${st}</option>`).join("")}
                    </select>
                  </td>
                </tr>`
                )
                .join("") || `<tr><td colspan="6">لا توجد طلبات واردة بعد.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>`;
    return;
  }

  if (ui.sellerTab === "settings") {
    if (!hasStore) {
      renderNeedStorePrompt(body);
      return;
    }
    const currentStoreImg = ui.uploadedEditStoreImage || (!ui.removeStoreImage ? (activeStore.imageUrl || "") : "");
    body.innerHTML = `
      <div class="panel-card">
        <h4>إعدادات متجر "${esc(activeStore.name)}"</h4>
        <form id="storeSettingsForm" class="form-grid">
          <div class="form-group"><label for="stName">اسم المتجر *</label><input type="text" id="stName" required value="${esc(activeStore.name)}" /></div>
          <div class="form-group"><label for="stCity">المدينة *</label><input type="text" id="stCity" required value="${esc(activeStore.city)}" /></div>
          <div class="form-group full"><label for="stTagline">وصف المتجر *</label><input type="text" id="stTagline" required value="${esc(activeStore.tagline)}" /></div>
          <div class="form-group"><label for="stColor">لون المتجر</label><input type="color" id="stColor" value="${esc(activeStore.color || "#6c7f62")}" style="height:42px;padding:4px;" /></div>
          <div class="form-group full">
            <label for="stImageFile">صورة أو شعار المتجر (اختياري)</label>
            <input type="file" id="stImageFile" accept="image/*" />
            <div id="stImgPreviewWrap" class="store-img-preview-wrap" ${currentStoreImg ? "" : "hidden"}>
              <img id="stImgPreview" src="${esc(currentStoreImg)}" alt="شعار المتجر الحالي" class="store-img-preview" />
              <button type="button" class="btn-danger" id="clearEditStoreImgBtn">حذف الصورة</button>
            </div>
          </div>
          <div class="form-group full" style="flex-direction:row;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.75rem;">
            <button type="submit" class="btn-plum">حفظ إعدادات المتجر ✓</button>
            <button type="button" class="btn-danger" id="deleteStoreBtn">
              ${ui.deleteStoreArmed ? "اضغط مجدداً لتأكيد حذف المتجر ومنتجاته" : "حذف هذا المتجر"}
            </button>
          </div>
        </form>
      </div>`;
  }
}

/* ---------- ربط الأحداث ---------- */
function bindEvents() {
  const siteHeader = document.getElementById("siteHeader");
  const onScroll = () => siteHeader.classList.toggle("scrolled", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const heroImg = document.getElementById("heroTreeImg");
  if (heroImg) {
    heroImg.addEventListener("error", () => {
      heroImg.style.display = "none";
    });
  }

  document.getElementById("mobileMenuBtn").addEventListener("click", () => {
    document.getElementById("navLinks").classList.toggle("open");
  });

  document.getElementById("navLinks").addEventListener("click", (e) => {
    if (e.target.closest("a, button")) {
      document.getElementById("navLinks").classList.remove("open");
    }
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

  document.getElementById("cartBackdrop").addEventListener("click", closeCart);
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

  document.getElementById("toStep3Btn").addEventListener("click", () => {
    const method = getSelectedPaymentMethod();
    if (method === "card") {
      const digits = ui.card.number.replace(/\D/g, "");
      if (digits.length < 12 || !ui.card.holder.trim() || ui.card.expiry.length < 4 || ui.card.cvv.length < 3) {
        showToast("أكمل بيانات البطاقة التجريبية للمتابعة (أو اختر الدفع عند الاستلام).");
        return;
      }
    }
    setCheckoutStep(3);
  });

  document.getElementById("backToStep2Btn").addEventListener("click", () => setCheckoutStep(2));
  document.getElementById("checkoutForm").addEventListener("submit", submitOrder);

  document.getElementById("trackForm").addEventListener("submit", (e) => {
    e.preventDefault();
    showTrackedOrder(document.getElementById("trackInput").value);
  });

  document.getElementById("activeStoreSelect").addEventListener("change", (e) => {
    state.activeStoreId = e.target.value;
    ui.editingProductId = null;
    clearSellerUploadFlags();
    saveState();
    renderSellerTab();
  });

  /* تفاعل نجوم التقييم السريع في الهيرو */
  const quickWrap = document.getElementById("heroQuickStars");
  if (quickWrap) {
    quickWrap.addEventListener("mouseover", (e) => {
      const val = Number(e.target.closest("[data-quick-star]")?.dataset.quickStar);
      if (val) paintStars("#heroQuickStars", "data-quick-star", val);
    });
    quickWrap.addEventListener("mouseleave", () => {
      const avg = ratings.length ? ratings.reduce((s, r) => s + Number(r.stars), 0) / ratings.length : 0;
      paintStars("#heroQuickStars", "data-quick-star", Math.round(avg));
    });
    quickWrap.addEventListener("click", (e) => {
      const val = Number(e.target.closest("[data-quick-star]")?.dataset.quickStar);
      if (val) openRatingsModal(val);
    });
  }

  document.getElementById("openRatingsBtn")?.addEventListener("click", () => {
    openRatingsModal(0);
  });

  /* تفاعل نجوم التقييم داخل النافذة */
  const modalPicker = document.getElementById("modalStarPicker");
  if (modalPicker) {
    modalPicker.addEventListener("mouseover", (e) => {
      const val = Number(e.target.closest("[data-modal-star]")?.dataset.modalStar);
      if (val) {
        paintStars("#modalStarPicker", "data-modal-star", val);
        const labelEl = document.getElementById("modalStarLabel");
        if (labelEl) labelEl.textContent = STAR_LABELS[val];
      }
    });
    modalPicker.addEventListener("mouseleave", () => {
      paintStars("#modalStarPicker", "data-modal-star", ui.selectedStars);
      const labelEl = document.getElementById("modalStarLabel");
      if (labelEl) labelEl.textContent = STAR_LABELS[ui.selectedStars] || STAR_LABELS[0];
    });
    modalPicker.addEventListener("click", (e) => {
      const val = Number(e.target.closest("[data-modal-star]")?.dataset.modalStar);
      if (val) {
        ui.selectedStars = val;
        paintStars("#modalStarPicker", "data-modal-star", ui.selectedStars);
        const labelEl = document.getElementById("modalStarLabel");
        if (labelEl) labelEl.textContent = STAR_LABELS[ui.selectedStars];
      }
    });
  }

  document.getElementById("ratingForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!ui.selectedStars) {
      showToast("اختر عدد النجوم أولاً (من 1 إلى 5).");
      return;
    }
    const name = document.getElementById("rateName").value.trim();
    const comment = document.getElementById("rateComment").value.trim();

    ratings.unshift({
      id: `r${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      stars: ui.selectedStars,
      name: name || "عميل Creative",
      comment,
      createdAt: new Date().toISOString()
    });

    saveRatings();
    ui.selectedStars = 0;
    e.target.reset();
    paintStars("#modalStarPicker", "data-modal-star", 0);
    const labelEl = document.getElementById("modalStarLabel");
    if (labelEl) labelEl.textContent = STAR_LABELS[0];
    renderRatingsUI();
    showToast("شكراً لك! تم إضافة تقييمك وتحديث المتوسط.");
  });

  document.getElementById("resetLocalBtn").addEventListener("click", (e) => {
    const btn = e.currentTarget;
    if (!ui.resetArmed) {
      ui.resetArmed = true;
      btn.textContent = "اضغط مرة أخرى لتأكيد المسح النهائي";
      clearTimeout(ui.resetConfirmTimer);
      ui.resetConfirmTimer = setTimeout(() => {
        ui.resetArmed = false;
        btn.textContent = "مسح البيانات المحلية";
      }, 4000);
      return;
    }
    clearTimeout(ui.resetConfirmTimer);
    ui.resetArmed = false;
    btn.textContent = "مسح البيانات المحلية";
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(RATINGS_KEY);
    state = createEmptyState();
    ratings = [];
    ui.storeFilter = null;
    ui.category = "الكل";
    ui.offersOnly = false;
    ui.search = "";
    clearSellerUploadFlags();
    document.getElementById("globalSearch").value = "";
    renderAll();
    showToast("تم مسح جميع البيانات والتقييمات المحلية بنجاح.");
  });

  /* أحداث النقر المفوضة */
  document.addEventListener("click", (e) => {
    if (e.target.classList.contains("modal-overlay")) {
      e.target.hidden = true;
      return;
    }

    const openTarget = e.target.closest("[data-open]")?.dataset.open;
    if (openTarget === "cart") { openCart(); return; }
    if (openTarget === "seller") { openSellerStudio("overview"); return; }
    if (openTarget === "track") { openTracking(); return; }

    const openTab = e.target.closest("[data-open-tab]")?.dataset.openTab;
    if (openTab) { openSellerStudio(openTab); return; }

    const closeTarget = e.target.closest("[data-close]")?.dataset.close;
    if (closeTarget === "cart") { closeCart(); return; }
    if (closeTarget) { closeModal(closeTarget); return; }

    if (e.target.id === "btnPrintReceipt") { window.print(); return; }

    const copyText = e.target.closest("[data-copy-text]")?.dataset.copyText;
    if (copyText) {
      navigator.clipboard?.writeText(copyText).catch(() => {});
      showToast(`تم النسخ: ${copyText}`);
      return;
    }

    const prov = e.target.closest("[data-wallet-provider]")?.dataset.walletProvider;
    if (prov) {
      ui.walletProvider = prov;
      renderPaymentExtra();
      return;
    }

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

    const delRatingId = e.target.closest("[data-del-rating]")?.dataset.delRating;
    if (delRatingId) {
      ratings = ratings.filter((r) => r.id !== delRatingId);
      saveRatings();
      renderRatingsUI();
      showToast("تم حذف التقييم.");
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
      clearSellerUploadFlags();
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

    if (e.target.id === "clearNewStoreImgBtn") {
      ui.uploadedStoreImage = "";
      const input = document.getElementById("newStoreImageFile");
      const wrap = document.getElementById("newStoreImgPreviewWrap");
      if (input) input.value = "";
      if (wrap) wrap.hidden = true;
      return;
    }

    if (e.target.id === "clearEditStoreImgBtn") {
      ui.uploadedEditStoreImage = "";
      ui.removeStoreImage = true;
      const input = document.getElementById("stImageFile");
      const wrap = document.getElementById("stImgPreviewWrap");
      if (input) input.value = "";
      if (wrap) wrap.hidden = true;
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

    if (e.target.id === "deleteStoreBtn") {
      if (!ui.deleteStoreArmed) {
        ui.deleteStoreArmed = true;
        renderSellerTab();
        return;
      }
      const delId = state.activeStoreId;
      state.stores = state.stores.filter((s) => s.id !== delId);
      const removedProdIds = new Set(state.products.filter((p) => p.storeId === delId).map((p) => p.id));
      state.products = state.products.filter((p) => p.storeId !== delId);
      state.cart = state.cart.filter((c) => !removedProdIds.has(c.productId));
      state.activeStoreId = state.stores[0]?.id || "";
      if (ui.storeFilter === delId) ui.storeFilter = null;
      clearSellerUploadFlags();
      ui.sellerTab = "overview";
      saveState();
      renderAll();
      renderStoreSwitcher();
      renderSellerTab();
      showToast("تم حذف المتجر ومنتجاته.");
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    closeCart();
    document.querySelectorAll(".modal-overlay").forEach((m) => {
      m.hidden = true;
    });
  });

  /* تفاعل البطاقة البنكية لحظياً + انقلابها عند إدخال CVV */
  document.addEventListener("input", (e) => {
    if (e.target.id === "payRefInput") {
      ui.paymentRef = e.target.value;
    }
    if (e.target.id === "cardNumInput") {
      const formatted = formatCardDisplay(e.target.value);
      ui.card.number = formatted.replace(/\s+/g, "");
      e.target.value = formatted;
      updateLiveCardPreview();
    }
    if (e.target.id === "cardHolderInput") {
      ui.card.holder = e.target.value;
      updateLiveCardPreview();
    }
    if (e.target.id === "cardExpInput") {
      const digits = e.target.value.replace(/\D/g, "").slice(0, 4);
      const formatted = digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
      ui.card.expiry = formatted;
      e.target.value = formatted;
      updateLiveCardPreview();
    }
    if (e.target.id === "cardCvvInput") {
      const digits = e.target.value.replace(/\D/g, "").slice(0, 4);
      ui.card.cvv = digits;
      e.target.value = digits;
      updateLiveCardPreview();
    }
  });

  document.addEventListener("focusin", (e) => {
    if (e.target.id === "cardCvvInput") {
      document.getElementById("virtualCardInner")?.classList.add("flipped");
    }
  });

  document.addEventListener("focusout", (e) => {
    if (e.target.id === "cardCvvInput") {
      document.getElementById("virtualCardInner")?.classList.remove("flipped");
    }
  });

  /* أحداث Change المفوضة (شامل رفع صور المتجر والمنتجات) */
  document.addEventListener("change", async (e) => {
    if (e.target.name === "paymentMethod") renderPaymentExtra();
    if (e.target.name === "shippingSpeed") renderCheckoutSidebar();

    if (e.target.dataset.orderStatus) {
      const order = state.orders.find((o) => o.id === e.target.dataset.orderStatus);
      if (order) {
        order.status = e.target.value;
        saveState();
        showToast(`تم تحديث حالة ${order.id} إلى "${order.status}"`);
      }
    }

    if (e.target.id === "pfImageFile" && e.target.files?.[0]) {
      ui.uploadedImageData = await compressImage(e.target.files[0], 720);
      if (ui.uploadedImageData) showToast("تم تجهيز صورة المنتج وضغطها بنجاح.");
    }

    if (e.target.id === "newStoreImageFile" && e.target.files?.[0]) {
      ui.uploadedStoreImage = await compressImage(e.target.files[0], 480);
      if (ui.uploadedStoreImage) {
        const img = document.getElementById("newStoreImgPreview");
        const wrap = document.getElementById("newStoreImgPreviewWrap");
        if (img) img.src = ui.uploadedStoreImage;
        if (wrap) wrap.hidden = false;
        showToast("تم تجهيز صورة المتجر بنجاح.");
      }
    }

    if (e.target.id === "stImageFile" && e.target.files?.[0]) {
      ui.uploadedEditStoreImage = await compressImage(e.target.files[0], 480);
      ui.removeStoreImage = false;
      if (ui.uploadedEditStoreImage) {
        const img = document.getElementById("stImgPreview");
        const wrap = document.getElementById("stImgPreviewWrap");
        if (img) img.src = ui.uploadedEditStoreImage;
        if (wrap) wrap.hidden = false;
        showToast("تم تجهيز صورة المتجر الجديدة — اضغط حفظ الإعدادات.");
      }
    }
  });

  /* نماذج لوحة البائع */
  document.addEventListener("submit", (e) => {
    if (e.target.id === "createStoreForm") {
      e.preventDefault();
      const store = {
        id: `s${Date.now()}`,
        name: document.getElementById("newStoreName").value.trim(),
        city: document.getElementById("newStoreCity").value.trim(),
        tagline: document.getElementById("newStoreTagline").value.trim(),
        color: document.getElementById("newStoreColor").value,
        imageUrl: ui.uploadedStoreImage || "",
        founded: "2026"
      };
      state.stores.push(store);
      state.activeStoreId = store.id;
      ui.uploadedStoreImage = "";
      saveState();
      renderAll();
      renderStoreSwitcher();
      ui.sellerTab = "products";
      renderSellerTab();
      showToast(`تم إنشاء متجر "${store.name}" — أضف أول منتج لك الآن!`);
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
        stock: Math.max(0, Number(document.getElementById("pfStock").value) || 0),
        badge: document.getElementById("pfBadge").value,
        artKey: document.getElementById("pfArtKey").value,
        short: document.getElementById("pfShort").value.trim(),
        swatches: [
          document.getElementById("pfSwatch1").value,
          document.getElementById("pfSwatch2").value,
          document.getElementById("pfSwatch3").value
        ]
      };

      if (existing) {
        Object.assign(existing, data);
        if (ui.uploadedImageData) existing.imageUrl = ui.uploadedImageData;
        showToast("تم حفظ تعديلات المنتج بنجاح.");
      } else {
        state.products.unshift({
          id: `p${Date.now()}`,
          storeId: state.activeStoreId,
          sold: 0,
          createdAt: Date.now(),
          bg: "#ebe2d6",
          accent: getStore(state.activeStoreId).color || "#8c5b24",
          imageUrl: ui.uploadedImageData || "",
          ...data
        });
        showToast("تم نشر المنتج في المعرض!");
      }

      ui.editingProductId = null;
      ui.uploadedImageData = "";
      saveState();
      renderAll();
      renderSellerTab();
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
      if (ui.uploadedEditStoreImage) {
        st.imageUrl = ui.uploadedEditStoreImage;
      } else if (ui.removeStoreImage) {
        st.imageUrl = "";
      }
      ui.uploadedEditStoreImage = "";
      ui.removeStoreImage = false;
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
  renderRatingsUI();
}

/* ---------- التشغيل ---------- */
bindEvents();
renderAll(); 