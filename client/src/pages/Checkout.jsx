import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api.js';
import { money, useLang } from '../i18n.jsx';
import { useShop } from '../store.jsx';

export default function Checkout() {
  const { t, lang } = useLang();
  const { cart, subtotal, shipping, total, user, clearCart, notify } = useShop();
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', phone: '', address: '', city: '', notes: '' });
  const [payment, setPayment] = useState('card');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [placed, setPlaced] = useState(null);

  if (placed) {
    return (
      <div className="page">
        <div className="success">
          <div className="success-mark">✓</div>
          <h1>{t('co.done')}</h1>
          <p className="muted">{t('co.number')}: <strong>{placed.id}</strong> · {t('co.sentTo')} {placed.customer.email}</p>
          <div className="summary inline">
            {placed.items.map((l) => (
              <div key={l.productId} className="summary-row"><span>{lang === 'ar' ? l.name : l.nameEn || l.name} × {l.qty}</span><span>{money(l.price * l.qty, lang)}</span></div>
            ))}
            <div className="summary-row"><span>{t('cart.shipping')}</span><span>{placed.shipping === 0 ? t('cart.free') : money(placed.shipping, lang)}</span></div>
            <div className="summary-row total"><span>{t('cart.total')}</span><span>{money(placed.total, lang)}</span></div>
          </div>
          <div className="hero-actions">
            <Link to="/account" className="btn btn-primary">{t('co.seeOrders')}</Link>
            <Link to="/shop" className="btn btn-ghost">{t('co.keep')}</Link>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return <div className="page"><div className="empty"><h2>{t('cart.empty')}</h2><Link className="btn btn-primary" to="/shop">{t('cart.browse')}</Link></div></div>;
  }

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true); setError('');
    try {
      const data = await api.createOrder({ items: cart.map((l) => ({ productId: l.productId, qty: l.qty })), customer: form, paymentMethod: payment });
      clearCart();
      setPlaced(data.order);
      notify(t('co.done'));
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  return (
    <div className="page">
      <div className="crumbs"><Link to="/cart">{t('cart.title')}</Link> / <span>{t('co.title')}</span></div>
      <div className="cart-layout">
        <form className="checkout-form" onSubmit={submit}>
          <h2>{t('co.delivery')}</h2>
          <div className="field-row">
            <label>{t('co.name')}<input value={form.name} onChange={set('name')} required /></label>
            <label>{t('co.email')}<input type="email" value={form.email} onChange={set('email')} required /></label>
          </div>
          <div className="field-row">
            <label>{t('co.phone')}<input value={form.phone} onChange={set('phone')} required /></label>
            <label>{t('co.city')}<input value={form.city} onChange={set('city')} required /></label>
          </div>
          <label>{t('co.address')}<input value={form.address} onChange={set('address')} required /></label>
          <label>{t('co.notes')}<textarea value={form.notes} onChange={set('notes')} rows={3} /></label>

          <h2>{t('co.payment')}</h2>
          <div className="pay-options">
            <label className={`pay ${payment === 'card' ? 'on' : ''}`}>
              <input type="radio" name="pay" checked={payment === 'card'} onChange={() => setPayment('card')} />
              <div><strong>{t('co.card')}</strong><span className="muted small">{t('co.cardNote')}</span></div>
            </label>
            <label className={`pay ${payment === 'cod' ? 'on' : ''}`}>
              <input type="radio" name="pay" checked={payment === 'cod'} onChange={() => setPayment('cod')} />
              <div><strong>{t('co.cod')}</strong><span className="muted small">{t('co.codNote')}</span></div>
            </label>
          </div>

          {error ? <div className="notice error">{error}</div> : null}
          <button className="btn btn-primary btn-block" disabled={busy}>{busy ? t('co.placing') : `${t('co.place')} · ${money(total, lang)}`}</button>
        </form>

        <aside className="summary">
          <h3>{cart.length} {t('co.items')}</h3>
          {cart.map((l) => (
            <div key={l.productId} className="summary-row"><span>{l.name} × {l.qty}</span><span>{money(l.price * l.qty, lang)}</span></div>
          ))}
          <div className="summary-row"><span>{t('cart.subtotal')}</span><span>{money(subtotal, lang)}</span></div>
          <div className="summary-row"><span>{t('cart.shipping')}</span><span>{shipping === 0 ? t('cart.free') : money(shipping, lang)}</span></div>
          <div className="summary-row total"><span>{t('cart.total')}</span><span>{money(total, lang)}</span></div>
        </aside>
      </div>
    </div>
  );
}
