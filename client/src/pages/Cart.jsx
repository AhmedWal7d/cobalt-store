import { Link, useNavigate } from 'react-router-dom';
import ProductArt from '../components/ProductArt.jsx';
import { money, useShop } from '../store.jsx';

export default function Cart() {
  const { cart, setQty, removeFromCart, subtotal, shipping, total, user } = useShop();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="page">
        <div className="empty big">
          <h2>Your cart is empty</h2>
          <p className="muted">Add something from the catalogue and it will show up here.</p>
          <Link to="/shop" className="btn btn-primary">Browse products</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="section-head"><h1>Your cart</h1><span className="muted">{cart.length} line{cart.length === 1 ? '' : 's'}</span></div>
      <div className="cart-layout">
        <div className="cart-lines">
          {cart.map((line) => (
            <div key={line.productId} className="cart-line">
              <Link to={`/product/${line.slug}`} className="cart-thumb">
                <ProductArt hue={line.hue} category={line.category} compact label={line.name} />
              </Link>
              <div className="cart-line-body">
                <Link to={`/product/${line.slug}`} className="cart-line-name">{line.name}</Link>
                <span className="muted">{money(line.price)} each</span>
              </div>
              <div className="stepper">
                <button onClick={() => setQty(line.productId, line.qty - 1)} aria-label="Decrease">−</button>
                <span>{line.qty}</span>
                <button onClick={() => setQty(line.productId, line.qty + 1)} aria-label="Increase">+</button>
              </div>
              <div className="cart-line-total">{money(line.price * line.qty)}</div>
              <button className="link-btn" onClick={() => removeFromCart(line.productId)}>Remove</button>
            </div>
          ))}
        </div>

        <aside className="summary">
          <h3>Summary</h3>
          <div className="summary-row"><span>Subtotal</span><span>{money(subtotal)}</span></div>
          <div className="summary-row"><span>Shipping</span><span>{shipping === 0 ? 'Free' : money(shipping)}</span></div>
          {shipping > 0 ? <p className="muted small">Add {money(1500 - subtotal)} more for free delivery.</p> : null}
          <div className="summary-row total"><span>Total</span><span>{money(total)}</span></div>
          <button className="btn btn-primary btn-block" onClick={() => navigate(user ? '/checkout' : '/login?next=/checkout')}>
            {user ? 'Go to checkout' : 'Sign in to checkout'}
          </button>
          <Link to="/shop" className="link-btn block">Continue shopping</Link>
        </aside>
      </div>
    </div>
  );
}
