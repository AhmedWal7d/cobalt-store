import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../api.js';
import ProductCard from '../components/ProductCard.jsx';
import { money } from '../store.jsx';

const SORTS = [
  ['featured', 'Most relevant'],
  ['newest', 'Newest'],
  ['price-asc', 'Price: low to high'],
  ['price-desc', 'Price: high to low'],
  ['rating', 'Best rated'],
  ['reviews', 'Most reviewed']
];

export default function Shop() {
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
  const page = Number(params.get('page') || 1);
  const q = params.get('q') || '';

  useEffect(() => {
    api.categories().then(setCategories).catch(() => {});
  }, []);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError('');
    api
      .products({ q, category, sort, page, min: params.get('min') || '', max: params.get('max') || '', limit: 12 })
      .then((res) => alive && setData(res))
      .catch((err) => alive && setError(err.message))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, [q, category, sort, page, params]);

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
    setSearch('');
    setMinPrice('');
    setMaxPrice('');
    setParams(new URLSearchParams(), { replace: true });
  };

  const activeCount = useMemo(
    () => ['q', 'category', 'min', 'max', 'sort'].filter((k) => params.get(k) && params.get(k) !== 'all' && k !== 'sort').length,
    [params]
  );

  return (
    <div className="page shop">
      <div className="shop-head">
        <div>
          <span className="eyebrow">Catalogue</span>
          <h1>{category === 'all' ? 'Everything in stock' : categories.find((c) => c.slug === category)?.name || 'Products'}</h1>
          <p className="muted">
            {loading ? 'Loading…' : `${data.total} product${data.total === 1 ? '' : 's'}${q ? ` matching “${q}”` : ''}`}
          </p>
        </div>
        <label className="sort">
          Sort
          <select value={sort} onChange={(e) => setParam('sort', e.target.value)}>
            {SORTS.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
      </div>

      <div className="shop-body">
        <aside className="filters">
          <form onSubmit={applyFilters} className="filter-block">
            <h4>Search</h4>
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Name, brand, keyword" />
            <h4>Price (EGP)</h4>
            <div className="range">
              <input value={minPrice} onChange={(e) => setMinPrice(e.target.value)} placeholder="Min" inputMode="numeric" />
              <span>–</span>
              <input value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} placeholder="Max" inputMode="numeric" />
            </div>
            <button className="btn btn-primary btn-block" type="submit">Apply</button>
            {activeCount > 0 ? (
              <button type="button" className="link-btn block" onClick={clearAll}>Clear filters</button>
            ) : null}
          </form>

          <div className="filter-block">
            <h4>Categories</h4>
            <button className={`chip ${category === 'all' ? 'on' : ''}`} onClick={() => setParam('category', 'all')}>
              All products
            </button>
            {categories.map((c) => (
              <button key={c.slug} className={`chip ${category === c.slug ? 'on' : ''}`} onClick={() => setParam('category', c.slug)}>
                {c.name} <span>{c.count}</span>
              </button>
            ))}
          </div>

          <div className="filter-block muted small">
            <h4>Delivery</h4>
            <p>Orders over {money(1500)} ship free. Below that, flat {money(60)}.</p>
          </div>
        </aside>

        <div className="shop-results">
          {error ? <div className="notice error">{error}</div> : null}
          {loading ? (
            <div className="grid">
              {Array.from({ length: 6 }).map((_, i) => <div key={i} className="card skeleton tall" />)}
            </div>
          ) : data.items.length === 0 ? (
            <div className="empty">
              <h3>Nothing matches those filters</h3>
              <p className="muted">Try a wider price range, another category, or clear the search.</p>
              <button className="btn btn-ghost" onClick={clearAll}>Clear filters</button>
            </div>
          ) : (
            <>
              <div className="grid">
                {data.items.map((p) => <ProductCard key={p.id} product={p} />)}
              </div>
              {data.pages > 1 ? (
                <div className="pager">
                  <button className="btn btn-ghost btn-sm" disabled={page <= 1} onClick={() => setParam('page', page - 1)}>← Previous</button>
                  <span className="muted">Page {page} of {data.pages}</span>
                  <button className="btn btn-ghost btn-sm" disabled={page >= data.pages} onClick={() => setParam('page', page + 1)}>Next →</button>
                </div>
              ) : null}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
