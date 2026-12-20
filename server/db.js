import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import bcrypt from 'bcryptjs';
import { categories, products } from './seed-data.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, '..', 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

let state = null;

export function buildFreshState() {
  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@cobalt.store').toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || 'Cobalt2026!';
  const users = [
    {
      id: 'u-admin',
      name: 'Store Admin',
      email: adminEmail,
      passwordHash: bcrypt.hashSync(adminPassword, 10),
      role: 'admin',
      createdAt: new Date().toISOString()
    }
  ];
  const orders = seedOrders(products);
  return {
    categories,
    products: products.map((p) => ({ ...p })),
    users,
    orders,
    meta: { seededAt: new Date().toISOString(), orderSeq: 1042 }
  };
}

function seedOrders(prods) {
  const byId = (id) => prods.find((p) => p.id === id);
  const mk = (n, customer, items, status, daysAgo, payment) => {
    const lines = items.map(([id, qty]) => {
      const p = byId(id);
      return { productId: p.id, slug: p.slug, name: p.name, price: p.price, qty };
    });
    const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0);
    const shipping = subtotal >= 1500 ? 0 : 60;
    return {
      id: `CB-${1040 + n}`,
      customer,
      items: lines,
      subtotal,
      shipping,
      total: subtotal + shipping,
      status,
      paymentMethod: payment,
      createdAt: new Date(Date.now() - daysAgo * 864e5).toISOString(),
      userId: null
    };
  };
  return [
    mk(1, { name: 'Mariam Adel', email: 'mariam.adel@example.com', phone: '0100 111 2233', address: '18 El Nasr St, Heliopolis', city: 'Cairo', notes: '' }, [[1, 1], [15, 1]], 'delivered', 9, 'card'),
    mk(2, { name: 'Omar Hany', email: 'omar.hany@example.com', phone: '0122 445 8890', address: '7 Sidi Gaber St, Smouha', city: 'Alexandria', notes: 'Call before delivery' }, [[13, 1]], 'shipped', 5, 'cod'),
    mk(3, { name: 'Nour Salem', email: 'nour.salem@example.com', phone: '0111 220 4455', address: '42 El Geish Rd, Mansoura', city: 'Mansoura', notes: '' }, [[5, 1], [16, 2]], 'processing', 2, 'card'),
    mk(4, { name: 'Youssef Tarek', email: 'youssef.tarek@example.com', phone: '0106 778 1120', address: '3 Makram Ebeid St, Nasr City', city: 'Cairo', notes: '' }, [[8, 1], [10, 1], [11, 1]], 'pending', 0, 'cod'),
    mk(5, { name: 'Salma Fathy', email: 'salma.fathy@example.com', phone: '0155 330 7788', address: '11 Al Horreya Rd, Sidi Gaber', city: 'Alexandria', notes: '' }, [[21, 2], [22, 1]], 'delivered', 14, 'card')
  ];
}

export function db() {
  if (state) return state;
  try {
    state = JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
    if (!state.categories || !state.products) throw new Error('incomplete');
  } catch {
    state = buildFreshState();
    persist();
  }
  return state;
}

export function persist() {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(DB_FILE, JSON.stringify(state, null, 2));
    return true;
  } catch (err) {
    console.error('[db] persist failed:', err.message);
    return false;
  }
}

export function nextOrderId() {
  const s = db();
  s.meta.orderSeq = (s.meta.orderSeq || 1042) + 1;
  return `CB-${s.meta.orderSeq}`;
}
