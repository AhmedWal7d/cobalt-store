import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';
import ProductArt, { CATEGORY_GLYPH } from '../components/ProductArt.jsx';
import ProductImage from '../components/ProductImage.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { catName, money, nameOf, taglineOf, useLang } from '../i18n.jsx';

export default function Home() {
  const { t, lang } = useLang();
  const [categories, setCategories] = useState([]);
  const [all, setAll] = useState([]);
  const [total, setTotal] = useState(0);
  const [heroPick, setHeroPick] = useState(0);
  const [error, setError] = useState('');

  useEffect(() => {
    let alive = true;
    Promise.all([api.categories(), api.products({ limit: 100 })])
      .then(([cats, res]) => {
        if (!alive) return;
        setCategories(cats);
        setAll(res.items);
        setTotal(res.total || res.items.length);
      })
      .catch((err) => alive && setError(err.message));
    return () => { alive = false; };
  }, []);

  const deals = useMemo(
    () => all.filter((p) => p.compareAt).sort((a, b) => (1 - a.price / a.compareAt) - (1 - b.price / b.compareAt)).slice(0, 8),
    [all]
  );
  const heroItems = useMemo(() => {
    const best = all.filter((p) => p.badge === 'best' || p.badge === 'new');
    return (best.length >= 3 ? best : all).slice(0, 3);
  }, [all]);
  const newArrivals = useMemo(() => [...all].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 8), [all]);
  const audio = useMemo(() => all.filter((p) => p.category === 'audio').slice(0, 6), [all]);
  const computing = useMemo(() => all.filter((p) => p.category === 'computing').slice(0, 6), [all]);
  const hero = heroItems[heroPick] || all[0];

  return (
    <div className="page">
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">{t('hero.eyebrow')}</span>
          <h1>{t('hero.title')}<br /><em>{t('hero.title2')}</em></h1>
          <p className="hero-sub">{t('hero.sub')}</p>
          <div className="hero-actions">
            <Link to="/shop" className="btn btn-primary">{t('hero.cta')}</Link>
            <Link to="/shop?badge=deal" className="btn btn-ghost">{t('hero.cta2')}</Link>
          </div>
          <div className="hero-trust">
            <span>◆ {total || all.length} {t('hero.stat1')}</span>
            <span>◆ {categories.length} {t('hero.stat2')}</span>
            <span>◆ 2-5 {t('hero.stat3')}</span>
          </div>
        </div>

        <div className="hero-panel">
          {hero ? (
            <>
              <div className="hero-tabs">
                {heroItems.map((p, i) => (
                  <button key={p.id} className={`hero-tab ${i === heroPick ? 'on' : ''}`} onClick={() => setHeroPick(i)}>
                    {String(i + 1).padStart(2, '0')} {i === 0 ? t('hero.tab1') : i === 1 ? t('hero.tab2') : t('hero.tab3')}
                  </button>
                ))}
              </div>
              <Link to={`/product/${hero.slug}`}>
                <ProductImage product={hero} name={nameOf(hero, lang)} />
                <div className="hero-card-body">
                  <span className="brand">{hero.brand}</span>
                  <strong>{nameOf(hero, lang)}</strong>
                  <span className="muted small">{taglineOf(hero, lang)}</span>
                  <span className="price">
                    {money(hero.price, lang)}
                    {hero.compareAt ? <s>{money(hero.compareAt, lang)}</s> : null}
                  </span>
                </div>
              </Link>
              <div className="hero-badge">
                <span>🚚</span>
                <div>{t('trust.1')}<span>{t('trust.1s')}</span></div>
              </div>
            </>
          ) : <div className="skeleton tall" />}
        </div>
      </section>

      {error ? <div className="notice error">{error}</div> : null}

      <section className="section">
        <div className="section-head">
          <h2>{t('home.categories')}</h2>
          <Link to="/shop" className="link">{t('home.allProducts')} ←</Link>
        </div>
        <div className="cat-grid">
          {categories.map((c) => (
            <Link key={c.slug} to={`/shop?category=${c.slug}`} className="cat-card">
              <ProductArt hue={c.hue} category={c.slug} icon={CATEGORY_GLYPH[c.slug]} compact label={catName(c, lang)} />
              <div>
                <strong>{catName(c, lang)}</strong>
                <span className="muted small">{c.count} {t('shop.count')}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {deals.length ? (
        <section className="section">
          <div className="section-head">
            <div>
              <h2>{t('home.deals')}</h2>
              <p>{t('home.dealsSub')}</p>
            </div>
            <Link to="/shop?badge=deal" className="link">{t('home.allProducts')} ←</Link>
          </div>
          <div className="rail">{deals.map((p) => <ProductCard key={p.id} product={p} />)}</div>
        </section>
      ) : null}

      <section className="section">
        <div className="editorial">
          <div>
            <span className="eyebrow">{t('home.editorial')}</span>
            <h2 style={{ marginTop: 10 }}>{t('home.editorialTitle')}</h2>
            <p>{t('home.editorialBody')}</p>
            <Link to="/shop" className="btn btn-ghost">{t('home.allProducts')}</Link>
          </div>
          <div className="editorial-stats">
            <div><strong>{total || all.length}</strong><span>{t('home.editorialStat1')}</span></div>
            <div><strong>{categories.length}</strong><span>{t('home.editorialStat2')}</span></div>
            <div><strong>14</strong><span>{t('home.editorialStat3')}</span></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="banners">
          <div className="banner a">
            <strong>{t('home.banner1')}</strong>
            <span>{t('home.banner1Sub')}</span>
            <Link to="/shop?category=computing" className="btn btn-accent btn-sm">{t('home.bannerCta')}</Link>
          </div>
          <div className="banner b">
            <strong>{t('home.banner2')}</strong>
            <span>{t('home.banner2Sub')}</span>
            <Link to="/shop?category=smart-home" className="btn btn-primary btn-sm">{t('home.bannerCta')}</Link>
          </div>
        </div>
      </section>

      {audio.length ? (
        <section className="section">
          <div className="section-head">
            <h2>{t('home.bestIn')} {catName(categories.find((c) => c.slug === 'audio') || { name: 'Audio', nameAr: 'صوتيات' }, lang)}</h2>
            <Link to="/shop?category=audio" className="link">{t('home.allProducts')} ←</Link>
          </div>
          <div className="rail">{audio.map((p) => <ProductCard key={p.id} product={p} />)}</div>
        </section>
      ) : null}

      {computing.length ? (
        <section className="section">
          <div className="section-head">
            <h2>{t('home.bestIn')} {catName(categories.find((c) => c.slug === 'computing') || { name: 'Computing', nameAr: 'كمبيوتر' }, lang)}</h2>
            <Link to="/shop?category=computing" className="link">{t('home.allProducts')} ←</Link>
          </div>
          <div className="rail">{computing.map((p) => <ProductCard key={p.id} product={p} />)}</div>
        </section>
      ) : null}

      <section className="section">
        <div className="section-head">
          <div>
            <h2>{t('home.new')}</h2>
            <p>{t('home.newSub')}</p>
          </div>
          <Link to="/shop?sort=newest" className="link">{t('home.allProducts')} ←</Link>
        </div>
        <div className="grid">{newArrivals.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      </section>

      <section className="section">
        <div className="trust">
          <div><strong>{t('trust.1')}</strong><span>{t('trust.1s')}</span></div>
          <div><strong>{t('trust.2')}</strong><span>{t('trust.2s')}</span></div>
          <div><strong>{t('trust.3')}</strong><span>{t('trust.3s')}</span></div>
          <div><strong>{t('trust.4')}</strong><span>{t('trust.4s')}</span></div>
        </div>
      </section>
    </div>
  );
}
