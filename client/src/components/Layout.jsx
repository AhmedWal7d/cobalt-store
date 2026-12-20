import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useShop } from '../store.jsx';

export default function Layout({ children }) {
  const { cartCount, user, logout, toast } = useShop();
  const [term, setTerm] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const submit = (e) => {
    e.preventDefault();
    const q = term.trim();
    navigate(q ? `/shop?q=${encodeURIComponent(q)}` : '/shop');
  };

  return (
    <div className="shell">
      <div className="announce">Free delivery over EGP 1,500 · 14-day returns · Cairo &amp; Alexandria same-week</div>
      <header className="header">
        <div className="header-inner">
          <Link to="/" className="logo" aria-label="Cobalt home">
            <span className="logo-mark">C</span>
            <span className="logo-word">Cobalt</span>
          </Link>

          <nav className={`nav ${menuOpen ? 'open' : ''}`}>
            <NavLink to="/shop">Shop all</NavLink>
            <NavLink to="/shop?category=audio">Audio</NavLink>
            <NavLink to="/shop?category=computing">Computing</NavLink>
            <NavLink to="/shop?category=wearables">Wearables</NavLink>
            <NavLink to="/shop?sort=newest">New in</NavLink>
          </nav>

          <form className="search" onSubmit={submit} role="search">
            <input
              type="search"
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              placeholder="Search products"
              aria-label="Search products"
            />
            <button type="submit" aria-label="Search">⌕</button>
          </form>

          <div className="header-actions">
            {user ? (
              <div className="account">
                <Link to={user.role === 'admin' ? '/admin' : '/account'} className="who">
                  {user.role === 'admin' ? 'Admin' : user.name.split(' ')[0]}
                </Link>
                <button className="link-btn" onClick={logout}>Sign out</button>
              </div>
            ) : (
              <Link to="/login" className="who">Sign in</Link>
            )}
            <Link to="/cart" className="cart-btn" aria-label={`Cart, ${cartCount} items`}>
              Cart<span className="cart-count">{cartCount}</span>
            </Link>
            <button className="burger" onClick={() => setMenuOpen((v) => !v)} aria-label="Menu">☰</button>
          </div>
        </div>
      </header>

      <main>{children}</main>

      <footer className="footer">
        <div className="footer-grid">
          <div>
            <div className="logo logo-footer">
              <span className="logo-mark">C</span>
              <span className="logo-word">Cobalt</span>
            </div>
            <p className="muted">A small electronics store, built as a full-stack demo: Express API, React storefront, real orders and an admin desk.</p>
          </div>
          <div>
            <h4>Shop</h4>
            <Link to="/shop">All products</Link>
            <Link to="/shop?category=audio">Audio</Link>
            <Link to="/shop?category=gaming">Gaming</Link>
            <Link to="/shop?category=smart-home">Smart home</Link>
          </div>
          <div>
            <h4>Account</h4>
            <Link to="/account">My orders</Link>
            <Link to="/login">Sign in</Link>
            <Link to="/register">Create account</Link>
            <Link to="/admin">Admin desk</Link>
          </div>
          <div>
            <h4>Help</h4>
            <span className="muted">Delivery in 2-5 working days</span>
            <span className="muted">Returns within 14 days</span>
            <span className="muted">support@cobalt.store</span>
          </div>
        </div>
        <div className="footer-base">
          <span>© {new Date().getFullYear()} Cobalt. Demo store, no real payments are taken.</span>
          <span>Built with Express + React</span>
        </div>
      </footer>

      {toast ? <div className={`toast ${toast.kind}`}>{toast.message}</div> : null}
    </div>
  );
}
