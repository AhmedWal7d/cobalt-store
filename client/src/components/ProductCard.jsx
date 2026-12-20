import { Link } from 'react-router-dom';
import ProductArt from './ProductArt.jsx';
import { money, useShop } from '../store.jsx';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useShop();
  const off = product.compareAt ? Math.round((1 - product.price / product.compareAt) * 100) : 0;
  const saved = isWishlisted(product.id);
  return (
    <article className="card">
      <Link to={`/product/${product.slug}`} className="card-media">
        <ProductArt hue={product.hue} category={product.category} label={product.name} />
        {product.badge ? <span className={`badge badge-${product.badge === 'New' ? 'new' : 'hot'}`}>{product.badge}</span> : null}
        {off > 0 ? <span className="badge badge-off">-{off}%</span> : null}
      </Link>
      <button
        type="button"
        className={`heart ${saved ? 'on' : ''}`}
        aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
        aria-pressed={saved}
        onClick={() => toggleWishlist(product)}
      >
        <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
          <path
            d="M12 20s-7.5-4.6-7.5-9.4A4.1 4.1 0 0 1 12 7.6a4.1 4.1 0 0 1 7.5 3c0 4.8-7.5 9.4-7.5 9.4z"
            fill={saved ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      <div className="card-body">
        <div className="card-top">
          <span className="brand">{product.brand}</span>
          <span className="rating">★ {product.rating.toFixed(1)} <em>({product.reviews})</em></span>
        </div>
        <Link to={`/product/${product.slug}`} className="card-title">{product.name}</Link>
        <p className="card-tagline">{product.tagline}</p>
        <div className="card-foot">
          <div className="price">
            {money(product.price)}
            {product.compareAt ? <s>{money(product.compareAt)}</s> : null}
          </div>
          <button className="btn btn-ghost btn-sm" onClick={() => addToCart(product, 1)} disabled={product.stock === 0}>
            {product.stock === 0 ? 'Sold out' : 'Add'}
          </button>
        </div>
      </div>
    </article>
  );
}
