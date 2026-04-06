// src/components/product/ProductFilter.jsx
import { Search, Filter, SlidersHorizontal, X } from 'lucide-react';

export default function ProductFilter({ 
  searchQuery, 
  setSearchQuery, 
  category, 
  setCategory, 
  categories = [],
  priceRange,
  setPriceRange,
  sortBy,
  setSortBy,
  onClearFilters 
}) {
  const sortOptions = [
    { value: 'featured', label: 'Featured' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'newest', label: 'Newest First' },
    { value: 'rating', label: 'Top Rated' },
  ];

  const hasActiveFilters = searchQuery || category !== 'All';

  return (
    <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6 space-y-6 sticky top-24">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-white/10">
        <div className="flex items-center gap-2 text-gold">
          <Filter size={20} />
          <h3 className="font-bold text-white text-lg">Filters</h3>
        </div>
        {hasActiveFilters && onClearFilters && (
          <button 
            onClick={onClearFilters}
            className="text-xs text-slate-400 hover:text-gold transition-colors duration-200 flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-white/5"
          >
            <X size={14} /> Clear All
          </button>
        )}
      </div>
      
      {/* Search */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
          <Search size={16} className="text-slate-400" /> 
          Search
        </label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
          <input
            type="search"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-800/50 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold/50 transition-all duration-200"
            aria-label="Search products"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      {/* Category */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
          <SlidersHorizontal size={16} className="text-slate-400" /> 
          Category
        </label>
        <div className="space-y-2">
          <button
            onClick={() => setCategory('All')}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-sm transition-all duration-200 ${
              category === 'All' 
                ? 'bg-gold/20 text-gold border border-gold/30' 
                : 'bg-slate-800/30 text-slate-300 hover:bg-slate-800/50 border border-transparent'
            }`}
          >
            All Categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm transition-all duration-200 ${
                category === cat 
                  ? 'bg-gold/20 text-gold border border-gold/30' 
                  : 'bg-slate-800/30 text-slate-300 hover:bg-slate-800/50 border border-transparent'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      {priceRange && (
        <div className="space-y-3">
          <label className="text-sm font-medium text-slate-300">
            Max Price: <span className="text-gold">${priceRange.value}</span>
          </label>
          <input
            type="range"
            min={priceRange.min}
            max={priceRange.max}
            value={priceRange.value}
            onChange={(e) => setPriceRange({ ...priceRange, value: Number(e.target.value) })}
            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-gold"
            style={{
              background: `linear-gradient(to right, #ffd700 0%, #ffd700 ${((priceRange.value - priceRange.min) / (priceRange.max - priceRange.min)) * 100}%, #334155 ${((priceRange.value - priceRange.min) / (priceRange.max - priceRange.min)) * 100}%, #334155 100%)`
            }}
          />
          <div className="flex justify-between text-xs text-slate-500">
            <span>${priceRange.min}</span>
            <span>${priceRange.max}</span>
          </div>
        </div>
      )}

      {/* Sort By */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-300">Sort By</label>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="w-full px-4 py-2.5 bg-slate-800/50 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold/50 transition-all duration-200 appearance-none cursor-pointer"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2394a3b8'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'right 12px center',
            backgroundSize: '16px'
          }}
          aria-label="Sort products"
        >
          {sortOptions.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-slate-800">
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {/* Active Filters */}
      {hasActiveFilters && (
        <div className="pt-4 border-t border-white/10">
          <p className="text-xs text-slate-500 mb-2">Active Filters:</p>
          <div className="flex flex-wrap gap-2">
            {searchQuery && (
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-800 text-xs text-slate-300 border border-white/10">
                "{searchQuery}"
                <button onClick={() => setSearchQuery('')} className="hover:text-gold">
                  <X size={12} />
                </button>
              </span>
            )}
            {category !== 'All' && (
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-800 text-xs text-slate-300 border border-white/10">
                {category}
                <button onClick={() => setCategory('All')} className="hover:text-gold">
                  <X size={12} />
                </button>
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}