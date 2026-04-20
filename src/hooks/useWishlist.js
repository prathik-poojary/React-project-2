import { useCartContext } from '../context/CartContext';

export function useWishlist() {
  const {
    wishlistItems,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    moveToCartFromWishlist,
  } = useCartContext();

  return {
    wishlistItems,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    moveToCartFromWishlist,
    wishlistCount: wishlistItems.length,
  };
}

export default useWishlist;
