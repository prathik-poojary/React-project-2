import { HiOutlineSearch, HiOutlineX } from 'react-icons/hi';

export default function SearchBar({ value, onChange, placeholder = 'Search' }) {
  return (
    <div className="relative group" id="search-bar">
      <HiOutlineSearch className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-[#1A1A1A]/30 group-focus-within:text-[#1A1A1A] transition-colors duration-300" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-7 pr-8 py-3.5 bg-transparent border-b border-[#1A1A1A]/10 text-sm font-light text-[#1A1A1A] placeholder-[#1A1A1A]/30 focus:outline-none focus:border-[#1A1A1A]/40 transition-colors duration-300"
        id="search-input"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          className="absolute right-0 top-1/2 -translate-y-1/2 p-1 text-[#1A1A1A]/30 hover:text-[#1A1A1A] transition-colors duration-300"
          aria-label="Clear search"
        >
          <HiOutlineX className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
