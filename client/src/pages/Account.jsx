import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';
import { money, useLang } from '../i18n.jsx';
import { useShop } from '../store.jsx';

export default function Account() {
  const { t, lang } = useLang();
  const { user, logout } = useShop();
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    api.myOrders()
      .then((data) => alive && setOrders(data.orders))
      .catch((err) => alive && setError(err.message))
      .finally(() => alive && setLoading(false));
    return () => { alive = false; };
  }, []);

  return (
    <div className="page">
      <div className="section-head">
        <div>
          <span className="eyebrow">{t('acc.title')}</span>
          <h1>{user?.name}</h1>
          <p className="muted">{user?.email}</p>
        </div>
        <button className="btn btn-ghost btn-sm" onClick={logout}>{t('acc.signOut')}</button>
      </div>

      <h2>{t('acc.orders')}</h2>
      {error ? <div className="notice error">{error}</div> : null}
      {loading ? <div className="skeleton" /> : orders.length === 0 ? (
        <div className="empty">
          <h3>{t('acc.noOrders')}</h3>
          <p className="muted">{t('acc.noOrdersHint')}</p>
          <Link to="/shop" className="btn btn-primary">{t('acc.start')}</Link>
        </div>
      ) : (
        <div className="orders">
          {orders.map((o) => (
            <div key={o.id} className="order">
              <div className="order-head">
                <div>
                  <strong>{o.id}</strong>
                  <span className="muted small">{new Date(o.createdAt).toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                </div>
                <span className={`status status-${o.status}`}>{t(`acc.status.${o.status}`)}</span>
              </div>
              <ul>
                {o.items.map((l) => (
                  <li key={l.productId}><Link to={`/product/${l.slug}`}>{lang === 'ar' ? l.name : l.nameEn || l.name}</Link> <span className="muted">× {l.qty}</span></li>
                ))}
              </ul>
              <div className="order-foot">
                <span className="muted">{o.items.reduce((n, l) => n + l.qty, 0)} {t('acc.items')}</span>
                <strong>{money(o.total, lang)}</strong>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
