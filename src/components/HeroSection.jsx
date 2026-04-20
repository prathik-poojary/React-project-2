import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { HiOutlineArrowRight } from 'react-icons/hi';
import 'swiper/css';
import 'swiper/css/pagination';

const slides = [
  {
    title: 'New Arrivals',
    subtitle: 'Discover the latest in premium electronics — engineered for the modern connoisseur.',
    cta: 'SHOP ELECTRONICS',
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=1920&q=80&auto=format',
  },
  {
    title: 'Spring Collection',
    subtitle: 'Refined essentials crafted with intention — where timeless meets contemporary.',
    cta: 'EXPLORE COLLECTION',
    category: "men's clothing",
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1920&q=80&auto=format',
  },
  {
    title: 'Fine Jewelry',
    subtitle: 'Timeless artistry. Each piece tells a story of elegance and precision craftsmanship.',
    cta: 'DISCOVER PIECES',
    category: 'jewelery',
    image: 'https://images.unsplash.com/photo-1515562141589-67f0d569b6e6?w=1920&q=80&auto=format',
  },
];

export default function HeroSection() {
  return (
    <section id="hero-section">
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 6000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop
        speed={1200}
        className="w-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative h-[85vh] min-h-[600px] max-h-[900px] overflow-hidden">
              {/* Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${slide.image})` }}
              />

              {/* Dark Overlay */}
              <div className="hero-overlay absolute inset-0" />

              {/* Content */}
              <div className="relative z-10 h-full flex items-center">
                <div className="site-container w-full px-8 sm:px-12 lg:px-16">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="max-w-xl"
                  >
                    {/* Decorative Line */}
                    <div className="luxury-divider mb-8" />

                    <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-light text-white leading-[1.05] mb-6 italic">
                      {slide.title}
                    </h1>

                    <p className="text-[15px] text-white/70 mb-12 max-w-md leading-[1.8] font-light">
                      {slide.subtitle}
                    </p>

                    <div className="flex flex-wrap gap-4">
                      <Link
                        to={`/products?category=${encodeURIComponent(slide.category)}`}
                        className="inline-flex items-center gap-3 px-10 py-4 bg-white text-[#1A1A1A] text-[11px] font-medium tracking-[0.16em] uppercase hover:bg-white/90 transition-all duration-400 group"
                      >
                        {slide.cta}
                        <HiOutlineArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform duration-300" />
                      </Link>
                      <Link
                        to="/products"
                        className="inline-flex items-center gap-3 px-10 py-4 text-[11px] font-medium tracking-[0.16em] uppercase text-white/80 border border-white/25 hover:bg-white/10 hover:border-white/50 transition-all duration-400"
                      >
                        VIEW ALL
                      </Link>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
