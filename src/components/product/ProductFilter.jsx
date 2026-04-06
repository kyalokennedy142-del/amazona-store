import { Search, Filter } from 'lucide-react';

export default function ProductFilter({ searchQuery, setSearchQuery, category, setCategory, categories }) {
  return (
    <div className="bg-surface border border-border rounded-xl p-4 space-y-4">
      <div className="flex items-center gap-2">
        <Filter className="text-gold" />
        <h3 className="font-bold text-white">Filters</h3>
      </div>
      
      <div>
        <label className="text-sm text-muted">Search</label>
        <div className="relative mt-1">
          <Search className="absolute left-3 top-2.5 text-muted w-4 h-4" />
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-obsidian border border-border rounded-lg text-white focus:ring-gold outline-none"
          />
        </div>
      </div>

      <div>
        <label className="text-sm text-muted">Category</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full mt-1 p-2 bg-obsidian border border-border rounded-lg text-white focus:ring-gold outline-none"
        >
          <option value="All">All Categories</option>
          {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
        </select>
      </div>
    </div>
  );
}