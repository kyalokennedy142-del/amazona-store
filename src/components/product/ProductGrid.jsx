// src/components/product/ProductGrid.jsx
import ProductCard from './ProductCard';
import { Package, Loader2, AlertCircle, ShoppingBag } from 'lucide-react';

export default function ProductGrid({ 
  products, 
  loading = false, 
  error = null,
  emptyMessage = "No products found matching your criteria."
}) {
  // Loading State
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {[...Array(8)].map((_, i) => (
          <div 
            key={i} 
            className="bg-slate-900/30 border border-white/5 rounded-2xl p-4 animate-pulse"
            style={{ animationDelay: `${i * 50}ms` }}
          >
            <div className="aspect-square bg-slate-800/50 rounded-xl mb-4" />
            <div className="h-4 bg-slate-800/50 rounded w-3/4 mb-3" />
            <div className="h-3 bg-slate-800/50 rounded w-1/2 mb-4" />
            <div className="flex items-center justify-between">
              <div className="h-6 bg-slate-800/50 rounded w-20" />
              <div className="h-8 bg-slate-800/50 rounded w-24" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="min-h-[400px] flex flex-col items-center justify-center px-4 text-center">
        <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center mb-6 animate-bounce">
          <AlertCircle size={40} className="text-red-400" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-3">Something went wrong</h3>
        <p className="text-slate-400 mb-8 max-w-md">{error}</p>
        <button 
          onClick={() => window.location.reload()}
          className="inline-flex items-center gap-2 px-6 py-3 bg-gold text-slate-950 font-semibold rounded-full hover:bg-gold-light transition-all duration-200 hover:scale-105 shadow-lg shadow-gold/20"
        >
          <Loader2 size={18} className="animate-spin" />
          Try Again
        </button>
      </div>
    );
  }

  // Empty State
  if (!products || products.length === 0) {
    return (
      <div className="min-h-[400px] flex flex-col items-center justify-center px-4 text-center">
        <div className="w-24 h-24 bg-slate-800/50 rounded-full flex items-center justify-center mb-6">
          <Package size={48} className="text-slate-500" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-3">No products found</h3>
        <p className="text-slate-400 mb-8 max-w-md">{emptyMessage}</p>
        <button 
          onClick={() => window.location.href = '/shop'}
          className="inline-flex items-center gap-2 px-6 py-3 border-2 border-gold/50 text-gold font-semibold rounded-full hover:bg-gold/10 transition-all duration-200 hover:scale-105"
        >
          <ShoppingBag size={18} />
          Browse All Products
        </button>
      </div>
    );
  }

  // Success State - Using Tailwind's built-in animation
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product, index) => (
        <div 
          key={product._id} 
          className="opacity-0 animate-fade-in-up"
          style={{ animationDelay: `${index * 50}ms`, animationFillMode: 'forwards' }}
        >
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  );
}