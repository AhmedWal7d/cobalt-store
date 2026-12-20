import { Link, useNavigate } from 'react-router-dom';
import ProductArt from '../components/ProductArt.jsx';
import { money, useLang } from '../i18n.jsx';
import { useShop } from '../store.jsx';

export default function Cart() {
  const { t, lang } = useLang();
  const { cart, setQty, removeFromCart, subtotal, shipping, total, user } = useShop();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="page">
        <div className="empty big">
          <h2>{t('cart.empty')}</h2>
          <p className="muted">{t('cart.emptyHint')}</p>
          <Link to="/shop" className="btn btn-primary">{t('cart.browse')}</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="section-head">
        <h1>{t('cart.title')}</h1>
        <span className="muted">{cart.length} {t('cart.lines')}</span>
      </div>
      <div className="cart-layout">
        <div className="cart-lines">
          {cart.map((line) => (
            <div key={line.productId} className="cart-line">
              <Link to={`/product/${line.slug}`} className="cart-thumb">
                <ProductArt hue={line.hue} category={line.category} compact label={line.name} />
              </Link>
              <div className="cart-line-body">
                <Link to={`/product/${line.slug}`} className="cart-line-name">{line.name}</Link>
                <span className="muted small">{money(line.price, lang)}</span>
              </div>
              <div className="stepper">
                <button onClick={() => setQty(line.productId, line.qty - 1)} aria-label="minus">−</button>
                <span>{line.qty}</span>
                <button onClick={() => setQty(line.productId, line.qty + 1)} aria-label="plus">+</button>
              </div>
              <div className="cart-line-total">{money(line.price * line.qty, lang)}</div>
              <button className="link-btn" onClick={() => removeFromCart(line.productId)}>{t('cart.remove')}</button>
            </div>
          ))}
        </div>

        <aside className="summary">
          <h3>{t('co.summary')}</h3>
          <div className="summary-row"><span>{t('cart.subtotal')}</span><span>{money(subtotal, lang)}</span></div>
          <div className="summary-row"><span>{t('cart.shipping')}</span><span>{shipping === 0 ? t('cart.free') : money(shipping, lang)}</span></div>
          {shipping > 0 ? <p className="muted small">{t('cart.freeHint')} {money(1500 - subtotal, lang)} {t('cart.freeHint2')}</p> : null}
          <div className="summary-row total"><span>{t('cart.total')}</span><span>{money(total, lang)}</span></div>
          <button className="btn btn-primary btn-block" onClick={() => navigate(user ? '/checkout' : '/login?next=/checkout')}>
            {user ? t('cart.checkout') : t('cart.signToCheckout')}
          </button>
          <Link to="/shop" className="link-btn block">{t('cart.continue')}</Link>
        </aside>
      </div>
    </div>
  );
}
