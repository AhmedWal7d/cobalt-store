import { useEffect, useMemo, useState } from 'react';
import { api } from '../api.js';
import { money, useShop } from '../store.jsx';

const STATUSES = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];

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
  const [error, setError] = useState('');
  const [editor, setEditor] = useState(null); // { id?, form }
  const [busy, setBusy] = useState(false);

  const load = async () => {
    try {
      const [s, p, o, c] = await Promise.all([api.adminStats(), api.adminProducts(), api.adminOrders(), api.categories()]);
      setStats(s);
      setProducts(p.products);
      setOrders(o.orders);
      setCategories(c);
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

  const remove = async (product) => {
    if (!window.confirm(`Delete ${product.name}? This cannot be undone.`)) return;
    try {
      await api.adminDeleteProduct(product.id);
      notify(`${product.name} deleted`);
      load();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const save = async (e) => {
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
          {['overview', 'products', 'orders'].map((t) => (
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
                      <td>{p.name}</td>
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
            <button className="btn btn-primary btn-sm" onClick={() => setEditor({ id: null, form: { ...blank } })}>+ New product</button>
          </div>
          <table className="table wide">
            <thead>
              <tr><th>Product</th><th>Category</th><th className="num">Price</th><th className="num">Stock</th><th>Badge</th><th /></tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id}>
                  <td><strong>{p.name}</strong><div className="muted small">{p.brand}</div></td>
                  <td>{p.category}</td>
                  <td className="num">{money(p.price)}</td>
                  <td className={`num ${p.stock <= 15 ? 'low' : ''}`}>{p.stock}</td>
                  <td>{p.badge || <span className="muted">—</span>}</td>
                  <td className="row-actions">
                    <button className="link-btn" onClick={() => setEditor({ id: p.id, form: toForm(p) })}>Edit</button>
                    <button className="link-btn danger" onClick={() => remove(p)}>Delete</button>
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

      {editor ? (
        <div className="modal-backdrop" onClick={() => setEditor(null)}>
          <form className="modal" onClick={(e) => e.stopPropagation()} onSubmit={save}>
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
