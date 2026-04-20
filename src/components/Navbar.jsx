import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineShoppingBag, HiOutlineHeart, HiOutlineMenu, HiOutlineX } from 'react-icons/hi';
import { useCart } from '../hooks/useCart';
import { useWishlist } from '../hooks/useWishlist';

const navLinks = [
  { to: '/', label: 'HOME' },
  { to: '/products', label: 'SHOP' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();

  return (
    <header className="sticky top-0 z-50 nav-glass">
      <nav className="site-container px-8 sm:px-12 lg:px-16">
        <div className="flex items-center justify-between h-[72px]">
          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 -ml-2 text-[#1A1A1A]/60 hover:text-[#1A1A1A] transition-colors duration-300"
            id="mobile-menu-toggle"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <HiOutlineX className="w-5 h-5" /> : <HiOutlineMenu className="w-5 h-5" />}
          </button>

          {/* Left Nav */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                id={`nav-${link.label.toLowerCase()}`}
                className={({ isActive }) =>
                  `text-[11px] font-medium tracking-[0.18em] transition-colors duration-300 ${
                    isActive ? 'text-[#1A1A1A]' : 'text-[#1A1A1A]/40 hover:text-[#1A1A1A]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Center Logo */}
          <Link to="/" className="absolute left-1/2 -translate-x-1/2" id="nav-logo">
            <span className="font-serif text-2xl sm:text-[28px] font-medium tracking-[0.06em] text-[#1A1A1A]">
              SHOPELITE
            </span>
          </Link>

          {/* Right Icons */}
          <div className="flex items-center gap-5">
            <NavLink
              to="/wishlist"
              id="nav-wishlist"
              className={({ isActive }) =>
                `relative p-1.5 transition-colors duration-300 ${
                  isActive ? 'text-[#1A1A1A]' : 'text-[#1A1A1A]/40 hover:text-[#1A1A1A]'
                }`
              }
            >
              <HiOutlineHeart className="w-[21px] h-[21px] stroke-[1.3]" />
              {wishlistCount > 0 && (
                <motion.span
                  key={wishlistCount}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="notification-dot"
                />
              )}
            </NavLink>

            <NavLink
              to="/cart"
              id="nav-cart"
              className={({ isActive }) =>
                `relative p-1.5 transition-colors duration-300 ${
                  isActive ? 'text-[#1A1A1A]' : 'text-[#1A1A1A]/40 hover:text-[#1A1A1A]'
                }`
              }
            >
              <HiOutlineShoppingBag className="w-[21px] h-[21px] stroke-[1.3]" />
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="notification-dot"
                />
              )}
            </NavLink>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden border-t border-[#1A1A1A]/5"
          >
            <div className="px-8 py-8 space-y-1.5 bg-[#F9F9F9]">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `block py-3 text-[11px] font-medium tracking-[0.18em] transition-colors duration-300 ${
                      isActive ? 'text-[#1A1A1A]' : 'text-[#1A1A1A]/40 hover:text-[#1A1A1A]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
