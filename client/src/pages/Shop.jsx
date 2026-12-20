import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../api.js';
import ProductCard from '../components/ProductCard.jsx';
import { catName, useLang } from '../i18n.jsx';

const SORTS = [
  ['featured', 'shop.relevant'], ['newest', 'shop.newest'], ['price-asc', 'shop.priceAsc'],
  ['price-desc', 'shop.priceDesc'], ['rating', 'shop.rating'], ['reviews', 'shop.reviews']
];

export default function Shop() {
  const { t, lang } = useLang();
  const [params, setParams] = useSearchParams();
  const [categories, setCategories] = useState([]);
  const [data, setData] = useState({ items: [], total: 0, pages: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState(params.get('q') || '');
  const [minPrice, setMinPrice] = useState(params.get('min') || '');
  const [maxPrice, setMaxPrice] = useState(params.get('max') || '');

  const category = params.get('category') || 'all';
  const sort = params.get('sort') || 'featured';
  const badge = params.get('badge') || '';
  const page = Number(params.get('page') || 1);
  const q = params.get('q') || '';

  useEffect(() => { api.categories().then(setCategories).catch(() => {}); }, [lang]);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError('');
    api.products({ q, category, sort, badge, page, min: params.get('min') || '', max: params.get('max') || '', limit: 12 })
      .then((res) => alive && setData(res))
      .catch((err) => alive && setError(err.message))
      .finally(() => alive && setLoading(false));
    return () => { alive = false; };
  }, [q, category, sort, badge, page, params]);

  const setParam = (key, value) => {
    const next = new URLSearchParams(params);
    if (!value || value === 'all' || (key === 'page' && value === 1)) next.delete(key);
    else next.set(key, value);
    if (key !== 'page') next.delete('page');
    setParams(next, { replace: true });
  };

  const applyFilters = (e) => {
    e.preventDefault();
    const next = new URLSearchParams(params);
    search.trim() ? next.set('q', search.trim()) : next.delete('q');
    minPrice ? next.set('min', minPrice) : next.delete('min');
    maxPrice ? next.set('max', maxPrice) : next.delete('max');
    next.delete('page');
    setParams(next, { replace: true });
  };

  const clearAll = () => {
    setSearch(''); setMinPrice(''); setMaxPrice('');
    setParams(new URLSearchParams(), { replace: true });
  };

  const activeCategory = categories.find((c) => c.slug === category);
  const title = badge === 'deal' ? t('nav.deals') : category === 'all' ? t('shop.all') : activeCategory ? catName(activeCategory, lang) : t('shop.title');

  return (
    <div className="page">
      <div className="shop-head">
        <div>
          <span className="eyebrow">{t('shop.title')}</span>
          <h1>{title}</h1>
          <p className="muted">
            {loading ? t('misc.loading') : `${data.total} ${t('shop.count')}${q ? ` · ${t('shop.matching')} “${q}”` : ''}`}
          </p>
        </div>
        <label className="sort">
          {t('shop.sort')}
          <select value={sort} onChange={(e) => setParam('sort', e.target.value)}>
            {SORTS.map(([value, key]) => <option key={value} value={value}>{t(key)}</option>)}
          </select>
        </label>
      </div>

      <div className="shop-body">
        <aside className="filters">
          <form onSubmit={applyFilters} className="filter-block">
            <h4>{t('shop.search')}</h4>
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder={t('search.ph')} />
            <h4>{t('shop.price')}</h4>
            <div className="range">
              <input value={minPrice} onChange={(e) => setMinPrice(e.target.value)} placeholder={t('shop.min')} inputMode="numeric" />
              <input value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} placeholder={t('shop.max')} inputMode="numeric" />
            </div>
            <button className="btn btn-primary btn-sm" type="submit">{t('shop.apply')}</button>
            <button type="button" className="link-btn block" onClick={clearAll}>{t('shop.clear')}</button>
          </form>

          <div className="filter-block">
            <h4>{t('shop.cats')}</h4>
            <button className={`chip ${category === 'all' ? 'on' : ''}`} onClick={() => setParam('category', 'all')}>{t('shop.all')}</button>
            {categories.map((c) => (
              <button key={c.slug} className={`chip ${category === c.slug ? 'on' : ''}`} onClick={() => setParam('category', c.slug)}>
                {catName(c, lang)} <span>{c.count}</span>
              </button>
            ))}
          </div>
        </aside>

        <div>
          {error ? <div className="notice error">{error}</div> : null}
          {loading ? (
            <div className="grid">{Array.from({ length: 6 }).map((_, i) => <div key={i} className="card skeleton" />)}</div>
          ) : data.items.length === 0 ? (
            <div className="empty">
              <h3>{t('shop.empty')}</h3>
              <p className="muted">{t('shop.emptyHint')}</p>
              <button className="btn btn-ghost" onClick={clearAll}>{t('shop.clear')}</button>
            </div>
          ) : (
            <>
              <div className="grid">{data.items.map((p) => <ProductCard key={p.id} product={p} />)}</div>
              {data.pages > 1 ? (
                <div className="pager">
                  <button className="btn btn-ghost btn-sm" disabled={page <= 1} onClick={() => setParam('page', page - 1)}>{t('shop.prev')}</button>
                  <span className="muted">{t('shop.page')} {page} / {data.pages}</span>
                  <button className="btn btn-ghost btn-sm" disabled={page >= data.pages} onClick={() => setParam('page', page + 1)}>{t('shop.next')}</button>
                </div>
              ) : null}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
