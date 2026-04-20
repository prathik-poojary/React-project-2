import { HiOutlineX } from 'react-icons/hi';
import { PRICE_RANGES, SORT_OPTIONS, capitalizeFirst } from '../utils/helpers';

export default function Filters({
  categories,
  selectedCategory,
  onCategoryChange,
  selectedPriceRange,
  onPriceRangeChange,
  sortBy,
  onSortChange,
  onClearFilters,
  isOpen,
  onToggle,
}) {
  const hasActiveFilters = selectedCategory || selectedPriceRange !== null || sortBy !== 'default';

  return (
    <>
      {/* Mobile Toggle */}
      <button
        onClick={onToggle}
        className="lg:hidden text-[10px] font-medium tracking-[0.18em] uppercase text-[#1A1A1A]/50 hover:text-[#1A1A1A] transition-colors duration-300 flex items-center gap-3"
        id="filter-toggle"
      >
        FILTER & SORT
        {hasActiveFilters && <span className="w-1.5 h-1.5 rounded-full bg-[#C4A265]" />}
      </button>

      {/* Filter Panel */}
      <aside className={`${isOpen ? 'block' : 'hidden'} lg:block w-full lg:w-52 shrink-0`}>
        <div className="space-y-12 lg:sticky lg:top-28">
          {/* Close on mobile */}
          <div className="flex items-center justify-between lg:hidden">
            <span className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#1A1A1A]">
              Filters
            </span>
            <button onClick={onToggle} className="p-1 text-[#1A1A1A]/40 hover:text-[#1A1A1A]">
              <HiOutlineX className="w-4 h-4" />
            </button>
          </div>

          {/* Sort */}
          <div>
            <label className="block text-[10px] font-medium tracking-[0.18em] text-[#1A1A1A]/40 mb-5 uppercase">
              Sort By
            </label>
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              className="w-full px-0 py-2 bg-transparent border-b border-[#1A1A1A]/10 text-sm font-light text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]/40 appearance-none cursor-pointer transition-colors duration-300"
              id="sort-select"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>

          {/* Categories */}
          <div>
            <label className="block text-[10px] font-medium tracking-[0.18em] text-[#1A1A1A]/40 mb-5 uppercase">
              Category
            </label>
            <div className="space-y-1">
              <button
                onClick={() => onCategoryChange('')}
                className={`w-full text-left py-2.5 text-sm font-light transition-colors duration-300 ${
                  !selectedCategory ? 'text-[#1A1A1A]' : 'text-[#1A1A1A]/40 hover:text-[#1A1A1A]'
                }`}
                id="filter-category-all"
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => onCategoryChange(cat)}
                  className={`w-full text-left py-2.5 text-sm font-light transition-colors duration-300 capitalize ${
                    selectedCategory === cat ? 'text-[#1A1A1A]' : 'text-[#1A1A1A]/40 hover:text-[#1A1A1A]'
                  }`}
                  id={`filter-category-${cat}`}
                >
                  {capitalizeFirst(cat)}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div>
            <label className="block text-[10px] font-medium tracking-[0.18em] text-[#1A1A1A]/40 mb-5 uppercase">
              Price
            </label>
            <div className="space-y-1">
              <button
                onClick={() => onPriceRangeChange(null)}
                className={`w-full text-left py-2.5 text-sm font-light transition-colors duration-300 ${
                  selectedPriceRange === null ? 'text-[#1A1A1A]' : 'text-[#1A1A1A]/40 hover:text-[#1A1A1A]'
                }`}
                id="filter-price-all"
              >
                All Prices
              </button>
              {PRICE_RANGES.map((range, idx) => (
                <button
                  key={range.label}
                  onClick={() => onPriceRangeChange(idx)}
                  className={`w-full text-left py-2.5 text-sm font-light transition-colors duration-300 ${
                    selectedPriceRange === idx ? 'text-[#1A1A1A]' : 'text-[#1A1A1A]/40 hover:text-[#1A1A1A]'
                  }`}
                  id={`filter-price-${idx}`}
                >
                  {range.label}
                </button>
              ))}
            </div>
          </div>

          {/* Clear */}
          {hasActiveFilters && (
            <button
              onClick={onClearFilters}
              className="text-[11px] tracking-[0.05em] text-[#C4A265] underline underline-offset-4 hover:text-[#A8894F] transition-colors duration-300"
              id="clear-filters"
            >
              Clear all filters
            </button>
          )}
        </div>
      </aside>
    </>
  );
}
