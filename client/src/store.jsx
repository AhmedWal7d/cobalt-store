import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { api, getToken, setToken } from './api.js';

const ShopContext = createContext(null);
const CART_KEY = 'cobalt.cart';
const WISH_KEY = 'cobalt.wishlist';

export function ShopProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);
  const [cart, setCart] = useState(() => {
    try {
      const raw = localStorage.getItem(CART_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [wishlist, setWishlist] = useState(() => {
    try {
      const raw = localStorage.getItem(WISH_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [toast, setToast] = useState(null);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(WISH_KEY, JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    let alive = true;
    if (!getToken()) {
      setReady(true);
      return;
    }
    api
      .me()
      .then((data) => alive && setUser(data.user))
      .catch(() => {
        setToken('');
        if (alive) setUser(null);
      })
      .finally(() => alive && setReady(true));
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(id);
  }, [toast]);

  const notify = useCallback((message, kind = 'ok') => setToast({ message, kind, id: Date.now() }), []);

  const login = useCallback(async (email, password) => {
    const data = await api.login({ email, password });
    setToken(data.token);
    setUser(data.user);
    return data.user;
  }, []);

  const register = useCallback(async (name, email, password) => {
    const data = await api.register({ name, email, password });
    setToken(data.token);
    setUser(data.user);
    return data.user;
  }, []);

  const logout = useCallback(() => {
    setToken('');
    setUser(null);
  }, []);

  const addToCart = useCallback(
    (product, qty = 1) => {
      setCart((current) => {
        const existing = current.find((l) => l.productId === product.id);
        if (existing) {
          return current.map((l) =>
            l.productId === product.id ? { ...l, qty: Math.min(l.qty + qty, 10) } : l
          );
        }
        return [
          ...current,
          {
            productId: product.id,
            slug: product.slug,
            name: product.name,
            price: product.price,
            category: product.category,
            hue: product.hue,
            qty: Math.min(qty, 10)
          }
        ];
      });
      notify(`${product.name} added to cart`);
    },
    [notify]
  );

  const setQty = useCallback((productId, qty) => {
    setCart((current) =>
      qty <= 0
        ? current.filter((l) => l.productId !== productId)
        : current.map((l) => (l.productId === productId ? { ...l, qty: Math.min(qty, 10) } : l))
    );
  }, []);

  const removeFromCart = useCallback((productId) => {
    setCart((current) => current.filter((l) => l.productId !== productId));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const isWishlisted = useCallback((productId) => wishlist.some((w) => w.productId === productId), [wishlist]);

  const toggleWishlist = useCallback(
    (product) => {
      setWishlist((current) => {
        if (current.some((w) => w.productId === product.id)) {
          notify(`${product.name} removed from wishlist`, 'info');
          return current.filter((w) => w.productId !== product.id);
        }
        notify(`${product.name} saved to wishlist`);
        return [
          ...current,
          {
            productId: product.id,
            slug: product.slug,
            name: product.name,
            price: product.price,
            compareAt: product.compareAt || null,
            tagline: product.tagline || '',
            rating: product.rating || 0,
            category: product.category,
            hue: product.hue,
            stock: product.stock ?? 0
          }
        ];
      });
    },
    [notify]
  );

  const removeFromWishlist = useCallback((productId) => {
    setWishlist((current) => current.filter((w) => w.productId !== productId));
  }, []);

  const moveToCart = useCallback(
    (item) => {
      addToCart({ id: item.productId, slug: item.slug, name: item.name, price: item.price, category: item.category, hue: item.hue }, 1);
      setWishlist((current) => current.filter((w) => w.productId !== item.productId));
    },
    [addToCart]
  );

  const cartCount = cart.reduce((sum, l) => sum + l.qty, 0);
  const subtotal = cart.reduce((sum, l) => sum + l.price * l.qty, 0);
  const shipping = cart.length === 0 ? 0 : subtotal >= 1500 ? 0 : 60;

  const value = useMemo(
    () => ({
      user,
      ready,
      login,
      register,
      logout,
      cart,
      wishlist,
      wishlistCount: wishlist.length,
      isWishlisted,
      toggleWishlist,
      removeFromWishlist,
      moveToCart,
      addToCart,
      setQty,
      removeFromCart,
      clearCart,
      cartCount,
      subtotal,
      shipping,
      total: subtotal + shipping,
      toast,
      notify
    }),
    [user, ready, login, register, logout, cart, wishlist, isWishlisted, toggleWishlist, removeFromWishlist, moveToCart, addToCart, setQty, removeFromCart, clearCart, cartCount, subtotal, shipping, toast, notify]
  );

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error('useShop must be used inside ShopProvider');
  return ctx;
}

export const money = (n) =>
  `EGP ${Number(n || 0).toLocaleString('en-EG', { maximumFractionDigits: 0 })}`;
