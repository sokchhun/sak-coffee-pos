const FIXED_API_URL = 'https://script.google.com/macros/s/AKfycbwxEzEpqvZs7qXRvX49v0qcNSfNWMZEBZnSw5HiTwG9ozsFV7x8w6W53qu-zmXHAhHUCA/exec';
const FIXED_TG_TOKEN = '9253616991:AAH8Prmu9IPnbxBfUhkYhdidGJbO2MCi1QA';
const FIXED_TG_CHAT_ID = '5756631103';
const FIXED_TG_TIME = '18:00';
const STORAGE_KEY = 'sak_coffee_pos_v41_today_exact_name_v1';

const DEFAULT_DATA = {
  settings: {
    shopName: 'ស័ក្តិ កាហ្វេ (Sak Coffee)',
    shopAddress: 'ព្រែកលៀប ភ្នំពេញ | Tel: 098 97 92 06 / 099 97 92 06',
    exchangeRate: 4100,
    apiUrl: FIXED_API_URL,
    khqrImage: '',
    loginPin: '',
    adminPin: '',
    apiKey: '',
    tgToken: FIXED_TG_TOKEN,
    tgChatId: FIXED_TG_CHAT_ID,
    tgReportTime: FIXED_TG_TIME,
    tgLastSentDate: ''
  },
  categories: [
    { id: 1, name: 'ភេសជ្ជៈក្ដៅ (Hot Drinks)', icon: '☕' },
    { id: 2, name: 'ភេសជ្ជៈត្រជាក់ (Iced Drinks)', icon: '🧊' },
    { id: 3, name: 'ភេសជ្ជៈក្រឡុក (Frappe)', icon: '🥤' },
    { id: 4, name: 'សូដា (Italian Soda)', icon: '🍹' },
    { id: 5, name: 'តែគុជ (Bubble Tea)', icon: '🧋' },
    { id: 6, name: 'ភេសជ្ជៈកំប៉ុង (Canned Drinks)', icon: '🥫' },
    { id: 7, name: 'អាហារសម្រន់ (Snacks)', icon: '🥐' }
  ],
  products: [
    { id: 1, category_id: 1, name: 'សូកូឡា (Chocolate)', price_usd: 1.22, cost_usd: 0.45, icon: '☕', image_url: '', has_sweet_ice: true, manual_input: '', is_available: true },
    { id: 2, category_id: 1, name: 'កាហ្វេឡាតេ (Cafe Latte)', price_usd: 1.22, cost_usd: 0.45, icon: '☕', image_url: '', has_sweet_ice: true, manual_input: '', is_available: true },
    { id: 3, category_id: 1, name: 'កាហ្វេម៉ូកា (Mocha)', price_usd: 1.22, cost_usd: 0.45, icon: '☕', image_url: '', has_sweet_ice: true, manual_input: '', is_available: true },
    { id: 4, category_id: 1, name: 'អាម៉េរិចខាណូ (Americano)', price_usd: 1.22, cost_usd: 0.40, icon: '☕', image_url: '', has_sweet_ice: true, manual_input: '', is_available: true },
    { id: 5, category_id: 1, name: 'តែបៃតងឡាតេ (Green Tea Latte)', price_usd: 1.22, cost_usd: 0.45, icon: '🍵', image_url: '', has_sweet_ice: true, manual_input: '', is_available: true },
    { id: 6, category_id: 1, name: 'កាពូឈីណូ (Cappuccino)', price_usd: 1.22, cost_usd: 0.45, icon: '☕', image_url: '', has_sweet_ice: true, manual_input: '', is_available: true },

    { id: 7, category_id: 2, name: 'កាហ្វេទឹកដោះគោទឹកកក (Iced Condensed Milk)', price_usd: 0.98, cost_usd: 0.35, icon: '🧊', image_url: '', has_sweet_ice: true, manual_input: '', is_available: true },
    { id: 8, category_id: 2, name: 'កាហ្វេឡាតេ (Iced Cafe Latte)', price_usd: 1.22, cost_usd: 0.45, icon: '🧊', image_url: '', has_sweet_ice: true, manual_input: '', is_available: true },
    { id: 9, category_id: 2, name: 'ប្រោនស៊ូហ្គ័រ (Brown Sugar)', price_usd: 1.22, cost_usd: 0.45, icon: '🧊', image_url: '', has_sweet_ice: true, manual_input: '', is_available: true },
    { id: 10, category_id: 2, name: 'តែបៃតងទឹកដោះគោទឹកកក (Iced Green Tea Latte)', price_usd: 1.22, cost_usd: 0.45, icon: '🍵', image_url: '', has_sweet_ice: true, manual_input: '', is_available: true },
    { id: 11, category_id: 2, name: 'អាម៉េរិចខាណូ (Iced Americano)', price_usd: 0.98, cost_usd: 0.35, icon: '🧊', image_url: '', has_sweet_ice: true, manual_input: '', is_available: true },
    { id: 12, category_id: 2, name: 'សូកូឡា (Iced Chocolate)', price_usd: 1.22, cost_usd: 0.45, icon: '🧊', image_url: '', has_sweet_ice: true, manual_input: '', is_available: true },
    { id: 13, category_id: 2, name: 'កាពូឈីណូ (Iced Cappuccino)', price_usd: 1.22, cost_usd: 0.45, icon: '🧊', image_url: '', has_sweet_ice: true, manual_input: '', is_available: true },
    { id: 14, category_id: 2, name: 'កាហ្វេម៉ូកា (Iced Mocha)', price_usd: 1.22, cost_usd: 0.45, icon: '🧊', image_url: '', has_sweet_ice: true, manual_input: '', is_available: true },
    { id: 15, category_id: 2, name: 'ឡាតេស្ករការ៉ាមែលទឹកកក (Iced Caramel Latte)', price_usd: 1.22, cost_usd: 0.45, icon: '🧊', image_url: '', has_sweet_ice: true, manual_input: '', is_available: true },

    { id: 16, category_id: 3, name: 'ការ៉ាមែលហ្វ្រាប៉េ (Caramel Frappe)', price_usd: 1.46, cost_usd: 0.55, icon: '🥤', image_url: '', has_sweet_ice: true, manual_input: '', is_available: true },
    { id: 17, category_id: 3, name: 'តែបៃតងហ្វ្រាប៉េ (Green Tea Frappe)', price_usd: 1.46, cost_usd: 0.55, icon: '🥤', image_url: '', has_sweet_ice: true, manual_input: '', is_available: true },
    { id: 18, category_id: 3, name: 'ស្ត្របឺរីហ្វ្រាប៉េ (Strawberry Frappe)', price_usd: 1.46, cost_usd: 0.55, icon: '🥤', image_url: '', has_sweet_ice: true, manual_input: '', is_available: true },
    { id: 19, category_id: 3, name: 'សូកូឡាក្រឡុក (Chocolate Frappe)', price_usd: 1.46, cost_usd: 0.55, icon: '🥤', image_url: '', has_sweet_ice: true, manual_input: '', is_available: true },
    { id: 20, category_id: 3, name: 'ម៉ូកាហ្វ្រាប៉េ (Mocha Frappe)', price_usd: 1.46, cost_usd: 0.55, icon: '🥤', image_url: '', has_sweet_ice: true, manual_input: '', is_available: true },
    { id: 21, category_id: 3, name: 'កាហ្វេហ្វ្រាប៉េ (Coffee Frappe)', price_usd: 1.46, cost_usd: 0.55, icon: '🥤', image_url: '', has_sweet_ice: true, manual_input: '', is_available: true },

    { id: 22, category_id: 4, name: 'ផាសិន សូដា (Passion Soda)', price_usd: 1.22, cost_usd: 0.45, icon: '🍹', image_url: '', has_sweet_ice: true, manual_input: '', is_available: true },
    { id: 23, category_id: 4, name: 'ស្ត្របឺរី សូដា (Strawberry Soda)', price_usd: 1.22, cost_usd: 0.45, icon: '🍹', image_url: '', has_sweet_ice: true, manual_input: '', is_available: true },
    { id: 24, category_id: 4, name: 'ប៊្លូគុយរ៉ាកាវ សូដា (Blue Curacao Soda)', price_usd: 1.22, cost_usd: 0.45, icon: '🍹', image_url: '', has_sweet_ice: true, manual_input: '', is_available: true },
    { id: 25, category_id: 4, name: 'ប៊្លូបឺរី សូដា (Blueberry Soda)', price_usd: 1.22, cost_usd: 0.45, icon: '🍹', image_url: '', has_sweet_ice: true, manual_input: '', is_available: true },
    { id: 26, category_id: 4, name: 'គីវី សូដា (Kiwi Soda)', price_usd: 1.22, cost_usd: 0.45, icon: '🍹', image_url: '', has_sweet_ice: true, manual_input: '', is_available: true },

    { id: 27, category_id: 5, name: 'តែបៃតងគុជ (Bubble Green Tea)', price_usd: 1.46, cost_usd: 0.55, icon: '🧋', image_url: '', has_sweet_ice: true, manual_input: '', is_available: true },
    { id: 28, category_id: 5, name: 'តែក្រហមគុជ (Bubble Red Milk Tea)', price_usd: 1.46, cost_usd: 0.55, icon: '🧋', image_url: '', has_sweet_ice: true, manual_input: '', is_available: true },
    { id: 29, category_id: 5, name: 'តែគុជ (Bubble Milk Tea)', price_usd: 1.46, cost_usd: 0.55, icon: '🧋', image_url: '', has_sweet_ice: true, manual_input: '', is_available: true },
    { id: 30, category_id: 5, name: 'សូកូឡាគុជ (Chocolate Bubble Tea)', price_usd: 1.46, cost_usd: 0.55, icon: '🧋', image_url: '', has_sweet_ice: true, manual_input: '', is_available: true },

    { id: 31, category_id: 6, name: 'ស្ត្រីង ពណ៌លឿង (Sting Gold)', price_usd: 0.75, cost_usd: 0.50, icon: '🥫', image_url: '', has_sweet_ice: false, manual_input: 'price', is_available: true },
    { id: 32, category_id: 6, name: 'ស្ត្រីង ពណ៌ក្រហម (Sting Strawberry)', price_usd: 0.75, cost_usd: 0.50, icon: '🥫', image_url: '', has_sweet_ice: false, manual_input: 'price', is_available: true },
    { id: 33, category_id: 6, name: 'ស្ព្រៃត៍ (Sprite)', price_usd: 0.75, cost_usd: 0.50, icon: '🥫', image_url: '', has_sweet_ice: false, manual_input: 'price', is_available: true },
    { id: 34, category_id: 6, name: 'កូកាកូឡា (Coca-Cola)', price_usd: 0.75, cost_usd: 0.50, icon: '🥫', image_url: '', has_sweet_ice: false, manual_input: 'price', is_available: true },
    { id: 35, category_id: 6, name: 'ហ្វាន់តា រសជាតិក្រូច (Fanta Orange)', price_usd: 0.75, cost_usd: 0.50, icon: '🥫', image_url: '', has_sweet_ice: false, manual_input: 'price', is_available: true },
    { id: 36, category_id: 6, name: 'ខារ៉ាបាវ (Carabao)', price_usd: 0.75, cost_usd: 0.50, icon: '🥫', image_url: '', has_sweet_ice: false, manual_input: 'price', is_available: true },
    { id: 37, category_id: 6, name: 'រេដប៊ុល (Red Bull)', price_usd: 0.75, cost_usd: 0.50, icon: '🥫', image_url: '', has_sweet_ice: false, manual_input: 'price', is_available: true },
    { id: 38, category_id: 6, name: 'បាកាស (Bacchus)', price_usd: 0.75, cost_usd: 0.50, icon: '🥫', image_url: '', has_sweet_ice: false, manual_input: 'price', is_available: true },
    { id: 39, category_id: 6, name: 'ឆែមពាន (Champion)', price_usd: 0.75, cost_usd: 0.50, icon: '🥫', image_url: '', has_sweet_ice: false, manual_input: 'price', is_available: true },
    { id: 40, category_id: 6, name: 'វីហ្គ័រ ផៅវ័រ អាយស៍ (Vigor Power Ice)', price_usd: 0.75, cost_usd: 0.50, icon: '🥫', image_url: '', has_sweet_ice: false, manual_input: 'price', is_available: true },

    { id: 41, category_id: 7, name: 'អាហារសម្រន់ (បញ្ចូលដោយដៃ) (Custom Snack)', price_usd: 1.00, cost_usd: 0.50, icon: '🥐', image_url: '', has_sweet_ice: false, manual_input: 'name_and_price', is_available: true }
  ],
  discounts: [
    { id: 1, name: 'និស្សិត CADT (10%)', type: 'percent', value: 10 },
    { id: 2, name: 'យកកែវមកខ្លួនឯង (-$0.25)', type: 'fixed', value: 0.25 }
  ],
  orders: [],
  heldOrders: []
};

let isSendingTelegramNow = false;

function enforceLockedKeys(obj) {
  const s = (obj && obj.settings) || {};
  obj.settings = {
    ...DEFAULT_DATA.settings,
    ...s,
    apiUrl: FIXED_API_URL,
    apiKey: '',
    tgToken: FIXED_TG_TOKEN,
    tgChatId: FIXED_TG_CHAT_ID,
    tgReportTime: String(s.tgReportTime || '').trim() || FIXED_TG_TIME,
    tgLastSentDate: String(s.tgLastSentDate || '').trim()
  };
  return obj;
}

function getApiUrl() {
  return FIXED_API_URL;
}

function getTelegramConfig() {
  const s = (state && state.settings) || {};
  return {
    token: FIXED_TG_TOKEN,
    chatId: FIXED_TG_CHAT_ID,
    reportTime: String(s.tgReportTime || '').trim() || FIXED_TG_TIME
  };
}

function injectResponsiveAndSelectStyles() {
  if (document.getElementById('sakResponsiveFixStyle')) return;
  const st = document.createElement('style');
  st.id = 'sakResponsiveFixStyle';
  st.textContent = `
    select, select option { background-color: #ffffff; color: #1f2937; }
    .view.active select { pointer-events: auto; opacity: 1; }
    @media (max-width: 768px) {
      body { height: auto; min-height: 100vh; overflow-y: auto; }
      .view.active { flex-direction: column; overflow: visible; }
      .pos-left { width: 100%; max-width: 100%; min-width: 0; border-right: none; border-bottom: 2px solid var(--border); max-height: 55vh; }
      .pos-right { overflow: visible; }
      .page-wrap { padding: 10px; overflow: visible; }
      table.tbl { display: block; overflow-x: auto; white-space: nowrap; }
    }
  `;
  document.head.appendChild(st);
}

function parseOrderDateSafe(val) {
  if (!val) return new Date();
  if (val instanceof Date) {
    return isNaN(val.getTime()) ? new Date() : val;
  }
  const s = String(val).trim();
  const isoNoSec = s.match(/^(\d{4}-\d{2}-\d{2})[T ](\d{2}:\d{2})$/);
  if (isoNoSec) {
    const d1 = new Date(isoNoSec[1] + 'T' + isoNoSec[2] + ':00');
    if (!isNaN(d1.getTime())) return d1;
  }
  const dmy = s.match(/^(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})(?:\s+(\d{1,2}:\d{2}(?::\d{2})?))?/);
  if (dmy) {
    const timePart = dmy[4] || '00:00:00';
    const d2 = new Date(dmy[3] + '-' + String(dmy[2]).padStart(2, '0') + '-' + String(dmy[1]).padStart(2, '0') + 'T' + timePart);
    if (!isNaN(d2.getTime())) return d2;
  }
  const d3 = new Date(s);
  if (!isNaN(d3.getTime())) return d3;
  return new Date();
}

function formatOrderDateDisplay(val) {
  const dt = parseOrderDateSafe(val);
  return dt.toLocaleString('en-GB', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  });
}

function cleanItemName(rawName) {
  const nm = String(rawName || '').trim();
  if (!nm || nm === '-') return '';
  if (/^ទំនិញបញ្ចូលដោយដៃ\s*\(/i.test(nm) || /^ទំនិញ\s*\(/i.test(nm)) return '';
  return nm;
}

function normalizeOrderRecord(o) {
  if (!o || typeof o !== 'object') return null;
  const rate = Number((state && state.settings && state.settings.exchangeRate) || o.exchange_rate || 4100);
  let items = [];
  if (Array.isArray(o.items) && o.items.length) {
    items = o.items.map(it => {
      const cleaned = cleanItemName(it.name || it.product_name);
      return {
        ...it,
        name: cleaned || String(it.name || it.product_name || '').trim(),
        qty: Number(it.qty || 1),
        unit_price: Number(it.unit_price ?? it.unit_price_usd ?? 0),
        unit_cost: Number(it.unit_cost ?? it.unit_cost_usd ?? 0)
      };
    });
  } else if (typeof o.items_json === 'string' && o.items_json.trim().startsWith('[')) {
    try {
      const parsed = JSON.parse(o.items_json);
      if (Array.isArray(parsed) && parsed.length) {
        items = parsed.map(it => {
          const cleaned = cleanItemName(it.name || it.product_name);
          return {
            ...it,
            name: cleaned || String(it.name || it.product_name || '').trim(),
            qty: Number(it.qty || 1),
            unit_price: Number(it.unit_price ?? it.unit_price_usd ?? 0),
            unit_cost: Number(it.unit_cost ?? it.unit_cost_usd ?? 0)
          };
        });
      }
    } catch (e) {}
  }

  let totalUsd = Number(o.total_usd || 0);
  const rawPay = String(o.payment_method || '').trim();
  const khrMatch = rawPay.match(/^(\d+(?:\.\d+)?)\s*(Cash|KHQR|ABA|ACLEDA|Card|QR)?$/i);
  if ((!totalUsd || totalUsd <= 0) && khrMatch) {
    const khrVal = Number(khrMatch[1]);
    if (khrVal >= 100) {
      totalUsd = Number((khrVal / rate).toFixed(2));
    }
  }

  let paymentMethod = rawPay || 'Cash';
  if (khrMatch && khrMatch[2]) {
    paymentMethod = khrMatch[2];
  } else if (/^\d+(\.\d+)?$/.test(rawPay)) {
    paymentMethod = 'Cash';
  }

  const summaryStr = cleanItemName(o.items_summary) ||
    (items.length ? items.map(i => i.name + (i.size ? ' (' + i.size + ')' : '') + ' x' + i.qty).join(', ') : '');

  const dtObj = parseOrderDateSafe(o.created_at);
  return {
    ...o,
    id: o.id || Date.now(),
    order_code: String(o.order_code || o.id || ''),
    created_at: dtObj.toISOString(),
    subtotal: Number(o.subtotal ?? o.subtotal_usd ?? totalUsd ?? 0),
    discount_name: String(o.discount_name || ''),
    discount: Number(o.discount ?? o.discount_usd ?? 0),
    total_usd: Number((totalUsd || 0).toFixed(2)),
    total_khr: Number(o.total_khr || Math.round((totalUsd || 0) * rate)),
    payment_method: paymentMethod,
    order_type: String(o.order_type || 'Takeaway'),
    items: items,
    items_json: items.length ? JSON.stringify(items) : (typeof o.items_json === 'string' ? o.items_json : '[]'),
    items_summary: summaryStr,
    synced: true
  };
}

function collectTodayOrdersFromLocalStorage() {
  const todayStr = toLocalDateStr(new Date());
  const mergedMap = new Map();
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k || k.startsWith('sak_tg_sent_lock_')) continue;
      try {
        const raw = localStorage.getItem(k);
        if (!raw || !raw.startsWith('{')) continue;
        const obj = JSON.parse(raw);
        const arr = obj && Array.isArray(obj.orders) ? obj.orders : [];
        arr.forEach(item => {
          const norm = normalizeOrderRecord(item);
          if (!norm) return;
          if (toLocalDateStr(norm.created_at) !== todayStr) return;
          const key = String(norm.order_code || norm.id);
          const prev = mergedMap.get(key);
          const currHasRealName = extractOrderItems(norm).some(x => cleanItemName(x.name)) || !!cleanItemName(norm.items_summary);
          const prevHasRealName = prev && (extractOrderItems(prev).some(x => cleanItemName(x.name)) || !!cleanItemName(prev.items_summary));
          if (!prev || (currHasRealName && !prevHasRealName) || (extractOrderItems(norm).length > extractOrderItems(prev).length)) {
            mergedMap.set(key, norm);
          }
        });
      } catch (e) {}
    }
  } catch (e) {}
  return Array.from(mergedMap.values()).sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
}

function loadInitialState() {
  const recoveredTodayOrders = collectTodayOrdersFromLocalStorage();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    const todayStr = toLocalDateStr(new Date());
    const currentOrders = Array.isArray(parsed.orders)
      ? parsed.orders.map(normalizeOrderRecord).filter(o => o && toLocalDateStr(o.created_at) === todayStr)
      : [];
    const byKey = new Map();
    [...currentOrders, ...recoveredTodayOrders].forEach(o => {
      const k = String(o.order_code || o.id);
      const ex = byKey.get(k);
      const oNamed = extractOrderItems(o).some(x => cleanItemName(x.name)) || !!cleanItemName(o.items_summary);
      const exNamed = ex && (extractOrderItems(ex).some(x => cleanItemName(x.name)) || !!cleanItemName(ex.items_summary));
      if (!ex || (oNamed && !exNamed) || (extractOrderItems(o).length > extractOrderItems(ex).length)) {
        byKey.set(k, o);
      }
    });
    const finalOrders = Array.from(byKey.values()).sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

    const merged = enforceLockedKeys({
      ...JSON.parse(JSON.stringify(DEFAULT_DATA)),
      ...parsed,
      categories: (Array.isArray(parsed.categories) && parsed.categories.length)
        ? parsed.categories
        : JSON.parse(JSON.stringify(DEFAULT_DATA.categories)),
      products: (Array.isArray(parsed.products) && parsed.products.length)
        ? parsed.products
        : JSON.parse(JSON.stringify(DEFAULT_DATA.products)),
      discounts: (Array.isArray(parsed.discounts) && parsed.discounts.length)
        ? parsed.discounts
        : JSON.parse(JSON.stringify(DEFAULT_DATA.discounts)),
      orders: finalOrders,
      heldOrders: Array.isArray(parsed.heldOrders) ? parsed.heldOrders : []
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
    return merged;
  } catch (e) {
    return enforceLockedKeys({
      ...JSON.parse(JSON.stringify(DEFAULT_DATA)),
      orders: recoveredTodayOrders
    });
  }
}

let state = loadInitialState();
let cart = [];
let activeCat = 'all';
let expandedCartIdx = -1;
let selectedPay = 'Cash';
let receivedStr = '0';
let coCurrency = 'USD';
let adminUnlocked = false;
let sessionLoggedIn = false;

function saveState() {
  enforceLockedKeys(state);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  updateSyncIndicator();
  renderHeldOrders();
}

function fmtUsd(n) { return '$' + Number(n || 0).toFixed(2); }
function fmtKhr(usd) { return Math.round((usd || 0) * Number(state.settings.exchangeRate || 4100)).toLocaleString('en-US') + ' ៛'; }

function toLocalDateStr(d) {
  if (!d) return '';
  const dt = parseOrderDateSafe(d);
  if (isNaN(dt.getTime())) return '';
  return dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0') + '-' + String(dt.getDate()).padStart(2, '0');
}

function extractOrderItems(o) {
  if (!o) return [];
  if (Array.isArray(o.items) && o.items.length) return o.items;
  if (typeof o.items_json === 'string' && o.items_json.trim().startsWith('[')) {
    try { const arr = JSON.parse(o.items_json); if (Array.isArray(arr)) return arr; } catch (e) {}
  }
  return [];
}

function formatOrderItemsText(o) {
  const arr = extractOrderItems(o);
  if (arr.length) {
    const parts = arr
      .map(i => {
        const nm = cleanItemName(i.name || i.product_name);
        if (!nm) return '';
        return nm + (i.size ? ' (' + i.size + ')' : '') + ' x' + (i.qty || 1);
      })
      .filter(Boolean);
    if (parts.length) return parts.join(', ');
  }
  if (o && cleanItemName(o.items_summary)) {
    return cleanItemName(o.items_summary);
  }
  if (o && Number(o.total_usd || 0) > 0) {
    const matched = (state.products || []).find(p => Math.abs(Number(p.price_usd || 0) - Number(o.total_usd || 0)) < 0.03);
    if (matched) return matched.name + ' x1';
  }
  return 'មុខទំនិញ x1';
}

function sanitizeItemsForPayload(items) {
  if (!Array.isArray(items)) return [];
  return items.map(item => ({
    product_id: item.product_id || '',
    name: String(item.name || item.product_name || '').trim(),
    qty: Number(item.qty || 1),
    unit_price: Number(item.unit_price ?? item.unit_price_usd ?? 0),
    unit_cost: Number(item.unit_cost ?? item.unit_cost_usd ?? 0),
    size: String(item.size || ''),
    sugar_level: String(item.sugar_level || ''),
    ice_level: String(item.ice_level || ''),
    note: String(item.note || '')
  }));
}

function verifyAdminPin(actionLabel) {
  const pin = String((state.settings && state.settings.adminPin) || '').trim();
  if (!pin || adminUnlocked) return true;
  const entered = prompt('🔐 សូមបញ្ចូលលេខកូដសម្ងាត់អ្នកគ្រប់គ្រង (Admin PIN) ដើម្បី' + (actionLabel || 'ចូលប្រើ') + '៖');
  if (entered === null) return false;
  if (String(entered).trim() === pin) { adminUnlocked = true; return true; }
  alert('❌ លេខកូដសម្ងាត់មិនត្រឹមត្រូវទេ!');
  return false;
}

function switchView(name, btn) {
  if (name === 'menu' || name === 'reports' || name === 'settings') {
    const labels = { menu: 'គ្រប់គ្រងម៉ឺនុយ', reports: 'មើលរបាយការណ៍', settings: 'ចូលកំណត់ប្រព័ន្ធ' };
    if (!verifyAdminPin(labels[name])) return;
  }
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById('view-' + name)?.classList.add('active');
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  if (name === 'orders') renderOrders();
  if (name === 'menu') { renderCategories(); renderMenuTable(); }
  if (name === 'reports') renderReports();
  if (name === 'settings') renderSettings();
  bindSalesSyncButton();
  hideSensitiveConnectionFields();
}

function populateCategorySelect(prevValOverride) {
  const pCat = document.getElementById('pCat');
  if (!pCat) return;
  const cats = (Array.isArray(state.categories) && state.categories.length) ? state.categories : DEFAULT_DATA.categories;
  const prevVal = prevValOverride !== undefined ? String(prevValOverride) : String(pCat.value || '');
  pCat.disabled = false;
  pCat.innerHTML = cats.map(c => '<option value="' + c.id + '">' + (c.icon || '') + ' ' + c.name + '</option>').join('');
  pCat.value = (prevVal && cats.some(c => String(c.id) === prevVal)) ? prevVal : String(cats[0].id);
}

function renderCategories() {
  const bar = document.getElementById('catBar');
  if (bar) {
    let html = '<button class="cat-btn ' + (activeCat === 'all' ? 'active' : '') + '" onclick="setCat(\'all\')">ទាំងអស់ (' + state.products.length + ')</button>';
    state.categories.forEach(c => {
      html += '<button class="cat-btn ' + (String(activeCat) === String(c.id) ? 'active' : '') + '" onclick="setCat(\'' + c.id + '\')">' + (c.icon || '') + ' ' + c.name + '</button>';
    });
    bar.innerHTML = html;
  }
  populateCategorySelect();
}

function setCat(id) { activeCat = id; renderCategories(); renderProducts(); }

function renderProducts() {
  const grid = document.getElementById('productGrid');
  if (!grid) return;
  const q = (document.getElementById('searchInput')?.value || '').toLowerCase();
  const filtered = state.products.filter(p => (activeCat === 'all' || String(p.category_id) === String(activeCat)) && String(p.name || '').toLowerCase().includes(q));
  grid.innerHTML = filtered.map(p => {
    const qtyInCart = cart.filter(c => String(c.product_id) === String(p.id)).reduce((s, c) => s + c.qty, 0);
    const imgSrc = p.image_url || 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=300&q=80';
    const priceLabel = p.manual_input === 'price'
      ? fmtUsd(p.price_usd) + ' (កែតម្លៃ)'
      : (p.manual_input === 'name_and_price' ? 'បញ្ចូលឈ្មោះ & តម្លៃ' : fmtUsd(p.price_usd) + ' (' + fmtKhr(p.price_usd) + ')');
    return '<div class="prod-card ' + (p.is_available === false ? 'soldout' : '') + '" onclick="addToCart(\'' + p.id + '\')">' +
      (qtyInCart ? '<span class="prod-badge">' + qtyInCart + '</span>' : '') +
      '<img class="prod-img" src="' + imgSrc + '" onerror="this.onerror=null;this.src=\'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=300&q=80\';">' +
      '<div class="prod-name">' + p.name + '</div>' +
      '<div class="prod-price">' + priceLabel + '</div>' +
    '</div>';
  }).join('');
}

function isDrinkProduct(p) {
  if (!p) return true;
  const prod = state.products.find(x => String(x.id) === String(p.product_id ?? p.id)) || p;
  if (prod.has_sweet_ice === false) return false;
  const cat = state.categories.find(c => String(c.id) === String(prod.category_id));
  const txt = ((cat?.name || '') + ' ' + (prod.name || '')).toLowerCase();
  return !['canned', 'កំប៉ុង', 'snacks', 'អាហារសម្រន់', 'custom snack'].some(k => txt.includes(k));
}

function addToCart(prodId) {
  const p = state.products.find(x => String(x.id) === String(prodId));
  if (!p) return;
  const rate = Number(state.settings.exchangeRate || 4100);
  let itemName = p.name;
  let priceUsd = Number(p.price_usd || 0);
  if (p.manual_input === 'name_and_price') {
    const customName = prompt('បញ្ចូលឈ្មោះទំនិញ៖', '');
    if (customName === null) return;
    itemName = String(customName).trim();
    if (!itemName) return alert('សូមបញ្ចូលឈ្មោះទំនិញ!');
    const customRiel = prompt('បញ្ចូលតម្លៃសម្រាប់ ' + itemName + ' (រៀល ៛ ឬ USD $):', '5000');
    if (customRiel === null) return;
    const rawNum = Number(String(customRiel).replace(/[^0-9.]/g, ''));
    if (!rawNum || rawNum <= 0) return alert('សូមបញ្ចូលតម្លៃត្រឹមត្រូវ!');
    priceUsd = rawNum >= 100 ? Number((rawNum / rate).toFixed(2)) : Number(rawNum.toFixed(2));
  } else if (p.manual_input === 'price') {
    const customRiel = prompt('បញ្ចូលតម្លៃសម្រាប់ ' + p.name + ' (រៀល ៛ ឬ USD $):', String(Math.round(priceUsd * rate) || 3000));
    if (customRiel === null) return;
    const rawNum = Number(String(customRiel).replace(/[^0-9.]/g, ''));
    if (!rawNum || rawNum <= 0) return alert('សូមបញ្ចូលតម្លៃត្រឹមត្រូវ!');
    priceUsd = rawNum >= 100 ? Number((rawNum / rate).toFixed(2)) : Number(rawNum.toFixed(2));
  }
  const drink = isDrinkProduct(p);
  const idx = p.manual_input ? -1 : cart.findIndex(c => String(c.product_id) === String(prodId) && (c.size || '') === (drink ? 'M' : '') && (c.sugar_level || '') === (drink ? '50%' : '') && (c.ice_level || '') === (drink ? 'ធម្មតា' : '') && !c.note);
  if (idx > -1) cart[idx].qty++;
  else cart.push({ product_id: p.id, name: itemName, base_price: priceUsd, unit_price: priceUsd, unit_cost: Number(p.cost_usd || 0), qty: 1, size: drink ? 'M' : '', sugar_level: drink ? '50%' : '', ice_level: drink ? 'ធម្មតា' : '', note: '', is_drink: drink });
  renderCart(); renderProducts();
}

function renderDiscountOptions() {
  const sel = document.getElementById('discountSelect');
  if (!sel) return;
  const cur = sel.value;
  sel.innerHTML = '<option value="none">គ្មានបញ្ចុះតម្លៃ</option>' + state.discounts.map(d => '<option value="d_' + d.id + '">' + d.name + '</option>').join('') + '<option value="custom">បញ្ចុះផ្ទាល់ដៃ ($)</option>';
  if (cur && Array.from(sel.options).some(o => o.value === cur)) sel.value = cur;
}

function calcTotals() {
  const subtotal = cart.reduce((s, i) => s + i.unit_price * i.qty, 0);
  const sel = document.getElementById('discountSelect')?.value || 'none';
  const customInput = document.getElementById('customDiscount');
  if (customInput) customInput.style.display = sel === 'custom' ? 'block' : 'none';
  let discount = 0, discountName = '';
  if (sel === 'custom') { discount = Math.min(subtotal, Math.max(0, Number(customInput?.value || 0))); discountName = 'Custom'; }
  else if (sel.startsWith('d_')) {
    const d = state.discounts.find(x => 'd_' + x.id === sel);
    if (d) { discountName = d.name; discount = d.type === 'percent' ? subtotal * (d.value / 100) : Math.min(subtotal, d.value); }
  }
  return { subtotal, discount, discountName, total: Math.max(0, subtotal - discount) };
}

function renderCart() {
  const list = document.getElementById('cartList');
  if (!list) return;
  if (!cart.length) {
    list.innerHTML = '<div class="cart-empty">ចុចលើទំនិញខាងស្តាំដើម្បីបញ្ចូលក្នុងកន្ត្រក</div>';
  } else {
    list.innerHTML = cart.map((item, idx) => {
      const drink = isDrinkProduct(item);
      const sizeLabel = (drink && item.size) ? ' (' + item.size + ')' : '';
      const meta = [fmtUsd(item.unit_price)];
      if (drink) { if (item.sugar_level) meta.push('ផ្អែម ' + item.sugar_level); if (item.ice_level) meta.push('ទឹកកក ' + item.ice_level); }
      if (item.note) meta.push(item.note);
      const drinkHtml = drink ? (
        '<div class="mod-line"><span class="mod-label">ទំហំ</span>' + ['M','L'].map(sz => '<button class="chip ' + ((item.size||'M')===sz?'active':'') + '" onclick="setMod(' + idx + ',\'size\',\'' + sz + '\')">' + (sz==='L'?'L (+$0.50)':'M') + '</button>').join('') + '</div>' +
        '<div class="mod-line"><span class="mod-label">ផ្អែម</span>' + ['0%','25%','50%','75%','100%'].map(s => '<button class="chip ' + ((item.sugar_level||'50%')===s?'active':'') + '" onclick="setMod(' + idx + ',\'sugar_level\',\'' + s + '\')">' + s + '</button>').join('') + '</div>' +
        '<div class="mod-line"><span class="mod-label">ទឹកកក</span>' + ['ធម្មតា','តិច','គ្មាន'].map(ic => '<button class="chip ' + ((item.ice_level||'ធម្មតា')===ic?'active':'') + '" onclick="setMod(' + idx + ',\'ice_level\',\'' + ic + '\')">' + ic + '</button>').join('') + '</div>'
      ) : '';
      return '<div class="cart-row ' + (expandedCartIdx === idx ? 'expanded' : '') + '">' +
        '<div class="cart-row-main" onclick="toggleExpand(' + idx + ')">' +
          '<div><div class="cart-item-name">' + item.name + sizeLabel + '</div><div class="cart-item-meta">' + meta.join(' • ') + '</div></div>' +
          '<div class="inline-qty" onclick="event.stopPropagation()"><button onclick="changeQty(' + idx + ', -1)">−</button><strong style="min-width:20px; text-align:center;">' + item.qty + '</strong><button onclick="changeQty(' + idx + ', 1)">+</button></div>' +
          '<div style="text-align:right; font-weight:700;">' + fmtUsd(item.unit_price * item.qty) + '</div>' +
          '<div style="text-align:center;" onclick="event.stopPropagation()"><button class="btn-x" onclick="removeCartItem(' + idx + ')">✖</button></div>' +
        '</div>' +
        '<div class="cart-mod"><div class="mod-line"><span class="mod-label">ចំនួន</span><button class="qty-btn" onclick="changeQty(' + idx + ', -1)">-</button><strong style="padding:0 6px;">' + item.qty + '</strong><button class="qty-btn" onclick="changeQty(' + idx + ', 1)">+</button><span style="margin-left:auto;"></span><button class="btn btn-danger btn-sm" onclick="removeCartItem(' + idx + ')">លុប</button></div>' + drinkHtml + '<div class="mod-line"><span class="mod-label">ចំណាំ</span><input value="' + (item.note || '') + '" placeholder="កំណត់ចំណាំ..." style="flex:1; padding:4px 8px; border:1px solid var(--border); border-radius:6px; font-size:12px;" onchange="setMod(' + idx + ',\'note\',this.value)"></div></div></div>';
    }).join('');
  }
  const t = calcTotals();
  document.getElementById('sumSubtotal').textContent = fmtUsd(t.subtotal);
  document.getElementById('sumDiscount').textContent = '-' + fmtUsd(t.discount);
  document.getElementById('sumTotal').textContent = fmtUsd(t.total);
  document.getElementById('sumKhr').textContent = fmtKhr(t.total);
}

function toggleExpand(idx) { expandedCartIdx = expandedCartIdx === idx ? -1 : idx; renderCart(); }
function changeQty(idx, delta) { cart[idx].qty += delta; if (cart[idx].qty <= 0) cart.splice(idx, 1); renderCart(); renderProducts(); }
function removeCartItem(idx) { cart.splice(idx, 1); expandedCartIdx = -1; renderCart(); renderProducts(); }
function setMod(idx, key, val) { cart[idx][key] = val; if (key === 'size') cart[idx].unit_price = cart[idx].base_price + (val === 'L' ? 0.5 : 0); renderCart(); }
function clearCart() { cart = []; expandedCartIdx = -1; const ds = document.getElementById('discountSelect'); if (ds) ds.value = 'none'; renderCart(); renderProducts(); }

function setCoCurrency(curr) {
  const rate = Number(state.settings.exchangeRate || 4100);
  const currentNum = Number(receivedStr || 0);
  if (curr !== coCurrency) {
    receivedStr = curr === 'KHR' ? String(Math.round((currentNum * rate) / 100) * 100 || 0) : ((currentNum / rate) > 0 ? (currentNum / rate).toFixed(2) : '0');
    coCurrency = curr;
  }
  document.getElementById('btnCurrUsd')?.classList.toggle('active', curr === 'USD');
  document.getElementById('btnCurrKhr')?.classList.toggle('active', curr === 'KHR');
  const lbl = document.getElementById('coRecLabel');
  if (lbl) lbl.textContent = curr === 'USD' ? 'ប្រាក់ទទួល (USD $)' : 'ប្រាក់ទទួល (KHR ៛)';
  updateCheckoutCalc(true);
}

function openCheckout() {
  if (!cart.length) return alert('សូមជ្រើសរើសទំនិញជាមុនសិន!');
  const t = calcTotals();
  document.getElementById('coTotalUsd').textContent = fmtUsd(t.total);
  document.getElementById('coTotalKhr').textContent = fmtKhr(t.total);
  coCurrency = 'USD'; receivedStr = t.total.toFixed(2);
  document.getElementById('btnCurrUsd')?.classList.add('active');
  document.getElementById('btnCurrKhr')?.classList.remove('active');
  updateCheckoutCalc(true);
  document.getElementById('checkoutModal')?.classList.add('open');
}
function closeCheckout() { document.getElementById('checkoutModal')?.classList.remove('open'); }
function selectPay(method, btn) {
  selectedPay = method;
  document.querySelectorAll('.pay-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  const box = document.getElementById('khqrBox');
  if (!box) return;
  if (method !== 'Cash') { box.style.display = 'block'; const img = document.getElementById('khqrPreview'); const ph = document.getElementById('khqrPlaceholder'); if (state.settings.khqrImage && img) { img.src = state.settings.khqrImage; img.style.display = 'block'; if (ph) ph.style.display = 'none'; } }
  else box.style.display = 'none';
}
function numKey(k) {
  if (k === 'C') receivedStr = '0';
  else if (k === 'BKSP') receivedStr = receivedStr.length > 1 ? receivedStr.slice(0, -1) : '0';
  else if (k === '.' && (coCurrency === 'KHR' || receivedStr.includes('.'))) return;
  else receivedStr = receivedStr === '0' && k !== '.' ? k : receivedStr + k;
  updateCheckoutCalc(true);
}
function setExactCash() { const rate = Number(state.settings.exchangeRate || 4100); receivedStr = coCurrency === 'KHR' ? String(Math.ceil((calcTotals().total * rate) / 100) * 100) : calcTotals().total.toFixed(2); updateCheckoutCalc(true); }
function addCash(amt) { const rate = Number(state.settings.exchangeRate || 4100); receivedStr = coCurrency === 'KHR' ? String(Number(receivedStr || 0) + Math.round(amt * rate)) : (Number(receivedStr || 0) + amt).toFixed(2); updateCheckoutCalc(true); }
function addCashKhr(khr) { const rate = Number(state.settings.exchangeRate || 4100); receivedStr = coCurrency === 'KHR' ? String(Number(receivedStr || 0) + khr) : (Number(receivedStr || 0) + (khr / rate)).toFixed(2); updateCheckoutCalc(true); }
function onCoReceivedInput(val) {
  const inp = document.getElementById('coReceived');
  let raw = String(val || '').replace(coCurrency === 'KHR' ? /[^0-9]/g : /[^0-9.]/g, '');
  if (inp && inp.value !== raw) inp.value = raw;
  receivedStr = raw === '' ? '0' : raw;
  updateCheckoutCalc(false);
}
function updateCheckoutCalc(syncInput) {
  const t = calcTotals(), rate = Number(state.settings.exchangeRate || 4100), rawNum = Number(receivedStr || 0);
  const chgUsd = Math.max(0, (coCurrency === 'KHR' ? rawNum / rate : rawNum) - t.total);
  const inpUsd = document.getElementById('coReceived');
  if (inpUsd && syncInput !== false) inpUsd.value = receivedStr;
  const chgEl = document.getElementById('coChange');
  if (chgEl) chgEl.textContent = fmtUsd(chgUsd) + ' (' + fmtKhr(chgUsd) + ')';
}

async function completeOrder(doPrint) {
  const t = calcTotals(), now = new Date();
  const code = 'SC-' + now.toISOString().slice(2,10).replace(/-/g,'') + '-' + String(now.getTime()).slice(-4);
  const itemsCopy = sanitizeItemsForPayload(cart);
  const itemsSummary = itemsCopy.map(i => i.name + (i.size ? ' (' + i.size + ')' : '') + ' x' + i.qty).join(', ');
  const order = normalizeOrderRecord({
    id: Date.now(), order_code: code, subtotal: Number(t.subtotal.toFixed(2)),
    discount_name: t.discountName, discount: Number(t.discount.toFixed(2)),
    total_usd: Number(t.total.toFixed(2)), exchange_rate: Number(state.settings.exchangeRate || 4100),
    total_khr: Math.round(t.total * Number(state.settings.exchangeRate || 4100)),
    payment_method: selectedPay, order_type: document.getElementById('orderTypeSelect')?.value || 'Takeaway',
    created_at: now.toISOString(), synced: true, items: itemsCopy,
    items_json: JSON.stringify(itemsCopy), items_summary: itemsSummary
  });
  state.orders.unshift(order); saveState(); closeCheckout(); clearCart();
  if (doPrint) printReceipt(order);
  renderOrders();
  if (navigator.onLine) await pushOrderToBackend(order, 'create');
}

function printReceipt(o) {
  const items = extractOrderItems(o), el = document.getElementById('receipt-print');
  if (!el) return;
  el.innerHTML = '<div style="text-align:center; border-bottom:1px dashed #000; padding-bottom:6px; margin-bottom:6px;"><div style="font-size:16px; font-weight:700;">' + state.settings.shopName + '</div><div style="font-size:11px;">' + state.settings.shopAddress + '</div><div style="font-size:11px; margin-top:4px;">' + o.order_code + ' • ' + formatOrderDateDisplay(o.created_at) + '</div></div>' +
    '<table style="width:100%; font-size:12px; border-collapse:collapse;">' + items.map(i => '<tr><td>' + i.name + (i.size ? ' (' + i.size + ')' : '') + ' x' + i.qty + '</td><td style="text-align:right;">' + fmtUsd(i.unit_price * i.qty) + '</td></tr>').join('') + '</table>' +
    '<div style="border-top:1px dashed #000; margin-top:6px; padding-top:6px; font-size:12px;"><div style="display:flex; justify-content:space-between; font-weight:700;"><span>ត្រូវបង់:</span><span>' + fmtUsd(o.total_usd) + '</span></div><div style="display:flex; justify-content:space-between;"><span>ប្រាក់រៀល:</span><span>' + Number(o.total_khr || 0).toLocaleString() + ' ៛</span></div></div>';
  window.print();
}

async function syncCatalogToBackend(showToast) {
  const url = getApiUrl();
  if (!url) return false;
  try {
    await fetch(url, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action: 'sync_catalog',
        categories: state.categories || [],
        products: state.products || [],
        discounts: state.discounts || []
      })
    });
    if (showToast) alert('✅ បានផ្ញើម៉ឺនុយ (' + (state.products ? state.products.length : 0) + ' មុខ) ទៅ Google Sheet រួចរាល់! សូម Refresh ផ្ទាំង Google Sheet ដើម្បីពិនិត្យ។');
    return true;
  } catch (e) {
    if (showToast) alert('❌ បរាជ័យក្នុងការផ្ញើទៅ Google Sheet៖ ' + e.message);
    return false;
  }
}

async function pushOrderToBackend(order, action) {
  const url = getApiUrl();
  if (!url || !navigator.onLine) return false;
  try {
    const itemsSanitized = sanitizeItemsForPayload(extractOrderItems(order));
    await fetch(url, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action: action || 'create',
        ...order,
        items: itemsSanitized,
        items_summary: itemsSanitized.map(i => i.name + (i.size ? ' (' + i.size + ')' : '') + ' x' + i.qty).join(', ')
      })
    });
    return true;
  } catch (e) { return false; }
}

async function pullOrdersFromBackend(showToast) {
  const todayStr = toLocalDateStr(new Date());
  const recovered = collectTodayOrdersFromLocalStorage();
  const current = (Array.isArray(state.orders) ? state.orders : [])
    .map(normalizeOrderRecord)
    .filter(o => o && toLocalDateStr(o.created_at) === todayStr);
  const byKey = new Map();
  [...current, ...recovered].forEach(o => {
    const k = String(o.order_code || o.id);
    const ex = byKey.get(k);
    if (!ex || (extractOrderItems(o).length > extractOrderItems(ex).length)) {
      byKey.set(k, o);
    }
  });
  state.orders = Array.from(byKey.values()).sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  saveState();
  renderOrders();
  renderReports();
  if (showToast) {
    alert('✅ បានធ្វើបច្ចុប្បន្នភាពប្រវត្តិលក់ថ្ងៃនេះរួចរាល់! មាន ' + state.orders.length + ' វិក្កយបត្រ។');
  }
  return true;
}

function buildDailyTelegramReport(dateStr) {
  const targetDate = dateStr || toLocalDateStr(new Date());
  const filtered = (state.orders || []).filter(o => o && toLocalDateStr(o.created_at) === targetDate);
  const rev = filtered.reduce((s, o) => s + Number(o.total_usd || 0), 0);
  const disc = filtered.reduce((s, o) => s + Number(o.discount || 0), 0);
  const cost = filtered.reduce((s, o) => s + extractOrderItems(o).reduce((is, i) => is + Number(i.unit_cost || 0) * Number(i.qty || 1), 0), 0);
  const byItem = {};
  filtered.forEach(o => {
    const items = extractOrderItems(o);
    if (items.length) {
      items.forEach(i => { const nm = cleanItemName(i.name || i.product_name) || 'មុខទំនិញ'; byItem[nm] = (byItem[nm] || 0) + Number(i.qty || 1); });
    } else {
      const nm = formatOrderItemsText(o);
      byItem[nm] = (byItem[nm] || 0) + 1;
    }
  });
  const itemLines = Object.entries(byItem).sort((a, b) => b[1] - a[1]).map(([n, q]) => '• ' + n + ' x' + q).join('\n') || '• មិនទាន់មានការលក់ទេ';
  return '☕ របាយការណ៍លក់ប្រចាំថ្ងៃ — ' + state.settings.shopName + '\n📅 ' + targetDate + '\n🧾 វិក្កយបត្រ៖ ' + filtered.length + '\n💵 ចំណូល៖ ' + fmtUsd(rev) + ' (' + fmtKhr(rev) + ')\n🏷️ បញ្ចុះតម្លៃ៖ ' + fmtUsd(disc) + '\n📈 ចំណេញប៉ាន់ស្មាន៖ ' + fmtUsd(rev - cost) + '\n\n🥤 មុខទំនិញលក់បាន៖\n' + itemLines;
}

function hasSentTelegramToday(dateStr) {
  const lockKey = 'sak_tg_sent_lock_' + dateStr;
  if (localStorage.getItem(lockKey) === '1') return true;
  if (state && state.settings && state.settings.tgLastSentDate === dateStr) return true;
  return false;
}

function markTelegramSentToday(dateStr) {
  const lockKey = 'sak_tg_sent_lock_' + dateStr;
  localStorage.setItem(lockKey, '1');
  if (state && state.settings) {
    state.settings.tgLastSentDate = dateStr;
    saveState();
  }
}

async function sendTelegramReport(silent) {
  if (isSendingTelegramNow) return false;
  const { token, chatId } = getTelegramConfig();
  if (!token || !chatId) {
    if (!silent) alert('សូមពិនិត្យ Telegram Bot Token និង Chat ID!');
    return false;
  }
  const todayStr = toLocalDateStr(new Date());
  if (silent && hasSentTelegramToday(todayStr)) return false;
  isSendingTelegramNow = true;
  try {
    const res = await fetch('https://api.telegram.org/bot' + encodeURIComponent(token) + '/sendMessage', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text: buildDailyTelegramReport(todayStr) })
    });
    const data = await res.json();
    if (data && data.ok) {
      markTelegramSentToday(todayStr);
      if (!silent) alert('✅ បានផ្ញើរបាយការណ៍ទៅ Telegram រួចរាល់ (១ ដង/ថ្ងៃ)!');
      return true;
    }
    if (!silent) alert('❌ Telegram Error: ' + (data?.description || ''));
  } catch (e) {
    if (!silent) alert('❌ Error: ' + e.message);
  } finally {
    isSendingTelegramNow = false;
  }
  return false;
}

function checkAutoTelegramSchedule() {
  if (!navigator.onLine || isSendingTelegramNow) return;
  const { token, chatId, reportTime } = getTelegramConfig();
  if (!token || !chatId || !reportTime) return;
  const now = new Date();
  const todayStr = toLocalDateStr(now);
  if (hasSentTelegramToday(todayStr)) return;
  const curHHMM = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
  if (curHHMM === reportTime) {
    markTelegramSentToday(todayStr);
    sendTelegramReport(true);
  }
}

function updateSyncIndicator() {
  const dot = document.getElementById('syncDot'), txt = document.getElementById('syncText');
  if (!dot || !txt) return;
  dot.className = 'dot online';
  txt.textContent = state.products.length + ' Items • Google Sheet Sync';
}

function renderOrders() {
  const tbody = document.getElementById('ordersTable');
  if (!tbody) return;
  const todayStr = toLocalDateStr(new Date());
  const rows = (state.orders || [])
    .map(normalizeOrderRecord)
    .filter(o => o && toLocalDateStr(o.created_at) === todayStr);
  tbody.innerHTML = rows.map(o =>
    '<tr>' +
      '<td><strong>' + o.order_code + '</strong></td>' +
      '<td>' + formatOrderDateDisplay(o.created_at) + '</td>' +
      '<td>' + formatOrderItemsText(o) + '</td>' +
      '<td>' + (o.discount > 0 ? '-' + fmtUsd(o.discount) : '-') + '</td>' +
      '<td><strong>' + fmtUsd(o.total_usd) + '</strong></td>' +
      '<td>' + o.payment_method + '</td>' +
      '<td>✅</td>' +
      '<td><button class="btn btn-danger btn-sm" onclick="deleteOrder(\'' + o.id + '\')">លុប</button></td>' +
    '</tr>'
  ).join('') || '<tr><td colspan="8" style="text-align:center; color:var(--muted);">មិនទាន់មានប្រវត្តិលក់ថ្ងៃនេះទេ</td></tr>';
}

function resizeImage(file, maxSize, cb) {
  const r = new FileReader();
  r.onload = e => { const img = new Image(); img.onload = () => { const c = document.createElement('canvas'); let w = img.width, h = img.height; if (w > h && w > maxSize) { h *= maxSize / w; w = maxSize; } else if (h > maxSize) { w *= maxSize / h; h = maxSize; } c.width = w; c.height = h; c.getContext('2d').drawImage(img, 0, 0, w, h); cb(c.toDataURL('image/jpeg', 0.78)); }; img.src = e.target.result; };
  r.readAsDataURL(file);
}
function handleProdImage(e) { const f = e.target.files[0]; if (f) resizeImage(f, 240, d => { document.getElementById('pImgData').value = d; const t = document.getElementById('pImgThumb'); if (t) { t.src = d; t.style.display = 'inline-block'; } }); }

async function saveProduct() {
  if (!verifyAdminPin('រក្សាទុកម៉ឺនុយ')) return;
  const idVal = document.getElementById('editProdId').value;
  const existing = idVal ? state.products.find(p => String(p.id) === String(idVal)) : null;
  const obj = {
    id: existing ? existing.id : Date.now(),
    name: document.getElementById('pName').value.trim(),
    category_id: Number(document.getElementById('pCat')?.value || 1),
    price_usd: Number(document.getElementById('pPrice').value || 0),
    cost_usd: Number(document.getElementById('pCost').value || 0),
    icon: '☕', image_url: document.getElementById('pImgData').value || existing?.image_url || '',
    has_sweet_ice: document.getElementById('pHasSweetIce')?.value !== '0',
    manual_input: existing?.manual_input || '', is_available: true
  };
  if (!obj.name || obj.price_usd <= 0) return alert('សូមបញ្ចូលឈ្មោះ និងតម្លៃលក់!');
  const idx = existing ? state.products.findIndex(p => String(p.id) === String(existing.id)) : -1;
  if (idx > -1) state.products[idx] = obj; else state.products.push(obj);
  saveState(); resetProductForm(); renderMenuTable(); renderProducts();
  await syncCatalogToBackend(false);
}

function editProduct(id) {
  const p = state.products.find(x => String(x.id) === String(id)); if (!p) return;
  populateCategorySelect(p.category_id);
  document.getElementById('editProdId').value = String(p.id);
  document.getElementById('pName').value = p.name;
  document.getElementById('pCat').value = String(p.category_id);
  document.getElementById('pPrice').value = p.price_usd;
  document.getElementById('pCost').value = p.cost_usd || 0;
  document.getElementById('pImgData').value = p.image_url || '';
}

function resetProductForm() { ['editProdId','pName','pPrice','pCost','pImgData','pImgFile'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; }); populateCategorySelect(); }

async function reloadDefaultMenu41() {
  if (!verifyAdminPin('ផ្ទុកម៉ឺនុយ ៤១ មុខឡើងវិញ')) return;
  if (!confirm('ផ្ទុកម៉ឺនុយ ៤១ មុខថ្មី និងបញ្ជូនទៅ Google Sheet?')) return;
  state.categories = JSON.parse(JSON.stringify(DEFAULT_DATA.categories));
  state.products = JSON.parse(JSON.stringify(DEFAULT_DATA.products));
  saveState(); renderCategories(); renderProducts(); renderMenuTable();
  await syncCatalogToBackend(true);
}

async function toggleStock(id) { const p = state.products.find(x => String(x.id) === String(id)); if (p) { p.is_available = p.is_available === false ? true : false; saveState(); renderMenuTable(); renderProducts(); await syncCatalogToBackend(false); } }
async function deleteProduct(id) { if (!verifyAdminPin('លុបម៉ឺនុយ')) return; state.products = state.products.filter(x => String(x.id) !== String(id)); saveState(); renderMenuTable(); renderProducts(); await syncCatalogToBackend(false); }

function bindSalesSyncButton() {
  document.querySelectorAll('button').forEach(btn => {
    const txt = (btn.textContent || '').replace(/\s+/g, ' ').trim();
    if (txt.includes('Sync ម៉ឺនុយទៅ Sheets')) {
      btn.removeAttribute('onclick');
      btn.disabled = false;
      btn.style.opacity = '1';
      btn.style.pointerEvents = 'auto';
      btn.onclick = function(ev) {
        ev.preventDefault();
        ev.stopPropagation();
        ev.stopImmediatePropagation();
        syncCatalogToBackend(true);
        return false;
      };
    } else if (txt.includes('Sync ជាមួយ Google Sheets') || txt.includes('ទាញទិន្នន័យថ្មី') || txt.includes('ទាញទិន្នន័យពី Google Sheets')) {
      btn.removeAttribute('onclick');
      btn.disabled = false;
      btn.style.opacity = '1';
      btn.style.pointerEvents = 'auto';
      btn.onclick = function(ev) {
        ev.preventDefault();
        ev.stopPropagation();
        ev.stopImmediatePropagation();
        pullOrdersFromBackend(true);
        return false;
      };
    }
  });
}

function renderMenuTable() {
  populateCategorySelect();
  const tbody = document.getElementById('menuTable'); if (!tbody) return;
  tbody.innerHTML = state.products.map(p => {
    const cat = state.categories.find(c => String(c.id) === String(p.category_id))?.name || '-';
    return '<tr><td><img src="' + (p.image_url || 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=300&q=80') + '" style="width:42px;height:42px;border-radius:8px;object-fit:cover;"></td><td><strong>' + p.name + '</strong></td><td>' + cat + '</td><td>' + fmtUsd(p.price_usd) + '</td><td>' + fmtUsd(p.cost_usd) + '</td><td><button type="button" class="btn btn-sm ' + (p.is_available===false?'btn-light':'btn-success') + '" onclick="toggleStock(\'' + p.id + '\')">' + (p.is_available===false?'អស់ស្តុក':'មានលក់') + '</button></td><td><button type="button" class="btn btn-light btn-sm" onclick="editProduct(\'' + p.id + '\')">កែ</button> <button type="button" class="btn btn-danger btn-sm" onclick="deleteProduct(\'' + p.id + '\')">លុប</button></td></tr>';
  }).join('');
  bindSalesSyncButton();
}

function initReportFilters() {
  const now = new Date(), todayLocal = toLocalDateStr(now);
  const rd = document.getElementById('repDate'), rm = document.getElementById('repMonth'), ry = document.getElementById('repYear');
  if (rd) rd.value = todayLocal;
  if (rm) rm.value = todayLocal.slice(0, 7);
  if (ry) { const y = now.getFullYear(); ry.innerHTML = [y-1, y, y+1].map(yr => '<option value="' + yr + '" ' + (yr===y?'selected':'') + '>ឆ្នាំ ' + yr + '</option>').join(''); }
}

function renderReports() {
  const mode = document.getElementById('repMode')?.value || 'daily';
  const dVal = document.getElementById('repDate')?.value || '', mVal = document.getElementById('repMonth')?.value || '', yVal = document.getElementById('repYear')?.value || '';
  const filtered = (state.orders || []).map(normalizeOrderRecord).filter(o => { if (!o) return false; const dt = toLocalDateStr(o.created_at); return mode === 'daily' ? dt === dVal : (mode === 'monthly' ? dt.startsWith(mVal) : dt.startsWith(yVal)); });
  const rev = filtered.reduce((s, o) => s + Number(o.total_usd || 0), 0);
  const disc = filtered.reduce((s, o) => s + Number(o.discount || 0), 0);
  const cost = filtered.reduce((s, o) => s + extractOrderItems(o).reduce((is, i) => is + Number(i.unit_cost || 0) * Number(i.qty || 1), 0), 0);
  document.getElementById('kpiRev').textContent = fmtUsd(rev);
  document.getElementById('kpiRevKhr').textContent = fmtKhr(rev);
  document.getElementById('kpiProfit').textContent = fmtUsd(rev - cost);
  document.getElementById('kpiCost').textContent = 'ដើមទុន: ' + fmtUsd(cost);
  document.getElementById('kpiCount').textContent = filtered.length;
  document.getElementById('kpiAvg').textContent = 'មធ្យម: ' + fmtUsd(filtered.length ? rev / filtered.length : 0);
  document.getElementById('kpiDisc').textContent = fmtUsd(disc);
}

function hideSensitiveConnectionFields() {
  const targetIds = ['setApiUrl', 'setWebAppUrl', 'setApiKey', 'setTgToken', 'setTgChatId'];
  targetIds.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    const fieldBox = el.closest('.field') || el.closest('div') || el;
    fieldBox.style.display = 'none';
  });

  document.querySelectorAll('#view-settings label, #view-settings .field, #view-settings div').forEach(node => {
    if (node.children && node.children.length > 2) return;
    const t = (node.textContent || '').replace(/\s+/g, ' ').trim();
    if (
      t.startsWith('Google Apps Script Web App URL') ||
      t.startsWith('Telegram Bot Token') ||
      t.startsWith('Telegram Chat ID') ||
      t.startsWith('លេខសម្ងាត់ភ្ជាប់ API')
    ) {
      const box = node.closest('.field') || node;
      if (box && box.id !== 'view-settings' && !box.classList.contains('form-grid') && !box.classList.contains('card')) {
        box.style.display = 'none';
      }
    }
  });
}

function ensureTelegramSettingsUI() {
  const setView = document.getElementById('view-settings');
  if (!setView) return;
  if (!document.getElementById('setTgReportTime')) {
    const grid = setView.querySelector('.card .form-grid');
    if (grid) {
      grid.insertAdjacentHTML('beforeend',
        '<div class="field"><label>ម៉ោងផ្ញើរបាយការណ៍ Telegram (កែបាន)</label><input id="setTgReportTime" type="time" value="' + FIXED_TG_TIME + '"></div>'
      );
    }
  }
  const btnBar = setView.querySelector('.card div[style*="margin-top:12px"]');
  if (btnBar && !btnBar.dataset.tgBound) {
    btnBar.dataset.tgBound = '1';
    btnBar.insertAdjacentHTML('beforeend',
      '<button type="button" class="btn btn-primary" onclick="sendTelegramReport(false)">📨 ផ្ញើរបាយការណ៍ Telegram ឥឡូវ</button>' +
      '<button type="button" class="btn btn-light" onclick="reloadDefaultMenu41()">🔄 ផ្ទុកម៉ឺនុយ ៤១ មុខ & Sync Sheet</button>'
    );
  }
  hideSensitiveConnectionFields();
}

function renderSettings() {
  ensureTelegramSettingsUI();
  const cfg = getTelegramConfig();
  document.getElementById('setShopName').value = state.settings.shopName;
  document.getElementById('setShopAddress').value = state.settings.shopAddress;
  document.getElementById('setRate').value = state.settings.exchangeRate;
  document.getElementById('setLoginPin').value = state.settings.loginPin || '';
  document.getElementById('setAdminPin').value = state.settings.adminPin || '';
  if (document.getElementById('setTgReportTime')) document.getElementById('setTgReportTime').value = cfg.reportTime;
  hideSensitiveConnectionFields();
}

function saveSettings() {
  state.settings.shopName = document.getElementById('setShopName').value;
  state.settings.shopAddress = document.getElementById('setShopAddress').value;
  state.settings.exchangeRate = Number(document.getElementById('setRate').value || 4100);
  state.settings.loginPin = document.getElementById('setLoginPin').value.trim();
  state.settings.adminPin = document.getElementById('setAdminPin').value.trim();
  state.settings.apiUrl = FIXED_API_URL;
  state.settings.apiKey = '';
  state.settings.tgToken = FIXED_TG_TOKEN;
  state.settings.tgChatId = FIXED_TG_CHAT_ID;
  if (document.getElementById('setTgReportTime')) state.settings.tgReportTime = document.getElementById('setTgReportTime').value.trim() || FIXED_TG_TIME;
  saveState();
  alert('✅ បានរក្សាទុកការកំណត់រួចរាល់!');
}

function exportOrdersCSV() {
  const rows = [['Order Code','Date','Subtotal','Discount','Total USD','Total KHR','Payment','Type']];
  state.orders.forEach(o => rows.push([o.order_code, o.created_at, o.subtotal, o.discount, o.total_usd, o.total_khr, o.payment_method, o.order_type]));
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(['\uFEFF' + rows.map(r => r.map(x => '"' + String(x).replace(/"/g,'""') + '"').join(',')).join('\n')], { type: 'text/csv;charset=utf-8;' }));
  a.download = 'sak_coffee_sales.csv';
  a.click();
}

function deleteOrder(id) { if (!verifyAdminPin('លុបវិក្កយបត្រ')) return; state.orders = state.orders.filter(o => String(o.id) !== String(id)); saveState(); renderOrders(); renderReports(); }
function resetSalesHistory() { if (!verifyAdminPin('Reset ប្រវត្តិលក់')) return; state.orders = []; saveState(); renderOrders(); renderReports(); }
function backupJSON() { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' })); a.download = 'sak_coffee_backup.json'; a.click(); }
function restoreJSON(e) { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = ev => { state = JSON.parse(ev.target.result); saveState(); location.reload(); }; r.readAsText(f); }
function holdCurrentOrder() { if (!cart.length) return; state.heldOrders.push({ id: Date.now(), label: 'ភ្ញៀវ #' + (state.heldOrders.length + 1), items: sanitizeItemsForPayload(cart) }); saveState(); clearCart(); }
function resumeHeldOrder(id) { const idx = state.heldOrders.findIndex(h => String(h.id) === String(id)); if (idx === -1) return; cart = state.heldOrders.splice(idx, 1)[0].items || []; saveState(); renderCart(); renderProducts(); }
function renderHeldOrders() { const bar = document.getElementById('heldOrdersBar'); if (!bar) return; bar.style.display = state.heldOrders.length ? 'flex' : 'none'; bar.innerHTML = state.heldOrders.map(h => '<button class="chip" onclick="resumeHeldOrder(\'' + h.id + '\')">⏸️ ' + h.label + '</button>').join(''); }
function showLoginModal() { const lpin = String((state.settings && state.settings.loginPin) || '').trim(); if (!lpin || sessionLoggedIn) { sessionLoggedIn = true; return; } const p = prompt('🔐 សូមបញ្ចូល Login PIN៖'); if (p === lpin) sessionLoggedIn = true; else location.reload(); }
function lockPosSession() { sessionLoggedIn = false; adminUnlocked = false; showLoginModal(); }

window.addToCart = addToCart;
window.completeOrder = completeOrder;
window.renderOrders = renderOrders;
window.pullOrdersFromBackend = pullOrdersFromBackend;

injectResponsiveAndSelectStyles();
showLoginModal();
renderCategories();
renderProducts();
renderDiscountOptions();
renderCart();
initReportFilters();
updateSyncIndicator();
renderHeldOrders();
ensureTelegramSettingsUI();
hideSensitiveConnectionFields();
bindSalesSyncButton();
setInterval(bindSalesSyncButton, 1000);
setInterval(hideSensitiveConnectionFields, 1000);
setInterval(checkAutoTelegramSchedule, 30000);