import { motion } from 'framer-motion';
import { HiOutlineMinus, HiOutlinePlus, HiOutlineX } from 'react-icons/hi';
import { formatPrice } from '../utils/helpers';
import { useCart } from '../hooks/useCart';

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <motion.div
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="flex gap-8 py-10 border-b border-[#1A1A1A]/8"
      id={`cart-item-${item.productId}`}
    >
      {/* Image */}
      <div className="w-28 sm:w-36 flex-shrink-0 bg-[#F0EDE8] flex items-center justify-center p-5">
        <img src={item.image} alt={item.title} className="w-full h-full object-contain" />
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-4">
            <h4 className="text-sm font-light text-[#1A1A1A] leading-relaxed pr-4">
              {item.title}
            </h4>
            <button
              onClick={() => removeFromCart(item.productId)}
              className="shrink-0 p-1 text-[#1A1A1A]/25 hover:text-[#1A1A1A] transition-colors duration-300"
              aria-label="Remove"
            >
              <HiOutlineX className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs text-[#1A1A1A]/40 capitalize mt-1.5 font-light">{item.category}</p>
        </div>

        <div className="flex items-end justify-between mt-8">
          {/* Quantity */}
          <div className="flex items-center border border-[#1A1A1A]/12">
            <button
              onClick={() => updateQuantity(item.productId, item.quantity - 1)}
              disabled={item.quantity <= 1}
              className="w-10 h-10 flex items-center justify-center text-[#1A1A1A]/40 hover:text-[#1A1A1A] transition-colors duration-300 disabled:opacity-20"
              aria-label="Decrease"
            >
              <HiOutlineMinus className="w-3 h-3" />
            </button>
            <span className="w-11 text-center text-sm font-light text-[#1A1A1A]">{item.quantity}</span>
            <button
              onClick={() => updateQuantity(item.productId, item.quantity + 1)}
              className="w-10 h-10 flex items-center justify-center text-[#1A1A1A]/40 hover:text-[#1A1A1A] transition-colors duration-300"
              aria-label="Increase"
            >
              <HiOutlinePlus className="w-3 h-3" />
            </button>
          </div>

          <span className="text-sm font-medium text-[#1A1A1A]">
            {formatPrice(item.price * item.quantity)}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
