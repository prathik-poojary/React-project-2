import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { HiOutlineCheck, HiOutlineChevronRight, HiOutlineShoppingBag } from 'react-icons/hi';
import { useCart } from '../hooks/useCart';
import { formatPrice } from '../utils/helpers';

const schema = yup.object({
  firstName: yup.string().required('Required'),
  lastName: yup.string().required('Required'),
  email: yup.string().email('Invalid email').required('Required'),
  address: yup.string().required('Required'),
  city: yup.string().required('Required'),
  state: yup.string().required('Required'),
  zipCode: yup.string().matches(/^\d{5}(-\d{4})?$/, 'Invalid ZIP').required('Required'),
  phone: yup.string().required('Required'),
});

export default function Checkout() {
  const { cartItems, subtotal, taxAmount, cartTotal, cartCount, clearCart } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: yupResolver(schema) });

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 1500));
    setOrderPlaced(true);
    clearCart();
  };

  if (cartItems.length === 0 && !orderPlaced) {
    return (
      <div className="site-container px-8 sm:px-12 lg:px-16 py-40 text-center">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-md mx-auto">
          <HiOutlineShoppingBag className="w-10 h-10 text-[#1A1A1A]/15 mx-auto mb-8" />
          <h1 className="font-serif text-3xl font-light text-[#1A1A1A] italic mb-4">Nothing to checkout</h1>
          <p className="text-sm text-[#1A1A1A]/40 mb-12 font-light">Add pieces to your bag first.</p>
          <Link to="/products" className="inline-block px-12 py-4.5 bg-[#1A1A1A] text-white text-[10px] font-medium tracking-[0.18em] uppercase">
            Explore Collection
          </Link>
        </motion.div>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="site-container px-8 sm:px-12 lg:px-16 py-40 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-md mx-auto">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 180 }}
            className="w-20 h-20 rounded-full border border-[#C4A265] flex items-center justify-center mx-auto mb-10"
          >
            <HiOutlineCheck className="w-8 h-8 text-[#C4A265]" />
          </motion.div>
          <h1 className="font-serif text-4xl font-light text-[#1A1A1A] italic mb-5">Thank You</h1>
          <p className="text-sm text-[#1A1A1A]/40 mb-12 leading-relaxed font-light">
            Your order has been confirmed. A confirmation email with details will arrive shortly.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Link to="/" className="px-12 py-4.5 bg-[#1A1A1A] text-white text-[10px] font-medium tracking-[0.18em] uppercase hover:bg-[#2D2A26] transition-colors duration-300">
              Back to Home
            </Link>
            <Link to="/products" className="px-12 py-4.5 border border-[#1A1A1A]/12 text-[10px] font-medium tracking-[0.18em] uppercase text-[#1A1A1A]/50 hover:border-[#1A1A1A] hover:text-[#1A1A1A] transition-all duration-300">
              Continue Shopping
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  const inputClass = (fieldName) =>
    `w-full px-5 py-4 bg-transparent border text-sm font-light text-[#1A1A1A] placeholder-[#1A1A1A]/25 focus:outline-none transition-colors duration-300 ${
      errors[fieldName] ? 'border-[#C15B5B] focus:border-[#C15B5B]' : 'border-[#1A1A1A]/10 focus:border-[#1A1A1A]/40'
    }`;

  return (
    <div className="site-container px-8 sm:px-12 lg:px-16 py-14 sm:py-20">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2.5 text-[11px] text-[#1A1A1A]/30 mb-12 tracking-wider font-light">
        <Link to="/cart" className="hover:text-[#1A1A1A] transition-colors duration-300">Bag</Link>
        <HiOutlineChevronRight className="w-3 h-3" />
        <span className="text-[#1A1A1A]/60">Checkout</span>
      </nav>

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <div className="luxury-divider mb-6" />
        <h1 className="font-serif text-4xl sm:text-5xl font-light text-[#1A1A1A] tracking-[0.02em] italic mb-14">
          Checkout
        </h1>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 lg:gap-24">
        {/* Form */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1, duration: 0.6 }} className="lg:col-span-2">
          <form onSubmit={handleSubmit(onSubmit)} id="checkout-form">
            <div className="space-y-10">
              <h3 className="text-[10px] font-medium tracking-[0.18em] text-[#1A1A1A]/40 uppercase pb-5 border-b border-[#1A1A1A]/6">
                Shipping Information
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] text-[#1A1A1A]/40 mb-3 tracking-wider uppercase font-light">First Name</label>
                  <input {...register('firstName')} className={inputClass('firstName')} placeholder="John" id="input-firstName" />
                  {errors.firstName && <p className="mt-2 text-[11px] text-[#C15B5B] font-light">{errors.firstName.message}</p>}
                </div>
                <div>
                  <label className="block text-[10px] text-[#1A1A1A]/40 mb-3 tracking-wider uppercase font-light">Last Name</label>
                  <input {...register('lastName')} className={inputClass('lastName')} placeholder="Doe" id="input-lastName" />
                  {errors.lastName && <p className="mt-2 text-[11px] text-[#C15B5B] font-light">{errors.lastName.message}</p>}
                </div>
              </div>

              <div>
                <label className="block text-[10px] text-[#1A1A1A]/40 mb-3 tracking-wider uppercase font-light">Email</label>
                <input {...register('email')} type="email" className={inputClass('email')} placeholder="john@example.com" id="input-email" />
                {errors.email && <p className="mt-2 text-[11px] text-[#C15B5B] font-light">{errors.email.message}</p>}
              </div>

              <div>
                <label className="block text-[10px] text-[#1A1A1A]/40 mb-3 tracking-wider uppercase font-light">Phone</label>
                <input {...register('phone')} type="tel" className={inputClass('phone')} placeholder="+1 (555) 123-4567" id="input-phone" />
                {errors.phone && <p className="mt-2 text-[11px] text-[#C15B5B] font-light">{errors.phone.message}</p>}
              </div>

              <div>
                <label className="block text-[10px] text-[#1A1A1A]/40 mb-3 tracking-wider uppercase font-light">Address</label>
                <input {...register('address')} className={inputClass('address')} placeholder="123 Main Street" id="input-address" />
                {errors.address && <p className="mt-2 text-[11px] text-[#C15B5B] font-light">{errors.address.message}</p>}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                <div>
                  <label className="block text-[10px] text-[#1A1A1A]/40 mb-3 tracking-wider uppercase font-light">City</label>
                  <input {...register('city')} className={inputClass('city')} placeholder="New York" id="input-city" />
                  {errors.city && <p className="mt-2 text-[11px] text-[#C15B5B] font-light">{errors.city.message}</p>}
                </div>
                <div>
                  <label className="block text-[10px] text-[#1A1A1A]/40 mb-3 tracking-wider uppercase font-light">State</label>
                  <input {...register('state')} className={inputClass('state')} placeholder="NY" id="input-state" />
                  {errors.state && <p className="mt-2 text-[11px] text-[#C15B5B] font-light">{errors.state.message}</p>}
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-[10px] text-[#1A1A1A]/40 mb-3 tracking-wider uppercase font-light">ZIP Code</label>
                  <input {...register('zipCode')} className={inputClass('zipCode')} placeholder="10001" id="input-zipCode" />
                  {errors.zipCode && <p className="mt-2 text-[11px] text-[#C15B5B] font-light">{errors.zipCode.message}</p>}
                </div>
              </div>
            </div>

            <motion.button
              whileTap={{ scale: 0.99 }}
              type="submit"
              disabled={isSubmitting}
              className="mt-14 w-full py-5 bg-[#1A1A1A] text-white text-[10px] font-medium tracking-[0.18em] uppercase hover:bg-[#2D2A26] transition-colors duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
              id="place-order-btn"
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2.5">
                  <span className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                  Processing...
                </span>
              ) : (
                `PLACE ORDER — ${formatPrice(cartTotal)}`
              )}
            </motion.button>
          </form>
        </motion.div>

        {/* Order Summary */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15, duration: 0.6 }} className="lg:col-span-1">
          <div className="border border-[#1A1A1A]/8 p-10 sm:p-12 sticky top-28">
            <h3 className="text-[10px] font-medium tracking-[0.18em] text-[#1A1A1A]/40 uppercase mb-10">
              Your Order
            </h3>

            <div className="space-y-6 mb-10 pb-10 border-b border-[#1A1A1A]/6">
              {cartItems.map((item) => (
                <div key={item.id} className="flex items-center gap-5">
                  <div className="w-16 h-16 bg-[#F0EDE8] p-2.5 flex items-center justify-center shrink-0">
                    <img src={item.image} alt={item.title} className="w-full h-full object-contain" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[12px] text-[#1A1A1A]/70 line-clamp-1 font-light">{item.title}</p>
                    <p className="text-[11px] text-[#1A1A1A]/30 mt-1 font-light">Qty: {item.quantity}</p>
                  </div>
                  <span className="text-[12px] font-medium text-[#1A1A1A] shrink-0">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-4 text-sm font-light">
              <div className="flex justify-between text-[#1A1A1A]/50">
                <span>Subtotal</span>
                <span className="text-[#1A1A1A]">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#1A1A1A]/50">
                <span>Shipping</span>
                <span className="text-[#1A1A1A]">Complimentary</span>
              </div>
              <div className="flex justify-between text-[#1A1A1A]/50">
                <span>Tax</span>
                <span className="text-[#1A1A1A]">{formatPrice(taxAmount)}</span>
              </div>
              <div className="border-t border-[#1A1A1A]/6 pt-5 flex justify-between">
                <span className="font-medium text-[#1A1A1A]">Total</span>
                <span className="font-medium text-[#1A1A1A]">{formatPrice(cartTotal)}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
