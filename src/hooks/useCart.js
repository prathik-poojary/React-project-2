import { useCartContext } from '../context/CartContext';

export function useCart() {
  const {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartCount,
    subtotal,
    taxAmount,
    cartTotal,
  } = useCartContext();

  return {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartCount,
    subtotal,
    taxAmount,
    cartTotal,
  };
}

export default useCart;
