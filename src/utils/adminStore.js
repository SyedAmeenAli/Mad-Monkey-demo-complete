import { products as baseProducts } from '../data/products';

const KEYS = {
  PRODUCTS: 'madMonkeyProducts',
  OFFER: 'madMonkeyOffer',
  ORDERS: 'madMonkeyOrders',
  LEADS: 'madMonkeyLeads',
  TICKETS: 'madMonkeyTickets',
  ADMIN: 'madMonkeyAdmin'
};

// Safe localStorage wrappers to prevent sandboxed iframe crashes
function safeGet(key) {
  try {
    return localStorage.getItem(key);
  } catch (e) {
    console.warn('localStorage is restricted. Returning null for:', key);
    return null;
  }
}

function safeSet(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (e) {
    console.warn('localStorage is restricted. Cannot save:', key);
  }
}

// ========================
// PRODUCTS
// ========================
export function getAdminProducts() {
  const stored = safeGet(KEYS.PRODUCTS);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch(e) {}
  }
  
  // Seed from base products
  const seeded = baseProducts.map((p, index) => ({
    ...p,
    stock: p.stock ?? 20 + index * 3,
    sold: p.sold ?? index + 2,
    views: p.views ?? 100 + index * 40,
    leads: p.leads ?? index,
    status: p.status ?? "active"
  }));
  
  safeSet(KEYS.PRODUCTS, JSON.stringify(seeded));
  return seeded;
}

export function saveAdminProducts(products) {
  safeSet(KEYS.PRODUCTS, JSON.stringify(products));
}

// ========================
// OFFER
// ========================
export function getOffer() {
  const stored = safeGet(KEYS.OFFER);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch(e) {}
  }
  return {
    enabled: true,
    text: "Get 10% off on FIRST purchase, Use code 'BONIKOTTU'",
    code: "BONIKOTTU",
    discount: 10
  };
}

export function saveOffer(offer) {
  safeSet(KEYS.OFFER, JSON.stringify(offer));
}

// ========================
// ORDERS
// ========================
export function getOrders() {
  const stored = safeGet(KEYS.ORDERS);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch(e) {}
  }
  
  // Seed demo orders
  const demo = [
    { id: 'ORD-1001', customerName: 'Rahul Reddy', phone: '9876543210', productName: 'Oversized Tee - Telugu Minimals', amount: 1499, status: 'Pending', date: new Date().toISOString() },
    { id: 'ORD-1002', customerName: 'Sneha Rao', phone: '9123456780', productName: 'Hoodie - Movie Dialogues', amount: 2499, status: 'Shipped', date: new Date(Date.now() - 86400000).toISOString() },
    { id: 'ORD-1003', customerName: 'Karthik V', phone: '9988776655', productName: 'Cricket Fan Jersey', amount: 999, status: 'Delivered', date: new Date(Date.now() - 172800000).toISOString() }
  ];
  safeSet(KEYS.ORDERS, JSON.stringify(demo));
  return demo;
}

export function saveOrders(orders) {
  safeSet(KEYS.ORDERS, JSON.stringify(orders));
}

// ========================
// LEADS
// ========================
export function getLeads() {
  const stored = safeGet(KEYS.LEADS);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch(e) {}
  }
  
  const demo = [
    { id: 'LD-1', name: 'Arjun K', email: 'arjun@example.com', phone: '9112233445', source: 'Newsletter', interest: 'New Drops', status: 'New', createdAt: new Date().toISOString() },
    { id: 'LD-2', name: 'Priya S', email: 'priya@example.com', phone: '', source: 'Contact Form', interest: 'Bulk Order', status: 'Contacted', createdAt: new Date(Date.now() - 50000000).toISOString() }
  ];
  safeSet(KEYS.LEADS, JSON.stringify(demo));
  return demo;
}

export function saveLeads(leads) {
  safeSet(KEYS.LEADS, JSON.stringify(leads));
}

export function addLead(leadData) {
  const leads = getLeads();
  const newLead = {
    id: `LD-${Date.now()}`,
    ...leadData,
    status: 'New',
    createdAt: new Date().toISOString()
  };
  saveLeads([newLead, ...leads]);
}

// ========================
// TICKETS
// ========================
export function getTickets() {
  const stored = safeGet(KEYS.TICKETS);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch(e) {}
  }
  return [];
}

export function saveTickets(tickets) {
  safeSet(KEYS.TICKETS, JSON.stringify(tickets));
}

export function addTicket(ticketData) {
  const tickets = getTickets();
  const newTicket = {
    id: `TK-${Math.floor(Math.random() * 10000)}`,
    ...ticketData,
    status: 'Open',
    date: new Date().toISOString()
  };
  saveTickets([newTicket, ...tickets]);
}

// ========================
// SETTINGS
// ========================
export function getSettings() {
  const stored = safeGet('madMonkeySettings');
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch(e) {}
  }
  return {
    whatsapp: '9110598995',
    email: 'namasthe@madmonkeystore.com',
    brandName: 'Mad Monkey',
    freeShippingThreshold: 999,
    codCharge: 70
  };
}

export function saveSettings(settings) {
  safeSet('madMonkeySettings', JSON.stringify(settings));
}
