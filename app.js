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
    { id: 14, category_id: