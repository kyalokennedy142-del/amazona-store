// src/pages/ShopPage.jsx
import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { fetchProducts } from '../services/products';
import ProductGrid from '../components/product/ProductGrid';
import ProductFilter from '../components/product/ProductFilter';
import { SlidersHorizontal, X, Grid3X3, LayoutList } from 'lucide-react';

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  
  // State
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'featured');
  const [priceRange, setPriceRange] = useState({
    min: 0,
    max: 10000,
    value: Number(searchParams.get('maxPrice')) || 10000
  });
  const [viewMode, setViewMode] = useState('grid');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Fetch products
  useEffect(() => {
    let isMounted = true;
    
    const loadProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const data = await fetchProducts();
        
        if (!isMounted) return;
        
        // Handle different API response formats
        let productList = data;
        if (data?.products) productList = data.products;
        if (data?.data) productList = data.data;
        
        // DEBUG: Log first product structure
        if (productList?.[0]) {
          console.log('🔍 First product structure:', Object.keys(productList[0]));
          console.log('🖼️ First product image:', productList[0].image);
        }
        
        setProducts(productList || []);
        
        // Set dynamic price range
        if (productList && productList.length > 0) {
          const prices = productList.map(p => p.price).filter(p => typeof p === 'number');
          if (prices.length > 0) {
            const maxPrice = Math.ceil(Math.max(...prices));
            setPriceRange(prev => ({
              ...prev,
              max: maxPrice + 100,
              value: Math.min(prev.value || maxPrice + 100, maxPrice + 100)
            }));
          }
        }
      } catch (err) {
        console.error('❌ Fetch error:', err);
        if (isMounted) setError(err.message || 'Failed to load products');
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    
    loadProducts();
    return () => { isMounted = false; };
  }, []);

  // Extract categories
  const categories = useMemo(() => {
    if (!products?.length) return [];
    return [...new Set(products.map(p => p.category).filter(Boolean))].sort();
  }, [products]);

  // Filter & sort
  const filteredProducts = useMemo(() => {
    if (!products?.length) return [];
    
    let result = [...products];

    // Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name?.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q)
      );
    }

    // Category
    if (category !== 'All') {
      result = result.filter(p => p.category === category);
    }

    // Price
    result = result.filter(p => {
      const price = typeof p.price === 'number' ? p.price : Number(p.price) || 0;
      return price <= priceRange.value;
    });

    // Sort
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => (a.price || 0) - (b.price || 0)); break;
      case 'price-high':
        result.sort((a, b) => (b.price || 0) - (a.price || 0)); break;
      case 'newest':
        result.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)); break;
      case 'rating':
        result.sort((a, b) => (b.rating || 0) - (a.rating || 0)); break;
      default: break;
    }

    return result;
  }, [products, searchQuery, category, priceRange.value, sortBy]);

  // Update URL
  useEffect(() => {
    const params = new URLSearchParams();
    if (searchQuery) params.set('search', searchQuery);
    if (category !== 'All') params.set('category', category);
    if (sortBy !== 'featured') params.set('sort', sortBy);
    if (priceRange.value < priceRange.max) params.set('maxPrice', priceRange.value);
    setSearchParams(params, { replace: true });
  }, [searchQuery, category, sortBy, priceRange.value, setSearchParams]);

  const handleClearFilters = () => {
    setSearchQuery(''); setCategory('All'); setSortBy('featured');
    setPriceRange(prev => ({ ...prev, value: prev.max }));
    setSearchParams({});
  };

  const hasActiveFilters = searchQuery || category !== 'All' || sortBy !== 'featured';

  // DEBUG: Show raw product data if nothing renders
  if (!loading && !error && filteredProducts.length === 0 && products.length > 0) {
    return (
      <div className="min-h-screen bg-slate-950 p-8">
        <h1 className="text-2xl font-bold text-white mb-4">⚠️ Debug: Products fetched but not rendering</h1>
        <div className="bg-slate-800 rounded-lg p-4 text-sm text-slate-300 space-y-2">
          <p><strong>Total products:</strong> {products.length}</p>
          <p><strong>Filtered:</strong> {filteredProducts.length}</p>
          <p><strong>Filters:</strong> search="{searchQuery}", category="{category}", maxPrice={priceRange.value}</p>
          <p className="mt-4"><strong>First product keys:</strong> {products[0] ? Object.keys(products[0]).join(', ') : 'N/A'}</p>
          <p><strong>First product image:</strong> {products[0]?.image}</p>
          <button 
            onClick={() => window.location.reload()}
            className="mt-4 px-4 py-2 bg-gold text-obsidian rounded hover:bg-gold-light"
          >
            Reload Page
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <div className="bg-slate-900/50 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">Shop All Products</h1>
          <p className="text-slate-400 max-w-2xl">Discover our curated collection of premium products.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 pb-6 border-b border-white/5">
          <div className="flex items-center gap-3">
            <span className="text-slate-400">
              {loading ? 'Loading...' : `${filteredProducts.length} of ${products.length} products`}
            </span>
            {hasActiveFilters && (
              <button onClick={handleClearFilters} className="text-sm text-gold hover:text-gold-light flex items-center gap-1">
                <X size={14} /> Clear
              </button>
            )}
          </div>

          <div className="flex items-center gap-3">
            {/* View Toggle */}
            <div className="hidden sm:flex items-center bg-slate-900/50 rounded-lg p-1 border border-white/10">
              <button onClick={() => setViewMode('grid')} className={`p-2 rounded-md ${viewMode === 'grid' ? 'bg-gold/20 text-gold' : 'text-slate-400'}`}>
                <Grid3X3 size={18} />
              </button>
              <button onClick={() => setViewMode('list')} className={`p-2 rounded-md ${viewMode === 'list' ? 'bg-gold/20 text-gold' : 'text-slate-400'}`}>
                <LayoutList size={18} />
              </button>
            </div>

            {/* Sort */}
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="bg-slate-900/50 border border-white/10 rounded-lg px-4 py-2 text-white text-sm">
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="newest">Newest</option>
              <option value="rating">Top Rated</option>
            </select>

            {/* Mobile Filter Toggle */}
            <button onClick={() => setShowMobileFilters(!showMobileFilters)} className="lg:hidden flex items-center gap-2 px-4 py-2 bg-slate-900/50 border border-white/10 rounded-lg text-white">
              <SlidersHorizontal size={18} /> Filters
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className={`lg:w-64 flex-shrink-0 ${showMobileFilters ? 'block' : 'hidden lg:block'}`}>
            <ProductFilter
              searchQuery={searchQuery} setSearchQuery={setSearchQuery}
              category={category} setCategory={setCategory}
              categories={categories}
              priceRange={priceRange} setPriceRange={setPriceRange}
              sortBy={sortBy} setSortBy={setSortBy}
              onClearFilters={handleClearFilters}
            />
          </aside>

          {/* Products Grid */}
          <main className="flex-1 min-w-0">
            <ProductGrid 
              products={filteredProducts}
              loading={loading}
              error={error}
              viewMode={viewMode}
              emptyMessage={hasActiveFilters ? "No products match your filters." : "No products available."}
            />
          </main>
        </div>
      </div>
    </div>
  );
}