const FIXED_API_URL = 'https://script.google.com/macros/s/AKfycbyKb-JDPQ-UPZJncjuMaRFsvNrm4sfSXf_cXKbjgl9XVAv6euVMz-U1ZIUjNDk-rwJC/exec';
const STORAGE_KEY = 'sak_coffee_pos_legacy_v1';

const DEFAULT_DATA = {
  settings: {
    shopName: 'ស័ក្តិ កាហ្វេ (Sak Coffee)',
    shopAddress: 'ព្រែកលៀប ភ្នំពេញ | Tel: 098 97 92 06 / 099 97 92 06',
    exchangeRate: 4100,
    apiUrl: FIXED_API_URL,
    khqrImage: '',
    loginPin: '',
    adminPin: '',
    apiKey: ''
  },
  categories: [
    { id: 1, name: 'ភេសជ្ជៈក្ដៅ (Hot Drinks)', icon: '☕' },
    { id: 2, name: 'ភេសជ្ជៈត្រជាក់ (Iced Drinks)', icon: '🧊' },
    { id: 3, name: 'ភេសជ្ជៈក្រឡុក (Frappe)', icon: '🥤' },
    { id: 4, name: 'សូដា (Italian Soda)', icon: '🍹' },
    { id: 5, name: 'តែគុជ (Bubble Tea)', icon: '🧋' },
    { id: 6, name: 'ភេសជ្ជៈកំប៉ុង (Canned Drinks)', icon: '🥫' }
  ],
  products: [
    { id: 1, category_id: 1, name: 'សូកូឡា (Chocolate)', price_usd: 1.50, cost_usd: 0.55, icon: '☕', image_url: '', has_sweet_ice: true, is_available: true },
    { id: 2, category_id: 1, name: 'កាហ្វេឡាតេ (Cafe Latte)', price_usd: 1.50, cost_usd: 0.55, icon: '☕', image_url: '', has_sweet_ice: true, is_available: true },
    { id: 3, category_id: 1, name: 'កាហ្វេម៉ូកា (Mocha)', price_usd: 1.50, cost_usd: 0.55, icon: '☕', image_url: '', has_sweet_ice: true, is_available: true },
    { id: 4, category_id: 1, name: 'អាម៉េរិចខាណូ (Americano)', price_usd: 1.25, cost_usd: 0.40, icon: '☕', image_url: '', has_sweet_ice: true, is_available: true },
    { id: 5, category_id: 1, name: 'តែបៃតងឡាតេ (Green Tea Latte)', price_usd: 1.50, cost_usd: 0.55, icon: '🍵', image_url: '', has_sweet_ice: true, is_available: true },
    { id: 6, category_id: 1, name: 'កាពូឈីណូ (Cappuccino)', price_usd: 1.50, cost_usd: 0.55, icon: '☕', image_url: '', has_sweet_ice: true, is_available: true },

    { id: 7, category_id: 2, name: 'កាហ្វេទឹកដោះគោទឹកកក (Iced Condensed Milk)', price_usd: 1.50, cost_usd: 0.55, icon: '🧊', image_url: '', has_sweet_ice: true, is_available: true },
    { id: 8, category_id: 2, name: 'កាហ្វេឡាតេ (Iced Cafe Latte)', price_usd: 1.75, cost_usd: 0.65, icon: '🧊', image_url: '', has_sweet_ice: true, is_available: true },
    { id: 9, category_id: 2, name: 'ប្រោនស៊ូហ្គ័រ (Brown Sugar)', price_usd: 1.75, cost_usd: 0.65, icon: '🧊', image_url: '', has_sweet_ice: true, is_available: true },
    { id: 10, category_id: 2, name: 'តែបៃតងទឹកដោះគោទឹកកក (Iced Green Tea Latte)', price_usd: 1.75, cost_usd: 0.65, icon: '🍵', image_url: '', has_sweet_ice: true, is_available: true },
    { id: 11, category_id: 2, name: 'អាម៉េរិចខាណូ (Iced Americano)', price_usd: 1.50, cost_usd: 0.45, icon: '🧊', image_url: '', has_sweet_ice: true, is_available: true },
    { id: 12, category_id: 2, name: 'សូកូឡា (Iced Chocolate)', price_usd: 1.75, cost_usd: 0.65, icon: '🧊', image_url: '', has_sweet_ice: true, is_available: true },
    { id: 13, category_id: 2, name: 'កាពូឈីណូ (Iced Cappuccino)', price_usd: 1.75, cost_usd: 0.65, icon: '🧊', image_url: '', has_sweet_ice: true, is_available: true },
    { id: 14, category_id: 2, name: 'កាហ្វេម៉ូកា (Iced Mocha)', price_usd: 1.75, cost_usd: 0.65, icon: '🧊', image_url: '', has_sweet_ice: true, is_available: true },
    { id: 15, category_id: 2, name: 'ឡាតេស្ករការ៉ាមែលទឹកកក (Iced Caramel Latte)', price_usd: 2.00, cost_usd: 0.75, icon: '🧊', image_url: '', has_sweet_ice: true, is_available: true },

    { id: 16, category_id: 3, name: 'ការ៉ាមែលហ្វ្រាប៉េ (Caramel Frappe)', price_usd: 2.25, cost_usd: 0.85, icon: '🥤', image_url: '', has_sweet_ice: true, is_available: true },
    { id: 17, category_id: 3, name: 'តែបៃតងហ្វ្រាប៉េ (Green Tea Frappe)', price_usd: 2.25, cost_usd: 0.85, icon: '🥤', image_url: '', has_sweet_ice: true, is_available: true },
    { id: 18, category_id: 3, name: 'ស្ត្របឺរីហ្វ្រាប៉េ (Strawberry Frappe)', price_usd: 2.25, cost_usd: 0.85, icon: '🥤', image_url: '', has_sweet_ice: true, is_available: true },
    { id: 19, category_id: 3, name: 'សូកូឡាក្រឡុក (Chocolate Frappe)', price_usd: 2.25, cost_usd: 0.85, icon: '🥤', image_url: '', has_sweet_ice: true, is_available: true },
    { id: 20, category_id: 3, name: 'ម៉ូកាហ្វ្រាប៉េ (Mocha Frappe)', price_usd: 2.25, cost_usd: 0.85, icon: '🥤', image_url: '', has_sweet_ice: true, is_available: true },
    { id: 21, category_id: 3, name: 'កាហ្វេហ្វ្រាប៉េ (Coffee Frappe)', price_usd: 2.25, cost_usd: 0.85, icon: '🥤', image_url: '', has_sweet_ice: true, is_available: true },

    { id: 22, category_id: 4, name: 'ផាសិន សូដា (Passion Soda)', price_usd: 1.75, cost_usd: 0.55, icon: '🍹', image_url: '', has_sweet_ice: true, is_available: true },
    { id: 23, category_id: 4, name: 'ស្ត្របឺរី សូដា (Strawberry Soda)', price_usd: 1.75, cost_usd: 0.55, icon: '🍹', image_url: '', has_sweet_ice: true, is_available: true },
    { id: 24, category_id: 4, name: 'ប៊្លូគុយរ៉ាកាវ សូដា (Blue Curacao Soda)', price_usd: 1.75, cost_usd: 0.55, icon: '🍹', image_url: '', has_sweet_ice: true, is_available: true },
    { id: 25, category_id: 4, name: 'ប៊្លូបឺរី សូដា (Blueberry Soda)', price_usd: 1.75, cost_usd: 0.55, icon: '🍹', image_url: '', has_sweet_ice: true, is_available: true },
    { id: 26, category_id: 4, name: 'គីវី សូដា (Kiwi Soda)', price_usd: 1.75, cost_usd: 0.55, icon: '🍹', image_url: '', has_sweet_ice: true, is_available: true },

    { id: 27, category_id: 5, name: 'តែបៃតងគុជ (Bubble Green Tea)', price_usd: 1.75, cost_usd: 0.60, icon: '🧋', image_url: '', has_sweet_ice: true, is_available: true },
    { id: 28, category_id: 5, name: 'តែក្រហមគុជ (Bubble Red Milk Tea)', price_usd: 1.75, cost_usd: 0.60, icon: '🧋', image_url: '', has_sweet_ice: true, is_available: true },
    { id: 29, category_id: 5, name: 'តែគុជ (Bubble Milk Tea)', price_usd: 1.75, cost_usd: 0.60, icon: '🧋', image_url: '', has_sweet_ice: true, is_available: true },
    { id: 30, category_id: 5, name: 'សូកូឡាគុជ (Chocolate Bubble Tea)', price_usd: 1.75, cost_usd: 0.60, icon: '🧋', image_url: '', has_sweet_ice: true, is_available: true },

    { id: 31, category_id: 6, name: 'ស្ត្រីង ពណ៌លឿង (Sting Gold)', price_usd: 0.75, cost_usd: 0.50, icon: '🥫', image_url: '', has_sweet_ice: false, is_available: true },
    { id: 32, category_id: 6, name: 'ស្ត្រីង ពណ៌ក្រហម (Sting Strawberry)', price_usd: 0.75, cost_usd: 0.50, icon: '🥫', image_url: '', has_sweet_ice: false, is_available: true },
    { id: 33, category_id: 6, name: 'ស្ព្រៃត៍ (Sprite)', price_usd: 0.75, cost_usd: 0.50, icon: '🥫', image_url: '', has_sweet_ice: false, is_available: true },
    { id: 34, category_