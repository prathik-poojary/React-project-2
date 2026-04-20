import { Link } from 'react-router-dom';
import { FaInstagram, FaPinterest } from 'react-icons/fa';
import { HiOutlineMail } from 'react-icons/hi';

const footerLinks = [
  {
    title: 'SHOP',
    links: [
      { label: 'All Products', to: '/products' },
      { label: 'Electronics', to: '/products?category=electronics' },
      { label: 'Clothing', to: '/products?category=men\'s clothing' },
      { label: 'Jewelry', to: '/products?category=jewelery' },
    ],
  },
  {
    title: 'ACCOUNT',
    links: [
      { label: 'Wishlist', to: '/wishlist' },
      { label: 'Shopping Bag', to: '/cart' },
      { label: 'Checkout', to: '/checkout' },
    ],
  },
  {
    title: 'INFORMATION',
    links: [
      { label: 'About', to: '#' },
      { label: 'Contact', to: '#' },
      { label: 'Shipping & Returns', to: '#' },
      { label: 'Privacy Policy', to: '#' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#1A1A1A]/6">
      <div className="site-container px-8 sm:px-12 lg:px-16 pt-20 pb-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1 mb-6 md:mb-0">
            <Link to="/" className="inline-block mb-8">
              <span className="font-serif text-xl font-medium tracking-[0.06em] text-[#1A1A1A]">
                SHOPELITE
              </span>
            </Link>
            <p className="text-[13px] text-[#1A1A1A]/40 leading-[1.9] mb-8 max-w-xs font-light">
              Curated collections with timeless design and uncompromising quality.
            </p>
            <div className="flex gap-5">
              {[FaInstagram, FaPinterest, HiOutlineMail].map((Icon, i) => (
                <a key={i} href="#" className="text-[#1A1A1A]/25 hover:text-[#1A1A1A] transition-colors duration-300">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="text-[10px] font-medium tracking-[0.2em] text-[#1A1A1A]/40 mb-7 uppercase">
                {section.title}
              </h4>
              <ul className="space-y-3.5">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-[13px] font-light text-[#1A1A1A]/60 hover:text-[#1A1A1A] transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Copyright */}
        <div className="mt-20 pt-8 border-t border-[#1A1A1A]/6 text-center text-[#1A1A1A]/25 text-[11px] tracking-[0.1em] font-light">
          © {new Date().getFullYear()} SHOPELITE. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
