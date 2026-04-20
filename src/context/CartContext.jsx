import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { toast } from 'react-toastify';
import { calculateTax } from '../utils/helpers';

const CartContext = createContext(null);

const CART_STORAGE_KEY = 'ecommerce_cart';
const WISHLIST_STORAGE_KEY = 'ecommerce_wishlist';

const loadFromStorage = (key, fallback = []) => {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
};

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => loadFromStorage(CART_STORAGE_KEY));
  const [wishlistItems, setWishlistItems] = useState(() => loadFromStorage(WISHLIST_STORAGE_KEY));

  // Persist cart
  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  // Persist wishlist
  useEffect(() => {
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  // ── Cart Actions ───────────────────────────────────
  const addToCart = useCallback((product, quantity = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.productId === product.id);
      if (existing) {
        toast.info(`Updated "${product.title}" quantity in cart`);
        return prev.map((item) =>
          item.productId === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      toast.success(`Added "${product.title}" to cart`);
      return [
        ...prev,
        {
          id: uuidv4(),
          productId: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          category: product.category,
          quantity,
        },
      ];
    });
  }, []);

  const removeFromCart = useCallback((productId) => {
    setCartItems((prev) => {
      const item = prev.find((i) => i.productId === productId);
      if (item) toast.warn(`Removed "${item.title}" from cart`);
      return prev.filter((i) => i.productId !== productId);
    });
  }, []);

  const updateQuantity = useCallback((productId, quantity) => {
    if (quantity < 1) return;
    setCartItems((prev) =>
      prev.map((item) =>
        item.productId === productId ? { ...item, quantity } : item
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
    toast.info('Cart cleared');
  }, []);

  // ── Wishlist Actions ───────────────────────────────
  const addToWishlist = useCallback((product) => {
    setWishlistItems((prev) => {
      const exists = prev.find((item) => item.productId === product.id);
      if (exists) {
        toast.info(`"${product.title}" is already in your wishlist`);
        return prev;
      }
      toast.success(`Added "${product.title}" to wishlist`);
      return [
        ...prev,
        {
          id: uuidv4(),
          productId: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          category: product.category,
          rating: product.rating,
          description: product.description,
        },
      ];
    });
  }, []);

  const removeFromWishlist = useCallback((productId) => {
    setWishlistItems((prev) => {
      const item = prev.find((i) => i.productId === productId);
      if (item) toast.warn(`Removed "${item.title}" from wishlist`);
      return prev.filter((i) => i.productId !== productId);
    });
  }, []);

  const isInWishlist = useCallback(
    (productId) => wishlistItems.some((item) => item.productId === productId),
    [wishlistItems]
  );

  const moveToCartFromWishlist = useCallback(
    (wishlistItem) => {
      addToCart({
        id: wishlistItem.productId,
        title: wishlistItem.title,
        price: wishlistItem.price,
        image: wishlistItem.image,
        category: wishlistItem.category,
      });
      removeFromWishlist(wishlistItem.productId);
    },
    [addToCart, removeFromWishlist]
  );

  // ── Derived Values ─────────────────────────────────
  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems]
  );

  const taxAmount = useMemo(() => calculateTax(subtotal), [subtotal]);

  const cartTotal = useMemo(() => subtotal + taxAmount, [subtotal, taxAmount]);

  const value = useMemo(
    () => ({
      cartItems,
      wishlistItems,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      addToWishlist,
      removeFromWishlist,
      isInWishlist,
      moveToCartFromWishlist,
      cartCount,
      subtotal,
      taxAmount,
      cartTotal,
    }),
    [
      cartItems,
      wishlistItems,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      addToWishlist,
      removeFromWishlist,
      isInWishlist,
      moveToCartFromWishlist,
      cartCount,
      subtotal,
      taxAmount,
      cartTotal,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCartContext() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCartContext must be used within a CartProvider');
  }
  return context;
}

export default CartContext;
