import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../api.js';
import ProductArt from '../components/ProductArt.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { catName, descOf, money, nameOf, taglineOf, useLang } from '../i18n.jsx';
import { useShop } from '../store.jsx';

export default function Product() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { lang, t } = useLang();
  const { addToCart, toggleWishlist, isWishlisted } = useShop();
  const [data, setData] = useState(null);
  const [categories, setCategories] = useState([]);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => { api.categories().then(setCategories).catch(() => {}); }, []);

  useEffect(() => {
    let alive = true;
    setLoading(true); setError(''); setQty(1);
    api.product(slug)
      .then((res) => alive && setData(res))
      .catch((err) => alive && setError(err.message))
      .finally(() => alive && setLoading(false));
    window.scrollTo({ top: 0 });
    return () => { alive = false; };
  }, [slug]);

  if (loading) return <div className="page"><div className="skeleton tall" /></div>;
  if (error) return <div className="page"><div className="notice error">{error}</div><Link to="/shop" className="btn btn-ghost">{t('home.allProducts')}</Link></div>;

  const { product, related } = data;
  const name = nameOf(product, lang);
  const cat = categories.find((c) => c.slug === product.category);
  const off = product.compareAt ? Math.round((1 - product.price / product.compareAt) * 100) : 0;
  const soldOut = product.stock === 0;
  const saved = isWishlisted(product.id);

  return (
    <div className="page">
      <div className="crumbs">
        <Link to="/">{t('misc.home')}</Link> / <Link to={`/shop?category=${product.category}`}>{cat ? catName(cat, lang) : product.category}</Link> / <span>{name}</span>
      </div>

      <div className="product">
        <div className="product-media">
          <ProductArt hue={product.hue} category={product.category} icon={product.icon} label={name} />
          <div className="thumbs">
            {[0, 22, -18].map((shift) => (
              <div key={shift} className="thumb"><ProductArt hue={product.hue + shift} category={product.category} compact label="" /></div>
            ))}
          </div>
        </div>

        <div className="product-info">
          <span className="brand">{product.brand}</span>
          <h1>{name}</h1>
          <p className="tagline">{taglineOf(product, lang)}</p>
          <div className="rating-row" dir="ltr">
            <span className="stars">★★★★★</span>
            <b>{product.rating.toFixed(1)}</b>
            <span className="muted">({product.reviews})</span>
          </div>

          <div className="price-row">
            <span className="price big">{money(product.price, lang)}</span>
            {product.compareAt ? <s>{money(product.compareAt, lang)}</s> : null}
            {off > 0 ? <span className="pill pill-off" style={{ position: 'static' }}>{t('product.save_pct')} <span dir="ltr">{off}%</span></span> : null}
          </div>

          <p className={soldOut ? 'stock out' : product.stock <= 15 ? 'stock low' : 'stock'}>
            {soldOut ? t('product.out') : product.stock <= 15 ? `${t('product.only')} ${product.stock}` : `${product.stock} ${t('product.inStock')}`}
          </p>

          <p className="description">{descOf(product, lang)}</p>

          <div className="buy-row">
            <div className="stepper">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="minus">−</button>
              <span>{qty}</span>
              <button onClick={() => setQty((q) => Math.min(10, q + 1))} aria-label="plus">+</button>
            </div>
            <button className="btn btn-primary" disabled={soldOut} onClick={() => addToCart({ ...product, name }, qty)}>
              {soldOut ? t('product.soldOut') : t('product.add')}
            </button>
            <button className="btn btn-ghost" disabled={soldOut} onClick={() => { addToCart({ ...product, name }, qty); navigate('/cart'); }}>
              {t('product.buyNow')}
            </button>
            <button type="button" className={`btn btn-ghost wish-toggle ${saved ? 'on' : ''}`} onClick={() => toggleWishlist({ ...product, name })}>
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <path d="M12 20s-7.5-4.6-7.5-9.4A4.1 4.1 0 0 1 12 7.6a4.1 4.1 0 0 1 7.5 3c0 4.8-7.5 9.4-7.5 9.4z" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
              </svg>
              {saved ? t('product.saved') : t('product.save')}
            </button>
          </div>

          <dl className="specs">
            {product.specs.map((s) => (
              <div key={s.k}><dt>{lang === 'ar' ? s.kAr || s.k : s.k}</dt><dd>{lang === 'ar' ? s.vAr || s.v : s.v}</dd></div>
            ))}
          </dl>
        </div>
      </div>

      <section className="section">
        <div className="section-head"><h2>{t('product.moreIn')} {cat ? catName(cat, lang) : ''}</h2></div>
        <div className="grid">{related.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      </section>
    </div>
  );
}
