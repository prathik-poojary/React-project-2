import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineHeart, HiOutlineTrash } from 'react-icons/hi';
import { useWishlist } from '../hooks/useWishlist';
import { formatPrice } from '../utils/helpers';

export default function Wishlist() {
  const { wishlistItems, removeFromWishlist, moveToCartFromWishlist } = useWishlist();

  if (wishlistItems.length === 0) {
    return (
      <div className="site-container px-8 sm:px-12 lg:px-16 py-40">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-md mx-auto"
        >
          <HiOutlineHeart className="w-10 h-10 text-[#1A1A1A]/15 mx-auto mb-8" />
          <h1 className="font-serif text-3xl font-light text-[#1A1A1A] italic mb-4">Your Wishlist</h1>
          <p className="text-sm text-[#1A1A1A]/40 mb-12 leading-relaxed font-light">
            Save your favourite pieces here to purchase later.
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
        className="mb-14"
      >
        <div className="luxury-divider mb-6" />
        <h1 className="font-serif text-4xl sm:text-5xl font-light text-[#1A1A1A] tracking-[0.02em] italic mb-3">
          Wishlist
        </h1>
        <p className="text-sm text-[#1A1A1A]/40 font-light">{wishlistItems.length} saved pieces</p>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12 sm:gap-x-8 lg:gap-x-12 lg:gap-y-16">
        <AnimatePresence mode="popLayout">
          {wishlistItems.map((item, index) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: index * 0.06, duration: 0.4 }}
              className="product-card group"
            >
              <Link to={`/products/${item.productId}`}>
                <div className="aspect-[3/4] bg-[#F0EDE8] overflow-hidden flex items-center justify-center p-10">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="product-image-hover w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
              </Link>
              <div className="pt-5 space-y-2">
                <Link to={`/products/${item.productId}`}>
                  <h3 className="text-[13px] font-light text-[#1A1A1A]/80 line-clamp-1 hover:text-[#1A1A1A] transition-colors duration-300">
                    {item.title}
                  </h3>
                </Link>
                <p className="text-[13px] font-medium text-[#1A1A1A]">{formatPrice(item.price)}</p>
                <div className="flex gap-2.5 pt-3">
                  <button
                    onClick={() => moveToCartFromWishlist(item)}
                    className="flex-1 py-3 bg-[#1A1A1A] text-white text-[10px] font-medium tracking-[0.16em] uppercase hover:bg-[#2D2A26] transition-colors duration-300"
                  >
                    Add to Bag
                  </button>
                  <button
                    onClick={() => removeFromWishlist(item.productId)}
                    className="w-11 flex items-center justify-center border border-[#1A1A1A]/12 text-[#1A1A1A]/30 hover:text-[#1A1A1A] hover:border-[#1A1A1A] transition-all duration-300"
                    aria-label="Remove"
                  >
                    <HiOutlineTrash className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
