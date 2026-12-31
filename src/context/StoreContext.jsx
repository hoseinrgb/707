import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getProduct } from '../data/products';

const StoreContext = createContext(null);

const KEYS = {
  cart: 'shop707:cart',
  wishlist: 'shop707:wishlist',
  profile: 'shop707:profile',
};

function readStored(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStored(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable (private mode) — cart still works for this session */
  }
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => readStored(KEYS.cart, []));
  const [wishlist, setWishlist] = useState(() => readStored(KEYS.wishlist, []));
  const [profile, setProfile] = useState(() => readStored(KEYS.profile, { name: '', phone: '', city: '' }));
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [quickView, setQuickView] = useState(null); // { productId }

  useEffect(() => writeStored(KEYS.cart, cart), [cart]);
  useEffect(() => writeStored(KEYS.wishlist, wishlist), [wishlist]);
  useEffect(() => writeStored(KEYS.profile, profile), [profile]);

  const overlayOpen = cartOpen || searchOpen || Boolean(quickView);
  useEffect(() => {
    document.body.classList.toggle('is-locked', overlayOpen);
    return () => document.body.classList.remove('is-locked');
  }, [overlayOpen]);

  const addToCart = useCallback((productId, size, qty = 1, { open = true } = {}) => {
    const product = getProduct(productId);
    if (!product) return;
    const chosenSize = size ?? product.sizes[0];
    setCart((prev) => {
      const index = prev.findIndex((item) => item.id === productId && item.size === chosenSize);
      if (index === -1) return [...prev, { id: productId, size: chosenSize, qty }];
      const next = [...prev];
      next[index] = { ...next[index], qty: Math.min(10, next[index].qty + qty) };
      return next;
    });
    if (open) {
      setQuickView(null);
      setSearchOpen(false);
      setCartOpen(true);
    }
  }, []);

  const setQty = useCallback((productId, size, qty) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === productId && item.size === size ? { ...item, qty: Math.max(0, Math.min(10, qty)) } : item))
        .filter((item) => item.qty > 0),
    );
  }, []);

  const removeItem = useCallback((productId, size) => {
    setCart((prev) => prev.filter((item) => !(item.id === productId && item.size === size)));
  }, []);

  const toggleWishlist = useCallback((productId) => {
    setWishlist((prev) => (prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]));
  }, []);

  const value = useMemo(() => {
    const items = cart
      .map((item) => ({ ...item, product: getProduct(item.id) }))
      .filter((item) => item.product);
    const count = items.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = items.reduce((sum, item) => sum + item.qty * item.product.price, 0);
    return {
      cart,
      items,
      count,
      subtotal,
      wishlist,
      profile,
      setProfile,
      cartOpen,
      setCartOpen,
      searchOpen,
      setSearchOpen,
      quickView,
      openQuickView: (productId) => setQuickView({ productId }),
      closeQuickView: () => setQuickView(null),
      addToCart,
      setQty,
      removeItem,
      toggleWishlist,
      isWished: (id) => wishlist.includes(id),
    };
  }, [cart, wishlist, profile, cartOpen, searchOpen, quickView, addToCart, setQty, removeItem, toggleWishlist]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  return useContext(StoreContext);
}
