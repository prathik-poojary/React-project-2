import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiHeart, HiOutlineHeart } from 'react-icons/hi';
import { useCart } from '../hooks/useCart';
import { useWishlist } from '../hooks/useWishlist';
import { formatPrice } from '../utils/helpers';

export default function ProductCard({ product, index = 0 }) {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const wishlisted = isInWishlist(product.id);

  const handleWishlistToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    wishlisted ? removeFromWishlist(product.id) : addToWishlist(product);
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link
        to={`/products/${product.id}`}
        className="product-card group block"
        id={`product-card-${product.id}`}
      >
        {/* Image Container */}
        <div className="relative aspect-[3/4] bg-[#F0EDE8] overflow-hidden">
          <img
            src={product.image}
            alt={product.title}
            className="product-image-hover w-full h-full object-contain p-10 sm:p-12"
            loading="lazy"
          />

          {/* Quick View Label */}
          <div className="quick-view-label absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
            <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-[#1A1A1A] bg-white/90 backdrop-blur-sm px-5 py-2.5">
              QUICK VIEW
            </span>
          </div>

          {/* Wishlist Toggle */}
          <button
            onClick={handleWishlistToggle}
            className={`absolute top-5 right-5 p-2 transition-all duration-300 ${
              wishlisted
                ? 'text-[#1A1A1A]'
                : 'text-[#1A1A1A]/30 hover:text-[#1A1A1A] opacity-0 group-hover:opacity-100'
            }`}
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            {wishlisted ? <HiHeart className="w-5 h-5" /> : <HiOutlineHeart className="w-5 h-5" />}
          </button>

          {/* Add to Bag - slides up on hover */}
          <button
            onClick={handleAddToCart}
            className="add-to-bag-slide absolute bottom-0 left-0 right-0 py-4 bg-[#1A1A1A] text-center text-[10px] font-medium tracking-[0.18em] text-white uppercase"
            aria-label="Add to bag"
          >
            ADD TO BAG
          </button>
        </div>

        {/* Content */}
        <div className="pt-5 pb-2 space-y-2">
          <h3 className="text-[13px] font-light text-[#1A1A1A]/80 leading-relaxed line-clamp-1 group-hover:text-[#1A1A1A] transition-colors duration-300">
            {product.title}
          </h3>
          <p className="text-[13px] font-medium text-[#1A1A1A] tracking-[0.02em]">
            {formatPrice(product.price)}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
