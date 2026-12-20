import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api.js';
import { money, useShop } from '../store.jsx';

export default function Checkout() {
  const { cart, subtotal, shipping, total, user, clearCart, notify } = useShop();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    notes: ''
  });
  const [payment, setPayment] = useState('card');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [placed, setPlaced] = useState(null);

  if (placed) {
    return (
      <div className="page">
        <div className="success">
          <div className="success-mark">✓</div>
          <h1>Order placed</h1>
          <p className="muted">Your order number is <strong>{placed.id}</strong>. A confirmation was sent to {placed.customer.email}.</p>
          <div className="summary inline">
            {placed.items.map((l) => (
              <div key={l.productId} className="summary-row"><span>{l.name} × {l.qty}</span><span>{money(l.price * l.qty)}</span></div>
            ))}
            <div className="summary-row"><span>Shipping</span><span>{placed.shipping === 0 ? 'Free' : money(placed.shipping)}</span></div>
            <div className="summary-row total"><span>Paid</span><span>{money(placed.total)}</span></div>
          </div>
          <div className="hero-actions">
            <Link to="/account" className="btn btn-primary">See my orders</Link>
            <Link to="/shop" className="btn btn-ghost">Keep shopping</Link>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return <div className="page"><div className="empty"><h2>Nothing to check out</h2><Link className="btn btn-primary" to="/shop">Browse products</Link></div></div>;
  }

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const data = await api.createOrder({
        items: cart.map((l) => ({ productId: l.productId, qty: l.qty })),
        customer: form,
        paymentMethod: payment
      });
      clearCart();
      setPlaced(data.order);
      notify('Order placed');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  return (
    <div className="page">
      <div className="crumbs"><Link to="/cart">Cart</Link> / <span>Checkout</span></div>
      <div className="cart-layout">
        <form className="checkout-form" onSubmit={submit}>
          <h2>Delivery details</h2>
          <div className="field-row">
            <label>Full name<input value={form.name} onChange={set('name')} required /></label>
            <label>Email<input type="email" value={form.email} onChange={set('email')} required /></label>
          </div>
          <div className="field-row">
            <label>Phone<input value={form.phone} onChange={set('phone')} placeholder="01x xxxx xxxx" required /></label>
            <label>City<input value={form.city} onChange={set('city')} required /></label>
          </div>
          <label>Address<input value={form.address} onChange={set('address')} required /></label>
          <label>Notes for the courier<textarea value={form.notes} onChange={set('notes')} rows={3} /></label>

          <h2>Payment</h2>
          <div className="pay-options">
            <label className={`pay ${payment === 'card' ? 'on' : ''}`}>
              <input type="radio" name="pay" checked={payment === 'card'} onChange={() => setPayment('card')} />
              <div>
                <strong>Card</strong>
                <span className="muted small">Demo checkout: no card is charged and no card details are collected.</span>
              </div>
            </label>
            <label className={`pay ${payment === 'cod' ? 'on' : ''}`}>
              <input type="radio" name="pay" checked={payment === 'cod'} onChange={() => setPayment('cod')} />
              <div>
                <strong>Cash on delivery</strong>
                <span className="muted small">Pay the courier when the parcel arrives.</span>
              </div>
            </label>
          </div>

          {error ? <div className="notice error">{error}</div> : null}
          <button className="btn btn-primary btn-block" disabled={busy}>{busy ? 'Placing order…' : `Place order · ${money(total)}`}</button>
        </form>

        <aside className="summary">
          <h3>{cart.length} item{cart.length === 1 ? '' : 's'}</h3>
          {cart.map((l) => (
            <div key={l.productId} className="summary-row"><span>{l.name} × {l.qty}</span><span>{money(l.price * l.qty)}</span></div>
          ))}
          <div className="summary-row"><span>Subtotal</span><span>{money(subtotal)}</span></div>
          <div className="summary-row"><span>Shipping</span><span>{shipping === 0 ? 'Free' : money(shipping)}</span></div>
          <div className="summary-row total"><span>Total</span><span>{money(total)}</span></div>
        </aside>
      </div>
    </div>
  );
}
