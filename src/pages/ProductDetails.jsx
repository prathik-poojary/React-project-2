import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  HiStar,
  HiHeart,
  HiOutlineHeart,
  HiOutlineMinus,
  HiOutlinePlus,
  HiOutlineChevronRight,
} from 'react-icons/hi';
import { getProduct } from '../services/api';
import { useCart } from '../hooks/useCart';
import { useWishlist } from '../hooks/useWishlist';
import { formatPrice, capitalizeFirst } from '../utils/helpers';

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [imageLoaded, setImageLoaded] = useState(false);

  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        setError(null);
        setImageLoaded(false);
        setQuantity(1);
        const data = await getProduct(id);
        setProduct(data);
      } catch (err) {
        setError(err.message || 'Failed to load product');
      } finally {
        setLoading(false);
      }
    };
    load();
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) {
    return (
      <div className="site-container px-8 sm:px-12 lg:px-16 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <div className="aspect-[3/4] animate-shimmer" />
          <div className="space-y-8 py-10">
            <div className="h-3 w-1/4 animate-shimmer rounded-sm" />
            <div className="h-10 w-3/4 animate-shimmer rounded-sm" />
            <div className="h-6 w-1/4 animate-shimmer rounded-sm" />
            <div className="h-28 animate-shimmer rounded-sm" />
            <div className="h-14 w-1/2 animate-shimmer rounded-sm" />
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="site-container px-8 sm:px-12 lg:px-16 py-40 text-center">
        <h2 className="font-serif text-2xl font-light text-[#1A1A1A] mb-3 italic">Product not found</h2>
        <p className="text-sm text-[#1A1A1A]/40 mb-10 font-light">{error}</p>
        <Link to="/products" className="px-10 py-4 bg-[#1A1A1A] text-white text-[10px] font-medium tracking-[0.18em] uppercase">
          Back to Shop
        </Link>
      </div>
    );
  }

  if (!product) return null;
  const wishlisted = isInWishlist(product.id);

  return (
    <div className="site-container px-8 sm:px-12 lg:px-16 py-14 sm:py-20">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2.5 text-[11px] text-[#1A1A1A]/30 mb-12 tracking-wider font-light" id="breadcrumb">
        <Link to="/" className="hover:text-[#1A1A1A] transition-colors duration-300">Home</Link>
        <HiOutlineChevronRight className="w-3 h-3" />
        <Link to="/products" className="hover:text-[#1A1A1A] transition-colors duration-300">Shop</Link>
        <HiOutlineChevronRight className="w-3 h-3" />
        <span className="text-[#1A1A1A]/60 truncate max-w-[200px]">{product.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="relative aspect-[3/4] bg-[#F0EDE8] flex items-center justify-center p-12 lg:p-20"
        >
          {!imageLoaded && <div className="absolute inset-0 animate-shimmer" />}
          <img
            src={product.image}
            alt={product.title}
            className={`w-full h-full object-contain transition-opacity duration-600 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setImageLoaded(true)}
          />
        </motion.div>

        {/* Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="py-4 lg:py-10"
        >
          {/* Category */}
          <span className="text-[10px] font-medium tracking-[0.2em] text-[#C4A265] uppercase mb-6 block">
            {capitalizeFirst(product.category)}
          </span>

          {/* Title */}
          <h1 className="font-serif text-3xl sm:text-4xl font-light text-[#1A1A1A] leading-[1.2] tracking-[0.01em] italic mb-6" id="product-title">
            {product.title}
          </h1>

          {/* Price */}
          <div className="text-xl font-medium text-[#1A1A1A] mb-8" id="product-price">
            {formatPrice(product.price)}
          </div>

          {/* Rating */}
          <div className="flex items-center gap-3 mb-10">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <HiStar
                  key={i}
                  className={`w-3.5 h-3.5 ${
                    i < Math.round(product.rating?.rate || 0)
                      ? 'text-[#C4A265]'
                      : 'text-[#1A1A1A]/10'
                  }`}
                />
              ))}
            </div>
            <span className="text-[11px] text-[#1A1A1A]/40 font-light">
              {product.rating?.rate} · {product.rating?.count} reviews
            </span>
          </div>

          {/* Description */}
          <div className="border-t border-[#1A1A1A]/6 pt-10 mb-10">
            <p className="text-[13px] text-[#1A1A1A]/60 leading-[2] font-light">
              {product.description}
            </p>
          </div>

          {/* Quantity */}
          <div className="mb-10">
            <label className="block text-[10px] font-medium tracking-[0.18em] text-[#1A1A1A]/40 mb-5 uppercase">
              Quantity
            </label>
            <div className="inline-flex items-center border border-[#1A1A1A]/12">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
                className="w-12 h-12 flex items-center justify-center text-[#1A1A1A]/40 hover:text-[#1A1A1A] transition-colors duration-300 disabled:opacity-20"
                aria-label="Decrease"
              >
                <HiOutlineMinus className="w-3.5 h-3.5" />
              </button>
              <span className="w-14 text-center text-sm font-light text-[#1A1A1A]">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-12 h-12 flex items-center justify-center text-[#1A1A1A]/40 hover:text-[#1A1A1A] transition-colors duration-300"
                aria-label="Increase"
              >
                <HiOutlinePlus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 mb-12">
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={() => addToCart(product, quantity)}
              className="flex-1 py-4.5 bg-[#1A1A1A] text-white text-[10px] font-medium tracking-[0.18em] uppercase hover:bg-[#2D2A26] transition-colors duration-400"
              id="add-to-cart-btn"
            >
              ADD TO BAG
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={() => wishlisted ? removeFromWishlist(product.id) : addToWishlist(product)}
              className={`px-10 py-4.5 text-[10px] font-medium tracking-[0.18em] uppercase border transition-all duration-300 flex items-center justify-center gap-2.5 ${
                wishlisted
                  ? 'border-[#1A1A1A] text-[#1A1A1A]'
                  : 'border-[#1A1A1A]/15 text-[#1A1A1A]/50 hover:border-[#1A1A1A] hover:text-[#1A1A1A]'
              }`}
              id="wishlist-toggle-btn"
            >
              {wishlisted ? <HiHeart className="w-4 h-4" /> : <HiOutlineHeart className="w-4 h-4" />}
              {wishlisted ? 'SAVED' : 'SAVE'}
            </motion.button>
          </div>

          {/* Details */}
          <div className="border-t border-[#1A1A1A]/6 pt-10 space-y-3.5">
            {[
              'Complimentary shipping on orders over $50',
              '30-day easy returns & exchanges',
              'Secure, encrypted checkout',
            ].map((info) => (
              <p key={info} className="text-[11px] text-[#1A1A1A]/35 flex items-center gap-3 font-light">
                <span className="w-1 h-1 rounded-full bg-[#C4A265]" />
                {info}
              </p>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
