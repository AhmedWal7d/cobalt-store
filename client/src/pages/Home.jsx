import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';
import ProductArt from '../components/ProductArt.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { money } from '../store.jsx';

export default function Home() {
  const [categories, setCategories] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [newest, setNewest] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    let alive = true;
    Promise.all([api.categories(), api.products({ featured: 'true', limit: 8 }), api.products({ sort: 'newest', limit: 4 })])
      .then(([cats, feat, fresh]) => {
        if (!alive) return;
        setCategories(cats);
        setFeatured(feat.items);
        setNewest(fresh.items);
      })
      .catch((err) => alive && setError(err.message));
    return () => {
      alive = false;
    };
  }, []);

  const hero = featured[0];

  return (
    <div className="page">
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">Cairo · Alexandria · next-day pickup</span>
          <h1>Gear chosen once,<br />used for years.</h1>
          <p>
            Cobalt keeps a short catalogue: headphones that survive a commute, a laptop that lasts a
            working day, a watch you charge once a fortnight. No endless aisles.
          </p>
          <div className="hero-actions">
            <Link to="/shop" className="btn btn-primary">Browse the catalogue</Link>
            <Link to="/shop?sort=newest" className="btn btn-ghost">See what is new</Link>
          </div>
          <div className="hero-stats">
            <div><strong>24</strong><span>products</span></div>
            <div><strong>6</strong><span>categories</span></div>
            <div><strong>2-5</strong><span>day delivery</span></div>
          </div>
        </div>
        <div className="hero-art">
          {hero ? (
            <Link to={`/product/${hero.slug}`} className="hero-card">
              <ProductArt hue={hero.hue} category={hero.category} label={hero.name} />
              <div className="hero-card-body">
                <span className="eyebrow">{hero.brand}</span>
                <strong>{hero.name}</strong>
                <span className="muted">{hero.tagline}</span>
                <span className="price">{money(hero.price)}</span>
              </div>
            </Link>
          ) : (
            <div className="hero-card skeleton" />
          )}
        </div>
      </section>

      {error ? <div className="notice error">Could not load the catalogue: {error}</div> : null}

      <section className="section">
        <div className="section-head">
          <h2>Shop by category</h2>
          <Link to="/shop" className="link">All products →</Link>
        </div>
        <div className="category-grid">
          {categories.map((c) => (
            <Link key={c.slug} to={`/shop?category=${c.slug}`} className="category-card">
              <ProductArt hue={categoryHue(c.slug)} category={c.slug} compact className="category-art" />
              <div>
                <strong>{c.name}</strong>
                <span className="muted">{c.count} products</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Picked for you</h2>
          <Link to="/shop?sort=rating" className="link">Top rated →</Link>
        </div>
        <div className="grid">
          {featured.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      <section className="strip">
        <div><strong>Free delivery</strong><span>On every order over EGP 1,500</span></div>
        <div><strong>14-day returns</strong><span>Unopened, no questions asked</span></div>
        <div><strong>Cash on delivery</strong><span>Or pay by card at checkout</span></div>
        <div><strong>Real support</strong><span>A person answers within a day</span></div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Just arrived</h2>
          <Link to="/shop?sort=newest" className="link">Everything new →</Link>
        </div>
        <div className="grid">
          {newest.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </div>
  );
}

function categoryHue(slug) {
  return { audio: 212, wearables: 186, computing: 226, mobile: 200, gaming: 258, 'smart-home': 168 }[slug] || 210;
}
