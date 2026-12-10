
const translations = {
  en: {
    announcement: "A new independent store is taking shape — more products coming soon.",
    navShop: "Shop",
    navAbout: "About",
    navContact: "Contact",
    basket: "Basket",

    eyebrow: "INDEPENDENT ONLINE STORE",
    heroTitle: "Practical finds.<br><em>Clear choices.</em>",
    heroText: "A growing collection of engineering essentials, useful technology and everyday products — selected with care.",
    explore: "Explore the collection",
    heroNote: "Our online store is in its first stage.",

    principle1: "Useful by design",
    principle2: "Clear information",
    principle3: "Built for the long term",

    collectionEyebrow: "THE COLLECTION",
    collectionTitle: "Browse by category",
    collectionText: "A small beginning. A considered selection.",

    engineering: "Engineering supplies",
    electronics: "Electronics",
    everyday: "Everyday essentials",
    digital: "Digital products & gift cards",

    featuredEyebrow: "A FIRST LOOK",
    featuredTitle: "Featured products",
    searchPlaceholder: "Search products",

    demoNotice: "Preview catalogue — these are demonstration items, not products currently available to buy.",

    productOne: "Digital measuring tool",
    productOneDesc: "A sample listing for a practical workshop essential.",
    productTwo: "Wireless accessory",
    productTwoDesc: "A sample listing for useful everyday technology.",
    productThree: "Everyday organiser",
    productThreeDesc: "A sample listing for a simple, useful item.",

    comingSoon: "Product details coming soon",
    noResults: "No matching demonstration products.",
    emptyProducts: "There are no products listed here yet. Please check back soon.",

    aboutEyebrow: "THE IDEA BEHIND CALEKIT",
    aboutTitle: "A useful store, built one step at a time.",
    aboutText: "CALEKIT is an independent retail project bringing together practical products across work, technology and everyday life. We believe a good store should make discovering useful things straightforward.",

    contactEyebrow: "STAY IN TOUCH",
    contactTitle: "Something useful is on the way.",
    contactText: "Our shop is being prepared. Product listings and customer support details will be added before launch.",

    footerNote: "Independent store · United Kingdom"
  },

  zh: {
    announcement: "CALEKIT 獨立網店正在籌備中，更多商品即將推出。",
    navShop: "商品",
    navAbout: "品牌介紹",
    navContact: "聯絡我們",
    basket: "購物籃",

    eyebrow: "獨立網上商店",
    heroTitle: "實用之選。<br><em>清晰可靠。</em>",
    heroText: "精選工程用品、實用電子產品及日常用品，讓尋找合適產品變得簡單。",
    explore: "瀏覽商品分類",
    heroNote: "網店目前正處於初步建立階段。",

    principle1: "以實用為本",
    principle2: "資訊清晰",
    principle3: "長遠經營",

    collectionEyebrow: "商品系列",
    collectionTitle: "按分類瀏覽",
    collectionText: "由小開始，細心挑選。",

    engineering: "工程用品",
    electronics: "電子產品",
    everyday: "日常生活用品",
    digital: "數碼產品及禮品卡",

    featuredEyebrow: "初步預覽",
    featuredTitle: "精選商品",
    searchPlaceholder: "搜尋商品",

    demoNotice: "示範商品目錄 — 以下只作網站展示，並非目前可供購買的實際商品。",

    productOne: "電子測量工具",
    productOneDesc: "工程及工作場合實用工具的示範商品。",
    productTwo: "無線電子配件",
    productTwoDesc: "日常科技用品的示範商品。",
    productThree: "日常收納用品",
    productThreeDesc: "簡單實用生活用品的示範商品。",

    comingSoon: "商品詳情即將推出",
    noResults: "找不到符合條件的示範商品。",
    emptyProducts: "目前尚未有商品上架，請稍後再來查看。",

    aboutEyebrow: "CALEKIT 品牌理念",
    aboutTitle: "一步一步，建立實用可靠的商店。",
    aboutText: "CALEKIT 是一個獨立零售品牌，集合工作、科技及日常生活中的實用產品。我們相信，好的商店應該令顧客更容易找到合適的用品。",

    contactEyebrow: "保持聯絡",
    contactTitle: "更多實用商品，正在準備中。",
    contactText: "網店仍在籌備階段。正式推出前，我們會加入商品資料及客戶服務資訊。",

    footerNote: "獨立網店 · 英國"
  }
};

let currentLanguage = "en";

const toggle = document.getElementById("languageToggle");
const yearElement = document.getElementById("year");
const searchInput = document.getElementById("productSearch");
const noResults = document.getElementById("noResults");

// Language switching
function setLanguage(lang) {
  if (!translations[lang]) return;

  currentLanguage = lang;

  document.documentElement.lang =
    lang === "zh" ? "zh-Hant" : "en";

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    const value = translations[lang][key];

    if (value !== undefined) {
      el.innerHTML = value;
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    const value = translations[lang][key];

    if (value !== undefined) {
      el.placeholder = value;
    }
  });

  if (toggle) {
    toggle.textContent =
      lang === "en" ? "繁體中文" : "English";
  }
}

// Language button
if (toggle) {
  toggle.addEventListener("click", () => {
    setLanguage(currentLanguage === "en" ? "zh" : "en");
  });
}

// Display current year
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Product search
if (searchInput) {
  searchInput.addEventListener("input", event => {
    const query = event.target.value.trim().toLowerCase();
    let visible = 0;

    document.querySelectorAll(".product-card").forEach(card => {
      const searchText = (
        (card.dataset.search || "") + " " +
        card.textContent
      ).toLowerCase();

      const match = searchText.includes(query);

      card.hidden = !match;

      if (match) visible++;
    });

    if (noResults) {
      noResults.hidden = visible !== 0;
    }
  });
}

// Set initial language
setLanguage("en");
