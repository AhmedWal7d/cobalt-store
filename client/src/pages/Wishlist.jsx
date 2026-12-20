import { Link } from 'react-router-dom';
import ProductArt from '../components/ProductArt.jsx';
import { money, useLang } from '../i18n.jsx';
import { useShop } from '../store.jsx';

export default function Wishlist() {
  const { t, lang } = useLang();
  const { wishlist, removeFromWishlist, moveToCart } = useShop();

  if (wishlist.length === 0) {
    return (
      <div className="page">
        <div className="empty big">
          <h2>{t('wish.empty')}</h2>
          <p className="muted">{t('wish.emptyHint')}</p>
          <Link to="/shop" className="btn btn-primary">{t('cart.browse')}</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="section-head">
        <div>
          <span className="eyebrow">{t('wish.saved')}</span>
          <h1>{t('wish.title')}</h1>
          <p className="muted">{wishlist.length} · {t('wish.sub')}</p>
        </div>
        <Link to="/shop" className="link">{t('wish.keep')} ←</Link>
      </div>

      <div className="wish-list">
        {wishlist.map((item) => (
          <div key={item.productId} className="wish-row">
            <Link to={`/product/${item.slug}`} className="wish-thumb">
              <ProductArt hue={item.hue} category={item.category} compact label={item.name} />
            </Link>
            <div className="wish-body">
              <Link to={`/product/${item.slug}`} className="wish-name">{item.name}</Link>
              <span className="muted small">{item.tagline}</span>
              <span className="rating small" dir="ltr"><i>★</i> <b>{Number(item.rating).toFixed(1)}</b></span>
            </div>
            <div className="wish-price">
              {money(item.price, lang)}
              {item.compareAt ? <s>{money(item.compareAt, lang)}</s> : null}
            </div>
            <div className="wish-actions">
              <button className="btn btn-primary btn-sm" onClick={() => moveToCart(item)} disabled={item.stock === 0}>
                {item.stock === 0 ? t('product.soldOut') : t('wish.move')}
              </button>
              <button className="link-btn" onClick={() => removeFromWishlist(item.productId)}>{t('wish.remove')}</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
