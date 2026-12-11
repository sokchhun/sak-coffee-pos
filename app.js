const STORAGE_KEY = 'sak_coffee_ai_state_khr_4000_v12';
const SAVED_URL_KEY = 'sak_coffee_saved_api_url';
const SAVED_RATE_KEY = 'sak_coffee_saved_rate';
const DEFAULT_RATE = 4000;

// Backend API URL (/exec) ភ្ជាប់ជាប់ស្រាប់សម្រាប់ sak_coffee_database-v2
const DEFAULT_API_URL = 'https://script.google.com/macros/s/AKfycbwa1xRYNdi5sFEYoLQgQiH23W6JdLHwcEjES4-0vZjMRVVcNTeJg5NmLBcEYF5WsFE/exec';

const I18N = {
  km: {
    shopTitle: 'ស័ក្តិ កាហ្វេ (Sak Coffee)',
    langBtn: 'ខ្មែរ / EN',
    tabPos: 'POS',
    tabSales: 'ប្រវត្តិលក់',
    tabMenu: 'Menu',
    tabDashboard: 'Owner & Finance',
    tabInventory: 'Inventory & Recipes',
    tabAi: 'AI Agent',
    tabSettings: 'Settings',
    searchPlaceholder: 'ស្វែងរកមុខទំនិញ... / Search...',
    cartTitle: 'កន្ត្រកទំនិញ (៛)',
    todayOrdersTitle: 'ប្រវត្តិលក់ថ្ងៃនេះ (៛)'
  },
  en: {
    shopTitle: 'Sak Coffee',
    langBtn: 'EN / ខ្មែរ',
    tabPos: 'POS',
    tabSales: 'Sales History',
    tabMenu: 'Menu',
    tabDashboard: 'Owner & Finance',
    tabInventory: 'Inventory & Recipes',
    tabAi: 'AI Agent',
    tabSettings: 'Settings',
    searchPlaceholder: 'Search menu items...',
    cartTitle: 'Cart (៛)',
    todayOrdersTitle: "Today's Sales (៛)"
  }
};

// រូបភាពតាមប្រភេទ និងឈ្មោះភេសជ្ជៈ/មុខទំនិញ
const MENU_IMAGES = {
  hotCoffee: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=320&q=80',
  hotChocolate: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=320&q=80',
  hotMatcha: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=320&q=80',
  icedCoffee: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=320&q=80',
  icedLatte: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=320&q=80',
  icedMatcha: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=320&q=80',
  lemonTea: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=320&q=80',
  frappe: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=320&q=80',
  soda: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=320&q=80',
  bubbleTea: 'https://images.unsplash.com/photo-1558857563-b371033873b8?auto=format&fit=crop&w=320&q=80',
  canned: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=320&q=80',
  snack: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=320&q=80'
};

function getProductImage_(p) {
  if (p && p.image_url && String(p.image_url).trim()) return String(p.image_url).trim();
  const n = String((p && p.name) || '').toLowerCase();
  const cat = Number((p && p.category_id) || 0);

  if (n.includes('lemon') || n.includes('ក្រូចឆ្មា')) return MENU_IMAGES.lemonTea;
  if (n.includes('matcha') || n.includes('green tea') || n.includes('តែបៃតង')) {
    return cat === 1 ? MENU_IMAGES.hotMatcha : MENU_IMAGES.icedMatcha;
  }
  if (n.includes('chocolate') || n.includes('mocha') || n.includes('សូកូឡា') || n.includes('ម៉ូកា')) {
    return cat === 1 ? MENU_IMAGES.hotChocolate : MENU_IMAGES.icedLatte;
  }
  if (cat === 1) return MENU_IMAGES.hotCoffee;
  if (cat === 2) return n.includes('latte') || n.includes('caramel') || n.includes('brown sugar') ? MENU_IMAGES.icedLatte : MENU_IMAGES.icedCoffee;
  if (cat === 3) return MENU_IMAGES.frappe;
  if (cat === 4) return MENU_IMAGES.soda;
  if (cat === 5) return MENU_IMAGES.bubbleTea;
  if (cat === 6) return MENU_IMAGES.canned;
  if (cat === 7) return MENU_IMAGES.snack;
  return MENU_IMAGES.icedCoffee;
}

// បញ្ជីមុខទំនិញទាំង ៤២ មុខ តាមឯកសារ ម៉ឺនុយ.docx និងអត្រា 4,000 ៛
const CATALOG_42 = [
  { id: 1, category_id: 1, name: 'សូកូឡា (Chocolate)', price_khr: 4000, cost_khr: 1600, price_usd: 1.00, cost_usd: 0.40, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 2, category_id: 1, name: 'កាហ្វេឡាតេ (Cafe Latte)', price_khr: 4000, cost_khr: 1600, price_usd: 1.00, cost_usd: 0.40, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 3, category_id: 1, name: 'កាហ្វេម៉ូកា (Mocha)', price_khr: 4000, cost_khr: 1600, price_usd: 1.00, cost_usd: 0.40, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 4, category_id: 1, name: 'អាម៉េរិចខាណូ (Americano)', price_khr: 4000, cost_khr: 1400, price_usd: 1.00, cost_usd: 0.35, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 5, category_id: 1, name: 'តែបៃតងឡាតេ (Green Tea Latte)', price_khr: 4000, cost_khr: 1600, price_usd: 1.00, cost_usd: 0.40, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 6, category_id: 1, name: 'កាពូឈីណូ (Cappuccino)', price_khr: 4000, cost_khr: 1600, price_usd: 1.00, cost_usd: 0.40, has_sweet_ice: true, manual_input: '', is_available: true },

  { id: 7, category_id: 2, name: 'កាហ្វេទឹកដោះគោទឹកកក (Iced Condensed Milk)', price_khr: 5000, cost_khr: 1800, price_usd: 1.25, cost_usd: 0.45, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 8, category_id: 2, name: 'កាហ្វេឡាតេ (Iced Cafe Latte)', price_khr: 5000, cost_khr: 1800, price_usd: 1.25, cost_usd: 0.45, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 9, category_id: 2, name: 'ប្រោនស៊ូហ្គ័រ (Brown Sugar)', price_khr: 5000, cost_khr: 1800, price_usd: 1.25, cost_usd: 0.45, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 10, category_id: 2, name: 'តែបៃតងទឹកដោះគោទឹកកក (Green Tea Latte)', price_khr: 5000, cost_khr: 1800, price_usd: 1.25, cost_usd: 0.45, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 11, category_id: 2, name: 'អាម៉េរិចខាណូ (Americano)', price_khr: 4000, cost_khr: 1400, price_usd: 1.00, cost_usd: 0.35, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 12, category_id: 2, name: 'សូកូឡា (Iced Chocolate)', price_khr: 5000, cost_khr: 1800, price_usd: 1.25, cost_usd: 0.45, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 13, category_id: 2, name: 'កាពូឈីណូ (Iced Cappuccino)', price_khr: 5000, cost_khr: 1800, price_usd: 1.25, cost_usd: 0.45, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 14, category_id: 2, name: 'កាហ្វេម៉ូកា (Iced Mocha)', price_khr: 5000, cost_khr: 1800, price_usd: 1.25, cost_usd: 0.45, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 15, category_id: 2, name: 'ឡាតេស្ករការ៉ាមែលទឹកកក (Iced Caramel Latte)', price_khr: 5000, cost_khr: 1800, price_usd: 1.25, cost_usd: 0.45, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 16, category_id: 2, name: 'តែក្រូចឆ្មា (Ice lemon tea)', price_khr: 4000, cost_khr: 1400, price_usd: 1.00, cost_usd: 0.35, has_sweet_ice: true, manual_input: '', is_available: true },

  { id: 17, category_id: 3, name: 'ការ៉ាមែលហ្វ្រាប៉េ (Caramel Frappe)', price_khr: 6000, cost_khr: 2200, price_usd: 1.50, cost_usd: 0.55, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 18, category_id: 3, name: 'តែបៃតងហ្វ្រាប៉េ (Grean Tea Frappe)', price_khr: 6000, cost_khr: 2200, price_usd: 1.50, cost_usd: 0.55, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 19, category_id: 3, name: 'ស្ត្របឺរីហ្វ្រាប៉េ (Strawberry Frappe)', price_khr: 6000, cost_khr: 2200, price_usd: 1.50, cost_usd: 0.55, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 20, category_id: 3, name: 'សូកូឡាក្រឡុក (Chocolate Frappe)', price_khr: 6000, cost_khr: 2200, price_usd: 1.50, cost_usd: 0.55, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 21, category_id: 3, name: 'ម៉ូកាហ្វ្រាប៉េ (Mocha Frappe)', price_khr: 6000, cost_khr: 2200, price_usd: 1.50, cost_usd: 0.55, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 22, category_id: 3, name: 'កាហ្វេហ្វ្រាប៉េ (Coffee Frappe)', price_khr: 6000, cost_khr: 2200, price_usd: 1.50, cost_usd: 0.55, has_sweet_ice: true, manual_input: '', is_available: true },

  { id: 23, category_id: 4, name: 'ផាសិន សូដា (Passion Soda)', price_khr: 5000, cost_khr: 1800, price_usd: 1.25, cost_usd: 0.45, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 24, category_id: 4, name: 'ស្ត្របឺរី សូដា (Strawberry Soda)', price_khr: 5000, cost_khr: 1800, price_usd: 1.25, cost_usd: 0.45, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 25, category_id: 4, name: 'ប៊្លូគុយរ៉ាកាវ សូដា (Blue Curacao Soda)', price_khr: 5000, cost_khr: 1800, price_usd: 1.25, cost_usd: 0.45, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 26, category_id: 4, name: 'ប៊្លូបឺរី សូដា (Blueberry Soda)', price_khr: 5000, cost_khr: 1800, price_usd: 1.25, cost_usd: 0.45, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 27, category_id: 4, name: 'គីវី សូដា (Kiwi Soda)', price_khr: 5000, cost_khr: 1800, price_usd: 1.25, cost_usd: 0.45, has_sweet_ice: true, manual_input: '', is_available: true },

  { id: 28, category_id: 5, name: 'តែបៃតងគុជ (Bubble Grean Tea)', price_khr: 6000, cost_khr: 2200, price_usd: 1.50, cost_usd: 0.55, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 29, category_id: 5, name: 'តែក្រហមគុជ (Bubble Red Milk Tea)', price_khr: 6000, cost_khr: 2200, price_usd: 1.50, cost_usd: 0.55, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 30, category_id: 5, name: 'តែគុជ (Bubble Milk Tea)', price_khr: 6000, cost_khr: 2200, price_usd: 1.50, cost_usd: 0.55, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 31, category_id: 5, name: 'សូកូឡាគុជ (Chocolate Buble Tea)', price_khr: 6000, cost_khr: 2200, price_usd: 1.50, cost_usd: 0.55, has_sweet_ice: true, manual_input: '', is_available: true },

  { id: 32, category_id: 6, name: 'ស្ត្រីង ពណ៌លឿង (Sting Gold)', price_khr: 3000, cost_khr: 2000, price_usd: 0.75, cost_usd: 0.50, has_sweet_ice: false, manual_input: 'price', is_available: true },
  { id: 33, category_id: 6, name: 'ស្ត្រីង ពណ៌ក្រហម (Sting Strawberry)', price_khr: 3000, cost_khr: 2000, price_usd: 0.75, cost_usd: 0.50, has_sweet_ice: false, manual_input: 'price', is_available: true },
  { id: 34, category_id: 6, name: 'ស្ព្រៃត៍ (Sprite)', price_khr: 3000, cost_khr: 2000, price_usd: 0.75, cost_usd: 0.50, has_sweet_ice: false, manual_input: 'price', is_available: true },
  { id: 35, category_id: 6, name: 'កូកាកូឡា (Coca-Cola)', price_khr: 3000, cost_khr: 2000, price_usd: 0.75, cost_usd: 0.50, has_sweet_ice: false, manual_input: 'price', is_available: true },
  { id: 36, category_id: 6, name: 'ហ្វាន់តា រសជាតិក្រូច (Fanta Orange)', price_khr: 3000, cost_khr: 2000, price_usd: 0.75, cost_usd: 0.50, has_sweet_ice: false, manual_input: 'price', is_available: true },
  { id: 37, category_id: 6, name: 'ខារ៉ាបាវ (Carabao)', price_khr: 3000, cost_khr: 2000, price_usd: 0.75, cost_usd: 0.50, has_sweet_ice: false, manual_input: 'price', is_available: true },
  { id: 38, category_id: 6, name: 'រេដប៊ុល (Red Bull)', price_khr: 3000, cost_khr: 2000, price_usd: 0.75, cost_usd: 0.50, has_sweet_ice: false, manual_input: 'price', is_available: true },
  { id: 39, category_id: 6, name: 'បាឃូស (Bacchus)', price_khr: 3000, cost_khr: 2000, price_usd: 0.75, cost_usd: 0.50, has_sweet_ice: false, manual_input: 'price', is_available: true },
  { id: 40, category_id: 6, name: 'ឆែមពាន (Champion)', price_khr: 3000, cost_khr: 2000, price_usd: 0.75, cost_usd: 0.50, has_sweet_ice: false, manual_input: 'price', is_available: true },
  { id: 41, category_id: 6, name: 'វីហ្គ័រ ផៅវ័រ អាយស៍ (Vigor Power Ice)', price_khr: 3000, cost_khr: 2000, price_usd: 0.75, cost_usd: 0.50, has_sweet_ice: false, manual_input: 'price', is_available: true },

  { id: 42, category_id: 7, name: 'អាហារសម្រន់ (បញ្ចូលឈ្មោះ និងតំលៃដោយដៃ)', price_khr: 4000, cost_khr: 2000, price_usd: 1.00, cost_usd: 0.50, has_sweet_ice: false, manual_input: 'name_and_price', is_available: true }
];

const CATEGORIES = [
  { id: 1, name: 'ភេសជ្ជៈក្ដៅ (Hot Drinks)' },
  { id: 2, name: 'ភេសជ្ជៈត្រជាក់ (Iced Drinks)' },
  { id: 3, name: 'ភេសជ្ជៈក្រឡុក (Frappe)' },
  { id: 4, name: 'សូដា (Italian Soda)' },
  { id: 5, name: 'តែគុជ (Bubble Tea)' },
  { id: 6, name: 'ភេសជ្ជៈកំប៉ុង (Canned Drinks)' },
  { id: 7, name: 'អាហារសម្រន់ (Snacks)' }
];

let state = loadState();
let cart = [];
let activeCat = 'all';
let isSyncing = false;
let salesShowAll = false;

function getLocalTodayStr_() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getOrderDayStr_(isoOrStr) {
  if (!isoOrStr) return '';
  const dt = new Date(isoOrStr);
  if (!isNaN(dt.getTime())) {
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, '0');
    const d = String(dt.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }
  const s = String(isoOrStr);
  if (/^\d{4}-\d{2}-\d{2}/.test(s)) return s.slice(0, 10);
  return '';
}

function setSalesTodayDefault() {
  const inp = document.getElementById('salesDateFilter');
  if (inp) inp.value = getLocalTodayStr_();
}

function loadState() {
  let loaded = null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) loaded = JSON.parse(raw);
  } catch (e) {}

  const savedUrl = localStorage.getItem(SAVED_URL_KEY) || DEFAULT_API_URL;
  const savedRate = Number(localStorage.getItem(SAVED_RATE_KEY) || DEFAULT_RATE);

  if (loaded) {
    if (!loaded.apiUrl) loaded.apiUrl = savedUrl || DEFAULT_API_URL;
    loaded.exchangeRate = savedRate || DEFAULT_RATE;
    if (!Array.isArray(loaded.categories) || loaded.categories.length === 0) loaded.categories = CATEGORIES;
    loaded.products = CATALOG_42;
    if (!Array.isArray(loaded.ingredients)) loaded.ingredients = [];
    if (!Array.isArray(loaded.recipes)) loaded.recipes = [];
    return loaded;
  }

  return {
    lang: 'km',
    curr: 'KHR',
    dark: false,
    role: 'OWNER',
    token: '',
    apiUrl: savedUrl || DEFAULT_API_URL,
    exchangeRate: savedRate || DEFAULT_RATE,
    orderType: 'Takeaway',
    categories: CATEGORIES,
    products: CATALOG_42,
    discounts: [
      { id: 1, name: 'បញ្ចុះតម្លៃសិស្ស (10%)', type: 'percent', value: 10 },
      { id: 2, name: 'យកកែវមកផ្ទាល់ (-1,000៛)', type: 'fixed_khr', value: 1000 }
    ],
    orders: [],
    offlineQueue: [],
    ingredients: [
      { id: 'ING-1', name: 'Espresso Beans', unit: 'g', stock_qty: 2000, min_stock_qty: 400, unit_cost_khr: 80, unit_cost_usd: 0.02 },
      { id: 'ING-2', name: 'Fresh Milk', unit: 'ml', stock_qty: 8000, min_stock_qty: 1500, unit_cost_khr: 8, unit_cost_usd: 0.002 },
      { id: 'ING-3', name: 'Ice', unit: 'g', stock_qty: 15000, min_stock_qty: 3000, unit_cost_khr: 1, unit_cost_usd: 0.0002 }
    ],
    recipes: [
      { id: 'RCP-1', product_id: 8, size: 'M', ingredient_id: 'ING-1', qty_required: 18 },
      { id: 'RCP-2', product_id: 8, size: 'M', ingredient_id: 'ING-2', qty_required: 150 },
      { id: 'RCP-3', product_id: 8, size: 'M', ingredient_id: 'ING-3', qty_required: 100 }
    ],
    expenses: []
  };
}

function saveLocal() {
  const urlToSave = String(state.apiUrl || DEFAULT_API_URL).trim();
  state.apiUrl = urlToSave;
  localStorage.setItem(SAVED_URL_KEY, urlToSave);
  if (state.exchangeRate) localStorage.setItem(SAVED_RATE_KEY, String(state.exchangeRate));
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  updateNetworkUi();
}

function getItemKhr(p) {
  if (p.price_khr !== undefined && p.price_khr !== null && p.price_khr !== '') {
    return Math.round(Number(p.price_khr));
  }
  return Math.round(Number(p.price_usd || 0) * Number(state.exchangeRate || DEFAULT_RATE));
}

function getItemCostKhr(p) {
  if (p.cost_khr !== undefined && p.cost_khr !== null && p.cost_khr !== '') {
    return Math.round(Number(p.cost_khr));
  }
  return Math.round(Number(p.cost_usd || 0) * Number(state.exchangeRate || DEFAULT_RATE));
}

function fmtMoney(khrVal) {
  return Math.round(Number(khrVal || 0)).toLocaleString('en-US') + ' ៛';
}

function updateNetworkUi() {
  const online = navigator.onLine;
  const dot = document.getElementById('netDot');
  const txt = document.getElementById('netStatusText');
  const qBadge = document.getElementById('queueBadge');
  if (dot) dot.className = online ? 'dot' : 'dot offline';
  if (txt) txt.textContent = online ? 'Online' : 'Offline';
  const pending = (state.offlineQueue || []).length;
  if (qBadge) qBadge.textContent = `• Queue: ${pending}`;
  const authBtn = document.getElementById('btnAuth');
  if (authBtn) authBtn.textContent = state.role === 'CASHIER' ? 'អ្នកលក់ (CASHIER)' : 'ម្ចាស់ (OWNER)';
}

function applyLanguage() {
  const lang = state.lang === 'en' ? 'en' : 'km';
  const t = I18N[lang];
  document.documentElement.lang = lang;

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el && val) el.textContent = val;
  };

  setText('uiShopTitle', t.shopTitle);
  setText('btnLang', t.langBtn);
  setText('tab-pos', t.tabPos);
  setText('tab-sales', t.tabSales);
  setText('tab-menu', t.tabMenu);
  setText('tab-dashboard', t.tabDashboard);
  setText('tab-inventory', t.tabInventory);
  setText('tab-ai', t.tabAi);
  setText('tab-settings', t.tabSettings);
  setText('uiCartTitle', t.cartTitle);
  setText('uiTodayOrdersTitle', t.todayOrdersTitle);

  const searchInp = document.getElementById('searchInput');
  if (searchInp) searchInp.placeholder = t.searchPlaceholder;
}

function toggleLang() {
  state.lang = state.lang === 'en' ? 'km' : 'en';
  saveLocal();
  applyLanguage();
  renderAll();
}

function toggleTheme() {
  state.dark = !state.dark;
  document.body.classList.toggle('dark', state.dark);
  saveLocal();
}

function applyRoleAccess() {
  const role = String(state.role || 'OWNER').toUpperCase() === 'CASHIER' ? 'CASHIER' : 'OWNER';
  state.role = role;

  const allowedTabs = role === 'CASHIER'
    ? ['pos', 'sales']
    : ['sales', 'dashboard', 'menu', 'inventory', 'ai', 'settings'];

  const tabMap = {
    pos: 'tab-pos',
    sales: 'tab-sales',
    menu: 'tab-menu',
    dashboard: 'tab-dashboard',
    inventory: 'tab-inventory',
    ai: 'tab-ai',
    settings: 'tab-settings'
  };

  Object.entries(tabMap).forEach(([key, btnId]) => {
    const btn = document.getElementById(btnId);
    if (btn) btn.style.display = allowedTabs.includes(key) ? '' : 'none';
  });

  const posOrdersCard = document.getElementById('ordersTbody')?.closest('.card');
  if (posOrdersCard) posOrdersCard.style.display = 'none';

  const activeView = document.querySelector('.view.active');
  const activeKey = activeView ? activeView.id.replace('view-', '') : 'pos';
  if (!allowedTabs.includes(activeKey)) {
    const firstKey = allowedTabs[0];
    switchTab(firstKey, document.getElementById(tabMap[firstKey]));
  }
}

function switchTab(tab, btn) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById('view-' + tab)?.classList.add('active');
  document.querySelectorAll('.nav-group button').forEach(b => b.classList.remove('active-tab'));
  if (btn) btn.classList.add('active-tab');
  if (tab === 'sales') {
    const dateInp = document.getElementById('salesDateFilter');
    if (dateInp && !dateInp.value && !salesShowAll) {
      dateInp.value = getLocalTodayStr_();
    }
  }
  if ((tab === 'sales' || tab === 'dashboard') && navigator.onLine && state.token) {
    pullServerBootstrap(false);
  }
  renderAll();
}

function openAuthModal() {
  const sel = document.getElementById('authOfflineRole');
  if (sel) sel.value = state.role === 'CASHIER' ? 'CASHIER' : 'OWNER';
  const pinInp = document.getElementById('authPin');
  if (pinInp) pinInp.value = '';
  document.getElementById('authModal')?.classList.add('open');
}

function closeAuthModal() {
  document.getElementById('authModal')?.classList.remove('open');
}

function loginOfflineFallback() {
  const chosenRole = document.getElementById('authOfflineRole')?.value === 'CASHIER' ? 'CASHIER' : 'OWNER';
  const enteredPin = String(document.getElementById('authPin')?.value || '').trim();
  if (!enteredPin) {
    alert('❌ សូមបញ្ចូល PIN / Password');
    return;
  }
  state.role = chosenRole;
  state.token = '';
  saveLocal();
  closeAuthModal();
  applyRoleAccess();
  switchTab(chosenRole === 'CASHIER' ? 'pos' : 'sales',
    document.getElementById(chosenRole === 'CASHIER' ? 'tab-pos' : 'tab-sales'));
  renderAll();
}

async function callBackend(payload) {
  const cleanUrl = String(state.apiUrl || DEFAULT_API_URL).trim();
  if (!cleanUrl) throw new Error('Backend API URL not configured');
  if (!/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/i.test(cleanUrl)) {
    throw new Error('URL មិនមែនជា Link /exec ស្អាតរបស់ Google Apps Script ទេ! សូមពិនិត្យក្នុង Settings');
  }
  const res = await fetch(cleanUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ ...payload, token: state.token || '' })
  });
  const text = await res.text();
  let json;
  try {
    json = JSON.parse(text);
  } catch (e) {
    throw new Error(text.slice(0, 120) || 'Invalid JSON from backend');
  }
  if (!json.ok) throw new Error(json.error || 'API error');
  return json;
}

async function loginServer() {
  try {
    const chosenRole = document.getElementById('authOfflineRole')?.value === 'CASHIER' ? 'CASHIER' : 'OWNER';
    const userIdVal = String(document.getElementById('authEmail')?.value || '').trim();
    const enteredPin = String(document.getElementById('authPin')?.value || '').trim();

    if (!userIdVal) {
      alert('❌ សូមបញ្ចូល User Name!');
      return;
    }
    if (!enteredPin) {
      alert('❌ សូមបញ្ចូល PIN / Password!');
      return;
    }

    const res = await callBackend({ action: 'login', email: userIdVal, username: userIdVal, pin: enteredPin });
    const serverRole = String(res.role || chosenRole).toUpperCase() === 'CASHIER' ? 'CASHIER' : 'OWNER';
    state.token = res.token;
    state.role = serverRole;
    saveLocal();
    closeAuthModal();
    applyRoleAccess();
    switchTab(serverRole === 'CASHIER' ? 'pos' : 'sales',
      document.getElementById(serverRole === 'CASHIER' ? 'tab-pos' : 'tab-sales'));
    await pullServerBootstrap(true);
  } catch (e) {
    alert('❌ Server Login បរាជ័យ៖ ' + e.message);
  }
}

function mergeOrdersByCode_(serverOrders, localOrders, queueOrders) {
  const map = new Map();
  (serverOrders || []).forEach(o => {
    const key = String(o.order_code || o.id);
    map.set(key, { ...o, synced: true });
  });
  (localOrders || []).forEach(o => {
    const key = String(o.order_code || o.id);
    if (!map.has(key)) map.set(key, o);
  });
  (queueOrders || []).forEach(o => {
    const key = String(o.order_code || o.id);
    if (!map.has(key)) map.set(key, { ...o, synced: false });
  });
  return Array.from(map.values()).sort((a, b) => {
    const ta = new Date(a.created_at || 0).getTime();
    const tb = new Date(b.created_at || 0).getTime();
    return tb - ta;
  });
}

async function pullServerBootstrap(showAlert) {
  if (!navigator.onLine) {
    if (showAlert) alert('⚠️ ដាច់អ៊ីនធឺណិត');
    return;
  }
  if (!state.token) {
    if (showAlert) alert('⚠️ សូមចុច Role ➔ Server Login សិន');
    return;
  }
  if (isSyncing) return;
  isSyncing = true;
  try {
    const res = await callBackend({ action: 'bootstrap' });
    const d = res.data || {};
    const rate = Number(d.exchange_rate || state.exchangeRate || DEFAULT_RATE);
    state.exchangeRate = rate;

    if (Array.isArray(d.categories) && d.categories.length) state.categories = d.categories;
    if (Array.isArray(d.orders)) {
      const normalizedServer = d.orders.map(o => ({
        ...o,
        synced: true,
        total_khr: o.total_khr !== undefined && o.total_khr !== '' && Number(o.total_khr) > 0
          ? Math.round(Number(o.total_khr))
          : Math.round(Number(o.total_usd || 0) * rate)
      }));
      state.orders = mergeOrdersByCode_(normalizedServer, state.orders, state.offlineQueue);
    }
    if (Array.isArray(d.ingredients) && d.ingredients.length) state.ingredients = d.ingredients;
    if (Array.isArray(d.recipes) && d.recipes.length) state.recipes = d.recipes;
    if (Array.isArray(d.expenses)) {
      state.expenses = d.expenses.map(e => ({
        ...e,
        amount_khr: e.amount_khr !== undefined && e.amount_khr !== '' && Number(e.amount_khr) > 0
          ? Math.round(Number(e.amount_khr))
          : Math.round(Number(e.amount_usd || e.Amount || 0) * rate)
      }));
    }

    saveLocal();
    renderAll();
    if (showAlert) alert(`✅ ទាញទិន្នន័យពី Sheet បានជោគជ័យ (វិក្កយបត្រ៖ ${state.orders.length})`);
  } catch (e) {
    if (showAlert) alert('❌ ទាញទិន្នន័យបរាជ័យ៖ ' + e.message);
  } finally {
    isSyncing = false;
  }
}

function renderCategories() {
  const bar = document.getElementById('catBar');
  if (!bar) return;
  if (!Array.isArray(state.categories) || state.categories.length === 0) {
    state.categories = CATEGORIES.slice();
  }
  bar.innerHTML = `<button class="${activeCat === 'all' ? 'active-tab' : ''}" onclick="activeCat='all';renderProducts();renderCategories();">ទាំងអស់ (All)</button>` +
    state.categories.map(c => `<button class="${String(activeCat) === String(c.id) ? 'active-tab' : ''}" onclick="activeCat='${c.id}';renderProducts();renderCategories();">${c.name}</button>`).join('');
}

function renderProducts() {
  const grid = document.getElementById('productGrid');
  if (!grid) return;

  if (!Array.isArray(state.products) || state.products.length === 0) {
    state.products = CATALOG_42.slice();
    saveLocal();
  }

  const q = (document.getElementById('searchInput')?.value || '').trim().toLowerCase();
  const list = state.products.filter(p => {
    const avail = p.is_available === false || String(p.is_available).toUpperCase() === 'FALSE' ? false : true;
    const matchCat = activeCat === 'all' || String(p.category_id) === String(activeCat);
    const matchQ = !q || String(p.name || '').toLowerCase().includes(q);
    return avail && matchCat && matchQ;
  });

  grid.innerHTML = list.map(p => {
    let priceLabel = fmtMoney(getItemKhr(p));
    if (p.manual_input === 'name_and_price') priceLabel = 'បញ្ចូលឈ្មោះ & តំលៃដោយដៃ';
    else if (p.manual_input === 'price') priceLabel = `បញ្ចូលតំលៃដោយដៃ (គំរូ ${fmtMoney(getItemKhr(p))})`;

    return `
      <div class="prod-card" onclick="addToCart('${p.id}')">
        <img class="prod-img" src="${getProductImage_(p)}" onerror="this.style.display='none'" />
        <div class="prod-name">${p.name}</div>
        <div class="prod-price">${priceLabel}</div>
      </div>
    `;
  }).join('');
}

function addToCart(prodId) {
  const p = state.products.find(x => String(x.id) === String(prodId));
  if (!p) return;
  const rate = Number(state.exchangeRate || DEFAULT_RATE);
  let name = p.name;
  let priceKhr = getItemKhr(p);
  const costKhr = getItemCostKhr(p);

  if (p.manual_input === 'name_and_price') {
    const customName = prompt('បញ្ចូលឈ្មោះទំនិញ៖', '');
    if (!customName || !customName.trim()) return;
    name = customName.trim();
    const raw = prompt('បញ្ចូលតម្លៃជាលុយរៀល (៛)៖', '4000');
    if (raw === null) return;
    const num = Number(String(raw).replace(/[^0-9.]/g, ''));
    if (!num || num <= 0) return;
    priceKhr = num < 100 ? Math.round(num * rate) : Math.round(num);
  } else if (p.manual_input === 'price') {
    const raw = prompt(`បញ្ចូលតម្លៃ ${p.name} ជាលុយរៀល (៛)៖`, String(priceKhr));
    if (raw === null) return;
    const num = Number(String(raw).replace(/[^0-9.]/g, ''));
    if (!num || num <= 0) return;
    priceKhr = num < 100 ? Math.round(num * rate) : Math.round(num);
  }

  cart.push({
    product_id: p.id,
    name,
    base_price_khr: priceKhr,
    unit_price_khr: priceKhr,
    unit_price: Number((priceKhr / rate).toFixed(2)),
    unit_cost_khr: costKhr,
    unit_cost: Number((costKhr / rate).toFixed(2)),
    qty: 1,
    size: p.has_sweet_ice ? 'M' : '',
    sugar_level: p.has_sweet_ice ? '50%' : '',
    ice_level: p.has_sweet_ice ? 'ធម្មតា' : '',
    note: ''
  });
  renderCart();
}

function calcCartTotals() {
  const subtotalKhr = cart.reduce((s, i) => s + Math.round(Number(i.unit_price_khr)) * Number(i.qty), 0);
  const sel = document.getElementById('discountSelect')?.value || 'none';
  const customInp = document.getElementById('customDiscInput');
  const rate = Number(state.exchangeRate || DEFAULT_RATE);
  if (customInp) {
    customInp.style.display = sel === 'custom' ? 'inline-block' : 'none';
    customInp.placeholder = 'បញ្ចុះ (៛)';
  }
  let discountKhr = 0, discountName = '';
  if (sel === 'custom') {
    discountKhr = Math.min(subtotalKhr, Math.max(0, Math.round(Number(customInp?.value || 0))));
    discountName = 'Custom';
  } else if (sel.startsWith('d_')) {
    const d = state.discounts.find(x => 'd_' + x.id === sel);
    if (d) {
      discountName = d.name;
      if (d.type === 'percent') discountKhr = Math.round(subtotalKhr * (Number(d.value) / 100));
      else if (d.type === 'fixed_khr') discountKhr = Math.min(subtotalKhr, Math.round(Number(d.value)));
      else discountKhr = Math.min(subtotalKhr, Math.round(Number(d.value) * rate));
    }
  }
  const totalKhr = Math.max(0, subtotalKhr - discountKhr);
  return {
    subtotalKhr,
    discountKhr,
    totalKhr,
    subtotalUsd: Number((subtotalKhr / rate).toFixed(2)),
    discountUsd: Number((discountKhr / rate).toFixed(2)),
    totalUsd: Number((totalKhr / rate).toFixed(2)),
    discountName
  };
}

function setCartSize(idx, sz) {
  const item = cart[idx];
  if (!item) return;
  const rate = Number(state.exchangeRate || DEFAULT_RATE);
  item.size = sz;
  item.unit_price_khr = item.base_price_khr + (sz === 'L' ? 2000 : 0);
  item.unit_price = Number((item.unit_price_khr / rate).toFixed(2));
  renderCart();
}

function renderCart() {
  const list = document.getElementById('cartList');
  if (!list) return;
  const sel = document.getElementById('discountSelect');
  if (sel) {
    const cur = sel.value;
    sel.innerHTML = `<option value="none">គ្មានបញ្ចុះតម្លៃ</option>` +
      state.discounts.map(d => `<option value="d_${d.id}">${d.name}</option>`).join('') +
      `<option value="custom">បញ្ចុះតម្លៃដោយដៃ (៛)</option>`;
    if (cur) sel.value = cur;
  }

  list.innerHTML = cart.length ? cart.map((item, idx) => `
    <div class="cart-item">
      <div class="cart-top">
        <strong>${item.name} ${item.size ? '(' + item.size + ')' : ''} — ${fmtMoney(item.unit_price_khr * item.qty)}</strong>
        <div>
          <button class="chip" onclick="cart[${idx}].qty=Math.max(1,cart[${idx}].qty-1);renderCart();">-</button>
          <strong> ${item.qty} </strong>
          <button class="chip" onclick="cart[${idx}].qty++;renderCart();">+</button>
          <button class="chip danger" onclick="cart.splice(${idx},1);renderCart();">x</button>
        </div>
      </div>
      ${item.size ? `
      <div class="mod-row">
        <span>ទំហំ:</span>
        ${['M','L'].map(sz => `<button class="chip ${item.size===sz?'on':''}" onclick="setCartSize(${idx},'${sz}')">${sz}${sz==='L'?' (+2,000៛)':''}</button>`).join('')}
        <span>ផ្អែម:</span>
        ${['0%','50%','100%'].map(sg => `<button class="chip ${item.sugar_level===sg?'on':''}" onclick="cart[${idx}].sugar_level='${sg}';renderCart();">${sg}</button>`).join('')}
      </div>` : ''}
    </div>
  `).join('') : '<div style="color:var(--muted);">មិនទាន់មានទំនិញក្នុងកន្ត្រកទេ</div>';

  const t = calcCartTotals();
  if (document.getElementById('uiSub')) document.getElementById('uiSub').textContent = fmtMoney(t.subtotalKhr);
  if (document.getElementById('uiDisc')) document.getElementById('uiDisc').textContent = '-' + fmtMoney(t.discountKhr);
  if (document.getElementById('uiTotal')) document.getElementById('uiTotal').textContent = fmtMoney(t.totalKhr);

  const recInp = document.getElementById('cashReceived');
  if (recInp) recInp.placeholder = 'ប្រាក់ទទួល (៛)';
  renderChange();
}

function setQuickKhr(amountKhr) {
  const inp = document.getElementById('cashReceived');
  if (inp) {
    inp.value = amountKhr;
    renderChange();
  }
}

function renderChange() {
  const t = calcCartTotals();
  const raw = Number(document.getElementById('cashReceived')?.value || 0);
  const recKhr = Math.round(raw);
  const chgKhr = Math.max(0, recKhr - t.totalKhr);
  if (document.getElementById('uiChange')) document.getElementById('uiChange').textContent = fmtMoney(chgKhr);
}

function clearCart() { cart = []; renderCart(); }

function printReceiptByOrder(o) {
  if (!o) return;
  const rate = Number(state.exchangeRate || DEFAULT_RATE);
  const totalKhr = o.total_khr ? Math.round(Number(o.total_khr)) : Math.round(Number(o.total_usd || 0) * rate);
  const subKhr = o.subtotal_khr ? Math.round(Number(o.subtotal_khr)) : totalKhr;
  const discKhr = o.discount_khr ? Math.round(Number(o.discount_khr)) : 0;
  const dt = o.created_at ? new Date(o.created_at).toLocaleString('km-KH') : new Date().toLocaleString('km-KH');

  const linesHtml = Array.isArray(o.items) && o.items.length
    ? o.items.map(it => {
        const lineKhr = Math.round(Number(it.unit_price_khr || 0)) * Number(it.qty || 1);
        const mod = [it.size, it.sugar_level].filter(Boolean).join(', ');
        return `<div style="display:flex;justify-content:space-between;margin:4px 0;">
          <span>${it.name}${mod ? ' (' + mod + ')' : ''} x${it.qty || 1}</span>
          <strong>${fmtMoney(lineKhr)}</strong>
        </div>`;
      }).join('')
    : `<div style="margin:4px 0;">${getOrderItemsText_(o)}</div>`;

  const win = window.open('', '_blank', 'width=360,height=600');
  if (!win) {
    alert('សូមអនុញ្ញាត Pop-up លើ Browser ដើម្បីបោះពុម្ពវិក្កយបត្រ!');
    return;
  }

  win.document.write(`
    <!doctype html>
    <html lang="km">
    <head>
      <meta charset="utf-8" />
      <title>${o.order_code || 'Receipt'}</title>
      <style>
        body { font-family: system-ui, "Noto Sans Khmer", sans-serif; width: 280px; margin: 0 auto; padding: 12px; color: #111; font-size: 13px; }
        h2 { margin: 0 0 4px; text-align: center; font-size: 18px; }
        .sub { text-align: center; font-size: 11px; color: #555; margin-bottom: 10px; }
        hr { border: none; border-top: 1px dashed #888; margin: 8px 0; }
        .row { display: flex; justify-content: space-between; margin: 3px 0; }
        .total { font-size: 16px; font-weight: 800; margin-top: 6px; }
      </style>
    </head>
    <body>
      <h2>ស័ក្តិ កាហ្វេ (Sak Coffee)</h2>
      <div class="sub">ព្រែកលៀប ភ្នំពេញ | Tel: 098 97 92 06 / 099 97 92 06</div>
      <hr />
      <div class="row"><span>លេខវិក្កយបត្រ៖</span><strong>${o.order_code || '-'}</strong></div>
      <div class="row"><span>កាលបរិច្ឆេទ៖</span><span>${dt}</span></div>
      <div class="row"><span>ប្រភេទ៖</span><span>${o.order_type || 'Takeaway'} (${o.payment_method || 'Cash'})</span></div>
      <hr />
      ${linesHtml}
      <hr />
      <div class="row"><span>សរុបរង៖</span><span>${fmtMoney(subKhr)}</span></div>
      ${discKhr > 0 ? `<div class="row"><span>បញ្ចុះតម្លៃ៖</span><span>-${fmtMoney(discKhr)}</span></div>` : ''}
      <div class="row total"><span>សរុបត្រូវបង់៖</span><span>${fmtMoney(totalKhr)}</span></div>
      <hr />
      <div class="sub">សូមអរគុណ! សូមអញ្ជើញមកពិសាម្តងទៀត</div>
      <script>window.onload = function(){ window.print(); window.close(); };<\/script>
    </body>
    </html>
  `);
  win.document.close();
}

function reprintOrder(orderCode) {
  const ord = state.orders.find(o => String(o.order_code) === String(orderCode));
  if (!ord) {
    alert('រកមិនឃើញវិក្កយបត្រនេះទេ');
    return;
  }
  printReceiptByOrder(ord);
}

async function checkoutOrder(doPrint) {
  if (!cart.length) return;
  const t = calcCartTotals();
  const now = new Date();
  const rate = Number(state.exchangeRate || DEFAULT_RATE);
  const code = 'SC-' + now.toISOString().slice(2, 10).replace(/-/g, '') + '-' + String(now.getTime()).slice(-4);
  const order = {
    id: Date.now(),
    order_code: code,
    subtotal: t.subtotalUsd,
    subtotal_khr: t.subtotalKhr,
    discount_name: t.discountName,
    discount: t.discountUsd,
    discount_khr: t.discountKhr,
    total_usd: t.totalUsd,
    exchange_rate: rate,
    total_khr: t.totalKhr,
    payment_method: document.getElementById('payMethod')?.value || 'Cash',
    order_type: state.orderType || 'Takeaway',
    created_at: now.toISOString(),
    status: 'COMPLETED',
    synced: false,
    items: cart.map(x => ({ ...x })),
    items_summary: cart.map(x => `${x.name}${x.size ? ' (' + x.size + ')' : ''} x${x.qty}`).join(', ')
  };

  state.orders.unshift(order);
  state.offlineQueue.push(order);
  saveLocal();
  if (doPrint) {
    printReceiptByOrder(order);
  }
  cart = [];
  if (document.getElementById('cashReceived')) document.getElementById('cashReceived').value = '';
  renderAll();
  await syncOfflineQueue(false);
}

async function syncOfflineQueue(showFeedback) {
  if (!navigator.onLine) {
    if (showFeedback) alert('ដាច់អ៊ីនធឺណិត៖ វិក្កយបត្រត្រូវបានរក្សាទុកក្នុង Queue');
    return;
  }
  if (!state.token) {
    if (showFeedback) alert('បានរក្សាទុកក្នុងម៉ាស៊ីន។ សូមចុច Role ➔ Server Login ដើម្បីរុញចូល Google Sheets។');
    return;
  }
  const remaining = [];
  for (const ord of state.offlineQueue) {
    try {
      await callBackend({ action: 'create_order', order: ord });
      const found = state.orders.find(o => o.order_code === ord.order_code);
      if (found) found.synced = true;
    } catch (e) {
      remaining.push(ord);
    }
  }
  state.offlineQueue = remaining;
  saveLocal();
  await pullServerBootstrap(false);
  if (showFeedback) alert(`ធ្វើសមកាលកម្មរួចរាល់។ នៅសល់ Queue: ${state.offlineQueue.length}`);
}

function getOrderItemsText_(o) {
  if (Array.isArray(o.items) && o.items.length) {
    const names = o.items.map(it => {
      const nm = String(it.name || it.product_name || it.title || '').trim();
      if (!nm) return '';
      const mod = [it.size, it.sugar_level].filter(Boolean).join(', ');
      return `${nm}${mod ? ' (' + mod + ')' : ''} x${it.qty || 1}`;
    }).filter(Boolean);
    if (names.length) return names.join(', ');
  }

  const sum = String(o.items_summary || o.item_name || o.product_name || '').trim();
  if (sum && !sum.startsWith('[')) return sum;

  const rawJson = String(o.items_json || '').trim();
  if (rawJson.startsWith('[')) {
    try {
      const arr = JSON.parse(rawJson);
      if (Array.isArray(arr) && arr.length) {
        const parsedNames = arr.map(it => {
          const nm = String(it.name || it.product_name || '').trim();
          if (!nm) return '';
          return `${nm}${it.size ? ' (' + it.size + ')' : ''} x${it.qty || 1}`;
        }).filter(Boolean);
        if (parsedNames.length) return parsedNames.join(', ');
      }
    } catch (e) {}
  }

  return 'ទំនិញបញ្ចូលដោយដៃ';
}

function renderOrdersTable() {
  const tbody = document.getElementById('ordersTbody');
  if (!tbody) return;
  const rate = Number(state.exchangeRate || DEFAULT_RATE);
  const todayStr = getLocalTodayStr_();
  const todayList = state.orders.filter(o => getOrderDayStr_(o.created_at) === todayStr);

  tbody.innerHTML = todayList.slice(0, 50).map(o => {
    const khr = o.total_khr ? Number(o.total_khr) : Math.round(Number(o.total_usd || 0) * rate);
    return `
      <tr>
        <td><strong>${o.order_code}</strong></td>
        <td>${new Date(o.created_at).toLocaleTimeString()}</td>
        <td>${getOrderItemsText_(o)}</td>
        <td><strong>${fmtMoney(khr)}</strong></td>
        <td>${o.payment_method}</td>
        <td>${o.status || 'COMPLETED'}</td>
        <td>${o.synced ? '✅' : '⏳'}</td>
      </tr>
    `;
  }).join('') || '<tr><td colspan="7" style="color:var(--muted);">មិនទាន់មានវិក្កយបត្រថ្ងៃនេះទេ</td></tr>';
}

function clearTodaySalesSession() {
  const targetDay = document.getElementById('salesDateFilter')?.value || getLocalTodayStr_();
  if (!confirm(`សម្អាតបញ្ជីប្រវត្តិលក់សម្រាប់ថ្ងៃ ${targetDay} ចេញពីអេក្រង់បច្ចុប្បន្នមែនទេ? (ទិន្នន័យដើមក្នុង Google Sheet នៅរក្សាទុកដដែល)`)) return;
  state.orders = state.orders.filter(o => getOrderDayStr_(o.created_at) !== targetDay);
  saveLocal();
  renderAll();
}

function renderSalesPage() {
  const tbody = document.getElementById('salesPageTbody');
  const sumBar = document.getElementById('salesSummaryBar');
  const heading = document.getElementById('salesHeadingTitle');
  if (!tbody) return;

  const dateInp = document.getElementById('salesDateFilter');
  if (dateInp && !dateInp.value && !salesShowAll) {
    dateInp.value = getLocalTodayStr_();
  }
  const fDate = dateInp?.value || '';
  const q = (document.getElementById('salesSearchInput')?.value || '').trim().toLowerCase();
  const rate = Number(state.exchangeRate || DEFAULT_RATE);

  if (heading) {
    heading.textContent = fDate
      ? `ប្រវត្តិលក់ប្រចាំថ្ងៃ (${fDate} • ៛)`
      : `ប្រវត្តិលក់ទាំងអស់ (All Sales History • ៛)`;
  }

  const list = state.orders.filter(o => {
    const matchDate = !fDate || getOrderDayStr_(o.created_at) === fDate;
    const itemsTxt = getOrderItemsText_(o);
    const hay = `${o.order_code || ''} ${itemsTxt} ${o.payment_method || ''} ${o.order_type || ''}`.toLowerCase();
    const matchQ = !q || hay.includes(q);
    return matchDate && matchQ;
  });

  const totalKhr = list.reduce((s, o) => s + (o.total_khr ? Math.round(Number(o.total_khr)) : Math.round(Number(o.total_usd || 0) * rate)), 0);
  if (sumBar) {
    sumBar.textContent = `វិក្កយបត្រ៖ ${list.length} | ចំណូលសរុប៖ ${fmtMoney(totalKhr)}`;
  }

  tbody.innerHTML = list.length ? list.map(o => {
    const khr = o.total_khr ? Math.round(Number(o.total_khr)) : Math.round(Number(o.total_usd || 0) * rate);
    const dt = o.created_at ? new Date(o.created_at).toLocaleString('km-KH') : '-';
    const safeCode = String(o.order_code || '').replace(/'/g, "\\'");
    const itemsText = getOrderItemsText_(o);
    return `
      <tr>
        <td><strong>${o.order_code || '-'}</strong></td>
        <td>${dt}</td>
        <td>${o.order_type || 'Takeaway'}</td>
        <td>${itemsText}</td>
        <td><strong>${fmtMoney(khr)}</strong></td>
        <td>${o.payment_method || 'Cash'}</td>
        <td>${o.status || 'COMPLETED'}</td>
        <td>${o.synced ? '✅' : '⏳'}</td>
        <td><button type="button" class="chip" onclick="reprintOrder('${safeCode}')">🖨️ Reprint</button></td>
      </tr>
    `;
  }).join('') : '<tr><td colspan="9" style="color:var(--muted);">មិនទាន់មានទិន្នន័យប្រវត្តិលក់សម្រាប់ថ្ងៃនេះទេ</td></tr>';
}

function renderMenuManager() {
  const catSel = document.getElementById('menuCat');
  const tbody = document.getElementById('menuTbody');
  if (!catSel || !tbody) return;

  const curCat = catSel.value;
  catSel.innerHTML = state.categories.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
  if (curCat) catSel.value = curCat;

  const pInp = document.getElementById('menuPrice');
  const cInp = document.getElementById('menuCost');
  if (pInp) { pInp.step = '100'; pInp.placeholder = 'តម្លៃលក់ (រៀល ៛)'; }
  if (cInp) { cInp.step = '100'; cInp.placeholder = 'ថ្លៃដើម (រៀល ៛)'; }

  tbody.innerHTML = state.products.map(p => {
    const catName = state.categories.find(c => String(c.id) === String(p.category_id))?.name || p.category_id;
    const avail = p.is_available === false || String(p.is_available).toUpperCase() === 'FALSE' ? false : true;
    return `
      <tr>
        <td>${p.id}</td>
        <td><strong>${p.name}</strong></td>
        <td>${catName}</td>
        <td>${fmtMoney(getItemKhr(p))}</td>
        <td>${fmtMoney(getItemCostKhr(p))}</td>
        <td>${avail ? '✅ លក់' : '⛔ បិទ'}</td>
        <td class="row-flex">
          <button class="chip" onclick="editMenuItem('${p.id}')">កែ</button>
          <button class="chip" onclick="toggleMenuAvail('${p.id}')">${avail ? 'បិទ' : 'បើក'}</button>
          <button class="chip danger" onclick="deleteMenuItem('${p.id}')">លុប</button>
        </td>
      </tr>
    `;
  }).join('');
}

function editMenuItem(id) {
  const p = state.products.find(x => String(x.id) === String(id));
  if (!p) return;
  document.getElementById('menuEditId').value = p.id;
  document.getElementById('menuName').value = p.name;
  document.getElementById('menuCat').value = p.category_id;
  document.getElementById('menuPrice').value = getItemKhr(p);
  document.getElementById('menuCost').value = getItemCostKhr(p);
  document.getElementById('menuManual').value = p.manual_input || '';
  document.getElementById('menuSweetIce').checked = Boolean(p.has_sweet_ice);
  document.getElementById('menuAvail').checked = p.is_available === false ? false : true;
}

function resetMenuForm() {
  document.getElementById('menuForm')?.reset();
  document.getElementById('menuEditId').value = '';
  document.getElementById('menuAvail').checked = true;
}

async function submitMenuForm(e) {
  e.preventDefault();
  const editId = document.getElementById('menuEditId').value.trim();
  const rawPrice = Number(document.getElementById('menuPrice').value || 0);
  const rawCost = Number(document.getElementById('menuCost').value || 0);
  const rate = Number(state.exchangeRate || DEFAULT_RATE);

  const priceKhr = rawPrice > 0 && rawPrice < 100 ? Math.round(rawPrice * rate) : Math.round(rawPrice);
  const costKhr = rawCost > 0 && rawCost < 100 ? Math.round(rawCost * rate) : Math.round(rawCost);

  const prod = {
    id: editId || ('P-' + Date.now()),
    name: document.getElementById('menuName').value.trim(),
    category_id: Number(document.getElementById('menuCat').value || 1),
    price_khr: priceKhr,
    cost_khr: costKhr,
    price_usd: Number((priceKhr / rate).toFixed(2)),
    cost_usd: Number((costKhr / rate).toFixed(2)),
    manual_input: document.getElementById('menuManual').value,
    has_sweet_ice: document.getElementById('menuSweetIce').checked,
    is_available: document.getElementById('menuAvail').checked
  };

  const idx = state.products.findIndex(x => String(x.id) === String(prod.id));
  if (idx >= 0) state.products[idx] = { ...state.products[idx], ...prod };
  else state.products.push(prod);

  saveLocal();
  resetMenuForm();
  renderAll();

  if (navigator.onLine && state.token) {
    try { await callBackend({ action: 'save_product', product: prod }); } catch (err) { alert(err.message); }
  }
}

async function toggleMenuAvail(id) {
  const p = state.products.find(x => String(x.id) === String(id));
  if (!p) return;
  const current = p.is_available === false || String(p.is_available).toUpperCase() === 'FALSE' ? false : true;
  p.is_available = !current;
  saveLocal();
  renderAll();
  if (navigator.onLine && state.token) {
    try { await callBackend({ action: 'save_product', product: p }); } catch (err) {}
  }
}

async function deleteMenuItem(id) {
  if (!confirm('លុបមុខទំនិញនេះចេញពីម៉ឺនុយមែនទេ?')) return;
  state.products = state.products.filter(x => String(x.id) !== String(id));
  saveLocal();
  renderAll();
  if (navigator.onLine && state.token) {
    try { await callBackend({ action: 'delete_product', id }); } catch (err) { alert(err.message); }
  }
}

function renderDashboard() {
  const kpi = document.getElementById('kpiGrid');
  if (!kpi) return;
  const fDate = document.getElementById('filterDate')?.value || '';
  const orders = fDate ? state.orders.filter(o => getOrderDayStr_(o.created_at) === fDate) : state.orders;
  const expenses = fDate ? state.expenses.filter(e => getOrderDayStr_(e.created_at) === fDate) : state.expenses;
  const rate = Number(state.exchangeRate || DEFAULT_RATE);

  const revKhr = orders.reduce((s, o) => s + (o.total_khr ? Number(o.total_khr) : Math.round(Number(o.total_usd || 0) * rate)), 0);
  const cogsKhr = orders.reduce((s, o) => s + (o.items || []).reduce((is, i) => is + (i.unit_cost_khr ? Number(i.unit_cost_khr) : Math.round(Number(i.unit_cost || 0) * rate)) * Number(i.qty || 1), 0), 0);
  const opExKhr = expenses.reduce((s, e) => s + (e.amount_khr ? Number(e.amount_khr) : Math.round(Number(e.amount_usd || 0) * rate)), 0);
  const grossKhr = revKhr - cogsKhr;
  const netKhr = grossKhr - opExKhr;
  const avgKhr = orders.length ? Math.round(revKhr / orders.length) : 0;

  kpi.innerHTML = [
    ['ចំណូលសរុប', fmtMoney(revKhr), `${orders.length} វិក្កយបត្រ`],
    ['ចំណេញដុល', fmtMoney(grossKhr), `ថ្លៃដើម: ${fmtMoney(cogsKhr)}`],
    ['ចំណាយ', fmtMoney(opExKhr), `${expenses.length} កំណត់ត្រា`],
    ['ចំណូលសុទ្ធ', fmtMoney(netKhr), `មធ្យម/វិក្កយបត្រ: ${fmtMoney(avgKhr)}`]
  ].map(([l, v, s]) => `<div class="kpi"><div class="label">${l}</div><div class="val">${v}</div><div class="sub">${s}</div></div>`).join('');

  const low = state.ingredients.filter(i => Number(i.stock_qty) <= Number(i.min_stock_qty));
  const banner = document.getElementById('alertBanner');
  if (banner) {
    banner.innerHTML = low.length
      ? `<div class="banner-warn">⚠️ ស្តុកជិតអស់ (${low.length}): ${low.map(x => `${x.name} (សល់ ${x.stock_qty} ${x.unit})`).join(', ')}</div>`
      : `<div class="banner-ok">✅ ស្តុកវត្ថុធាតុដើមស្ថិតក្នុងកម្រិតធម្មតា</div>`;
  }
}

async function submitExpense(e) {
  e.preventDefault();
  const rawAmt = Number(document.getElementById('expAmt')?.value || 0);
  const rate = Number(state.exchangeRate || DEFAULT_RATE);
  const amtKhr = rawAmt > 0 && rawAmt < 500 ? Math.round(rawAmt * rate) : Math.round(rawAmt);
  const exp = {
    id: 'EXP-' + Date.now(),
    category: document.getElementById('expCat')?.value.trim() || 'Operating',
    description: document.getElementById('expDesc')?.value.trim() || '',
    amount_khr: amtKhr,
    amount_usd: Number((amtKhr / rate).toFixed(2)),
    created_at: new Date().toISOString()
  };
  state.expenses.unshift(exp);
  saveLocal();
  renderDashboard();
  e.target.reset();
  if (navigator.onLine && state.token) {
    try { await callBackend({ action: 'record_expense', ...exp }); } catch (err) {}
  }
}

function resetIngredientForm() {
  document.getElementById('ingForm')?.reset();
  const hid = document.getElementById('ingEditId');
  if (hid) hid.value = '';
}

function editIngredientItem(id) {
  const item = state.ingredients.find(x => String(x.id) === String(id));
  if (!item) return;
  const rate = Number(state.exchangeRate || DEFAULT_RATE);
  const costKhr = item.unit_cost_khr !== undefined && item.unit_cost_khr !== ''
    ? Math.round(Number(item.unit_cost_khr))
    : Math.round(Number(item.unit_cost_usd || 0) * rate);
  document.getElementById('ingEditId').value = item.id;
  document.getElementById('ingName').value = item.name || '';
  document.getElementById('ingStock').value = Number(item.stock_qty || 0);
  document.getElementById('ingUnit').value = item.unit || 'g';
  document.getElementById('ingMin').value = Number(item.min_stock_qty || 0);
  document.getElementById('ingCost').value = costKhr;
}

function deleteIngredientItem(id) {
  if (!confirm('លុបវត្ថុធាតុដើមនេះចេញមែនទេ?')) return;
  state.ingredients = state.ingredients.filter(x => String(x.id) !== String(id));
  saveLocal();
  renderAll();
}

async function submitIngredientForm(e) {
  e.preventDefault();
  const editId = String(document.getElementById('ingEditId')?.value || '').trim();
  const rate = Number(state.exchangeRate || DEFAULT_RATE);
  const costKhr = Math.round(Number(document.getElementById('ingCost')?.value || 0));
  const ing = {
    id: editId || ('ING-' + Date.now()),
    name: String(document.getElementById('ingName')?.value || '').trim(),
    stock_qty: Number(document.getElementById('ingStock')?.value || 0),
    unit: String(document.getElementById('ingUnit')?.value || 'g'),
    min_stock_qty: Number(document.getElementById('ingMin')?.value || 0),
    unit_cost_khr: costKhr,
    unit_cost_usd: Number((costKhr / rate).toFixed(4))
  };

  const idx = state.ingredients.findIndex(x => String(x.id) === String(ing.id));
  if (idx >= 0) state.ingredients[idx] = { ...state.ingredients[idx], ...ing };
  else state.ingredients.push(ing);

  saveLocal();
  resetIngredientForm();
  renderAll();

  if (navigator.onLine && state.token) {
    try { await callBackend({ action: 'save_ingredient', ingredient: ing }); } catch (err) {}
  }
}

function resetRecipeForm() {
  document.getElementById('recipeForm')?.reset();
  const hid = document.getElementById('rcpEditId');
  if (hid) hid.value = '';
}

function editRecipeItem(id) {
  const r = state.recipes.find(x => String(x.id) === String(id));
  if (!r) return;
  document.getElementById('rcpEditId').value = r.id;
  document.getElementById('rcpProdSelect').value = String(r.product_id);
  document.getElementById('rcpSize').value = r.size || 'M';
  document.getElementById('rcpIngSelect').value = String(r.ingredient_id);
  document.getElementById('rcpQty').value = Number(r.qty_required || 0);
}

function deleteRecipeItem(id) {
  if (!confirm('លុបរូបមន្តផ្សំនេះចេញមែនទេ?')) return;
  state.recipes = state.recipes.filter(x => String(x.id) !== String(id));
  saveLocal();
  renderAll();
}

async function submitRecipeForm(e) {
  e.preventDefault();
  const editId = String(document.getElementById('rcpEditId')?.value || '').trim();
  const rcp = {
    id: editId || ('RCP-' + Date.now()),
    product_id: Number(document.getElementById('rcpProdSelect')?.value || 1),
    size: String(document.getElementById('rcpSize')?.value || 'M'),
    ingredient_id: String(document.getElementById('rcpIngSelect')?.value || ''),
    qty_required: Number(document.getElementById('rcpQty')?.value || 0)
  };

  const idx = state.recipes.findIndex(x => String(x.id) === String(rcp.id));
  if (idx >= 0) state.recipes[idx] = { ...state.recipes[idx], ...rcp };
  else state.recipes.push(rcp);

  saveLocal();
  resetRecipeForm();
  renderAll();

  if (navigator.onLine && state.token) {
    try { await callBackend({ action: 'save_recipe', recipe: rcp }); } catch (err) {}
  }
}

function renderInventoryAndRecipes() {
  const invTbody = document.getElementById('invTbody');
  const rate = Number(state.exchangeRate || DEFAULT_RATE);
  if (invTbody) {
    invTbody.innerHTML = state.ingredients.length ? state.ingredients.map(i => {
      const costKhr = i.unit_cost_khr !== undefined && i.unit_cost_khr !== ''
        ? Math.round(Number(i.unit_cost_khr))
        : Math.round(Number(i.unit_cost_usd || 0) * rate);
      const safeId = String(i.id || '').replace(/'/g, "\\'");
      return `
        <tr>
          <td><strong>${i.name}</strong></td>
          <td>${i.stock_qty}</td>
          <td>${i.unit}</td>
          <td>${i.min_stock_qty}</td>
          <td>${fmtMoney(costKhr)}</td>
          <td class="row-flex">
            <button type="button" class="chip" onclick="adjustStockLocal('${safeId}', 100)">+100</button>
            <button type="button" class="chip" onclick="adjustStockLocal('${safeId}', -100)">-100</button>
            <button type="button" class="chip" onclick="editIngredientItem('${safeId}')">កែ</button>
            <button type="button" class="chip danger" onclick="deleteIngredientItem('${safeId}')">លុប</button>
          </td>
        </tr>
      `;
    }).join('') : '<tr><td colspan="6" style="color:var(--muted);">មិនទាន់មានវត្ថុធាតុដើមទេ — សូមបំពេញខាងលើ</td></tr>';
  }

  const prodSel = document.getElementById('rcpProdSelect');
  if (prodSel) {
    const cur = prodSel.value;
    prodSel.innerHTML = state.products.map(p => `<option value="${p.id}">${p.id}. ${p.name}</option>`).join('');
    if (cur) prodSel.value = cur;
  }

  const ingSel = document.getElementById('rcpIngSelect');
  if (ingSel) {
    const cur = ingSel.value;
    ingSel.innerHTML = state.ingredients.map(i => `<option value="${i.id}">${i.name} (${i.unit})</option>`).join('');
    if (cur) ingSel.value = cur;
  }

  const rTbody = document.getElementById('recipeTbody');
  if (rTbody) {
    rTbody.innerHTML = state.recipes.length ? state.recipes.map(r => {
      const prod = state.products.find(p => String(p.id) === String(r.product_id));
      const ing = state.ingredients.find(i => String(i.id) === String(r.ingredient_id));
      const safeId = String(r.id || '').replace(/'/g, "\\'");
      return `
        <tr>
          <td>${prod ? prod.name : r.product_id}</td>
          <td>${r.size}</td>
          <td>${ing ? ing.name : r.ingredient_id}</td>
          <td>${r.qty_required} ${ing ? ing.unit : ''}</td>
          <td class="row-flex">
            <button type="button" class="chip" onclick="editRecipeItem('${safeId}')">កែ</button>
            <button type="button" class="chip danger" onclick="deleteRecipeItem('${safeId}')">លុប</button>
          </td>
        </tr>
      `;
    }).join('') : '<tr><td colspan="5" style="color:var(--muted);">មិនទាន់មានរូបមន្តផ្សំទេ — សូមបំពេញខាងលើ</td></tr>';
  }
}

async function adjustStockLocal(id, delta) {
  const item = state.ingredients.find(x => String(x.id) === String(id));
  if (!item) return;
  item.stock_qty = Math.max(0, Number(item.stock_qty || 0) + delta);
  saveLocal();
  renderInventoryAndRecipes();
  renderDashboard();
  if (navigator.onLine && state.token) {
    try { await callBackend({ action: 'adjust_stock', ingredient_id: id, delta_qty: delta, reason: 'Quick UI adjust' }); } catch (e) {}
  }
}

function buildLocalAiFallback_(question) {
  const q = String(question || '').toLowerCase();
  const rate = Number(state.exchangeRate || DEFAULT_RATE);
  const revKhr = state.orders.reduce((s, o) => s + (o.total_khr ? Math.round(Number(o.total_khr)) : Math.round(Number(o.total_usd || 0) * rate)), 0);
  const expKhr = state.expenses.reduce((s, e) => s + (e.amount_khr ? Math.round(Number(e.amount_khr)) : Math.round(Number(e.amount_usd || 0) * rate)), 0);
  const netKhr = revKhr - expKhr;

  if (q.includes('លក់ដាច់') || q.includes('top') || q.includes('best')) {
    const counts = {};
    state.orders.forEach(o => {
      getOrderItemsText_(o).split(',').forEach(part => {
        const clean = part.trim();
        if (!clean) return;
        const m = clean.match(/^(.*?)\s*x(\d+)$/i);
        const itemName = m ? m[1].trim() : clean;
        const qty = m ? Number(m[2]) : 1;
        counts[itemName] = (counts[itemName] || 0) + qty;
      });
    });
    const ranked = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5);
    return ranked.length
      ? ['🏆 មុខទំនិញលក់ដាច់ជាងគេ (Top 5):', ...ranked.map(([n, c], i) => `${i + 1}. ${n} — ${c}`)].join('\n')
      : '🏆 មិនទាន់មានទិន្នន័យមុខទំនិញលក់ចេញនៅឡើយទេ។';
  }

  if (q.includes('ស្តុក') || q.includes('stock')) {
    return ['📦 ស្ថានភាពស្តុក:', ...state.ingredients.map(i => `• ${i.name}: ${i.stock_qty} ${i.unit} (អប្បបរមា ${i.min_stock_qty})`)].join('\n');
  }

  return [
    `🤖 ជំនួយការ AI — ស័ក្តិ កាហ្វេ`,
    `• វិក្កយបត្រសរុប៖ ${state.orders.length}`,
    `• ចំណូលសរុប៖ ${fmtMoney(revKhr)}`,
    `• ចំណាយសរុប៖ ${fmtMoney(expKhr)}`,
    `• ចំណូលសុទ្ធ៖ ${fmtMoney(netKhr)}`
  ].join('\n');
}

async function askAiPreset(q) {
  const inp = document.getElementById('aiPromptInput');
  if (inp) inp.value = q;
  await runAiQuestion(q);
}

async function submitAiPrompt(e) {
  e.preventDefault();
  const q = document.getElementById('aiPromptInput')?.value.trim() || '';
  if (q) await runAiQuestion(q);
}

async function runAiQuestion(question) {
  const box = document.getElementById('aiReplyBox');
  if (!box) return;
  box.textContent = '⏳ ជំនួយការ AI កំពុងវិភាគទិន្នន័យ...';

  if (navigator.onLine && state.token) {
    try {
      const res = await callBackend({ action: 'ai_chat', message: question });
      box.textContent = res.reply;
      return;
    } catch (e) {
      box.textContent = `បញ្ហា Server៖ ${e.message}\n\n` + buildLocalAiFallback_(question);
      return;
    }
  }
  box.textContent = buildLocalAiFallback_(question);
}

function toggleAiDrawer() {
  const el = document.getElementById('aiDrawer');
  if (!el) return;
  el.style.display = el.style.display === 'none' ? 'block' : 'none';
}

async function runDrawerAi(question) {
  const q = String(question || '').trim();
  const replyEl = document.getElementById('aiDrawerReply');
  const inpEl = document.getElementById('aiDrawerInput');
  if (!q || !replyEl) return;
  if (inpEl) inpEl.value = '';
  replyEl.textContent = '⏳ ជំនួយការ AI កំពុងពិនិត្យទិន្នន័យ...';

  if (navigator.onLine && state.token) {
    try {
      const res = await callBackend({ action: 'ai_chat', message: q });
      replyEl.textContent = res.reply;
      return;
    } catch (e) {
      replyEl.textContent = `បញ្ហា Server៖ ${e.message}\n\n` + buildLocalAiFallback_(q);
      return;
    }
  }
  replyEl.textContent = buildLocalAiFallback_(q);
}

async function triggerTelegramReport() {
  if (!navigator.onLine || !state.token) {
    alert('សូមភ្ជាប់អ៊ីនធឺណិត និង Login ជា OWNER ដើម្បីផ្ញើរបាយការណ៍ទៅ Telegram។');
    return;
  }
  try {
    await callBackend({ action: 'send_telegram_report' });
    alert('បានផ្ញើរបាយការណ៍ទៅ Telegram រួចរាល់');
  } catch (e) {
    alert(e.message);
  }
}

function saveConfig() {
  state.apiUrl = String(document.getElementById('cfgApiUrl')?.value || DEFAULT_API_URL).trim();
  state.exchangeRate = Number(document.getElementById('cfgRate')?.value || DEFAULT_RATE);
  saveLocal();
  renderAll();
  alert('✅ បានរក្សាទុក Link និងការកំណត់រួចរាល់!');
}

function exportOrdersCsv() {
  const rate = Number(state.exchangeRate || DEFAULT_RATE);
  const rows = [['Code', 'Date', 'Items', 'Total KHR', 'Payment', 'Status', 'Synced']];
  state.orders.forEach(o => {
    const khr = o.total_khr ? Number(o.total_khr) : Math.round(Number(o.total_usd || 0) * rate);
    rows.push([o.order_code, o.created_at, getOrderItemsText_(o), khr, o.payment_method, o.status, o.synced]);
  });
  const blob = new Blob([rows.map(r => r.map(x => `"${String(x ?? '').replace(/"/g, '""')}"`).join(',')).join('\n')], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'sak_coffee_orders_khr.csv';
  a.click();
}

function exportBackupJson() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'sak_coffee_backup_khr.json';
  a.click();
}

function restoreBackupJson(e) {
  const f = e.target.files[0];
  if (!f) return;
  const reader = new FileReader();
  reader.onload = ev => {
    state = JSON.parse(ev.target.result);
    saveLocal();
    renderAll();
  };
  reader.readAsText(f);
}

function renderAll() {
  applyLanguage();
  applyRoleAccess();
  if (document.getElementById('cfgApiUrl')) document.getElementById('cfgApiUrl').value = state.apiUrl || DEFAULT_API_URL;
  if (document.getElementById('cfgRate')) document.getElementById('cfgRate').value = state.exchangeRate || DEFAULT_RATE;
  updateNetworkUi();
  renderCategories();
  renderProducts();
  renderCart();
  renderOrdersTable();
  renderSalesPage();
  renderMenuManager();
  renderDashboard();
  renderInventoryAndRecipes();
}

window.addEventListener('storage', (e) => {
  if (e.key === STORAGE_KEY && e.newValue) {
    try {
      state = JSON.parse(e.newValue);
      renderAll();
    } catch (err) {}
  }
});

setInterval(() => {
  if (navigator.onLine && state.token && !document.hidden) {
    pullServerBootstrap(false);
  }
}, 8000);

window.addEventListener('online', () => { updateNetworkUi(); syncOfflineQueue(false); });
window.addEventListener('offline', updateNetworkUi);
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
setSalesTodayDefault();
renderAll();