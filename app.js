const STORAGE_KEY = 'sak_coffee_ai_state_khr_4000_v4';
const SAVED_URL_KEY = 'sak_coffee_saved_api_url';
const SAVED_RATE_KEY = 'sak_coffee_saved_rate';
const DEFAULT_RATE = 4000;

const CASHIER_PASS = '1111';
const OWNER_PASS   = '8888';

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

const CATALOG_41 = [
  { id: 1, category_id: 1, name: 'សូកូឡា (Chocolate)', price_khr: 5000, cost_khr: 1800, price_usd: 1.25, cost_usd: 0.45, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 2, category_id: 1, name: 'កាហ្វេឡាតេ (Cafe Latte)', price_khr: 5000, cost_khr: 1800, price_usd: 1.25, cost_usd: 0.45, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 3, category_id: 1, name: 'កាហ្វេម៉ូកា (Mocha)', price_khr: 5000, cost_khr: 1800, price_usd: 1.25, cost_usd: 0.45, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 4, category_id: 1, name: 'អាម៉េរិចខាណូ (Americano)', price_khr: 5000, cost_khr: 1600, price_usd: 1.25, cost_usd: 0.40, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 5, category_id: 1, name: 'តែបៃតងឡាតេ (Green Tea Latte)', price_khr: 5000, cost_khr: 1800, price_usd: 1.25, cost_usd: 0.45, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 6, category_id: 1, name: 'កាពូឈីណូ (Cappuccino)', price_khr: 5000, cost_khr: 1800, price_usd: 1.25, cost_usd: 0.45, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 7, category_id: 2, name: 'កាហ្វេទឹកដោះគោទឹកកក (Iced Condensed Milk)', price_khr: 4000, cost_khr: 1400, price_usd: 1.00, cost_usd: 0.35, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 8, category_id: 2, name: 'កាហ្វេឡាតេ (Iced Cafe Latte)', price_khr: 5000, cost_khr: 1800, price_usd: 1.25, cost_usd: 0.45, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 9, category_id: 2, name: 'ប្រោនស៊ូហ្គ័រ (Brown Sugar)', price_khr: 5000, cost_khr: 1800, price_usd: 1.25, cost_usd: 0.45, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 10, category_id: 2, name: 'តែបៃតងទឹកដោះគោទឹកកក (Iced Green Tea Latte)', price_khr: 5000, cost_khr: 1800, price_usd: 1.25, cost_usd: 0.45, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 11, category_id: 2, name: 'អាម៉េរិចខាណូ (Iced Americano)', price_khr: 4000, cost_khr: 1400, price_usd: 1.00, cost_usd: 0.35, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 12, category_id: 2, name: 'សូកូឡា (Iced Chocolate)', price_khr: 5000, cost_khr: 1800, price_usd: 1.25, cost_usd: 0.45, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 13, category_id: 2, name: 'កាពូឈីណូ (Iced Cappuccino)', price_khr: 5000, cost_khr: 1800, price_usd: 1.25, cost_usd: 0.45, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 14, category_id: 2, name: 'កាហ្វេម៉ូកា (Iced Mocha)', price_khr: 5000, cost_khr: 1800, price_usd: 1.25, cost_usd: 0.45, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 15, category_id: 2, name: 'ឡាតេស្ករការ៉ាមែលទឹកកក (Iced Caramel Latte)', price_khr: 5000, cost_khr: 1800, price_usd: 1.25, cost_usd: 0.45, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 16, category_id: 3, name: 'ការ៉ាមែលហ្វ្រាប៉េ (Caramel Frappe)', price_khr: 6000, cost_khr: 2200, price_usd: 1.50, cost_usd: 0.55, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 17, category_id: 3, name: 'តែបៃតងហ្វ្រាប៉េ (Green Tea Frappe)', price_khr: 6000, cost_khr: 2200, price_usd: 1.50, cost_usd: 0.55, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 18, category_id: 3, name: 'ស្ត្របឺរីហ្វ្រាប៉េ (Strawberry Frappe)', price_khr: 6000, cost_khr: 2200, price_usd: 1.50, cost_usd: 0.55, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 19, category_id: 3, name: 'សូកូឡាក្រឡុក (Chocolate Frappe)', price_khr: 6000, cost_khr: 2200, price_usd: 1.50, cost_usd: 0.55, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 20, category_id: 3, name: 'ម៉ូកាហ្វ្រាប៉េ (Mocha Frappe)', price_khr: 6000, cost_khr: 2200, price_usd: 1.50, cost_usd: 0.55, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 21, category_id: 3, name: 'កាហ្វេហ្វ្រាប៉េ (Coffee Frappe)', price_khr: 6000, cost_khr: 2200, price_usd: 1.50, cost_usd: 0.55, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 22, category_id: 4, name: 'ផាសិន សូដា (Passion Soda)', price_khr: 5000, cost_khr: 1800, price_usd: 1.25, cost_usd: 0.45, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 23, category_id: 4, name: 'ស្ត្របឺរី សូដា (Strawberry Soda)', price_khr: 5000, cost_khr: 1800, price_usd: 1.25, cost_usd: 0.45, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 24, category_id: 4, name: 'ប៊្លូគុយរ៉ាកាវ សូដា (Blue Curacao Soda)', price_khr: 5000, cost_khr: 1800, price_usd: 1.25, cost_usd: 0.45, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 25, category_id: 4, name: 'ប៊្លូបឺរី សូដា (Blueberry Soda)', price_khr: 5000, cost_khr: 1800, price_usd: 1.25, cost_usd: 0.45, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 26, category_id: 4, name: 'គីវី សូដា (Kiwi Soda)', price_khr: 5000, cost_khr: 1800, price_usd: 1.25, cost_usd: 0.45, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 27, category_id: 5, name: 'តែបៃតងគុជ (Bubble Green Tea)', price_khr: 6000, cost_khr: 2200, price_usd: 1.50, cost_usd: 0.55, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 28, category_id: 5, name: 'តែក្រហមគុជ (Bubble Red Milk Tea)', price_khr: 6000, cost_khr: 2200, price_usd: 1.50, cost_usd: 0.55, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 29, category_id: 5, name: 'តែគុជ (Bubble Milk Tea)', price_khr: 6000, cost_khr: 2200, price_usd: 1.50, cost_usd: 0.55, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 30, category_id: 5, name: 'សូកូឡាគុជ (Chocolate Bubble Tea)', price_khr: 6000, cost_khr: 2200, price_usd: 1.50, cost_usd: 0.55, has_sweet_ice: true, manual_input: '', is_available: true },
  { id: 31, category_id: 6, name: 'ស្ត្រីង ពណ៌លឿង (Sting Gold)', price_khr: 3000, cost_khr: 2000, price_usd: 0.75, cost_usd: 0.50, has_sweet_ice: false, manual_input: 'price', is_available: true },
  { id: 32, category_id: 6, name: 'ស្ត្រីង ពណ៌ក្រហម (Sting Strawberry)', price_khr: 3000, cost_khr: 2000, price_usd: 0.75, cost_usd: 0.50, has_sweet_ice: false, manual_input: 'price', is_available: true },
  { id: 33, category_id: 6, name: 'ស្ព្រៃត៍ (Sprite)', price_khr: 3000, cost_khr: 2000, price_usd: 0.75, cost_usd: 0.50, has_sweet_ice: false, manual_input: 'price', is_available: true },
  { id: 34, category_id: 6, name: 'កូកាកូឡា (Coca-Cola)', price_khr: 3000, cost_khr: 2000, price_usd: 0.75, cost_usd: 0.50, has_sweet_ice: false, manual_input: 'price', is_available: true },
  { id: 35, category_id: 6, name: 'ហ្វាន់តា រសជាតិក្រូច (Fanta Orange)', price_khr: 3000, cost_khr: 2000, price_usd: 0.75, cost_usd: 0.50, has_sweet_ice: false, manual_input: 'price', is_available: true },
  { id: 36, category_id: 6, name: 'ខារ៉ាបាវ (Carabao)', price_khr: 3000, cost_khr: 2000, price_usd: 0.75, cost_usd: 0.50, has_sweet_ice: false, manual_input: 'price', is_available: true },
  { id: 37, category_id: 6, name: 'រេដប៊ុល (Red Bull)', price_khr: 3000, cost_khr: 2000, price_usd: 0.75, cost_usd: 0.50, has_sweet_ice: false, manual_input: 'price', is_available: true },
  { id: 38, category_id: 6, name: 'បាកាស (Bacchus)', price_khr: 3000, cost_khr: 2000, price_usd: 0.75, cost_usd: 0.50, has_sweet_ice: false, manual_input: 'price', is_available: true },
  { id: 39, category_id: 6, name: 'ឆែមពាន (Champion)', price_khr: 3000, cost_khr: 2000, price_usd: 0.75, cost_usd: 0.50, has_sweet_ice: false, manual_input: 'price', is_available: true },
  { id: 40, category_id: 6, name: 'វីហ្គ័រ ផៅវ័រ អាយស៍ (Vigor Power Ice)', price_khr: 3000, cost_khr: 2000, price_usd: 0.75, cost_usd: 0.50, has_sweet_ice: false, manual_input: 'price', is_available: true },
  { id: 41, category_id: 7, name: 'អាហារសម្រន់ (បញ្ចូលដោយដៃ) (Custom Snack)', price_khr: 4000, cost_khr: 2000, price_usd: 1.00, cost_usd: 0.50, has_sweet_ice: false, manual_input: 'name_and_price', is_available: true }
];

const CATEGORIES = [
  { id: 1, name: 'Hot Drinks (ក្តៅ)' },
  { id: 2, name: 'Iced Drinks (ទឹកកក)' },
  { id: 3, name: 'Frappe (ក្រឡុក)' },
  { id: 4, name: 'Italian Soda (សូដា)' },
  { id: 5, name: 'Bubble Tea (តែគុជ)' },
  { id: 6, name: 'Canned Drinks (កំប៉ុង)' },
  { id: 7, name: 'Snacks (អាហារសម្រន់)' }
];

let state = loadState();
let cart = [];
let activeCat = 'all';

function loadState() {
  let loaded = null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) loaded = JSON.parse(raw);
  } catch (e) {}

  const savedUrl = localStorage.getItem(SAVED_URL_KEY) || '';
  const savedRate = Number(localStorage.getItem(SAVED_RATE_KEY) || DEFAULT_RATE);

  if (loaded) {
    if (!loaded.apiUrl && savedUrl) loaded.apiUrl = savedUrl;
    if (!loaded.exchangeRate) loaded.exchangeRate = savedRate || DEFAULT_RATE;
    if (!Array.isArray(loaded.categories) || loaded.categories.length === 0) loaded.categories = CATEGORIES;
    if (!Array.isArray(loaded.products) || loaded.products.length === 0) loaded.products = CATALOG_41;
    return loaded;
  }

  return {
    lang: 'km',
    curr: 'KHR',
    dark: false,
    role: 'OWNER',
    token: '',
    apiUrl: savedUrl,
    exchangeRate: savedRate || DEFAULT_RATE,
    orderType: 'Takeaway',
    categories: CATEGORIES,
    products: CATALOG_41,
    discounts: [
      { id: 1, name: 'បញ្ចុះតម្លៃសិស្ស (10%)', type: 'percent', value: 10 },
      { id: 2, name: 'យកកែវមកផ្ទាល់ (-1,000៛)', type: 'fixed_khr', value: 1000 }
    ],
    orders: [],
    offlineQueue: [],
    ingredients: [
      { id: 'ING-1', name: 'Espresso Beans', unit: 'g', stock_qty: 2000, min_stock_qty: 400, unit_cost_usd: 0.02 },
      { id: 'ING-2', name: 'Fresh Milk', unit: 'ml', stock_qty: 8000, min_stock_qty: 1500, unit_cost_usd: 0.002 },
      { id: 'ING-3', name: 'Ice', unit: 'g', stock_qty: 15000, min_stock_qty: 3000, unit_cost_usd: 0.0002 }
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
  if (state.apiUrl) localStorage.setItem(SAVED_URL_KEY, String(state.apiUrl).trim());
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
    ? ['pos']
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
  if ((tab === 'sales' || tab === 'dashboard') && navigator.onLine && state.apiUrl && state.token) {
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
  const requiredPin = chosenRole === 'CASHIER' ? CASHIER_PASS : OWNER_PASS;

  if (enteredPin !== requiredPin) {
    alert(chosenRole === 'CASHIER'
      ? '❌ Password ផ្ទាំងអ្នកលក់មិនត្រឹមត្រូវទេ!'
      : '❌ Password ផ្ទាំងម្ចាស់ហាងមិនត្រឹមត្រូវទេ!');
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
  const cleanUrl = String(state.apiUrl || '').trim();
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
    const enteredPin = String(document.getElementById('authPin')?.value || '').trim();
    const requiredPin = chosenRole === 'CASHIER' ? CASHIER_PASS : OWNER_PASS;

    if (enteredPin !== requiredPin) {
      alert(chosenRole === 'CASHIER'
        ? '❌ Password ផ្ទាំងអ្នកលក់មិនត្រឹមត្រូវទេ!'
        : '❌ Password ផ្ទាំងម្ចាស់ហាងមិនត្រឹមត្រូវទេ!');
      return;
    }

    const userIdVal = String(document.getElementById('authEmail')?.value || '').trim();
    if (!state.apiUrl) {
      alert('❌ សូមដាក់ Google Apps Script Web App URL (/exec) ក្នុង Settings ជាមុនសិន!');
      return;
    }
    if (!userIdVal) {
      alert('❌ សូមបញ្ចូល User Name!');
      return;
    }

    const res = await callBackend({ action: 'login', email: userIdVal, username: userIdVal, pin: enteredPin });
    state.token = res.token;
    state.role = chosenRole;
    saveLocal();
    closeAuthModal();
    applyRoleAccess();
    switchTab(chosenRole === 'CASHIER' ? 'pos' : 'sales',
      document.getElementById(chosenRole === 'CASHIER' ? 'tab-pos' : 'tab-sales'));
    await pullServerBootstrap(true);
  } catch (e) {
    alert('❌ Server Login បរាជ័យ៖ ' + e.message);
  }
}

async function pullServerBootstrap(showAlert) {
  if (!navigator.onLine) {
    if (showAlert) alert('⚠️ ដាច់អ៊ីនធឺណិត');
    return;
  }
  if (!state.apiUrl || !state.token) {
    if (showAlert) alert('⚠️ សូមដាក់ Link /exec ក្នុង Settings ហើយចុច Server Login សិន');
    return;
  }
  try {
    const res = await callBackend({ action: 'bootstrap' });
    const d = res.data || {};
    const rate = Number(state.exchangeRate || DEFAULT_RATE);

    if (Array.isArray(d.categories) && d.categories.length) state.categories = d.categories;
    if (Array.isArray(d.products) && d.products.length) {
      state.products = d.products.map(p => ({
        ...p,
        name: p.name || p.name_km || p.name_en || 'មុខទំនិញ',
        price_khr: p.price_khr !== undefined && p.price_khr !== '' ? Math.round(Number(p.price_khr)) : Math.round(Number(p.price_usd || 0) * rate),
        cost_khr: p.cost_khr !== undefined && p.cost_khr !== '' ? Math.round(Number(p.cost_khr)) : Math.round(Number(p.cost_usd || 0) * rate)
      }));
    }
    if (Array.isArray(d.discounts) && d.discounts.length) state.discounts = d.discounts;
    if (Array.isArray(d.orders)) {
      state.orders = d.orders.map(o => ({
        ...o,
        synced: true,
        total_khr: o.total_khr !== undefined && o.total_khr !== '' && Number(o.total_khr) > 0
          ? Math.round(Number(o.total_khr))
          : Math.round(Number(o.total_usd || 0) * rate)
      }));
    }
    if (Array.isArray(d.ingredients)) state.ingredients = d.ingredients;
    if (Array.isArray(d.recipes)) state.recipes = d.recipes;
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
    state.products = CATALOG_41.slice();
    saveLocal();
  }

  const q = (document.getElementById('searchInput')?.value || '').trim().toLowerCase();
  const list = state.products.filter(p => {
    const avail = p.is_available === false || String(p.is_available).toUpperCase() === 'FALSE' ? false : true;
    const matchCat = activeCat === 'all' || String(p.category_id) === String(activeCat);
    const matchQ = !q || String(p.name || '').toLowerCase().includes(q);
    return avail && matchCat && matchQ;
  });

  grid.innerHTML = list.map(p => `
    <div class="prod-card" onclick="addToCart('${p.id}')">
      <img class="prod-img" src="${p.image_url || 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=300&q=80'}" onerror="this.style.display='none'" />
      <div class="prod-name">${p.name}</div>
      <div class="prod-price">${p.manual_input === 'name_and_price' ? 'បញ្ចូលឈ្មោះ & តម្លៃ (៛)' : fmtMoney(getItemKhr(p))}</div>
    </div>
  `).join('');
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
    const pArea = document.getElementById('printArea');
    if (pArea) {
      pArea.innerHTML = `<h3>ស័ក្តិ កាហ្វេ — ${order.order_code}</h3><p>${order.items_summary}</p><strong>សរុប៖ ${fmtMoney(order.total_khr)}</strong>`;
      window.print();
    }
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
  if (!state.apiUrl || !state.token) {
    if (showFeedback) alert('បានរក្សាទុកក្នុងម៉ាស៊ីន។ សូមភ្ជាប់ API URL និង Server Login ដើម្បីរុញចូល Google Sheets។');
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
  renderOrdersTable();
  renderSalesPage();
  if (showFeedback) alert(`ធ្វើសមកាលកម្មរួចរាល់។ នៅសល់ Queue: ${state.offlineQueue.length}`);
}

function renderOrdersTable() {
  const tbody = document.getElementById('ordersTbody');
  if (!tbody) return;
  const rate = Number(state.exchangeRate || DEFAULT_RATE);
  tbody.innerHTML = state.orders.slice(0, 50).map(o => {
    const khr = o.total_khr ? Number(o.total_khr) : Math.round(Number(o.total_usd || 0) * rate);
    return `
      <tr>
        <td><strong>${o.order_code}</strong></td>
        <td>${new Date(o.created_at).toLocaleTimeString()}</td>
        <td>${o.items_summary || ''}</td>
        <td><strong>${fmtMoney(khr)}</strong></td>
        <td>${o.payment_method}</td>
        <td>${o.status || 'COMPLETED'}</td>
        <td>${o.synced ? '✅' : '⏳'}</td>
      </tr>
    `;
  }).join('');
}

function renderSalesPage() {
  const tbody = document.getElementById('salesPageTbody');
  const sumBar = document.getElementById('salesSummaryBar');
  if (!tbody) return;

  const fDate = document.getElementById('salesDateFilter')?.value || '';
  const q = (document.getElementById('salesSearchInput')?.value || '').trim().toLowerCase();
  const rate = Number(state.exchangeRate || DEFAULT_RATE);

  const list = state.orders.filter(o => {
    const matchDate = !fDate || String(o.created_at || '').slice(0, 10) === fDate;
    const hay = `${o.order_code || ''} ${o.items_summary || ''} ${o.payment_method || ''} ${o.order_type || ''}`.toLowerCase();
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
    return `
      <tr>
        <td><strong>${o.order_code || '-'}</strong></td>
        <td>${dt}</td>
        <td>${o.order_type || 'Takeaway'}</td>
        <td>${o.items_summary || ''}</td>
        <td><strong>${fmtMoney(khr)}</strong></td>
        <td>${o.payment_method || 'Cash'}</td>
        <td>${o.status || 'COMPLETED'}</td>
        <td>${o.synced ? '✅' : '⏳'}</td>
      </tr>
    `;
  }).join('') : '<tr><td colspan="8" style="color:var(--muted);">មិនទាន់មានទិន្នន័យប្រវត្តិលក់ទេ</td></tr>';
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

  if (navigator.onLine && state.apiUrl && state.token) {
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
  if (navigator.onLine && state.apiUrl && state.token) {
    try { await callBackend({ action: 'save_product', product: p }); } catch (err) {}
  }
}

async function deleteMenuItem(id) {
  if (!confirm('លុបមុខទំនិញនេះចេញពីម៉ឺនុយមែនទេ?')) return;
  state.products = state.products.filter(x => String(x.id) !== String(id));
  saveLocal();
  renderAll();
  if (navigator.onLine && state.apiUrl && state.token) {
    try { await callBackend({ action: 'delete_product', id }); } catch (err) { alert(err.message); }
  }
}

function renderDashboard() {
  const kpi = document.getElementById('kpiGrid');
  if (!kpi) return;
  const fDate = document.getElementById('filterDate')?.value || '';
  const orders = fDate ? state.orders.filter(o => String(o.created_at).slice(0, 10) === fDate) : state.orders;
  const expenses = fDate ? state.expenses.filter(e => String(e.created_at).slice(0, 10) === fDate) : state.expenses;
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
  if (navigator.onLine && state.apiUrl && state.token) {
    try { await callBackend({ action: 'record_expense', ...exp }); } catch (err) {}
  }
}

function renderInventoryAndRecipes() {
  const invTbody = document.getElementById('invTbody');
  const rate = Number(state.exchangeRate || DEFAULT_RATE);
  if (invTbody) {
    invTbody.innerHTML = state.ingredients.map(i => `
      <tr>
        <td><strong>${i.name}</strong></td>
        <td>${i.stock_qty}</td>
        <td>${i.unit}</td>
        <td>${i.min_stock_qty}</td>
        <td>${fmtMoney(Math.round(Number(i.unit_cost_usd || 0) * rate))}</td>
        <td>
          <button class="chip" onclick="adjustStockLocal('${i.id}', 100)">+100</button>
          <button class="chip" onclick="adjustStockLocal('${i.id}', -100)">-100</button>
        </td>
      </tr>
    `).join('');
  }
  const rTbody = document.getElementById('recipeTbody');
  if (rTbody) {
    rTbody.innerHTML = state.recipes.map(r => `
      <tr><td>${r.product_id}</td><td>${r.size}</td><td>${r.ingredient_id}</td><td>${r.qty_required}</td></tr>
    `).join('');
  }
}

async function adjustStockLocal(id, delta) {
  const item = state.ingredients.find(x => x.id === id);
  if (!item) return;
  item.stock_qty = Math.max(0, Number(item.stock_qty || 0) + delta);
  saveLocal();
  renderInventoryAndRecipes();
  renderDashboard();
  if (navigator.onLine && state.apiUrl && state.token) {
    try { await callBackend({ action: 'adjust_stock', ingredient_id: id, delta_qty: delta, reason: 'Quick UI adjust' }); } catch (e) {}
  }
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
  box.textContent = '⏳ AI កំពុងវិភាគទិន្នន័យ...';
  const rate = Number(state.exchangeRate || DEFAULT_RATE);
  const localRevKhr = state.orders.reduce((s, o) => s + (o.total_khr ? Number(o.total_khr) : Math.round(Number(o.total_usd || 0) * rate)), 0);

  if (navigator.onLine && state.apiUrl && state.token) {
    try {
      const res = await callBackend({ action: 'ai_chat', message: question });
      box.textContent = res.reply;
      return;
    } catch (e) {
      box.textContent = `បញ្ហា AI Server៖ ${e.message}\n\nសង្ខេបក្នុងម៉ាស៊ីន៖ វិក្កយបត្រ ${state.orders.length} | ចំណូល ${fmtMoney(localRevKhr)}`;
      return;
    }
  }
  box.textContent = `របៀប Offline៖ វិក្កយបត្រសរុប ${state.orders.length} | ចំណូល ${fmtMoney(localRevKhr)}`;
}

async function triggerTelegramReport() {
  if (!navigator.onLine || !state.apiUrl || !state.token) {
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
  state.apiUrl = String(document.getElementById('cfgApiUrl')?.value || '').trim();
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
    rows.push([o.order_code, o.created_at, o.items_summary, khr, o.payment_method, o.status, o.synced]);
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
  if (document.getElementById('cfgApiUrl')) document.getElementById('cfgApiUrl').value = state.apiUrl || '';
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

window.addEventListener('online', () => { updateNetworkUi(); syncOfflineQueue(false); });
window.addEventListener('offline', updateNetworkUi);
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
renderAll();