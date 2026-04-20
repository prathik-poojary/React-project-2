import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import SearchBar from '../components/SearchBar';
import CategoryTabs from '../components/CategoryTabs';
import Filters from '../components/Filters';
import ProductGrid from '../components/ProductGrid';
import { useProducts } from '../hooks/useProducts';
import { useDebounce } from '../hooks/useDebounce';
import { PRICE_RANGES } from '../utils/helpers';

export default function Products() {
  const { products, categories, loading, error, refetch } = useProducts();
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [selectedPriceRange, setSelectedPriceRange] = useState(null);
  const [sortBy, setSortBy] = useState('default');
  const [filtersOpen, setFiltersOpen] = useState(false);

  const debouncedSearch = useDebounce(search, 300);

  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) setSelectedCategory(cat);
  }, [searchParams]);

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    cat ? setSearchParams({ category: cat }) : setSearchParams({});
  };

  const clearFilters = () => {
    setSelectedCategory('');
    setSelectedPriceRange(null);
    setSortBy('default');
    setSearch('');
    setSearchParams({});
  };

  const filteredProducts = useMemo(() => {
    let result = [...products];
    if (debouncedSearch) {
      const q = debouncedSearch.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description?.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }
    if (selectedCategory) result = result.filter((p) => p.category === selectedCategory);
    if (selectedPriceRange !== null) {
      const range = PRICE_RANGES[selectedPriceRange];
      if (range) result = result.filter((p) => p.price >= range.min && p.price < range.max);
    }
    switch (sortBy) {
      case 'price-asc': result.sort((a, b) => a.price - b.price); break;
      case 'price-desc': result.sort((a, b) => b.price - a.price); break;
      case 'rating': result.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0)); break;
      case 'name': result.sort((a, b) => a.title.localeCompare(b.title)); break;
      default: break;
    }
    return result;
  }, [products, debouncedSearch, selectedCategory, selectedPriceRange, sortBy]);

  return (
    <div className="site-container px-8 sm:px-12 lg:px-16 py-14 sm:py-20">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="mb-12"
      >
        <div className="luxury-divider mb-6" />
        <h1 className="font-serif text-4xl sm:text-5xl font-light text-[#1A1A1A] tracking-[0.02em] italic mb-3">
          {selectedCategory
            ? selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)
            : 'All Products'}
        </h1>
        <p className="text-sm text-[#1A1A1A]/40 font-light">
          {loading ? 'Discovering pieces...' : `${filteredProducts.length} pieces`}
        </p>
      </motion.div>

      {/* Search */}
      <div className="mb-12 max-w-md">
        <SearchBar value={search} onChange={setSearch} />
      </div>

      {/* Category Tabs */}
      {categories.length > 0 && (
        <div className="mb-14">
          <CategoryTabs
            categories={categories}
            activeCategory={selectedCategory}
            onCategoryChange={handleCategoryChange}
          />
        </div>
      )}

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row gap-14 lg:gap-20">
        <Filters
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
          selectedPriceRange={selectedPriceRange}
          onPriceRangeChange={setSelectedPriceRange}
          sortBy={sortBy}
          onSortChange={setSortBy}
          onClearFilters={clearFilters}
          isOpen={filtersOpen}
          onToggle={() => setFiltersOpen(!filtersOpen)}
        />
        <div className="flex-1">
          <ProductGrid
            products={filteredProducts}
            loading={loading}
            error={error}
            onRetry={refetch}
          />
        </div>
      </div>
    </div>
  );
}
