import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineArrowRight } from 'react-icons/hi';
import HeroSection from '../components/HeroSection';
import ProductCard from '../components/ProductCard';
import { getProducts } from '../services/api';
import { capitalizeFirst } from '../utils/helpers';

const categoryImages = {
  electronics: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=600&q=80&auto=format',
  jewelery: 'https://images.unsplash.com/photo-1515562141589-67f0d569b6e6?w=600&q=80&auto=format',
  "men's clothing": 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80&auto=format',
  "women's clothing": 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=80&auto=format',
};

const sectionVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const products = await getProducts();
        const sorted = [...products].sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));
        setFeatured(sorted.slice(0, 4));
        const cats = [...new Set(products.map((p) => p.category))];
        setCategories(cats);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div>
      {/* Hero */}
      <HeroSection />

      {/* ─── Shop by Category ─── 160px top/bottom spacing */}
      <motion.section
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        className="site-container px-8 sm:px-12 lg:px-16 py-[160px]"
      >
        <div className="text-center mb-16">
          <div className="luxury-divider mx-auto mb-8" />
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-light text-[#1A1A1A] tracking-[0.02em] italic">
            Shop by Category
          </h2>
          <p className="text-[13px] text-[#1A1A1A]/40 mt-4 font-light tracking-wide">
            Explore our curated collections
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                to={`/products?category=${encodeURIComponent(cat)}`}
                className="group relative block aspect-[3/4] overflow-hidden"
                id={`category-link-${cat}`}
              >
                {/* Full-bleed image */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                  style={{ backgroundImage: `url(${categoryImages[cat] || ''})` }}
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-500" />

                {/* Label */}
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                  <h3 className="font-serif text-lg sm:text-xl text-white font-light italic mb-1.5">
                    {capitalizeFirst(cat)}
                  </h3>
                  <span className="text-[10px] tracking-[0.16em] text-white/60 uppercase group-hover:text-white/90 transition-colors duration-300">
                    Explore →
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ─── Curated · Top Rated ─── 160px spacing, 48px grid gap */}
      <motion.section
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        className="site-container px-8 sm:px-12 lg:px-16 pb-[160px]"
      >
        <div className="flex items-end justify-between mb-14 pb-6 border-b border-[#1A1A1A]/6">
          <div>
            <div className="luxury-divider mb-6" />
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-light text-[#1A1A1A] tracking-[0.02em] italic">
              Curated for You
            </h2>
            <p className="text-[13px] text-[#1A1A1A]/40 mt-3 font-light tracking-wide">
              Our most celebrated pieces
            </p>
          </div>
          <Link
            to="/products"
            className="hidden sm:inline-flex items-center gap-2.5 text-[10px] font-medium tracking-[0.18em] uppercase text-[#1A1A1A]/40 hover:text-[#1A1A1A] transition-colors duration-300 group"
          >
            View All
            <HiOutlineArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform duration-300" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12 sm:gap-x-8 lg:gap-x-12 lg:gap-y-16">
            {[...Array(4)].map((_, i) => (
              <div key={i}>
                <div className="aspect-[3/4] animate-shimmer" />
                <div className="pt-5 space-y-2.5">
                  <div className="h-3 w-3/4 animate-shimmer rounded-sm" />
                  <div className="h-3 w-1/3 animate-shimmer rounded-sm" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12 sm:gap-x-8 lg:gap-x-12 lg:gap-y-16">
            {featured.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        )}

        {/* Mobile CTA */}
        <div className="text-center mt-16 sm:hidden">
          <Link
            to="/products"
            className="inline-flex items-center gap-3 px-10 py-4 bg-[#1A1A1A] text-white text-[10px] font-medium tracking-[0.18em] uppercase"
          >
            View All Products
            <HiOutlineArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </motion.section>
    </div>
  );
}
