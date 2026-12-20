import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../api.js';
import ProductArt from '../components/ProductArt.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { money, useShop } from '../store.jsx';

export default function Product() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isWishlisted } = useShop();
  const [data, setData] = useState(null);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError('');
    setQty(1);
    api
      .product(slug)
      .then((res) => alive && setData(res))
      .catch((err) => alive && setError(err.message))
      .finally(() => alive && setLoading(false));
    window.scrollTo({ top: 0 });
    return () => {
      alive = false;
    };
  }, [slug]);

  if (loading) return <div className="page"><div className="skeleton tall" /></div>;
  if (error) return <div className="page"><div className="notice error">{error}</div><Link to="/shop" className="btn btn-ghost">Back to shop</Link></div>;

  const { product, related } = data;
  const off = product.compareAt ? Math.round((1 - product.price / product.compareAt) * 100) : 0;
  const soldOut = product.stock === 0;

  return (
    <div className="page">
      <div className="crumbs">
        <Link to="/">Home</Link> / <Link to={`/shop?category=${product.category}`}>{product.category.replace('-', ' ')}</Link> / <span>{product.name}</span>
      </div>

      <div className="product">
        <div className="product-media">
          <ProductArt hue={product.hue} category={product.category} label={product.name} />
          <div className="thumbs">
            {[0, 26, -24].map((shift) => (
              <div key={shift} className="thumb">
                <ProductArt hue={product.hue + shift} category={product.category} compact label="" />
              </div>
            ))}
          </div>
        </div>

        <div className="product-info">
          <span className="brand">{product.brand}</span>
          <h1>{product.name}</h1>
          <p className="tagline">{product.tagline}</p>
          <div className="rating-row">
            <span className="stars">★★★★★</span>
            <strong>{product.rating.toFixed(1)}</strong>
            <span className="muted">({product.reviews} reviews)</span>
          </div>

          <div className="price-row">
            <span className="price big">{money(product.price)}</span>
            {product.compareAt ? <s>{money(product.compareAt)}</s> : null}
            {off > 0 ? <span className="badge-off-inline">Save {off}%</span> : null}
          </div>

          <p className={soldOut ? 'stock out' : product.stock <= 15 ? 'stock low' : 'stock'}>
            {soldOut ? 'Sold out' : product.stock <= 15 ? `Only ${product.stock} left` : `${product.stock} in stock`}
          </p>

          <p className="description">{product.description}</p>

          <div className="buy-row">
            <div className="stepper">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">−</button>
              <span>{qty}</span>
              <button onClick={() => setQty((q) => Math.min(10, q + 1))} aria-label="Increase quantity">+</button>
            </div>
            <button className="btn btn-primary" disabled={soldOut} onClick={() => addToCart(product, qty)}>
              {soldOut ? 'Sold out' : 'Add to cart'}
            </button>
            <button
              className="btn btn-ghost"
              disabled={soldOut}
              onClick={() => {
                addToCart(product, qty);
                navigate('/cart');
              }}
            >
              Buy now
            </button>
            <button
              type="button"
              className={`btn btn-ghost wish-toggle ${isWishlisted(product.id) ? 'on' : ''}`}
              onClick={() => toggleWishlist(product)}
              aria-pressed={isWishlisted(product.id)}
            >
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <path d="M12 20s-7.5-4.6-7.5-9.4A4.1 4.1 0 0 1 12 7.6a4.1 4.1 0 0 1 7.5 3c0 4.8-7.5 9.4-7.5 9.4z" fill={isWishlisted(product.id) ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
              </svg>
              {isWishlisted(product.id) ? 'Saved' : 'Save'}
            </button>
          </div>

          <dl className="specs">
            {product.specs.map((s) => (
              <div key={s.k}><dt>{s.k}</dt><dd>{s.v}</dd></div>
            ))}
          </dl>
        </div>
      </div>

      <section className="section">
        <div className="section-head"><h2>More in {product.category.replace('-', ' ')}</h2></div>
        <div className="grid">
          {related.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </div>
  );
}
