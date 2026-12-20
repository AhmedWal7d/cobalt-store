import express from 'express';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { db, persist, nextOrderId } from './db.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');
const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'cobalt-dev-secret-change-me';
const TOKEN_TTL = '14d';

app.use(express.json({ limit: '1mb' }));
app.disable('x-powered-by');

/* ---------------- helpers ---------------- */
const publicProduct = (p) => {
  const { hue, ...rest } = p;
  return { ...rest, hue };
};

const sign = (user) => jwt.sign({ sub: user.id, role: user.role }, JWT_SECRET, { expiresIn: TOKEN_TTL });

const authUser = (req) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return null;
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    return db().users.find((u) => u.id === payload.sub) || null;
  } catch {
    return null;
  }
};

const requireAuth = (req, res, next) => {
  const user = authUser(req);
  if (!user) return res.status(401).json({ error: 'Sign in to continue.' });
  req.user = user;
  next();
};

const requireAdmin = (req, res, next) => {
  const user = authUser(req);
  if (!user) return res.status(401).json({ error: 'Sign in to continue.' });
  if (user.role !== 'admin') return res.status(403).json({ error: 'Admin access only.' });
  req.user = user;
  next();
};

const slugify = (s) =>
  String(s)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);

/* ---------------- catalogue ---------------- */
app.get('/api/health', (_req, res) => {
  const s = db();
  res.json({ ok: true, products: s.products.length, orders: s.orders.length, uptime: Math.round(process.uptime()) });
});

app.get('/api/categories', (_req, res) => {
  const s = db();
  const counts = s.products.reduce((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + 1;
    return acc;
  }, {});
  res.json(s.categories.map((c) => ({ ...c, count: counts[c.slug] || 0 })));
});

app.get('/api/products', (req, res) => {
  const s = db();
  const { q, category, min, max, sort = 'featured', page = '1', limit = '24', featured, badge, inStock } = req.query;
  let list = s.products.slice();

  if (q) {
    const needle = String(q).toLowerCase().trim();
    const terms = needle.split(/\s+/).filter(Boolean);
    list = list.filter((p) => {
      const hay = `${p.name} ${p.nameEn || ''} ${p.brand} ${p.tagline} ${p.taglineEn || ''} ${p.category} ${p.description} ${p.descriptionEn || ''}`.toLowerCase();
      return terms.every((t) => hay.includes(t));
    });
  }
  if (category && category !== 'all') {
    list = list.filter((p) => p.category === category);
  }
  if (min !== undefined && min !== '') list = list.filter((p) => p.price >= Number(min));
  if (max !== undefined && max !== '') list = list.filter((p) => p.price <= Number(max));
  if (featured === 'true') list = list.filter((p) => p.badge === 'Best seller' || p.badge === 'New');
  if (badge) list = list.filter((p) => p.badge === badge);
  if (inStock === 'true') list = list.filter((p) => p.stock > 0);

  switch (sort) {
    case 'price-asc': list.sort((a, b) => a.price - b.price); break;
    case 'price-desc': list.sort((a, b) => b.price - a.price); break;
    case 'rating': list.sort((a, b) => b.rating - a.rating); break;
    case 'reviews': list.sort((a, b) => b.reviews - a.reviews); break;
    case 'newest': list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)); break;
    default: list.sort((a, b) => (b.rating * b.reviews) - (a.rating * a.reviews));
  }

  const total = list.length;
  const perPage = Math.min(Number(limit) || 24, 60);
  const pageNum = Math.max(Number(page) || 1, 1);
  const start = (pageNum - 1) * perPage;
  const items = list.slice(start, start + perPage).map(publicProduct);

  res.json({
    items,
    total,
    page: pageNum,
    pages: Math.max(Math.ceil(total / perPage), 1),
    priceRange: {
      min: Math.min(...s.products.map((p) => p.price)),
      max: Math.max(...s.products.map((p) => p.price))
    }
  });
});

app.get('/api/products/:slug', (req, res) => {
  const s = db();
  const product = s.products.find((p) => p.slug === req.params.slug || String(p.id) === req.params.slug);
  if (!product) return res.status(404).json({ error: 'Product not found.' });
  const related = s.products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4)
    .map(publicProduct);
  res.json({ product: publicProduct(product), related });
});

/* ---------------- auth ---------------- */
app.post('/api/auth/register', (req, res) => {
  const s = db();
  const name = String(req.body?.name || '').trim();
  const email = String(req.body?.email || '').trim().toLowerCase();
  const password = String(req.body?.password || '');
  if (name.length < 2) return res.status(400).json({ error: 'Enter your name.' });
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return res.status(400).json({ error: 'Enter a valid email address.' });
  if (password.length < 6) return res.status(400).json({ error: 'Password must be at least 6 characters.' });
  if (s.users.some((u) => u.email === email)) return res.status(409).json({ error: 'An account with this email already exists.' });

  const user = {
    id: `u-${Date.now().toString(36)}`,
    name,
    email,
    passwordHash: bcrypt.hashSync(password, 10),
    role: 'customer',
    createdAt: new Date().toISOString()
  };
  s.users.push(user);
  persist();
  res.status(201).json({ token: sign(user), user: { id: user.id, name: user.name, email: user.email, role: user.role } });
});

app.post('/api/auth/login', (req, res) => {
  const s = db();
  const email = String(req.body?.email || '').trim().toLowerCase();
  const password = String(req.body?.password || '');
  const user = s.users.find((u) => u.email === email);
  if (!user || !bcrypt.compareSync(password, user.passwordHash)) {
    return res.status(401).json({ error: 'Wrong email or password.' });
  }
  res.json({ token: sign(user), user: { id: user.id, name: user.name, email: user.email, role: user.role } });
});

app.get('/api/auth/me', requireAuth, (req, res) => {
  const { id, name, email, role } = req.user;
  res.json({ user: { id, name, email, role } });
});

/* ---------------- orders ---------------- */
app.post('/api/orders', requireAuth, (req, res) => {
  const s = db();
  const items = Array.isArray(req.body?.items) ? req.body.items : [];
  const c = req.body?.customer || {};
  if (!items.length) return res.status(400).json({ error: 'Your cart is empty.' });
  if (!String(c.name || '').trim() || !String(c.address || '').trim() || !String(c.city || '').trim()) {
    return res.status(400).json({ error: 'Name, address and city are required.' });
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(c.email || ''))) {
    return res.status(400).json({ error: 'Enter a valid email address.' });
  }

  const lines = [];
  for (const item of items) {
    const product = s.products.find((p) => p.id === Number(item.productId));
    if (!product) return res.status(400).json({ error: 'A product in your cart no longer exists.' });
    const qty = Math.max(1, Math.min(Number(item.qty) || 1, 10));
    if (product.stock < qty) return res.status(409).json({ error: `Only ${product.stock} left of ${product.name}.` });
    lines.push({ productId: product.id, slug: product.slug, name: product.name, nameEn: product.nameEn || product.name, price: product.price, qty });
  }

  const subtotal = lines.reduce((sum, l) => sum + l.price * l.qty, 0);
  const shipping = subtotal >= 1500 ? 0 : 60;
  const order = {
    id: nextOrderId(),
    userId: req.user.id,
    customer: {
      name: String(c.name).trim(),
      email: String(c.email).trim().toLowerCase(),
      phone: String(c.phone || '').trim(),
      address: String(c.address).trim(),
      city: String(c.city).trim(),
      notes: String(c.notes || '').trim()
    },
    items: lines,
    subtotal,
    shipping,
    total: subtotal + shipping,
    paymentMethod: req.body?.paymentMethod === 'cod' ? 'cod' : 'card',
    status: 'pending',
    createdAt: new Date().toISOString()
  };

  for (const line of lines) {
    const product = s.products.find((p) => p.id === line.productId);
    product.stock = Math.max(0, product.stock - line.qty);
  }
  s.orders.unshift(order);
  persist();
  res.status(201).json({ order });
});

app.get('/api/orders/mine', requireAuth, (req, res) => {
  const s = db();
  const mine = s.orders
    .filter((o) => o.userId === req.user.id || o.customer.email === req.user.email)
    .map((o) => ({ ...o }));
  res.json({ orders: mine });
});

/* ---------------- admin ---------------- */
app.get('/api/admin/stats', requireAdmin, (_req, res) => {
  const s = db();
  const revenue = s.orders.filter((o) => o.status !== 'cancelled').reduce((sum, o) => sum + o.total, 0);
  const unitsSold = s.orders.reduce((sum, o) => sum + o.items.reduce((n, l) => n + l.qty, 0), 0);
  const lowStock = s.products.filter((p) => p.stock <= 15).length;
  const byStatus = s.orders.reduce((acc, o) => {
    acc[o.status] = (acc[o.status] || 0) + 1;
    return acc;
  }, {});
  res.json({
    revenue,
    orders: s.orders.length,
    unitsSold,
    products: s.products.length,
    lowStock,
    customers: s.users.filter((u) => u.role === 'customer').length,
    byStatus
  });
});

app.get('/api/admin/orders', requireAdmin, (req, res) => {
  const s = db();
  const { status } = req.query;
  let list = s.orders.slice();
  if (status && status !== 'all') list = list.filter((o) => o.status === status);
  res.json({ orders: list });
});

app.patch('/api/admin/orders/:id', requireAdmin, (req, res) => {
  const s = db();
  const order = s.orders.find((o) => o.id === req.params.id);
  if (!order) return res.status(404).json({ error: 'Order not found.' });
  const allowed = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
  const status = String(req.body?.status || '');
  if (!allowed.includes(status)) return res.status(400).json({ error: `Status must be one of: ${allowed.join(', ')}.` });
  order.status = status;
  order.updatedAt = new Date().toISOString();
  persist();
  res.json({ order });
});

app.get('/api/admin/products', requireAdmin, (_req, res) => {
  res.json({ products: db().products });
});

app.post('/api/admin/products', requireAdmin, (req, res) => {
  const s = db();
  const b = req.body || {};
  const name = String(b.name || '').trim();
  if (!name) return res.status(400).json({ error: 'Product name is required.' });
  const category = s.categories.some((c) => c.slug === b.category) ? b.category : s.categories[0].slug;
  const id = Math.max(0, ...s.products.map((p) => p.id)) + 1;
  const product = {
    id,
    slug: slugify(name) || `product-${id}`,
    name: String(b.nameAr || name).trim(),
    nameEn: name,
    nameAr: String(b.nameAr || name).trim(),
    brand: String(b.brand || 'Cobalt').trim(),
    category,
    price: Math.max(0, Number(b.price) || 0),
    compareAt: b.compareAt ? Number(b.compareAt) : null,
    rating: 4.5,
    reviews: 0,
    stock: Math.max(0, Number(b.stock) || 0),
    badge: String(b.badge || '').trim(),
    tagline: String(b.taglineAr || b.tagline || '').trim(),
    taglineEn: String(b.tagline || '').trim(),
    taglineAr: String(b.taglineAr || b.tagline || '').trim(),
    description: String(b.descriptionAr || b.description || '').trim(),
    descriptionEn: String(b.description || '').trim(),
    specs: Array.isArray(b.specs) ? b.specs.filter((x) => x && x.k && x.v) : [],
    hue: Number(b.hue) || 210,
    createdAt: new Date().toISOString()
  };
  if (s.products.some((p) => p.slug === product.slug)) product.slug = `${product.slug}-${id}`;
  s.products.push(product);
  persist();
  res.status(201).json({ product });
});

app.put('/api/admin/products/:id', requireAdmin, (req, res) => {
  const s = db();
  const product = s.products.find((p) => p.id === Number(req.params.id));
  if (!product) return res.status(404).json({ error: 'Product not found.' });
  const b = req.body || {};
  const fields = ['brand', 'badge', 'tagline', 'taglineEn', 'taglineAr', 'description', 'descriptionEn', 'descriptionAr'];
  if (b.name !== undefined) { product.nameEn = String(b.name).trim(); product.name = product.nameEn; }
  if (b.nameAr !== undefined) { product.nameAr = String(b.nameAr).trim(); product.name = product.nameAr; }
  for (const f of fields) if (b[f] !== undefined) product[f] = String(b[f]).trim();
  if (b.category && s.categories.some((c) => c.slug === b.category)) product.category = b.category;
  if (b.price !== undefined) product.price = Math.max(0, Number(b.price) || 0);
  if (b.compareAt !== undefined) product.compareAt = b.compareAt ? Number(b.compareAt) : null;
  if (b.stock !== undefined) product.stock = Math.max(0, Number(b.stock) || 0);
  if (b.hue !== undefined) product.hue = Number(b.hue) || product.hue;
  if (Array.isArray(b.specs)) product.specs = b.specs.filter((x) => x && x.k && x.v);
  persist();
  res.json({ product });
});

app.delete('/api/admin/products/:id', requireAdmin, (req, res) => {
  const s = db();
  const id = Number(req.params.id);
  const before = s.products.length;
  s.products = s.products.filter((p) => p.id !== id);
  if (s.products.length === before) return res.status(404).json({ error: 'Product not found.' });
  persist();
  res.json({ deleted: true, id });
});

/* ---------------- admin: categories ---------------- */
const categoryCounts = (s) =>
  s.products.reduce((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + 1;
    return acc;
  }, {});

app.get('/api/admin/categories', requireAdmin, (_req, res) => {
  const s = db();
  const counts = categoryCounts(s);
  res.json({ categories: s.categories.map((c) => ({ ...c, count: counts[c.slug] || 0 })) });
});

app.post('/api/admin/categories', requireAdmin, (req, res) => {
  const s = db();
  const name = String(req.body?.name || '').trim();
  if (name.length < 2) return res.status(400).json({ error: 'Category name is required.' });
  const slug = slugify(name);
  if (!slug) return res.status(400).json({ error: 'Use letters or numbers in the name.' });
  if (s.categories.some((c) => c.slug === slug)) return res.status(409).json({ error: 'That category already exists.' });
  const category = {
    slug,
    name,
    blurb: String(req.body?.blurb || '').trim(),
    icon: String(req.body?.icon || 'headphones').trim()
  };
  s.categories.push(category);
  persist();
  res.status(201).json({ category: { ...category, count: 0 } });
});

app.put('/api/admin/categories/:slug', requireAdmin, (req, res) => {
  const s = db();
  const category = s.categories.find((c) => c.slug === req.params.slug);
  if (!category) return res.status(404).json({ error: 'Category not found.' });
  const name = String(req.body?.name || category.name).trim();
  if (name.length < 2) return res.status(400).json({ error: 'Category name is required.' });
  category.name = name;
  if (req.body?.blurb !== undefined) category.blurb = String(req.body.blurb).trim();
  if (req.body?.icon !== undefined) category.icon = String(req.body.icon).trim();
  persist();
  res.json({ category: { ...category, count: categoryCounts(s)[category.slug] || 0 } });
});

app.delete('/api/admin/categories/:slug', requireAdmin, (req, res) => {
  const s = db();
  const used = s.products.filter((p) => p.category === req.params.slug).length;
  if (used > 0) {
    return res.status(409).json({ error: `${used} product${used === 1 ? '' : 's'} still use this category. Move them first.` });
  }
  const before = s.categories.length;
  s.categories = s.categories.filter((c) => c.slug !== req.params.slug);
  if (s.categories.length === before) return res.status(404).json({ error: 'Category not found.' });
  persist();
  res.json({ deleted: true, slug: req.params.slug });
});

/* ---------------- admin: users ---------------- */
app.get('/api/admin/users', requireAdmin, (_req, res) => {
  const s = db();
  const users = s.users.map((u) => {
    const orders = s.orders.filter((o) => o.userId === u.id || o.customer.email === u.email);
    return {
      id: u.id,
      name: u.name,
      email: u.email,
      role: u.role,
      createdAt: u.createdAt,
      orders: orders.length,
      spent: orders.filter((o) => o.status !== 'cancelled').reduce((sum, o) => sum + o.total, 0)
    };
  });
  res.json({ users });
});

app.patch('/api/admin/users/:id', requireAdmin, (req, res) => {
  const s = db();
  const user = s.users.find((u) => u.id === req.params.id);
  if (!user) return res.status(404).json({ error: 'User not found.' });
  const role = String(req.body?.role || '');
  if (!['admin', 'customer'].includes(role)) return res.status(400).json({ error: 'Role must be admin or customer.' });
  if (user.id === req.user.id && role !== 'admin') {
    return res.status(400).json({ error: 'You cannot remove your own admin access.' });
  }
  user.role = role;
  persist();
  res.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role } });
});

app.delete('/api/admin/users/:id', requireAdmin, (req, res) => {
  const s = db();
  if (req.params.id === req.user.id) return res.status(400).json({ error: 'You cannot delete your own account.' });
  const before = s.users.length;
  s.users = s.users.filter((u) => u.id !== req.params.id);
  if (s.users.length === before) return res.status(404).json({ error: 'User not found.' });
  persist();
  res.json({ deleted: true, id: req.params.id });
});

/* ---------------- static storefront ---------------- */

const dist = path.join(ROOT, 'client', 'dist');
if (fs.existsSync(dist)) {
  app.use('/img', express.static(path.join(dist, 'img'), { maxAge: 0, etag: true }));
  app.use(express.static(dist, { maxAge: '1h', index: false }));
  app.get(/^\/(?!api\/).*/, (_req, res) => res.sendFile(path.join(dist, 'index.html')));
} else {
  app.get('/', (_req, res) => res.status(503).send('Storefront build missing. Run npm run build.'));
}

app.use('/api', (_req, res) => res.status(404).json({ error: 'Not found.' }));

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Cobalt store listening on ${PORT}`);
});
