import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';
import { money, useShop } from '../store.jsx';

const STATUS_COPY = {
  pending: 'Order received',
  processing: 'Being packed',
  shipped: 'On the way',
  delivered: 'Delivered',
  cancelled: 'Cancelled'
};

export default function Account() {
  const { user, logout } = useShop();
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    api
      .myOrders()
      .then((data) => alive && setOrders(data.orders))
      .catch((err) => alive && setError(err.message))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, []);

  return (
    <div className="page">
      <div className="section-head">
        <div>
          <span className="eyebrow">Account</span>
          <h1>Hi, {user?.name}</h1>
          <p className="muted">{user?.email}</p>
        </div>
        <button className="btn btn-ghost btn-sm" onClick={logout}>Sign out</button>
      </div>

      <h2>My orders</h2>
      {error ? <div className="notice error">{error}</div> : null}
      {loading ? <div className="skeleton" /> : orders.length === 0 ? (
        <div className="empty">
          <h3>No orders yet</h3>
          <p className="muted">Once you check out, your orders show up here.</p>
          <Link to="/shop" className="btn btn-primary">Start shopping</Link>
        </div>
      ) : (
        <div className="orders">
          {orders.map((o) => (
            <div key={o.id} className="order">
              <div className="order-head">
                <div>
                  <strong>{o.id}</strong>
                  <span className="muted small">{new Date(o.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                </div>
                <span className={`status status-${o.status}`}>{STATUS_COPY[o.status] || o.status}</span>
              </div>
              <ul>
                {o.items.map((l) => (
                  <li key={l.productId}><Link to={`/product/${l.slug}`}>{l.name}</Link> <span className="muted">× {l.qty}</span></li>
                ))}
              </ul>
              <div className="order-foot"><span className="muted">{o.items.reduce((n, l) => n + l.qty, 0)} items</span><strong>{money(o.total)}</strong></div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
