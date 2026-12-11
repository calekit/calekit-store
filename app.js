
"use strict";

/*
  CALEKIT Store Frontend
  Languages: English, Traditional Chinese, Simplified Chinese,
  Spanish, French and German.

  Products can be added to this array for frontend testing.
  A secure admin system and database will be connected separately.
*/

const translations = {
  en: {
    languageLabel: "Language",
    navShop: "Shop",
    navAbout: "About",
    navContact: "Contact",
    basket: "Basket",
    eyebrow: "INDEPENDENT ONLINE STORE",
    heroTitle: "Practical finds.<br><em>Clear choices.</em>",
    heroText: "Discover practical products for work, technology and everyday life, selected with care.",
    explore: "Explore the collection",
    heroNote: "Useful products. Clear information. Thoughtful choices.",
    principle1: "Useful by design",
    principle2: "Clear information",
    principle3: "Built for the long term",
    collectionEyebrow: "THE COLLECTION",
    collectionTitle: "Browse by category",
    collectionText: "Practical choices for work, technology and everyday life.",
    engineering: "Engineering & industrial supplies",
    electronics: "Electronics & accessories",
    everyday: "Everyday essentials",
    digital: "Digital products & gift cards",
    featuredEyebrow: "OUR COLLECTION",
    featuredTitle: "Explore products",
    searchPlaceholder: "Search products",
    allCategories: "All categories",
    clearFilter: "Clear filter",
    emptyTitle: "Discover our collection",
    emptyProducts: "No products match your search.",
    noProducts: "No products are currently listed in this collection.",
    aboutEyebrow: "THE IDEA BEHIND CALEKIT",
    aboutTitle: "Practical products. Thoughtful choices.",
    aboutText: "CALEKIT brings together useful products for work, technology and everyday life. We believe discovering the right product should be straightforward, with clear information and a dependable experience.",
    contactEyebrow: "STAY IN TOUCH",
    contactTitle: "We're here to help.",
    contactText: "For product enquiries and customer support, please contact us through our official channels.",
    footerNote: "Independent online store",
    videoUnavailable: "Video unavailable"
  },

  "zh-TW": {
    languageLabel: "語言",
    navShop: "商店",
    navAbout: "關於我們",
    navContact: "聯絡我們",
    basket: "購物籃",
    eyebrow: "獨立網上商店",
    heroTitle: "實用好物。<br><em>清晰之選。</em>",
    heroText: "精心挑選適合工作、科技及日常生活的實用商品。",
    explore: "探索商品系列",
    heroNote: "實用商品 · 清晰資訊 · 用心選擇",
    principle1: "以實用為本",
    principle2: "資訊清晰",
    principle3: "著眼長遠",
    collectionEyebrow: "商品系列",
    collectionTitle: "按分類瀏覽",
    collectionText: "為工作、科技及日常生活帶來實用選擇。",
    engineering: "工程與工業用品",
    electronics: "電子產品與配件",
    everyday: "日常生活用品",
    digital: "數碼產品與禮品卡",
    featuredEyebrow: "商品系列",
    featuredTitle: "探索商品",
    searchPlaceholder: "搜尋商品",
    allCategories: "所有分類",
    clearFilter: "清除篩選",
    emptyTitle: "探索 CALEKIT 商品系列",
    emptyProducts: "找不到符合搜尋條件的商品。",
    noProducts: "此分類目前沒有上架商品。",
    aboutEyebrow: "CALEKIT 的理念",
    aboutTitle: "實用商品，用心之選。",
    aboutText: "CALEKIT 集合適合工作、科技及日常生活的實用商品。我們相信，尋找合適的產品應該簡單直接，並提供清晰資訊及可靠的購物體驗。",
    contactEyebrow: "保持聯繫",
    contactTitle: "我們樂意為你提供協助。",
    contactText: "如有商品查詢或客戶服務需要，請透過我們的官方聯絡渠道與我們聯繫。",
    footerNote: "獨立網上商店",
    videoUnavailable: "影片無法播放"
  },

  "zh-CN": {
    languageLabel: "语言",
    navShop: "商店",
    navAbout: "关于我们",
    navContact: "联系我们",
    basket: "购物篮",
    eyebrow: "独立网上商店",
    heroTitle: "实用好物。<br><em>清晰之选。</em>",
    heroText: "精心挑选适合工作、科技及日常生活的实用商品。",
    explore: "探索商品系列",
    heroNote: "实用商品 · 清晰信息 · 用心选择",
    principle1: "以实用为本",
    principle2: "信息清晰",
    principle3: "着眼长远",
    collectionEyebrow: "商品系列",
    collectionTitle: "按分类浏览",
    collectionText: "为工作、科技及日常生活带来实用选择。",
    engineering: "工程与工业用品",
    electronics: "电子产品与配件",
    everyday: "日常生活用品",
    digital: "数码产品与礼品卡",
    featuredEyebrow: "商品系列",
    featuredTitle: "探索商品",
    searchPlaceholder: "搜索商品",
    allCategories: "所有分类",
    clearFilter: "清除筛选",
    emptyTitle: "探索 CALEKIT 商品系列",
    emptyProducts: "找不到符合搜索条件的商品。",
    noProducts: "此分类目前没有上架商品。",
    aboutEyebrow: "CALEKIT 的理念",
    aboutTitle: "实用商品，用心之选。",
    aboutText: "CALEKIT 汇集适合工作、科技及日常生活的实用商品。我们相信，寻找合适的产品应该简单直接，并提供清晰信息及可靠的购物体验。",
    contactEyebrow: "保持联系",
    contactTitle: "我们乐意为您提供帮助。",
    contactText: "如有商品咨询或客户服务需求，请通过我们的官方联系渠道与我们联系。",
    footerNote: "独立网上商店",
    videoUnavailable: "视频无法播放"
  },

  es: {
    languageLabel: "Idioma",
    navShop: "Tienda",
    navAbout: "Nosotros",
    navContact: "Contacto",
    basket: "Cesta",
    eyebrow: "TIENDA ONLINE INDEPENDIENTE",
    heroTitle: "Productos útiles.<br><em>Elecciones claras.</em>",
    heroText: "Descubre productos prácticos para el trabajo, la tecnología y la vida diaria, seleccionados con cuidado.",
    explore: "Explorar la colección",
    heroNote: "Productos útiles. Información clara. Elecciones cuidadosas.",
    principle1: "Diseñados para ser útiles",
    principle2: "Información clara",
    principle3: "Pensados para el futuro",
    collectionEyebrow: "LA COLECCIÓN",
    collectionTitle: "Explora por categoría",
    collectionText: "Opciones prácticas para el trabajo, la tecnología y la vida diaria.",
    engineering: "Suministros industriales y de ingeniería",
    electronics: "Electrónica y accesorios",
    everyday: "Artículos esenciales",
    digital: "Productos digitales y tarjetas regalo",
    featuredEyebrow: "NUESTRA COLECCIÓN",
    featuredTitle: "Explorar productos",
    searchPlaceholder: "Buscar productos",
    allCategories: "Todas las categorías",
    clearFilter: "Borrar filtro",
    emptyTitle: "Descubre nuestra colección",
    emptyProducts: "No hay productos que coincidan con tu búsqueda.",
    noProducts: "Actualmente no hay productos disponibles en esta categoría.",
    aboutEyebrow: "LA IDEA DE CALEKIT",
    aboutTitle: "Productos prácticos. Elecciones cuidadosas.",
    aboutText: "CALEKIT reúne productos útiles para el trabajo, la tecnología y la vida diaria. Creemos que encontrar el producto adecuado debe ser sencillo, con información clara y una experiencia fiable.",
    contactEyebrow: "MANTENTE EN CONTACTO",
    contactTitle: "Estamos aquí para ayudarte.",
    contactText: "Para consultas sobre productos y atención al cliente, ponte en contacto con nosotros a través de nuestros canales oficiales.",
    footerNote: "Tienda online independiente",
    videoUnavailable: "Vídeo no disponible"
  },

  fr: {
    languageLabel: "Langue",
    navShop: "Boutique",
    navAbout: "À propos",
    navContact: "Contact",
    basket: "Panier",
    eyebrow: "BOUTIQUE EN LIGNE INDÉPENDANTE",
    heroTitle: "Des produits utiles.<br><em>Des choix clairs.</em>",
    heroText: "Découvrez des produits pratiques pour le travail, la technologie et la vie quotidienne, soigneusement sélectionnés.",
    explore: "Explorer la collection",
    heroNote: "Des produits utiles. Des informations claires. Des choix réfléchis.",
    principle1: "Conçus pour être utiles",
    principle2: "Informations claires",
    principle3: "Pensés pour durer",
    collectionEyebrow: "LA COLLECTION",
    collectionTitle: "Parcourir par catégorie",
    collectionText: "Des choix pratiques pour le travail, la technologie et la vie quotidienne.",
    engineering: "Fournitures industrielles et techniques",
    electronics: "Électronique et accessoires",
    everyday: "Articles du quotidien",
    digital: "Produits numériques et cartes cadeaux",
    featuredEyebrow: "NOTRE COLLECTION",
    featuredTitle: "Découvrir les produits",
    searchPlaceholder: "Rechercher des produits",
    allCategories: "Toutes les catégories",
    clearFilter: "Effacer le filtre",
    emptyTitle: "Découvrez notre collection",
    emptyProducts: "Aucun produit ne correspond à votre recherche.",
    noProducts: "Aucun produit n'est actuellement répertorié dans cette catégorie.",
    aboutEyebrow: "L'IDÉE DERRIÈRE CALEKIT",
    aboutTitle: "Des produits pratiques. Des choix réfléchis.",
    aboutText: "CALEKIT rassemble des produits utiles pour le travail, la technologie et la vie quotidienne. Nous pensons que trouver le bon produit doit être simple, avec des informations claires et une expérience fiable.",
    contactEyebrow: "RESTONS EN CONTACT",
    contactTitle: "Nous sommes là pour vous aider.",
    contactText: "Pour toute question sur les produits ou le service client, veuillez nous contacter via nos canaux officiels.",
    footerNote: "Boutique en ligne indépendante",
    videoUnavailable: "Vidéo indisponible"
  },

  de: {
    languageLabel: "Sprache",
    navShop: "Shop",
    navAbout: "Über uns",
    navContact: "Kontakt",
    basket: "Warenkorb",
    eyebrow: "UNABHÄNGIGER ONLINE-SHOP",
    heroTitle: "Praktische Produkte.<br><em>Klare Entscheidungen.</em>",
    heroText: "Entdecke sorgfältig ausgewählte praktische Produkte für Arbeit, Technik und Alltag.",
    explore: "Kollektion entdecken",
    heroNote: "Nützliche Produkte. Klare Informationen. Bewusste Entscheidungen.",
    principle1: "Praktisch gestaltet",
    principle2: "Klare Informationen",
    principle3: "Langfristig gedacht",
    collectionEyebrow: "DIE KOLLEKTION",
    collectionTitle: "Nach Kategorie stöbern",
    collectionText: "Praktische Produkte für Arbeit, Technik und Alltag.",
    engineering: "Technischer und industrieller Bedarf",
    electronics: "Elektronik und Zubehör",
    everyday: "Alltagsprodukte",
    digital: "Digitale Produkte und Geschenkkarten",
    featuredEyebrow: "UNSERE KOLLEKTION",
    featuredTitle: "Produkte entdecken",
    searchPlaceholder: "Produkte suchen",
    allCategories: "Alle Kategorien",
    clearFilter: "Filter zurücksetzen",
    emptyTitle: "Entdecke unsere Kollektion",
    emptyProducts: "Keine Produkte entsprechen deiner Suche.",
    noProducts: "In dieser Kategorie sind derzeit keine Produkte gelistet.",
    aboutEyebrow: "DIE IDEE HINTER CALEKIT",
    aboutTitle: "Praktische Produkte. Bewusste Entscheidungen.",
    aboutText: "CALEKIT vereint nützliche Produkte für Arbeit, Technik und Alltag. Wir sind überzeugt, dass die Suche nach dem richtigen Produkt einfach sein sollte – mit klaren Informationen und einem zuverlässigen Einkaufserlebnis.",
    contactEyebrow: "BLEIB IN KONTAKT",
    contactTitle: "Wir helfen dir gerne weiter.",
    contactText: "Bei Fragen zu Produkten oder zum Kundenservice kontaktiere uns bitte über unsere offiziellen Kanäle.",
    footerNote: "Unabhängiger Online-Shop",
    videoUnavailable: "Video nicht verfügbar"
  }
};

/*
  Product data structure for future use.

  Each product can contain:
  {
    id: "item-001",
    category: "electronics",
    price: 19.99,
    currency: "USD",
    images: ["https://example.com/image.jpg"],
    videoUrl: "https://www.youtube.com/watch?v=VIDEO_ID",
    translations: {
      en: { title: "Product name", description: "Description" },
      "zh-TW": { title: "商品名稱", description: "商品描述" }
    }
  }

  The array is intentionally empty until real products are added.
*/

const products = [];

const categoryKeys = [
  "engineering",
  "electronics",
  "everyday",
  "digital"
];

let currentLanguage = "en";
let activeCategory = null;

const elements = {
  languageSelect: document.getElementById("languageSelect"),
  productSearch: document.getElementById("productSearch"),
  productGrid: document.getElementById("productGrid"),
  noResults: document.getElementById("noResults"),
  activeFilter: document.getElementById("activeFilter"),
  clearFilter: document.getElementById("clearFilter"),
  year: document.getElementById("year")
};

function getTranslation(key) {
  return translations[currentLanguage]?.[key] ?? translations.en[key] ?? key;
}

function applyLanguage(language) {
  if (!translations[language]) {
    language = "en";
  }

  currentLanguage = language;
  document.documentElement.lang = language;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    element.textContent = getTranslation(key);
  });

  document.querySelectorAll("[data-i18n-html]").forEach((element) => {
    const key = element.dataset.i18nHtml;
    // Only fixed, developer-authored translation strings are inserted here.
    element.innerHTML = getTranslation(key);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const key = element.dataset.i18nPlaceholder;
    element.placeholder = getTranslation(key);
  });

  document.title = "CALEKIT — " + (
    language === "zh-TW" ? "實用好物。清晰之選。" :
    language === "zh-CN" ? "实用好物。清晰之选。" :
    language === "es" ? "Productos útiles. Elecciones claras." :
    language === "fr" ? "Des produits utiles. Des choix clairs." :
    language === "de" ? "Praktische Produkte. Klare Entscheidungen." :
    "Practical finds. Clear choices."
  );

  if (elements.languageSelect) {
    elements.languageSelect.value = language;
  }

  try {
    localStorage.setItem("calekit-language", language);
  } catch (error) {
    // The site still works if browser storage is unavailable.
  }

  updateFilterLabel();
  renderProducts();
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function safeHttpUrl(value) {
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol) ? url.href : "";
  } catch {
    return "";
  }
}

function getYouTubeEmbed(url) {
  try {
    const parsed = new URL(url);
    let videoId = "";

    if (parsed.hostname.includes("youtu.be")) {
      videoId = parsed.pathname.slice(1);
    } else if (
      parsed.hostname.includes("youtube.com") ||
      parsed.hostname.includes("youtube-nocookie.com")
    ) {
      if (parsed.pathname === "/watch") {
        videoId = parsed.searchParams.get("v") || "";
      } else if (parsed.pathname.startsWith("/embed/")) {
        videoId = parsed.pathname.split("/")[2] || "";
      } else if (parsed.pathname.startsWith("/shorts/")) {
        videoId = parsed.pathname.split("/")[2] || "";
      }
    }

    if (!/^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
      return "";
    }

    return "https://www.youtube-nocookie.com/embed/" + videoId;
  } catch {
    return "";
  }
}

function getProductText(product, field) {
  const languageData = product.translations?.[currentLanguage];
  const englishData = product.translations?.en;

  return (
    languageData?.[field] ||
    englishData?.[field] ||
    product[field] ||
    ""
  );
}

function formatPrice(product) {
  const amount = Number(product.price);

  if (!Number.isFinite(amount)) {
    return "";
  }

  try {
    return new Intl.NumberFormat(currentLanguage, {
      style: "currency",
      currency: product.currency || "USD"
    }).format(amount);
  } catch {
    return `${amount.toFixed(2)} ${product.currency || "USD"}`;
  }
}

function updateFilterLabel() {
  if (!elements.activeFilter) return;

  elements.activeFilter.textContent = activeCategory
    ? getTranslation(activeCategory)
    : getTranslation("allCategories");

  document.querySelectorAll(".category-card").forEach((card) => {
    const selected = card.dataset.category === activeCategory;
    card.classList.toggle("active", selected);
    card.setAttribute("aria-pressed", String(selected));
  });
}

function renderProduct(product) {
  const title = getProductText(product, "title");
  const description = getProductText(product, "description");
  const category = getTranslation(product.category);

  const images = Array.isArray(product.images) ? product.images : [];
  const firstImage = images.map(safeHttpUrl).find(Boolean) || "";

  let mediaHTML = "";

  if (firstImage) {
    mediaHTML += `
      <img
        class="product-image"
        src="${escapeHTML(firstImage)}"
        alt="${escapeHTML(title)}"
        loading="lazy"
      >
    `;
  }

  if (product.videoUrl) {
    const videoUrl = safeHttpUrl(product.videoUrl);
    const youtubeEmbed = videoUrl ? getYouTubeEmbed(videoUrl) : "";

    if (youtubeEmbed) {
      mediaHTML += `
        <iframe
          class="product-video"
          src="${escapeHTML(youtubeEmbed)}"
          title="${escapeHTML(title)}"
          loading="lazy"
          allow="encrypted-media; picture-in-picture"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen
        ></iframe>
      `;
    } else if (videoUrl && /\.mp4($|\?)/i.test(videoUrl)) {
      mediaHTML += `
        <video
          class="product-video"
          controls
          preload="none"
          playsinline
        >
          <source src="${escapeHTML(videoUrl)}" type="video/mp4">
          ${escapeHTML(getTranslation("videoUnavailable"))}
        </video>
      `;
    }
  }

  if (!mediaHTML) {
    mediaHTML = `<div class="product-image" aria-hidden="true"></div>`;
  }

  const priceHTML = product.price !== undefined && product.price !== null
    ? `<div class="product-price">${escapeHTML(formatPrice(product))}</div>`
    : "";

  return `
    <article class="product-card">
      ${mediaHTML}
      <div class="product-info">
        <span class="product-category">${escapeHTML(category)}</span>
        <h3>${escapeHTML(title)}</h3>
        <p>${escapeHTML(description)}</p>
        ${priceHTML}
      </div>
    </article>
  `;
}

function renderProducts() {
  if (!elements.productGrid || !elements.noResults) return;

  const searchTerm = (elements.productSearch?.value || "")
    .trim()
    .toLocaleLowerCase();

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      !activeCategory || product.category === activeCategory;

    const searchableText = [
      getProductText(product, "title"),
      getProductText(product, "description"),
      product.category || ""
    ].join(" ").toLocaleLowerCase();

    const matchesSearch = !searchTerm ||
      searchableText.includes(searchTerm);

    return matchesCategory && matchesSearch;
  });

  elements.productGrid.innerHTML = filteredProducts
    .map(renderProduct)
    .join("");

  if (filteredProducts.length === 0) {
    elements.noResults.hidden = false;

    const hasAnyProducts = products.length > 0;
    const isSearching = Boolean(searchTerm);

    const messageKey = hasAnyProducts && !isSearching
      ? "noProducts"
      : "emptyProducts";

    const message = elements.noResults.querySelector("p");

    if (message) {
      message.textContent = getTranslation(messageKey);
    }
  } else {
    elements.noResults.hidden = true;
  }

  updateFilterLabel();
}

function setupCategoryFilters() {
  document.querySelectorAll(".category-card").forEach((card) => {
    card.addEventListener("click", () => {
      const selectedCategory = card.dataset.category;

      activeCategory = activeCategory === selectedCategory
        ? null
        : selectedCategory;

      renderProducts();

      document.getElementById("products")?.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });
  });
}

function setupEvents() {
  elements.languageSelect?.addEventListener("change", (event) => {
    applyLanguage(event.target.value);
  });

  elements.productSearch?.addEventListener("input", renderProducts);

  elements.clearFilter?.addEventListener("click", () => {
    activeCategory = null;

    if (elements.productSearch) {
      elements.productSearch.value = "";
    }

    renderProducts();
  });

  setupCategoryFilters();
}

function initialiseStore() {
  if (elements.year) {
    elements.year.textContent = new Date().getFullYear();
  }

  let savedLanguage = "en";

  try {
    savedLanguage = localStorage.getItem("calekit-language") || "en";
  } catch (error) {
    // Default to English if browser storage is unavailable.
  }

  applyLanguage(savedLanguage);
  setupEvents();
}

initialiseStore();
