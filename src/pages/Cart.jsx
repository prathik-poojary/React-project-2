import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineShoppingBag, HiOutlineArrowRight } from 'react-icons/hi';
import CartItem from '../components/CartItem';
import { useCart } from '../hooks/useCart';
import { formatPrice } from '../utils/helpers';

export default function Cart() {
  const { cartItems, clearCart, subtotal, taxAmount, cartTotal, cartCount } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="site-container px-8 sm:px-12 lg:px-16 py-40">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-md mx-auto"
        >
          <HiOutlineShoppingBag className="w-10 h-10 text-[#1A1A1A]/15 mx-auto mb-8" />
          <h1 className="font-serif text-3xl font-light text-[#1A1A1A] italic mb-4">Your Bag</h1>
          <p className="text-sm text-[#1A1A1A]/40 mb-12 leading-relaxed font-light">
            Discover our collections and find something extraordinary.
          </p>
          <Link
            to="/products"
            className="inline-block px-12 py-4.5 bg-[#1A1A1A] text-white text-[10px] font-medium tracking-[0.18em] uppercase hover:bg-[#2D2A26] transition-colors duration-300"
          >
            Explore Collection
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="site-container px-8 sm:px-12 lg:px-16 py-14 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="mb-12"
      >
        <div className="luxury-divider mb-6" />
        <h1 className="font-serif text-4xl sm:text-5xl font-light text-[#1A1A1A] tracking-[0.02em] italic mb-3">
          Shopping Bag
        </h1>
        <p className="text-sm text-[#1A1A1A]/40 font-light">
          {cartCount} {cartCount === 1 ? 'piece' : 'pieces'}
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 lg:gap-24">
        {/* Items */}
        <div className="lg:col-span-2">
          <AnimatePresence mode="popLayout">
            {cartItems.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </AnimatePresence>
          <button
            onClick={clearCart}
            className="mt-10 text-[11px] tracking-[0.05em] text-[#1A1A1A]/30 underline underline-offset-4 hover:text-[#1A1A1A] transition-colors duration-300"
            id="clear-cart-btn"
          >
            Remove all items
          </button>
        </div>

        {/* Order Summary */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="lg:col-span-1">
          <div className="border border-[#1A1A1A]/8 p-10 sm:p-12 sticky top-28">
            <h3 className="text-[10px] font-medium tracking-[0.18em] text-[#1A1A1A]/40 uppercase mb-10">
              Order Summary
            </h3>

            <div className="space-y-5 text-sm font-light">
              <div className="flex justify-between text-[#1A1A1A]/50">
                <span>Subtotal</span>
                <span className="text-[#1A1A1A]">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#1A1A1A]/50">
                <span>Shipping</span>
                <span className="text-[#1A1A1A]">Complimentary</span>
              </div>
              <div className="flex justify-between text-[#1A1A1A]/50">
                <span>Estimated Tax</span>
                <span className="text-[#1A1A1A]">{formatPrice(taxAmount)}</span>
              </div>
              <div className="border-t border-[#1A1A1A]/6 pt-5 flex justify-between">
                <span className="font-medium text-[#1A1A1A]">Total</span>
                <span className="font-medium text-[#1A1A1A]">{formatPrice(cartTotal)}</span>
              </div>
            </div>

            <Link
              to="/checkout"
              className="flex items-center justify-center gap-2.5 w-full py-4.5 mt-10 bg-[#1A1A1A] text-white text-[10px] font-medium tracking-[0.18em] uppercase hover:bg-[#2D2A26] transition-colors duration-300 group"
              id="checkout-btn"
            >
              PROCEED TO CHECKOUT
              <HiOutlineArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform duration-300" />
            </Link>

            <Link
              to="/products"
              className="flex items-center justify-center w-full py-4.5 mt-3 text-[10px] font-medium tracking-[0.18em] uppercase text-[#1A1A1A]/40 border border-[#1A1A1A]/10 hover:border-[#1A1A1A] hover:text-[#1A1A1A] transition-all duration-300"
            >
              Continue Shopping
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
