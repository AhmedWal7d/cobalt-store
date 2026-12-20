import { Link } from 'react-router-dom';
import ProductArt from './ProductArt.jsx';
import { money, useShop } from '../store.jsx';

export default function ProductCard({ product }) {
  const { addToCart } = useShop();
  const off = product.compareAt ? Math.round((1 - product.price / product.compareAt) * 100) : 0;
  return (
    <article className="card">
      <Link to={`/product/${product.slug}`} className="card-media">
        <ProductArt hue={product.hue} category={product.category} label={product.name} />
        {product.badge ? <span className={`badge badge-${product.badge === 'New' ? 'new' : 'hot'}`}>{product.badge}</span> : null}
        {off > 0 ? <span className="badge badge-off">-{off}%</span> : null}
      </Link>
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
