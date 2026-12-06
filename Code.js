/**
 * SAK COFFEE - AI SMART CAFÉ MANAGEMENT SYSTEM
 * Single-file Backend API (KHR Default | Exchange Rate: 4,000 KHR/USD)
 * Compatible with `sak_coffee_database-v2`
 */

const SAK_CONFIG = {
  TIMEZONE: 'Asia/Phnom_Penh',
  CURRENCY: 'KHR',
  RATE: 4000,
  SESSION_TTL_HOURS: 12,
  DEFAULT_TG_CHAT_ID: '5756631103'
};

const SAK_SCHEMA = {
  categories: ['id', 'name_km', 'name_en', 'sort_order', 'active'],
  products: [
    'id', 'category_id', 'name_km', 'name_en', 'price_khr', 'cost_khr',
    'image_url', 'is_available', 'is_featured', 'custom_options_enabled', 'updated_at'
  ],
  discounts: ['id', 'name', 'type', 'value', 'active'],
  orders: [
    'id', 'order_code', 'customer_name', 'table_no', 'order_type',
    'subtotal_khr', 'discount_name', 'discount_khr', 'total_khr',
    'payment_method', 'payment_status', 'status', 'source', 'cashier_email', 'items_summary', 'created_at'
  ],
  order_items: [
    'id', 'order_id', 'order_code', 'product_id', 'name_km', 'name_en',
    'qty', 'unit_price_khr', 'line_total_khr', 'note'
  ],
  settings: ['key', 'value'],
  users: ['id', 'email', 'name', 'role', 'pin_hash', 'active', 'created_at'],
  ingredients: ['id', 'name', 'unit', 'stock_qty', 'min_stock_qty', 'unit_cost_khr', 'updated_at'],
  expenses: ['id', 'category', 'description', 'amount_khr', 'payment_method', 'created_by', 'created_at'],
  audit_logs: ['id', 'actor', 'role', 'action', 'target', 'details', 'created_at'],
  ai_conversations: ['id', 'user_email', 'role', 'message', 'tools_used', 'created_at']
};

/**
 * Run once from Apps Script Editor as Owner to safely create missing tabs/headers.
 * Does NOT overwrite or delete existing data.
 */
function setupSakCoffeeBackend() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) throw new Error('Open Apps Script from sak_coffee_database-v2.');
  PropertiesService.getScriptProperties().setProperty('SPREADSHEET_ID', ss.getId());

  Object.keys(SAK_SCHEMA).forEach(tabName => {
    let sh = ss.getSheetByName(tabName);
    if (!sh) {
      sh = ss.insertSheet(tabName);
      sh.appendRow(SAK_SCHEMA[tabName]);
    } else if (sh.getLastRow() === 0) {
      sh.appendRow(SAK_SCHEMA[tabName]);
    } else {
      const headers = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map(String);
      SAK_SCHEMA[tabName].forEach(col => {
        if (!headers.includes(col)) sh.getRange(1, sh.getLastColumn() + 1).setValue(col);
      });
    }
  });

  const usersSh = ss.getSheetByName('users');
  if (usersSh.getLastRow() === 1) {
    const email = Session.getEffectiveUser().getEmail() || 'owner@sakcoffee.local';
    usersSh.appendRow(['USR-1', email, 'Owner', 'OWNER', hashPin_('1234'), true, new Date().toISOString()]);
  }

  return 'SAK Coffee Backend initialized safely.';
}

function db_() {
  const id = PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID');
  return id ? SpreadsheetApp.openById(id) : SpreadsheetApp.getActiveSpreadsheet();
}

function getRows_(tabName) {
  const sh = db_().getSheetByName(tabName);
  if (!sh || sh.getLastRow() < 2) return [];
  const vals = sh.getDataRange().getValues();
  const headers = vals[0].map(h => String(h).trim());
  return vals.slice(1).map((row, idx) => {
    const obj = { _rowIndex: idx + 2 };
    headers.forEach((h, i) => {
      obj[h] = row[i] instanceof Date ? row[i].toISOString() : row[i];
    });
    return obj;
  });
}

function appendRowObj_(tabName, obj) {
  const sh = db_().getSheetByName(tabName);
  if (!sh) return;
  const headers = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map(h => String(h).trim());
  sh.appendRow(headers.map(h => (obj[h] !== undefined && obj[h] !== null) ? obj[h] : ''));
}

function cleanText_(val) {
  const s = String(val ?? '');
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function hashPin_(pin) {
  const salt = PropertiesService.getScriptProperties().getProperty('AUTH_SALT') || 'SAK_COFFEE_SALT_2026';
  const digest = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, salt + ':' + String(pin).trim());
  return digest.map(b => ('0' + (b & 0xFF).toString(16)).slice(-2)).join('');
}

function toKhr_(orderOrExpense) {
  if (orderOrExpense.total_khr !== undefined && orderOrExpense.total_khr !== '' && Number(orderOrExpense.total_khr) > 0) {
    return Math.round(Number(orderOrExpense.total_khr));
  }
  if (orderOrExpense.amount_khr !== undefined && orderOrExpense.amount_khr !== '' && Number(orderOrExpense.amount_khr) > 0) {
    return Math.round(Number(orderOrExpense.amount_khr));
  }
  const usd = Number(orderOrExpense.total_usd ?? orderOrExpense.amount_usd ?? orderOrExpense.Amount ?? 0);
  return Math.round(usd * SAK_CONFIG.RATE);
}

function logAudit_(actor, role, action, target, details) {
  try {
    appendRowObj_('audit_logs', {
      id: 'AUD-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
      actor: actor || 'customer',
      role: role || 'CUSTOMER',
      action: cleanText_(action),
      target: cleanText_(target),
      details: cleanText_(typeof details === 'string' ? details : JSON.stringify(details)).slice(0, 1000),
      created_at: new Date().toISOString()
    });
  } catch (e) {}
}

function authSession_(token) {
  if (!token) throw new Error('UNAUTHORIZED: Missing token');
  const raw = CacheService.getScriptCache().get('SAK_SESS_' + token);
  if (!raw) throw new Error('UNAUTHORIZED: Session expired');
  return JSON.parse(raw);
}

function requireRole_(session, allowed) {
  if (!session || !allowed.includes(session.role)) {
    throw new Error('FORBIDDEN: Role ' + (session ? session.role : 'NONE') + ' not permitted');
  }
}

function doLogin_(emailOrName, pin) {
  const users = getRows_('users').filter(u => u.active === true || String(u.active).toUpperCase() === 'TRUE');
  const hashed = hashPin_(pin);
  const q = String(emailOrName || '').trim().toLowerCase();
  const found = users.find(u =>
    (String(u.email).toLowerCase() === q || String(u.name).toLowerCase() === q || q === '') &&
    String(u.pin_hash) === hashed
  );
  if (!found) throw new Error('Invalid PIN or account');

  const token = Utilities.getUuid();
  const session = {
    userId: found.id,
    email: found.email,
    name: found.name,
    role: String(found.role).toUpperCase()
  };
  CacheService.getScriptCache().put('SAK_SESS_' + token, JSON.stringify(session), SAK_CONFIG.SESSION_TTL_HOURS * 3600);
  logAudit_(found.email, session.role, 'LOGIN', 'SESSION', 'Login success');
  return { token, user: session };
}

function doGet(e) { return handleApi_(e, 'GET'); }
function doPost(e) { return handleApi_(e, 'POST'); }

function handleApi_(e, method) {
  try {
    const params = (e && e.parameter) || {};
    let body = {};
    if (method === 'POST' && e && e.postData && e.postData.contents) {
      body = JSON.parse(e.postData.contents);
    }
    const action = body.action || params.action || 'public_menu';
    const token = body.token || params.token || '';

    if (action === 'ping') {
      return jsonOut_({ ok: true, currency: SAK_CONFIG.CURRENCY, rate: SAK_CONFIG.RATE, time: new Date().toISOString() });
    }
    if (action === 'public_menu') {
      return jsonOut_({ ok: true, data: getPublicCatalog_() });
    }
    if (action === 'submit_customer_order') {
      return jsonOut_({ ok: true, order: saveOrder_(body.order || body, null, 'CUSTOMER_MENU') });
    }
    if (action === 'login') {
      return jsonOut_({ ok: true, ...doLogin_(body.email || params.email || '', body.pin || params.pin || '') });
    }

    const session = authSession_(token);

    switch (action) {
      case 'bootstrap':
        return jsonOut_({ ok: true, data: getBootstrap_(session) });

      case 'create_order':
      case 'create_pos_order':
        requireRole_(session, ['OWNER', 'CASHIER']);
        return jsonOut_({ ok: true, order: saveOrder_(body.order || body, session, 'CASHIER_POS') });

      case 'update_order_status':
        requireRole_(session, ['OWNER', 'CASHIER', 'BARISTA']);
        return jsonOut_({ ok: true, result: changeOrderStatus_(body.order_code, body.status, body.payment_status, session) });

      case 'save_product':
        requireRole_(session, ['OWNER']);
        return jsonOut_({ ok: true, product: upsertProduct_(body.product || body, session) });

      case 'delete_product':
        requireRole_(session, ['OWNER']);
        return jsonOut_({ ok: true, result: removeProduct_(body.id, session) });

      case 'record_expense':
        requireRole_(session, ['OWNER']);
        return jsonOut_({ ok: true, expense: addExpense_(body, session) });

      case 'adjust_stock':
        requireRole_(session, ['OWNER']);
        return jsonOut_({ ok: true, result: adjustStock_(body.ingredient_id, Number(body.delta_qty), body.reason || 'Adjustment', session) });

      case 'ai_chat':
      case 'ai_menu_insights':
        requireRole_(session, ['OWNER']);
        return jsonOut_({ ok: true, reply: askSakAi_(body.message || body.question || '', session) });

      case 'send_telegram_report':
        requireRole_(session, ['OWNER']);
        return jsonOut_({ ok: true, sent: sendTelegramSummary_() });

      default:
        throw new Error('Unknown action: ' + action);
    }
  } catch (err) {
    return jsonOut_({ ok: false, error: err.message || String(err) });
  }
}

function jsonOut_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(ContentService.MimeType.JSON);
}

function isSellable_(prod) {
  const price = Number(prod.price_khr);
  const avail = prod.is_available === true || String(prod.is_available).toUpperCase() === 'TRUE';
  return avail && Number.isFinite(price) && price > 0;
}

function getPopularIds_() {
  const items = getRows_('order_items');
  const map = {};
  items.forEach(it => {
    const k = String(it.product_id || '');
    if (k) map[k] = (map[k] || 0) + Number(it.qty || 1);
  });
  return Object.entries(map).sort((a, b) => b[1] - a[1]).slice(0, 6).map(x => x[0]);
}

function getPublicCatalog_() {
  const categories = getRows_('categories').filter(c => c.active !== false && String(c.active).toUpperCase() !== 'FALSE');
  const products = getRows_('products').map(p => ({
    ...p,
    price_khr: isSellable_(p) ? Math.round(Number(p.price_khr)) : null,
    is_available: isSellable_(p),
    is_featured: p.is_featured === true || String(p.is_featured).toUpperCase() === 'TRUE',
    custom_options_enabled: p.custom_options_enabled === true || String(p.custom_options_enabled).toUpperCase() === 'TRUE'
  }));
  return {
    currency: SAK_CONFIG.CURRENCY,
    rate: SAK_CONFIG.RATE,
    categories,
    products,
    popularIds: getPopularIds_()
  };
}

function getBootstrap_(session) {
  const pub = getPublicCatalog_();
  const orders = getRows_('orders');
  const orderItems = getRows_('order_items');
  const itemMap = {};
  orderItems.forEach(it => {
    const code = String(it.order_code || it.order_id);
    if (!itemMap[code]) itemMap[code] = [];
    itemMap[code].push(it);
  });

  const hydrated = orders.map(o => {
    const items = itemMap[String(o.order_code)] || [];
    const totalKhr = toKhr_(o);
    return {
      ...o,
      total_khr: totalKhr,
      status: o.status || 'COMPLETED',
      items,
      items_summary: o.items_summary || items.map(i => `${i.name_km || i.name || i.name_en} x${i.qty}`).join(', ')
    };
  }).slice(-250).reverse();

  const res = {
    role: session.role,
    ...pub,
    allProducts: session.role === 'OWNER' ? getRows_('products') : pub.products,
    discounts: getRows_('discounts'),
    orders: hydrated
  };

  if (session.role === 'OWNER') {
    res.ingredients = getRows_('ingredients');
    res.expenses = getRows_('expenses').slice(-100).reverse();
    res.auditLogs = getRows_('audit_logs').slice(-50).reverse();
  }
  return res;
}

function saveOrder_(payload, session, source) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const orderCode = String(payload.order_code || ('SC-' + Date.now())).trim();
    const existing = getRows_('orders').find(o => String(o.order_code) === orderCode);
    if (existing) return { ...existing, duplicateIgnored: true };

    const rawItems = Array.isArray(payload.items) ? payload.items : [];
    if (!rawItems.length) throw new Error('Order items required');

    const catalog = getRows_('products');
    let subtotalKhr = 0;
    const lines = [];

    rawItems.forEach(line => {
      const qty = Number(line.qty);
      if (!Number.isInteger(qty) || qty < 1 || qty > 100) throw new Error('Invalid quantity');

      const prod = catalog.find(p => String(p.id) === String(line.product_id));
      let nameKm = cleanText_(line.name_km || line.name || (prod && prod.name_km) || 'មុខទំនិញ');
      let nameEn = cleanText_(line.name_en || line.name || (prod && prod.name_en) || nameKm);
      let unitPriceKhr = 0;

      if (prod && isSellable_(prod)) {
        unitPriceKhr = Math.round(Number(prod.price_khr));
        nameKm = prod.name_km;
        nameEn = prod.name_en;
      } else if (session && ['OWNER', 'CASHIER'].includes(session.role) && Number(line.unit_price_khr) > 0) {
        unitPriceKhr = Math.round(Number(line.unit_price_khr));
      } else {
        throw new Error('Product unavailable or missing price: ' + nameEn);
      }

      const lineTotal = unitPriceKhr * qty;
      subtotalKhr += lineTotal;
      lines.push({
        product_id: cleanText_(line.product_id || ''),
        name_km: nameKm,
        name_en: nameEn,
        qty,
        unit_price_khr: unitPriceKhr,
        line_total_khr: lineTotal,
        note: cleanText_(String(line.note || '').slice(0, 150))
      });
    });

    let discountKhr = 0;
    let discountName = '';
    if (session && ['OWNER', 'CASHIER'].includes(session.role) && Number(payload.discount_khr) > 0) {
      discountKhr = Math.min(subtotalKhr, Math.round(Number(payload.discount_khr)));
      discountName = cleanText_(payload.discount_name || 'Discount');
    }

    const totalKhr = Math.max(0, subtotalKhr - discountKhr);
    const orderId = String(payload.id || ('ORD-' + Date.now()));
    const createdAt = payload.created_at || new Date().toISOString();
    const summary = lines.map(l => `${l.name_km} x${l.qty}`).join(', ');
    const initialStatus = source === 'CASHIER_POS' ? 'CONFIRMED' : 'PENDING';
    const paymentStatus = source === 'CASHIER_POS' ? 'PAID' : 'UNPAID';

    appendRowObj_('orders', {
      id: orderId,
      order_code: cleanText_(orderCode),
      customer_name: cleanText_(String(payload.customer_name || '').slice(0, 60)),
      table_no: cleanText_(String(payload.table_no || '').slice(0, 20)),
      order_type: cleanText_(payload.order_type || 'Takeaway'),
      subtotal_khr: subtotalKhr,
      discount_name: discountName,
      discount_khr: discountKhr,
      total_khr: totalKhr,
      payment_method: cleanText_(payload.payment_method || 'Cash'),
      payment_status: paymentStatus,
      status: initialStatus,
      source,
      cashier_email: session ? session.email : '',
      items_summary: cleanText_(summary),
      created_at: createdAt
    });

    lines.forEach((l, idx) => {
      appendRowObj_('order_items', {
        id: `${orderId}-${idx + 1}`,
        order_id: orderId,
        order_code: cleanText_(orderCode),
        ...l
      });
    });

    logAudit_(session ? session.email : 'customer', session ? session.role : 'CUSTOMER', 'CREATE_ORDER', orderCode, { total_khr: totalKhr });
    return {
      id: orderId,
      order_code: orderCode,
      subtotal_khr: subtotalKhr,
      discount_khr: discountKhr,
      total_khr: totalKhr,
      status: initialStatus,
      payment_status: paymentStatus,
      items: lines,
      items_summary: summary,
      created_at: createdAt,
      synced: true
    };
  } finally {
    lock.releaseLock();
  }
}

function changeOrderStatus_(orderCode, newStatus, paymentStatus, session) {
  const valid = ['PENDING', 'CONFIRMED', 'PREPARING', 'READY', 'COMPLETED', 'CANCELLED'];
  const st = String(newStatus || '').toUpperCase();
  if (st && !valid.includes(st)) throw new Error('Invalid status');
  if (st === 'CANCELLED' && !['OWNER', 'CASHIER'].includes(session.role)) {
    throw new Error('Cancel requires OWNER or CASHIER');
  }

  const sh = db_().getSheetByName('orders');
  const orders = getRows_('orders');
  const target = orders.find(o => String(o.order_code) === String(orderCode));
  if (!target) throw new Error('Order not found');

  const headers = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map(h => String(h).trim());
  if (st) sh.getRange(target._rowIndex, headers.indexOf('status') + 1).setValue(st);
  if (paymentStatus && ['PAID', 'UNPAID'].includes(String(paymentStatus).toUpperCase())) {
    sh.getRange(target._rowIndex, headers.indexOf('payment_status') + 1).setValue(String(paymentStatus).toUpperCase());
  }

  logAudit_(session.email, session.role, 'UPDATE_ORDER', orderCode, { status: st, payment_status: paymentStatus });
  return { order_code: orderCode, status: st || target.status };
}

function upsertProduct_(prod, session) {
  const sh = db_().getSheetByName('products');
  const headers = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map(h => String(h).trim());
  const existing = getRows_('products');

  const nameKm = cleanText_(String(prod.name_km || prod.name || '').trim());
  const nameEn = cleanText_(String(prod.name_en || prod.name || '').trim());
  if (!nameKm && !nameEn) throw new Error('Product name required');

  const rawPrice = prod.price_khr === '' || prod.price_khr === null || prod.price_khr === undefined ? '' : Math.round(Number(prod.price_khr));
  const validPrice = rawPrice !== '' && Number.isFinite(rawPrice) && rawPrice > 0;
  const isAvail = validPrice && (prod.is_available === true || String(prod.is_available).toUpperCase() === 'TRUE');

  const found = existing.find(p => String(p.id) === String(prod.id));
  const record = {
    id: found ? found.id : (prod.id || ('PROD-' + Date.now())),
    category_id: cleanText_(prod.category_id || 'CAT-SNACKS'),
    name_km: nameKm || nameEn,
    name_en: nameEn || nameKm,
    price_khr: validPrice ? rawPrice : '',
    cost_khr: prod.cost_khr ? Math.round(Number(prod.cost_khr)) : '',
    image_url: cleanText_(String(prod.image_url || '').trim()),
    is_available: isAvail,
    is_featured: prod.is_featured === true || String(prod.is_featured).toUpperCase() === 'TRUE',
    custom_options_enabled: prod.custom_options_enabled === true || String(prod.custom_options_enabled).toUpperCase() === 'TRUE',
    updated_at: new Date().toISOString()
  };

  if (found) {
    headers.forEach((h, i) => {
      if (record[h] !== undefined) sh.getRange(found._rowIndex, i + 1).setValue(record[h]);
    });
    logAudit_(session.email, session.role, 'UPDATE_PRODUCT', record.id, record.name_en);
  } else {
    appendRowObj_('products', record);
    logAudit_(session.email, session.role, 'CREATE_PRODUCT', record.id, record.name_en);
  }
  return record;
}

function removeProduct_(id, session) {
  const sh = db_().getSheetByName('products');
  const existing = getRows_('products');
  const target = existing.find(p => String(p.id) === String(id));
  if (!target) throw new Error('Product not found');
  sh.deleteRow(target._rowIndex);
  logAudit_(session.email, session.role, 'DELETE_PRODUCT', id, target.name_en);
  return { deletedId: id };
}

function addExpense_(data, session) {
  const rawAmt = Number(data.amount_khr ?? data.amount_usd ?? 0);
  const amtKhr = rawAmt > 0 && rawAmt < 500 ? Math.round(rawAmt * SAK_CONFIG.RATE) : Math.round(rawAmt);
  if (amtKhr <= 0) throw new Error('Invalid expense amount');

  const exp = {
    id: 'EXP-' + Date.now(),
    category: cleanText_(data.category || 'Operating'),
    description: cleanText_(data.description || ''),
    amount_khr: amtKhr,
    payment_method: cleanText_(data.payment_method || 'Cash'),
    created_by: session.email,
    created_at: new Date().toISOString()
  };
  appendRowObj_('expenses', exp);
  logAudit_(session.email, session.role, 'RECORD_EXPENSE', exp.id, exp);
  return exp;
}

function adjustStock_(ingredientId, deltaQty, reason, session) {
  const sh = db_().getSheetByName('ingredients');
  if (!sh) throw new Error('Missing ingredients tab');
  const list = getRows_('ingredients');
  const item = list.find(i => String(i.id) === String(ingredientId));
  if (!item) throw new Error('Ingredient not found');

  const nextQty = Math.max(0, Number((Number(item.stock_qty || 0) + Number(deltaQty)).toFixed(3)));
  const headers = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map(h => String(h).trim());
  sh.getRange(item._rowIndex, headers.indexOf('stock_qty') + 1).setValue(nextQty);
  sh.getRange(item._rowIndex, headers.indexOf('updated_at') + 1).setValue(new Date().toISOString());

  logAudit_(session.email, session.role, 'ADJUST_STOCK', ingredientId, { delta: deltaQty, next: nextQty, reason });
  return { id: ingredientId, stock_qty: nextQty };
}

/**
 * SAK AI Assistant: Answers Today, Yesterday, Days Ago, Current/Last Month,
 * Best Sellers, Low Stock, and Sales Estimates in KHR.
 */
function askSakAi_(question, session) {
  const props = PropertiesService.getScriptProperties();
  const apiKey = props.getProperty('GEMINI_API_KEY');
  const model = props.getProperty('GEMINI_MODEL') || 'gemini-2.5-flash';
  if (!apiKey) throw new Error('សូមកំណត់ GEMINI_API_KEY ក្នុង Script Properties');

  const tools = [{
    functionDeclarations: [
      {
        name: 'query_period_khr',
        description: 'Get orders count, revenue_khr, expenses_khr, and net_profit_khr for period: today, yesterday, days_ago (pass days_back), current_month, or last_month.',
        parameters: {
          type: 'OBJECT',
          properties: {
            period: { type: 'STRING' },
            days_back: { type: 'NUMBER' }
          }
        }
      },
      { name: 'get_top_selling_khr', description: 'Get top-selling products and custom items in KHR.' },
      { name: 'get_low_stock_khr', description: 'Get ingredients at or below minimum stock.' },
      { name: 'estimate_upcoming_sales_khr', description: 'Estimate next 1 day and next 7 days sales in KHR based on historical daily average (clearly marked as estimate).' }
    ]
  }];

  const url = 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent';
  const contents = [{
    role: 'user',
    parts: [{
      text: 'អ្នកគឺជាជំនួយការ AI គ្រប់គ្រងហាងរបស់ «ស័ក្តិ កាហ្វេ (Sak Coffee)»។ ត្រូវហៅ Tools ដើម្បីអានតួលេខពិតមុនឆ្លើយ ហើយឆ្លើយជា «លុយរៀល (៛)» សុទ្ធ។ ហាមប្រឌិតតួលេខ។ បើជាការប៉ាន់ស្មាន ត្រូវសរសេរបញ្ជាក់ច្បាស់ថាជា «ការប៉ាន់ស្មាន»។ ឆ្លើយជាភាសាខ្មែរច្បាស់លាស់ និងងាយអាន។\n\nសំណួរ៖ ' + String(question || '').slice(0, 1200)
    }]
  }];

  let res = UrlFetchApp.fetch(url, {
    method: 'post',
    contentType: 'application/json',
    headers: { 'x-goog-api-key': apiKey },
    payload: JSON.stringify({ contents, tools }),
    muteHttpExceptions: true
  });

  let data = JSON.parse(res.getContentText());
  const cand = data.candidates && data.candidates[0];
  const fnPart = cand && cand.content && cand.content.parts && cand.content.parts.find(p => p.functionCall);
  const toolsUsed = [];

  if (fnPart) {
    const fnName = fnPart.functionCall.name;
    const fnArgs = fnPart.functionCall.args || {};
    toolsUsed.push(fnName);
    const toolResult = execAiTool_(fnName, fnArgs);

    contents.push(cand.content);
    contents.push({
      role: 'user',
      parts: [{ functionResponse: { name: fnName, response: { result: toolResult } } }]
    });

    res = UrlFetchApp.fetch(url, {
      method: 'post',
      contentType: 'application/json',
      headers: { 'x-goog-api-key': apiKey },
      payload: JSON.stringify({ contents }),
      muteHttpExceptions: true
    });
    data = JSON.parse(res.getContentText());
  }

  const reply = (data.candidates?.[0]?.content?.parts || []).map(p => p.text || '').join('\n').trim() || 'មិនមានចម្លើយទេ។';
  appendRowObj_('ai_conversations', {
    id: 'AI-' + Date.now(),
    user_email: session.email,
    role: session.role,
    message: cleanText_(question),
    tools_used: toolsUsed.join(','),
    created_at: new Date().toISOString()
  });
  return reply;
}

function execAiTool_(fnName, args) {
  args = args || {};
  const tz = SAK_CONFIG.TIMEZONE;
  const dayMs = 86400000;
  const now = new Date();
  const orders = getRows_('orders').filter(o => String(o.status || '').toUpperCase() !== 'CANCELLED');
  const orderItems = getRows_('order_items');
  const expenses = getRows_('expenses');
  const ingredients = getRows_('ingredients');

  if (fnName === 'query_period_khr') {
    const mode = String(args.period || 'today').toLowerCase();
    let exactDate = '';
    let monthPrefix = '';

    if (mode === 'today') {
      exactDate = now.toLocaleDateString('en-CA', { timeZone: tz });
    } else if (mode === 'yesterday') {
      exactDate = new Date(now.getTime() - dayMs).toLocaleDateString('en-CA', { timeZone: tz });
    } else if (mode === 'days_ago') {
      const back = Math.max(1, Math.min(365, Number(args.days_back || 2)));
      exactDate = new Date(now.getTime() - back * dayMs).toLocaleDateString('en-CA', { timeZone: tz });
    } else if (mode === 'last_month') {
      const prev = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      monthPrefix = `${prev.getFullYear()}-${String(prev.getMonth() + 1).padStart(2, '0')}`;
    } else {
      monthPrefix = now.toLocaleDateString('en-CA', { timeZone: tz }).slice(0, 7);
    }

    const matchIso = iso => {
      if (!iso) return false;
      const ds = new Date(iso).toLocaleDateString('en-CA', { timeZone: tz });
      return exactDate ? ds === exactDate : ds.startsWith(monthPrefix);
    };

    const ord = orders.filter(o => matchIso(o.created_at));
    const exp = expenses.filter(e => matchIso(e.created_at || e.Date));
    const revKhr = ord.reduce((s, o) => s + toKhr_(o), 0);
    const expKhr = exp.reduce((s, e) => s + toKhr_(e), 0);

    return {
      period: mode,
      label: exactDate || monthPrefix,
      orders_count: ord.length,
      revenue_khr: revKhr,
      expenses_khr: expKhr,
      net_profit_khr: revKhr - expKhr
    };
  }

  if (fnName === 'get_top_selling_khr') {
    const map = {};
    orderItems.forEach(it => {
      const name = String(it.name_km || it.name || it.name_en || 'មុខទំនិញ').trim();
      const qty = Number(it.qty || 1);
      const rev = it.line_total_khr ? Number(it.line_total_khr) : Math.round(Number(it.unit_price_khr || 0) * qty);
      if (!map[name]) map[name] = { name, qty: 0, revenue_khr: 0 };
      map[name].qty += qty;
      map[name].revenue_khr += rev;
    });
    return Object.values(map).sort((a, b) => b.qty - a.qty).slice(0, 10);
  }

  if (fnName === 'get_low_stock_khr') {
    return ingredients
      .filter(i => Number(i.stock_qty || 0) <= Number(i.min_stock_qty || 0))
      .map(i => ({
        name: i.name,
        stock_qty: Number(i.stock_qty || 0),
        unit: i.unit,
        min_stock_qty: Number(i.min_stock_qty || 0),
        suggested_restock: Math.max(1, Number(i.min_stock_qty || 0) * 2 - Number(i.stock_qty || 0))
      }));
  }

  if (fnName === 'estimate_upcoming_sales_khr') {
    const activeDays = new Set(orders.filter(o => o.created_at).map(o => new Date(o.created_at).toLocaleDateString('en-CA', { timeZone: tz })));
    const totalRev = orders.reduce((s, o) => s + toKhr_(o), 0);
    const days = Math.max(1, activeDays.size);
    const avgDaily = Math.round(totalRev / days);
    return {
      disclaimer: 'ការប៉ាន់ស្មានផ្អែកលើមធ្យមភាគនៃទិន្នន័យលក់ជាក់ស្តែង',
      days_sampled: days,
      avg_daily_khr: avgDaily,
      estimated_next_1_day_khr: avgDaily,
      estimated_next_7_days_khr: avgDaily * 7
    };
  }

  return {};
}

function sendTelegramSummary_() {
  const props = PropertiesService.getScriptProperties();
  const token = props.getProperty('TG_BOT_TOKEN');
  const chatId = props.getProperty('TG_CHAT_ID') || SAK_CONFIG.DEFAULT_TG_CHAT_ID;
  if (!token) throw new Error('សូមកំណត់ TG_BOT_TOKEN ក្នុង Script Properties');

  const today = execAiTool_('query_period_khr', { period: 'today' });
  const top = execAiTool_('get_top_selling_khr').slice(0, 5);
  const low = execAiTool_('get_low_stock_khr');

  const topLines = top.length
    ? top.map((t, i) => `${i + 1}. ${t.name}: ${t.qty} (${t.revenue_khr.toLocaleString()} ៛)`).join('\n')
    : '• មិនទាន់មានទិន្នន័យលក់';

  const lowLines = low.length
    ? '\n\n⚠️ ស្តុកជិតអស់៖\n' + low.map(l => `• ${l.name}: សល់ ${l.stock_qty} ${l.unit} (គួរបន្ថែម ${l.suggested_restock})`).join('\n')
    : '\n\n✅ ស្តុកស្ថិតក្នុងកម្រិតធម្មតា';

  const msg =
    `🤖☕ ស័ក្តិ កាហ្វេ (Sak Coffee) — របាយការណ៍ប្រចាំថ្ងៃ\n` +
    `📅 ${today.label}\n` +
    `🧾 វិក្កយបត្រ៖ ${today.orders_count}\n` +
    `💵 ចំណូល៖ ${today.revenue_khr.toLocaleString()} ៛\n` +
    `💸 ចំណាយ៖ ${today.expenses_khr.toLocaleString()} ៛\n` +
    `📈 ចំណូលសុទ្ធ៖ ${today.net_profit_khr.toLocaleString()} ៛\n\n` +
    `🏆 មុខលក់ដាច់បំផុត៖\n${topLines}${lowLines}`;

  UrlFetchApp.fetch('https://api.telegram.org/bot' + encodeURIComponent(token) + '/sendMessage', {
    method: 'post',
    contentType: 'application/json',
    payload: JSON.stringify({ chat_id: chatId, text: msg }),
    muteHttpExceptions: true
  });
  return true;
}