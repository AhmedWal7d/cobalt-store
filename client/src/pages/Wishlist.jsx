import { Link } from 'react-router-dom';
import ProductArt from '../components/ProductArt.jsx';
import { money, useShop } from '../store.jsx';

export default function Wishlist() {
  const { wishlist, removeFromWishlist, moveToCart } = useShop();

  if (wishlist.length === 0) {
    return (
      <div className="page">
        <div className="empty big">
          <h2>Your wishlist is empty</h2>
          <p className="muted">Tap the heart on anything you want to come back to. It stays on this device until you clear it.</p>
          <Link to="/shop" className="btn btn-primary">Browse products</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="section-head">
        <div>
          <span className="eyebrow">Saved</span>
          <h1>Your wishlist</h1>
          <p className="muted">{wishlist.length} item{wishlist.length === 1 ? '' : 's'} kept for later</p>
        </div>
        <Link to="/shop" className="link">Keep browsing →</Link>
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
              <span className="rating small">★ {Number(item.rating).toFixed(1)}</span>
            </div>
            <div className="wish-price">
              {money(item.price)}
              {item.compareAt ? <s>{money(item.compareAt)}</s> : null}
            </div>
            <div className="wish-actions">
              <button className="btn btn-primary btn-sm" onClick={() => moveToCart(item)} disabled={item.stock === 0}>
                {item.stock === 0 ? 'Sold out' : 'Move to cart'}
              </button>
              <button className="link-btn" onClick={() => removeFromWishlist(item.productId)}>Remove</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
