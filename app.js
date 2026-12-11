<!doctype html>
<html lang="km">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>ស័ក្តិ កាហ្វេ (Sak Coffee) - Smart POS</title>
  <meta name="theme-color" content="#3b2618" />
  <link rel="manifest" href="./manifest.json" />
  <style>
    :root {
      --bg: #f6f1ea;
      --surface: #ffffff;
      --surface-2: #efe7dc;
      --ink: #24170e;
      --muted: #6f5b4c;
      --coffee: #3b2618;
      --coffee-2: #5c3b24;
      --gold: #c88a2b;
      --border: #dfd3c3;
      --ok: #1f7a4c;
      --warn: #b45309;
      --err: #b91c1c;
    }
    body.dark {
      --bg: #140e0a;
      --surface: #1f1610;
      --surface-2: #2a1e16;
      --ink: #f7efe6;
      --muted: #bca896;
      --coffee: #2c1c12;
      --coffee-2: #462c1c;
      --gold: #dfa03a;
      --border: #3a291e;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: system-ui, -apple-system, "Segoe UI", "Noto Sans Khmer", sans-serif;
      background: var(--bg);
      color: var(--ink);
    }
    button, input, select { font-family: inherit; }
    button { cursor: pointer; }

    header {
      background: var(--coffee);
      color: #fff;
      padding: 10px 16px;
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      align-items: center;
      justify-content: space-between;
      position: sticky;
      top: 0;
      z-index: 30;
    }
    .brand { display: flex; align-items: center; gap: 10px; }
    .brand-title { font-weight: 800; font-size: 17px; }
    .status-pill {
      display: inline-flex; align-items: center; gap: 6px;
      background: rgba(255,255,255,0.12);
      padding: 4px 10px; border-radius: 999px; font-size: 12px;
    }
    .dot { width: 8px; height: 8px; border-radius: 50%; background: #22c55e; }
    .dot.offline { background: #ef4444; }

    .nav-group { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
    .nav-group button {
      background: rgba(255,255,255,0.1);
      color: #fff; border: 1px solid rgba(255,255,255,0.18);
      padding: 6px 11px; border-radius: 8px; font-size: 13px; font-weight: 600;
    }
    .nav-group button.active-tab { background: var(--gold); color: #1b1209; border-color: var(--gold); }

    .top-actions { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
    .btn-ghost {
      background: rgba(255,255,255,0.12); color: #fff;
      border: 1px solid rgba(255,255,255,0.22);
      padding: 6px 10px; border-radius: 8px; font-size: 12px; font-weight: 600;
    }
    .btn-gold {
      background: var(--gold); color: #1b1209; border: none;
      padding: 6px 12px; border-radius: 8px; font-size: 12px; font-weight: 800;
    }

    main { max-width: 1440px; margin: 0 auto; padding: 14px; }
    .view { display: none; }
    .view.active { display: block; }

    .pos-layout { display: grid; grid-template-columns: 1.65fr 1fr; gap: 14px; align-items: start; }
    @media (max-width: 980px) { .pos-layout { grid-template-columns: 1fr; } }

    .card {
      background: var(--surface); border: 1px solid var(--border);
      border-radius: 14px; padding: 14px; margin-bottom: 14px;
    }
    .cat-bar { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; }
    .cat-bar button {
      background: var(--surface-2); color: var(--ink);
      border: 1px solid var(--border); padding: 6px 12px;
      border-radius: 999px; font-size: 12px; font-weight: 600;
    }
    .cat-bar button.active-tab { background: var(--coffee-2); color: #fff; border-color: var(--coffee-2); }

    .search-row { display: flex; gap: 8px; margin-bottom: 12px; flex-wrap: wrap; }
    input, select {
      background: var(--surface-2); color: var(--ink);
      border: 1px solid var(--border); border-radius: 8px;
      padding: 8px 10px; font-size: 13px;
    }
    input.grow { flex: 1; min-width: 180px; }

    .product-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(155px, 1fr)); gap: 10px; }
    .prod-card {
      background: var(--surface); border: 1px solid var(--border);
      border-radius: 12px; padding: 8px; text-align: left;
      transition: transform .12s ease, border-color .12s ease;
    }
    .prod-card:hover { transform: translateY(-2px); border-color: var(--gold); }
    .prod-img {
      width: 100%; height: 96px; object-fit: cover;
      border-radius: 8px; background: var(--surface-2); margin-bottom: 6px;
    }
    .prod-name { font-weight: 700; font-size: 13px; line-height: 1.3; margin-bottom: 4px; }
    .prod-price { color: var(--gold); font-weight: 800; font-size: 13px; }

    .cart-item {
      border-bottom: 1px dashed var(--border); padding: 8px 0;
      display: flex; flex-direction: column; gap: 6px;
    }
    .cart-top { display: flex; justify-content: space-between; gap: 8px; align-items: center; }
    .mod-row { display: flex; flex-wrap: wrap; gap: 5px; align-items: center; font-size: 11px; }
    .chip {
      padding: 4px 9px; border-radius: 6px; border: 1px solid var(--border);
      background: var(--surface-2); color: var(--ink); font-size: 11px; font-weight: 600;
    }
    .chip.on { background: var(--coffee-2); color: #fff; border-color: var(--coffee-2); }
    .chip.danger { color: var(--err); }

    .totals-box { background: var(--surface-2); border-radius: 10px; padding: 10px; margin-top: 10px; }
    .t-row { display: flex; justify-content: space-between; margin: 4px 0; font-size: 13px; }
    .t-row.grand { font-size: 17px; font-weight: 800; color: var(--gold); border-top: 1px solid var(--border); padding-top: 6px; }

    .pay-row { display: flex; gap: 8px; margin-top: 10px; flex-wrap: wrap; }
    .quick-cash { display: flex; gap: 6px; margin-top: 8px; flex-wrap: wrap; }
    .checkout-actions { display: flex; gap: 8px; margin-top: 10px; flex-wrap: wrap; }
    button.primary {
      background: var(--gold); color: #1b1209; border: none;
      padding: 10px 14px; border-radius: 10px; font-weight: 800; font-size: 13px; flex: 1;
    }
    button.secondary {
      background: var(--surface-2); color: var(--ink); border: 1px solid var(--border);
      padding: 10px 12px; border-radius: 10px; font-weight: 700; font-size: 13px;
    }

    .kpi-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 10px; margin-bottom: 14px; }
    .kpi { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 12px; }
    .kpi .label { font-size: 12px; color: var(--muted); }
    .kpi .val { font-size: 20px; font-weight: 800; margin-top: 4px; }
    .kpi .sub { font-size: 11px; color: var(--muted); margin-top: 2px; }

    table { width: 100%; border-collapse: collapse; font-size: 13px; }
    th, td { padding: 8px 6px; border-bottom: 1px solid var(--border); text-align: left; }
    th { color: var(--muted); font-size: 12px; }

    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
    @media (max-width: 900px) { .grid-2 { grid-template-columns: 1fr; } }

    .banner-warn {
      background: rgba(180,83,9,0.12); border: 1px solid var(--warn);
      color: var(--warn); padding: 10px 12px; border-radius: 10px;
      margin-bottom: 12px; font-size: 13px; font-weight: 600;
    }
    .banner-ok {
      background: rgba(31,122,76,0.12); border: 1px solid var(--ok);
      color: var(--ok); padding: 10px 12px; border-radius: 10px;
      margin-bottom: 12px; font-size: 13px; font-weight: 600;
    }
    .ai-out {
      white-space: pre-wrap; background: var(--surface-2);
      border: 1px solid var(--border); border-radius: 10px;
      padding: 12px; font-size: 14px; line-height: 1.5; min-height: 120px; margin-top: 10px;
    }
    .row-flex { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }

    .modal-backdrop {
      position: fixed; inset: 0; background: rgba(0,0,0,0.55);
      display: none; align-items: center; justify-content: center; z-index: 60; padding: 14px;
    }
    .modal-backdrop.open { display: flex; }
    .modal-card {
      background: var(--surface); border: 1px solid var(--border);
      border-radius: 14px; max-width: 420px; width: 100%; padding: 16px;
    }
    .modal-card h3 { margin: 0 0 8px; }
    .modal-card .field { display: flex; flex-direction: column; gap: 5px; margin-bottom: 10px; }
    .modal-card label { font-size: 12px; color: var(--muted); font-weight: 600; }

    #printArea { display: none; }
    @media print {
      body > *:not(#printArea) { display: none !important; }
      #printArea { display: block !important; width: 280px; margin: 0 auto; font-size: 12px; }
    }
  </style>
</head>
<body>
  <header>
    <div class="brand">
      <div>
        <div class="brand-title" id="uiShopTitle">ស័ក្តិ កាហ្វេ (Sak Coffee)</div>
        <div class="status-pill">
          <span class="dot" id="netDot"></span>
          <span id="netStatusText">Online</span>
          <span id="queueBadge">• Queue: 0</span>
        </div>
      </div>
    </div>

    <div class="nav-group">
      <button id="tab-pos" class="active-tab" onclick="switchTab('pos', this)">POS</button>
      <button id="tab-sales" onclick="switchTab('sales', this)">ប្រវត្តិលក់</button>
      <button id="tab-menu" onclick="switchTab('menu', this)">Menu</button>
      <button id="tab-dashboard" onclick="switchTab('dashboard', this)">Owner & Finance</button>
      <button id="tab-inventory" onclick="switchTab('inventory', this)">Inventory & Recipes</button>
      <button id="tab-ai" onclick="switchTab('ai', this)">AI Agent</button>
      <button id="tab-settings" onclick="switchTab('settings', this)">Settings</button>
    </div>

    <div class="top-actions">
      <button class="btn-ghost" onclick="toggleLang()" id="btnLang">ខ្មែរ / EN</button>
      <button class="btn-ghost" onclick="toggleTheme()">🌓</button>
      <button class="btn-ghost" onclick="syncOfflineQueue(true)">Sync</button>
      <button class="btn-gold" onclick="openAuthModal()" id="btnAuth">ម្ចាស់ (OWNER)</button>
    </div>
  </header>

  <main>
    <section id="view-pos" class="view active">
      <div class="pos-layout">
        <div>
          <div class="card">
            <div class="cat-bar" id="catBar"></div>
            <div class="search-row">
              <input id="searchInput" class="grow" placeholder="ស្វែងរកមុខទំនិញ... / Search..." oninput="renderProducts()" />
              <button class="chip on" id="ot-Takeaway" onclick="state.orderType='Takeaway';saveLocal();renderProducts();">ខ្ចប់ / យកទៅផ្ទះ</button>
              <button class="chip" id="ot-Dine-in" onclick="state.orderType='Dine-in';saveLocal();renderProducts();">ពិសាក្នុងហាង</button>
            </div>
            <div class="product-grid" id="productGrid"></div>
          </div>

          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <strong id="uiTodayOrdersTitle">ប្រវត្តិលក់ថ្ងៃនេះ (៛)</strong>
              <button class="chip" onclick="exportOrdersCsv()">Export CSV</button>
            </div>
            <div style="overflow:auto;">
              <table>
                <thead>
                  <tr>
                    <th>Code</th><th>Time</th><th>Items</th><th>Total (៛)</th><th>Payment</th><th>Status</th><th>Sync</th>
                  </tr>
                </thead>
                <tbody id="ordersTbody"></tbody>
              </table>
            </div>
          </div>
        </div>

        <div class="card">
          <strong id="uiCartTitle">កន្ត្រកទំនិញ (៛)</strong>
          <div id="cartList" style="margin-top:8px;"></div>

          <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;">
            <select id="discountSelect" onchange="renderCart()" style="flex:1;"></select>
            <input id="customDiscInput" type="number" step="100" placeholder="បញ្ចុះ (៛)" style="width:120px;display:none;" oninput="renderCart()" />
          </div>

          <div class="totals-box">
            <div class="t-row"><span>សរុបរង</span><strong id="uiSub">0 ៛</strong></div>
            <div class="t-row"><span>បញ្ចុះតម្លៃ</span><strong id="uiDisc">-0 ៛</strong></div>
            <div class="t-row grand"><span>សរុបត្រូវបង់</span><strong id="uiTotal">0 ៛</strong></div>
          </div>

          <div class="pay-row">
            <select id="payMethod" style="flex:1;">
              <option value="Cash">សាច់ប្រាក់ (Cash)</option>
              <option value="KHQR">KHQR / ABA Pay</option>
              <option value="Card">កាត / ផ្ទេរប្រាក់</option>
            </select>
            <input id="cashReceived" type="number" step="100" placeholder="ប្រាក់ទទួល (៛)" style="width:145px;" oninput="renderChange()" />
          </div>

          <div class="quick-cash">
            <button class="chip" onclick="setQuickKhr(5000)">5,000៛</button>
            <button class="chip" onclick="setQuickKhr(10000)">10,000៛</button>
            <button class="chip" onclick="setQuickKhr(20000)">20,000៛</button>
            <button class="chip" onclick="setQuickKhr(50000)">50,000៛</button>
          </div>

          <div class="t-row" style="margin-top:8px;"><span>ប្រាក់អាប់៖</span><strong id="uiChange">0 ៛</strong></div>

          <div class="checkout-actions">
            <button class="primary" onclick="checkoutOrder(false)">គិតលុយ & រក្សាទុក</button>
            <button class="secondary" onclick="checkoutOrder(true)">Print</button>
            <button class="secondary" onclick="clearCart()">Clear</button>
          </div>
        </div>
      </div>
    </section>

    <section id="view-sales" class="view">
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
          <div>
            <strong style="font-size:16px;" id="salesHeadingTitle">ប្រវត្តិលក់ទាំងអស់ (All Sales History • ៛)</strong>
            <div id="salesSummaryBar" style="font-size:12px;color:var(--muted);margin-top:3px;">វិក្កយបត្រ៖ 0 | ចំណូលសរុប៖ 0 ៛</div>
          </div>
          <div class="row-flex">
            <input type="date" id="salesDateFilter" onchange="salesShowAll=false;renderSalesPage();" />
            <input id="salesSearchInput" placeholder="ស្វែងរកលេខវិក្កយបត្រ ឬមុខទំនិញ" oninput="renderSalesPage()" />
            <button type="button" class="chip" onclick="salesShowAll=false;setSalesTodayDefault();renderSalesPage();">ថ្ងៃនេះ (Today)</button>
            <button type="button" class="chip" onclick="salesShowAll=true;document.getElementById('salesDateFilter').value='';renderSalesPage();">ទាំងអស់ (All)</button>
            <button type="button" class="chip danger" onclick="clearTodaySalesSession()">Clear Today</button>
            <button type="button" class="chip" onclick="exportOrdersCsv()">Export CSV</button>
          </div>
        </div>
        <div style="overflow:auto;">
          <table>
            <thead>
              <tr>
                <th>Code</th>
                <th>កាលបរិច្ឆេទ / ម៉ោង</th>
                <th>ប្រភេទ</th>
                <th>មុខទំនិញ</th>
                <th>សរុប (៛)</th>
                <th>ការទូទាត់</th>
                <th>ស្ថានភាព</th>
                <th>Sync</th>
                <th>សកម្មភាព</th>
              </tr>
            </thead>
            <tbody id="salesPageTbody"></tbody>
          </table>
        </div>
      </div>
    </section>

    <section id="view-menu" class="view">
      <div class="grid-2">
        <div class="card">
          <strong>បន្ថែម / កែប្រែមុខទំនិញ (៛)</strong>
          <form id="menuForm" onsubmit="submitMenuForm(event)" style="margin-top:10px;display:flex;flex-direction:column;gap:8px;">
            <input type="hidden" id="menuEditId" />
            <input id="menuName" placeholder="ឈ្មោះមុខទំនិញ" required />
            <select id="menuCat"></select>
            <div class="row-flex">
              <input id="menuPrice" type="number" step="100" placeholder="តម្លៃលក់ (រៀល ៛)" required style="flex:1;" />
              <input id="menuCost" type="number" step="100" placeholder="ថ្លៃដើម (រៀល ៛)" required style="flex:1;" />
            </div>
            <select id="menuManual">
              <option value="">តម្លៃថេរតាមម៉ឺនុយ (Fixed Price)</option>
              <option value="price">បញ្ចូលតម្លៃដោយដៃ (Manual Price)</option>
              <option value="name_and_price">បញ្ចូលឈ្មោះ និងតម្លៃដោយដៃ (Custom Name & Price)</option>
            </select>
            <label class="row-flex"><input type="checkbox" id="menuSweetIce" checked /> មានជម្រើស ទំហំ / ផ្អែម / ទឹកកក</label>
            <label class="row-flex"><input type="checkbox" id="menuAvail" checked /> កំពុងលក់ (Available)</label>
            <div class="row-flex">
              <button type="submit" class="primary">រក្សាទុកមុខទំនិញ</button>
              <button type="button" class="secondary" onclick="resetMenuForm()">សម្អាត</button>
            </div>
          </form>
        </div>

        <div class="card">
          <strong>បញ្ជីមុខទំនិញទាំងអស់</strong>
          <div style="overflow:auto;max-height:520px;margin-top:8px;">
            <table>
              <thead>
                <tr><th>ID</th><th>ឈ្មោះ</th><th>ប្រភេទ</th><th>តម្លៃ (៛)</th><th>ដើម (៛)</th><th>ស្ថានភាព</th><th>សកម្មភាព</th></tr>
              </thead>
              <tbody id="menuTbody"></tbody>
            </table>
          </div>
        </div>
      </div>
    </section>

    <section id="view-dashboard" class="view">
      <div id="alertBanner"></div>
      <div class="kpi-grid" id="kpiGrid"></div>

      <div class="card">
        <div class="row-flex" style="justify-content:space-between;">
          <strong>កត់ត្រាចំណាយប្រចាំថ្ងៃ (៛)</strong>
          <input type="date" id="filterDate" onchange="renderDashboard()" />
        </div>
        <form onsubmit="submitExpense(event)" class="row-flex" style="margin-top:10px;">
          <input id="expCat" placeholder="ប្រភេទ (ឧ. ទឹកកក, កែវ, ថ្លៃភ្លើង)" required />
          <input id="expDesc" placeholder="បរិយាយ" class="grow" />
          <input id="expAmt" type="number" step="100" placeholder="ចំនួនទឹកប្រាក់ (រៀល ៛)" required />
          <button type="submit" class="primary" style="flex:0 0 auto;">កត់ត្រាចំណាយ</button>
        </form>
      </div>
    </section>

    <section id="view-inventory" class="view">
      <div class="grid-2">
        <div class="card">
          <strong>បន្ថែម / កែប្រែវត្ថុធាតុដើម (Ingredient Inventory)</strong>
          <form id="ingForm" onsubmit="submitIngredientForm(event)" style="margin-top:10px;display:flex;flex-direction:column;gap:8px;">
            <input type="hidden" id="ingEditId" />
            <input id="ingName" placeholder="ឈ្មោះវត្ថុធាតុដើម (ឧ. គ្រាប់កាហ្វេ, ទឹកដោះគោខាប់)" required />
            <div class="row-flex">
              <input id="ingStock" type="number" step="any" placeholder="ចំនួនស្តុកបច្ចុប្បន្ន" required style="flex:1;" />
              <select id="ingUnit" style="width:120px;">
                <option value="g">ក្រាម (g)</option>
                <option value="ml">មីលីលីត្រ (ml)</option>
                <option value="pcs">កំប៉ុង / គ្រាប់ (pcs)</option>
                <option value="pack">កញ្ចប់ (pack)</option>
              </select>
            </div>
            <div class="row-flex">
              <input id="ingMin" type="number" step="any" placeholder="កម្រិតអប្បបរមា (Min)" required style="flex:1;" />
              <input id="ingCost" type="number" step="any" placeholder="ថ្លៃដើម/១ឯកតា (៛)" required style="flex:1;" />
            </div>
            <div class="row-flex">
              <button type="submit" class="primary">រក្សាទុកវត្ថុធាតុដើម</button>
              <button type="button" class="secondary" onclick="resetIngredientForm()">សម្អាត</button>
            </div>
          </form>

          <hr style="border:none;border-top:1px solid var(--border);margin:14px 0;" />
          <strong>បញ្ជីស្តុកវត្ថុធាតុដើម & កែសម្រួល (+/-)</strong>
          <div style="overflow:auto;margin-top:8px;">
            <table>
              <thead><tr><th>Ingredient</th><th>Stock</th><th>Unit</th><th>Min</th><th>Unit Cost (៛)</th><th>Adjust / កែ</th></tr></thead>
              <tbody id="invTbody"></tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <strong>បង្កើត / កែប្រែរូបមន្តផ្សំ (Recipe BOM)</strong>
          <form id="recipeForm" onsubmit="submitRecipeForm(event)" style="margin-top:10px;display:flex;flex-direction:column;gap:8px;">
            <input type="hidden" id="rcpEditId" />
            <select id="rcpProdSelect" required></select>
            <div class="row-flex">
              <select id="rcpSize" style="width:110px;">
                <option value="M">ទំហំ M</option>
                <option value="L">ទំហំ L</option>
              </select>
              <select id="rcpIngSelect" required style="flex:1;"></select>
            </div>
            <input id="rcpQty" type="number" step="any" placeholder="បរិមាណត្រូវប្រើក្នុង ១ កែវ (ឧ. 18)" required />
            <div class="row-flex">
              <button type="submit" class="primary">រក្សាទុករូបមន្តផ្សំ</button>
              <button type="button" class="secondary" onclick="resetRecipeForm()">សម្អាត</button>
            </div>
          </form>

          <hr style="border:none;border-top:1px solid var(--border);margin:14px 0;" />
          <strong>តារាងរូបមន្តផ្សំ (Recipe BOM)</strong>
          <div style="overflow:auto;margin-top:8px;">
            <table>
              <thead><tr><th>មុខទំនិញ</th><th>ទំហំ</th><th>វត្ថុធាតុដើម</th><th>បរិមាណ</th><th>សកម្មភាព</th></tr></thead>
              <tbody id="recipeTbody"></tbody>
            </table>
          </div>
        </div>
      </div>
    </section>

    <section id="view-ai" class="view">
      <div class="card">
        <strong>🤖 ជំនួយការ AI — ស័ក្តិ កាហ្វេ (៛)</strong>
        <div class="row-flex" style="margin-top:10px;">
          <button class="chip" onclick="askAiPreset('សង្ខេបការលក់ ចំណាយ និងចំណូលសុទ្ធថ្ងៃនេះ ជាលុយរៀល')">សង្ខេបថ្ងៃនេះ</button>
          <button class="chip" onclick="askAiPreset('តើថ្ងៃម្សិលមិញលក់បានប៉ុន្មានរៀល?')">ថ្ងៃម្សិលមិញ</button>
          <button class="chip" onclick="askAiPreset('ប្រៀបធៀបការលក់ខែមុនជាមួយខែនេះ')">ប្រៀបធៀបខែមុន</button>
          <button class="chip" onclick="askAiPreset('តើមុខទំនិញណាខ្លះលក់ដាច់ជាងគេ?')">🏆 មុខលក់ដាច់</button>
          <button class="chip" onclick="askAiPreset('ផ្ទៀងផ្ទាត់ស្តុកវត្ថុធាតុដើមទាំងអស់')">ផ្ទៀងផ្ទាត់ស្តុក</button>
          <button class="chip" onclick="askAiPreset('ប៉ាន់ស្មានការលក់ ៧ ថ្ងៃខាងមុខជាលុយរៀល')">ប៉ាន់ស្មាន ៧ ថ្ងៃ</button>
          <button class="chip" onclick="triggerTelegramReport()">ផ្ញើរបាយការណ៍ Telegram</button>
        </div>
        <form onsubmit="submitAiPrompt(event)" class="row-flex" style="margin-top:10px;">
          <input id="aiPromptInput" class="grow" placeholder="សួរជំនួយការ AI អំពីការលក់ ចំណាយ ស្តុក មុខលក់ដាច់ ឬការប៉ាន់ស្មាន..." />
          <button type="submit" class="primary" style="flex:0 0 auto;">សួរជំនួយការ AI</button>
        </form>
        <div class="ai-out" id="aiReplyBox">សួស្តី! ចុចសំណួរគំរូ ឬវាយសំណួររបស់អ្នក ដើម្បីឱ្យជំនួយការ AI ជួយវិភាគទិន្នន័យ ស័ក្តិ កាហ្វេ (ជាលុយរៀល ៛)។</div>
      </div>
    </section>

    <section id="view-settings" class="view">
      <div class="card">
        <strong>Backend & System Settings</strong>
        <div style="margin-top:10px;display:flex;flex-direction:column;gap:8px;max-width:640px;">
          <label>Google Apps Script Web App URL (/exec)</label>
          <input id="cfgApiUrl" placeholder="https://script.google.com/macros/s/.../exec" />
          <label>អត្រាប្តូរប្រាក់ (1 USD = ? KHR)</label>
          <input id="cfgRate" type="number" step="1" value="4000" />
          <div class="row-flex" style="margin-top:6px;">
            <button class="primary" onclick="saveConfig()">Save Config</button>
            <button class="secondary" onclick="exportBackupJson()">Backup JSON</button>
            <label class="secondary" style="cursor:pointer;">Restore JSON <input type="file" accept="application/json" style="display:none;" onchange="restoreBackupJson(event)" /></label>
          </div>
        </div>
      </div>
    </section>
  </main>

  <div class="modal-backdrop" id="authModal">
    <div class="modal-card">
      <h3>Sign In / Switch Role</h3>
      <p style="font-size:12px;color:var(--muted);margin:0 0 10px;">ជ្រើសតួនាទី អ្នកលក់ ឬ ម្ចាស់ (គ្រប់គ្រងទាំងអស់) ហើយវាយ PIN / Password ដើម្បីចូលប្រើ។</p>
      <div class="field"><label>User Name</label><input id="authEmail" placeholder="បញ្ចូល User Name" /></div>
      <div class="field"><label>PIN / Password</label><input id="authPin" type="password" placeholder="••••" /></div>
      <div class="field">
        <label>Role</label>
        <select id="authOfflineRole">
          <option value="CASHIER">អ្នកលក់ (CASHIER)</option>
          <option value="OWNER">ម្ចាស់ (OWNER)</option>
        </select>
      </div>
      <div class="row-flex" style="margin-top:12px;">
        <button class="primary" onclick="loginServer()">Server Login</button>
        <button class="secondary" onclick="loginOfflineFallback()">Offline Session</button>
      </div>
      <button class="secondary" style="width:100%;margin-top:8px;" onclick="closeAuthModal()">Close</button>
    </div>
  </div>

  <div id="printArea"></div>
  <script src="./app.js"></script>
</body>
</html>