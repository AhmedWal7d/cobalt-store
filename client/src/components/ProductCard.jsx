import { Link } from 'react-router-dom';
import ProductArt from './ProductArt.jsx';
import { money, nameOf, taglineOf, useLang } from '../i18n.jsx';
import { useShop } from '../store.jsx';

export default function ProductCard({ product }) {
  const { lang, t } = useLang();
  const { addToCart, toggleWishlist, isWishlisted } = useShop();
  const off = product.compareAt ? Math.round((1 - product.price / product.compareAt) * 100) : 0;
  const saved = isWishlisted(product.id);
  const name = nameOf(product, lang);

  return (
    <article className="card">
      <Link to={`/product/${product.slug}`} className="card-media">
        <ProductArt hue={product.hue} category={product.category} icon={product.icon} label={name} />
        {product.badge === 'new' ? <span className="pill pill-new">{t('home.new')}</span> : null}
        {off > 0 ? <span className="pill pill-off" dir="ltr">-{off}%</span> : null}
      </Link>
      <button
        type="button"
        className={`heart ${saved ? 'on' : ''}`}
        aria-label={name}
        aria-pressed={saved}
        onClick={() => toggleWishlist({ ...product, name })}
      >
        <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
          <path d="M12 20s-7.5-4.6-7.5-9.4A4.1 4.1 0 0 1 12 7.6a4.1 4.1 0 0 1 7.5 3c0 4.8-7.5 9.4-7.5 9.4z" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        </svg>
      </button>
      <div className="card-body">
        <div className="card-top">
          <span className="brand">{product.brand}</span>
          <span className="rating" dir="ltr"><i>★</i> <b>{product.rating.toFixed(1)}</b> ({product.reviews})</span>
        </div>
        <Link to={`/product/${product.slug}`} className="card-title">{name}</Link>
        <p className="card-tagline">{taglineOf(product, lang)}</p>
        <div className="card-foot">
          <div className="price">
            {money(product.price, lang)}
            {product.compareAt ? <s>{money(product.compareAt, lang)}</s> : null}
          </div>
          <button className="btn btn-primary btn-sm" onClick={() => addToCart({ ...product, name }, 1)} disabled={product.stock === 0}>
            {product.stock === 0 ? t('product.soldOut') : t('product.add')}
          </button>
        </div>
      </div>
    </article>
  );
}
