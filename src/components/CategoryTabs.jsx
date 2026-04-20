import { capitalizeFirst } from '../utils/helpers';

export default function CategoryTabs({ categories, activeCategory, onCategoryChange }) {
  const allTabs = ['all', ...categories];

  return (
    <div className="flex gap-8 sm:gap-10 overflow-x-auto pb-1 border-b border-[#1A1A1A]/8" id="category-tabs">
      {allTabs.map((cat) => {
        const isActive = cat === 'all' ? !activeCategory : activeCategory === cat;
        return (
          <button
            key={cat}
            onClick={() => onCategoryChange(cat === 'all' ? '' : cat)}
            className={`relative pb-5 text-[11px] tracking-[0.14em] whitespace-nowrap transition-colors duration-300 uppercase ${
              isActive
                ? 'text-[#1A1A1A] font-medium'
                : 'text-[#1A1A1A]/30 hover:text-[#1A1A1A]/60 font-normal'
            }`}
            id={`tab-${cat}`}
          >
            {cat === 'all' ? 'All' : capitalizeFirst(cat)}
            {isActive && (
              <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#1A1A1A]" />
            )}
          </button>
        );
      })}
    </div>
  );
}
