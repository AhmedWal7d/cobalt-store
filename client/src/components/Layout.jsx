import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { api } from '../api.js';
import { catName, useLang } from '../i18n.jsx';
import { useShop } from '../store.jsx';

export default function Layout({ children }) {
  const { cartCount, wishlistCount, user, logout, toast } = useShop();
  const { t, lang, toggle } = useLang();
  const [term, setTerm] = useState('');
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    api.categories().then(setCategories).catch(() => {});
  }, [lang]);

  const submit = (e) => {
    e.preventDefault();
    const q = term.trim();
    navigate(q ? `/shop?q=${encodeURIComponent(q)}` : '/shop');
  };

  return (
    <div className="shell">
      <div className="announce">{t('announce')}</div>

      <header className="header">
        <div className="header-inner">
          <Link to="/" className="logo" aria-label="Cobalt">
            <span className="logo-mark">C</span>
            <span>
              <span className="logo-word">{lang === 'ar' ? 'كوبالت' : 'Cobalt'}</span>
              <span className="logo-sub">COBALT STORE</span>
            </span>
          </Link>

          <form className="search" onSubmit={submit} role="search">
            <input value={term} onChange={(e) => setTerm(e.target.value)} placeholder={t('search.ph')} aria-label={t('search.ph')} />
            <button type="submit" aria-label="Search">
              <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4 4" /></svg>
            </button>
          </form>

          <div className="header-actions">
            <button className="icon-btn lang-btn" onClick={toggle} aria-label="Switch language">{t('misc.lang')}</button>
            <Link to="/wishlist" className="icon-btn" aria-label={t('header.wishlist')}>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M12 20s-7.5-4.6-7.5-9.4A4.1 4.1 0 0 1 12 7.6a4.1 4.1 0 0 1 7.5 3c0 4.8-7.5 9.4-7.5 9.4z" /></svg>
              {wishlistCount > 0 ? <span className="count">{wishlistCount}</span> : null}
            </Link>
            <Link to="/cart" className="icon-btn" aria-label={t('header.cart')}>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M4 5h2l2.2 10.2h9.6L20 8H7" /><circle cx="9.5" cy="19" r="1.3" /><circle cx="17.5" cy="19" r="1.3" /></svg>
              <span className="count">{cartCount}</span>
            </Link>
            {user ? (
              <div className="account">
                <Link to={user.role === 'admin' ? '/admin' : '/account'} className="who">{user.role === 'admin' ? t('header.admin') : user.name.split(' ')[0]}</Link>
                <button className="link-btn" onClick={logout}>{t('header.signOut')}</button>
              </div>
            ) : (
              <Link to="/login" className="who">{t('header.signIn')}</Link>
            )}
          </div>
        </div>

        <div className="catnav">
          <div className="catnav-inner">
            <NavLink to="/" end>{t('nav.home')}</NavLink>
            <NavLink to="/shop">{t('nav.shop')}</NavLink>
            {categories.map((c) => (
              <NavLink key={c.slug} to={`/shop?category=${c.slug}`}>{catName(c, lang)}</NavLink>
            ))}
            <NavLink to="/shop?sort=newest">{t('nav.new')}</NavLink>
            <NavLink to="/shop?badge=deal" className="deals">{t('nav.deals')}</NavLink>
          </div>
        </div>
      </header>

      <main>{children}</main>

      <footer className="footer">
        <div className="footer-grid">
          <div>
            <div className="logo" style={{ marginBottom: 10 }}>
              <span className="logo-mark">C</span>
              <span className="logo-word">{lang === 'ar' ? 'كوبالت' : 'Cobalt'}</span>
            </div>
            <p className="muted small">{t('footer.about')}</p>
          </div>
          <div>
            <h4>{t('footer.shop')}</h4>
            <Link to="/shop">{t('shop.all')}</Link>
            {categories.slice(0, 3).map((c) => <Link key={c.slug} to={`/shop?category=${c.slug}`}>{catName(c, lang)}</Link>)}
          </div>
          <div>
            <h4>{t('footer.account')}</h4>
            <Link to="/account">{t('footer.orders')}</Link>
            <Link to="/wishlist">{t('footer.wishlist')}</Link>
            <Link to="/login">{t('header.signIn')}</Link>
            <Link to="/admin">{t('footer.admin')}</Link>
          </div>
          <div>
            <h4>{t('footer.help')}</h4>
            <span>{t('footer.delivery')}</span>
            <span>{t('footer.returns')}</span>
            <span>support@cobalt.store</span>
            <Link to="/credits">{t('footer.credits')}</Link>
          </div>
        </div>
        <div className="footer-base">
          <span>© {new Date().getFullYear()} Cobalt · {t('footer.rights')}</span>
          <span>Express + React</span>
        </div>
      </footer>

      {toast ? <div className={`toast ${toast.kind}`}>{toast.message}</div> : null}
    </div>
  );
}
