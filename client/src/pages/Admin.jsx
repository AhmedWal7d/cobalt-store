import { useEffect, useMemo, useState } from 'react';
import { api } from '../api.js';
import { money, useShop } from '../store.jsx';

const STATUSES = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
const TABS = ['overview', 'products', 'orders', 'categories', 'users'];

const blank = {
  name: '', brand: '', category: 'audio', price: '', compareAt: '', stock: '',
  badge: '', tagline: '', description: '', hue: 210, specsText: ''
};

export default function Admin() {
  const { user, notify } = useShop();
  const [tab, setTab] = useState('overview');
  const [stats, setStats] = useState(null);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [categories, setCategories] = useState([]);
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');
  const [editor, setEditor] = useState(null);
  const [catEditor, setCatEditor] = useState(null);
  const [busy, setBusy] = useState(false);

  const load = async () => {
    try {
      const [s, p, o, c, u] = await Promise.all([
        api.adminStats(),
        api.adminProducts(),
        api.adminOrders(),
        api.adminCategories(),
        api.adminUsers()
      ]);
      setStats(s);
      setProducts(p.products);
      setOrders(o.orders);
      setCategories(c.categories);
      setUsers(u.users);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const setStatus = async (id, status) => {
    try {
      await api.adminSetStatus(id, status);
      notify(`${id} → ${status}`);
      load();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const removeProduct = async (product) => {
    if (!window.confirm(`Delete ${product.name}? This cannot be undone.`)) return;
    try {
      await api.adminDeleteProduct(product.id);
      notify(`${product.name} deleted`);
      load();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const saveProduct = async (e) => {
    e.preventDefault();
    const f = editor.form;
    const payload = {
      name: f.name,
      brand: f.brand || 'Cobalt',
      category: f.category,
      price: Number(f.price) || 0,
      compareAt: f.compareAt ? Number(f.compareAt) : null,
      stock: Number(f.stock) || 0,
      badge: f.badge,
      tagline: f.tagline,
      description: f.description,
      hue: Number(f.hue) || 210,
      specs: f.specsText
        .split('\n')
        .map((line) => line.split(':'))
        .filter((parts) => parts.length >= 2)
        .map(([k, ...rest]) => ({ k: k.trim(), v: rest.join(':').trim() }))
    };
    setBusy(true);
    try {
      if (editor.id) await api.adminUpdateProduct(editor.id, payload);
      else await api.adminCreateProduct(payload);
      notify(editor.id ? 'Product updated' : 'Product created');
      setEditor(null);
      load();
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setBusy(false);
    }
  };

  const saveCategory = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      if (catEditor.slug) await api.adminUpdateCategory(catEditor.slug, catEditor.form);
      else await api.adminCreateCategory(catEditor.form);
      notify(catEditor.slug ? 'Category updated' : 'Category created');
      setCatEditor(null);
      load();
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setBusy(false);
    }
  };

  const removeCategory = async (category) => {
    if (!window.confirm(`Delete the ${category.name} category?`)) return;
    try {
      await api.adminDeleteCategory(category.slug);
      notify(`${category.name} deleted`);
      load();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const setRole = async (u, role) => {
    try {
      await api.adminSetRole(u.id, role);
      notify(`${u.name} is now ${role}`);
      load();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const removeUser = async (u) => {
    if (!window.confirm(`Delete ${u.name} (${u.email})? Their orders stay in the order table.`)) return;
    try {
      await api.adminDeleteUser(u.id);
      notify(`${u.name} deleted`);
      load();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const lowStock = useMemo(() => products.filter((p) => p.stock <= 15).sort((a, b) => a.stock - b.stock).slice(0, 5), [products]);

  if (user?.role !== 'admin') {
    return (
      <div className="page narrow">
        <div className="empty">
          <h2>Admin only</h2>
          <p className="muted">Sign in with the store admin account to open this page.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page admin">
      <div className="section-head">
        <div>
          <span className="eyebrow">Admin desk</span>
          <h1>Store control</h1>
        </div>
        <div className="tabs">
          {TABS.map((t) => (
            <button key={t} className={`tab ${tab === t ? 'on' : ''}`} onClick={() => setTab(t)}>
              {t[0].toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {error ? <div className="notice error">{error}</div> : null}

      {tab === 'overview' && stats ? (
        <>
          <div className="stat-grid">
            <div className="stat"><span>Revenue</span><strong>{money(stats.revenue)}</strong></div>
            <div className="stat"><span>Orders</span><strong>{stats.orders}</strong></div>
            <div className="stat"><span>Units sold</span><strong>{stats.unitsSold}</strong></div>
            <div className="stat"><span>Products</span><strong>{stats.products}</strong></div>
            <div className="stat"><span>Customers</span><strong>{stats.customers}</strong></div>
            <div className="stat"><span>Low stock</span><strong>{stats.lowStock}</strong></div>
          </div>

          <div className="panel-grid">
            <div className="panel">
              <h3>Orders by status</h3>
              {Object.entries(stats.byStatus).map(([status, count]) => (
                <div key={status} className="bar-row">
                  <span className={`status status-${status}`}>{status}</span>
                  <div className="bar"><i style={{ width: `${(count / stats.orders) * 100}%` }} /></div>
                  <span className="muted">{count}</span>
                </div>
              ))}
            </div>
            <div className="panel">
              <h3>Restock soon</h3>
              <table className="table">
                <tbody>
                  {lowStock.map((p) => (
                    <tr key={p.id}>
                      <td>{p.nameEn || p.name}</td>
                      <td className="num">{p.stock}</td>
                      <td><button className="link-btn" onClick={() => { setTab('products'); setEditor({ id: p.id, form: toForm(p) }); }}>Edit</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : null}

      {tab === 'products' ? (
        <>
          <div className="section-head">
            <p className="muted">{products.length} products in the catalogue</p>
            <button className="btn btn-primary btn-sm" onClick={() => setEditor({ id: null, form: { ...blank, category: categories[0]?.slug || 'audio' } })}>+ New product</button>
          </div>
          <table className="table wide">
            <thead>
              <tr><th>Product</th><th>Category</th><th className="num">Price</th><th className="num">Stock</th><th>Badge</th><th /></tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id}>
                  <td><strong>{p.nameEn || p.name}</strong><div className="muted small">{p.nameAr || p.brand}</div></td>
                  <td>{p.category}</td>
                  <td className="num">{money(p.price)}</td>
                  <td className={`num ${p.stock <= 15 ? 'low' : ''}`}>{p.stock}</td>
                  <td>{p.badge || <span className="muted">—</span>}</td>
                  <td className="row-actions">
                    <button className="link-btn" onClick={() => setEditor({ id: p.id, form: toForm(p) })}>Edit</button>
                    <button className="link-btn danger" onClick={() => removeProduct(p)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      ) : null}

      {tab === 'orders' ? (
        <>
          <p className="muted">{orders.length} orders, newest first</p>
          <table className="table wide">
            <thead>
              <tr><th>Order</th><th>Customer</th><th>Placed</th><th className="num">Total</th><th>Items</th><th>Status</th></tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}>
                  <td><strong>{o.id}</strong><div className="muted small">{o.paymentMethod === 'cod' ? 'Cash on delivery' : 'Card'}</div></td>
                  <td>{o.customer.name}<div className="muted small">{o.customer.city}</div></td>
                  <td>{new Date(o.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</td>
                  <td className="num">{money(o.total)}</td>
                  <td>{o.items.reduce((n, l) => n + l.qty, 0)}</td>
                  <td>
                    <select className={`status-select status-${o.status}`} value={o.status} onChange={(e) => setStatus(o.id, e.target.value)}>
                      {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      ) : null}

      {tab === 'categories' ? (
        <>
          <div className="section-head">
            <p className="muted">{categories.length} categories, {products.length} products</p>
            <button className="btn btn-primary btn-sm" onClick={() => setCatEditor({ slug: null, form: { name: '', blurb: '', icon: 'headphones' } })}>+ New category</button>
          </div>
          <table className="table wide">
            <thead>
              <tr><th>Category</th><th>Slug</th><th className="num">Products</th><th>Blurb</th><th /></tr>
            </thead>
            <tbody>
              {categories.map((c) => (
                <tr key={c.slug}>
                  <td><strong>{c.name}</strong><div className="muted small">{c.nameAr || ''}</div></td>
                  <td className="muted">{c.slug}</td>
                  <td className="num">{c.count}</td>
                  <td className="muted small">{c.blurb || '—'}</td>
                  <td className="row-actions">
                    <button className="link-btn" onClick={() => setCatEditor({ slug: c.slug, form: { name: c.name, blurb: c.blurb || '', icon: c.icon || 'headphones' } })}>Edit</button>
                    <button className="link-btn danger" onClick={() => removeCategory(c)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      ) : null}

      {tab === 'users' ? (
        <>
          <p className="muted">{users.length} account{users.length === 1 ? '' : 's'}. Orders are matched by account or by the email used at checkout.</p>
          <table className="table wide">
            <thead>
              <tr><th>Name</th><th>Email</th><th>Role</th><th className="num">Orders</th><th className="num">Spent</th><th>Joined</th><th /></tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td><strong>{u.name}</strong></td>
                  <td className="muted">{u.email}</td>
                  <td>
                    <select className="status-select" value={u.role} onChange={(e) => setRole(u, e.target.value)} disabled={u.id === user.id}>
                      <option value="customer">customer</option>
                      <option value="admin">admin</option>
                    </select>
                  </td>
                  <td className="num">{u.orders}</td>
                  <td className="num">{money(u.spent)}</td>
                  <td className="muted small">{new Date(u.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</td>
                  <td className="row-actions">
                    <button className="link-btn danger" onClick={() => removeUser(u)} disabled={u.id === user.id}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      ) : null}

      {editor ? (
        <div className="modal-backdrop" onClick={() => setEditor(null)}>
          <form className="modal" onClick={(e) => e.stopPropagation()} onSubmit={saveProduct}>
            <h2>{editor.id ? 'Edit product' : 'New product'}</h2>
            <div className="field-row">
              <label>Name<input value={editor.form.name} onChange={field(setEditor, 'name')} required /></label>
              <label>Brand<input value={editor.form.brand} onChange={field(setEditor, 'brand')} /></label>
            </div>
            <div className="field-row">
              <label>Category
                <select value={editor.form.category} onChange={field(setEditor, 'category')}>
                  {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
                </select>
              </label>
              <label>Badge<input value={editor.form.badge} onChange={field(setEditor, 'badge')} placeholder="New / Best seller" /></label>
            </div>
            <div className="field-row three">
              <label>Price<input value={editor.form.price} onChange={field(setEditor, 'price')} inputMode="numeric" required /></label>
              <label>Compare at<input value={editor.form.compareAt} onChange={field(setEditor, 'compareAt')} inputMode="numeric" /></label>
              <label>Stock<input value={editor.form.stock} onChange={field(setEditor, 'stock')} inputMode="numeric" required /></label>
            </div>
            <label>Tagline<input value={editor.form.tagline} onChange={field(setEditor, 'tagline')} /></label>
            <label>Description<textarea rows={4} value={editor.form.description} onChange={field(setEditor, 'description')} /></label>
            <label>Specs, one per line as <code>Label: value</code><textarea rows={4} value={editor.form.specsText} onChange={field(setEditor, 'specsText')} /></label>
            <label>Art hue (0-360)<input value={editor.form.hue} onChange={field(setEditor, 'hue')} inputMode="numeric" /></label>
            <div className="modal-actions">
              <button type="button" className="btn btn-ghost" onClick={() => setEditor(null)}>Cancel</button>
              <button className="btn btn-primary" disabled={busy}>{busy ? 'Saving…' : 'Save product'}</button>
            </div>
          </form>
        </div>
      ) : null}

      {catEditor ? (
        <div className="modal-backdrop" onClick={() => setCatEditor(null)}>
          <form className="modal small" onClick={(e) => e.stopPropagation()} onSubmit={saveCategory}>
            <h2>{catEditor.slug ? 'Edit category' : 'New category'}</h2>
            <label>Name<input value={catEditor.form.name} onChange={catField(setCatEditor, 'name')} required /></label>
            <label>Blurb<input value={catEditor.form.blurb} onChange={catField(setCatEditor, 'blurb')} placeholder="One line shown on the home page" /></label>
            <label>Art icon
              <select value={catEditor.form.icon} onChange={catField(setCatEditor, 'icon')}>
                <option value="headphones">headphones</option>
                <option value="watch">watch</option>
                <option value="laptop">laptop</option>
                <option value="phone">phone</option>
                <option value="gamepad">gamepad</option>
                <option value="home">home</option>
              </select>
            </label>
            <div className="modal-actions">
              <button type="button" className="btn btn-ghost" onClick={() => setCatEditor(null)}>Cancel</button>
              <button className="btn btn-primary" disabled={busy}>{busy ? 'Saving…' : 'Save category'}</button>
            </div>
          </form>
        </div>
      ) : null}
    </div>
  );
}

function toForm(p) {
  return {
    name: p.name,
    brand: p.brand,
    category: p.category,
    price: String(p.price),
    compareAt: p.compareAt ? String(p.compareAt) : '',
    stock: String(p.stock),
    badge: p.badge || '',
    tagline: p.tagline || '',
    description: p.description || '',
    hue: p.hue,
    specsText: (p.specs || []).map((s) => `${s.k}: ${s.v}`).join('\n')
  };
}

function field(setEditor, key) {
  return (e) => setEditor((current) => ({ ...current, form: { ...current.form, [key]: e.target.value } }));
}

function catField(setEditor, key) {
  return (e) => setEditor((current) => ({ ...current, form: { ...current.form, [key]: e.target.value } }));
}
