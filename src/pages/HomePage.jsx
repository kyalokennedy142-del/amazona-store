// src/pages/HomePage.jsx
import { useState, useEffect } from 'react';
import { fetchFeaturedProducts } from '../services/products';
import ProductCard from '../components/product/ProductCard';
import { Link } from 'react-router-dom';
import { Loader2, AlertCircle, ShoppingBag, Truck, ShieldCheck, RotateCcw, Sparkles } from 'lucide-react';

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await fetchFeaturedProducts(8); // Load only 8 featured products
        setProducts(data);
      } catch (err) {
        setError('Failed to load products. Is the backend running?');
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center px-4">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-purple-500/20 border-t-purple-400 rounded-full animate-spin" />
          <div className="absolute inset-0 w-16 h-16 border-4 border-transparent border-t-pink-500/50 rounded-full animate-spin" 
               style={{ animationDirection: 'reverse', animationDuration: '1.5s' }} />
        </div>
        <p className="mt-6 text-purple-300 text-lg font-medium animate-pulse">Loading amazing products...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center px-4 text-center">
        <div className="w-24 h-24 bg-red-500/10 rounded-full flex items-center justify-center mb-6 animate-bounce">
          <AlertCircle size={48} className="text-red-400" />
        </div>
        <h2 className="text-3xl font-bold text-white mb-3">Something went wrong</h2>
        <p className="text-gray-400 mb-8 max-w-md">{error}</p>
        <button 
          onClick={() => window.location.reload()}
          className="px-8 py-4 bg-purple-600 text-white font-semibold rounded-full hover:bg-purple-500 transition-all duration-300 shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 hover:scale-105 flex items-center gap-2"
        >
          <Loader2 size={20} className="animate-spin" />
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 relative overflow-hidden">
      {/* Background Effects */}
      <div className="fixed inset-0 bg-linear-to-br from-slate-950 via-purple-950/20 to-slate-950" />
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-125 h-125 bg-purple-600/10 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-125 h-125 bg-indigo-600/10 rounded-full blur-[100px] animate-pulse delay-1000" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-16 md:space-y-24">
        
        {/* Hero Section */}
        <section className="text-center py-8 md:py-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-400/20 rounded-full mb-6 backdrop-blur-sm">
            <Sparkles size={16} className="text-purple-300" />
            <span className="text-purple-200 text-sm font-medium">New arrivals just dropped</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight tracking-tight">
            <span className="bg-clip-text text-transparent bg-linear-to-r from-purple-300 via-pink-300 to-purple-300">
              Welcome to Amazona
            </span>
          </h1>

          <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Discover premium tech & lifestyle products at unbeatable prices. 
            Quality you can trust, delivered to your door.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link 
              to="/shop" 
              className="group px-8 py-4 bg-linear-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-full hover:from-purple-500 hover:to-pink-500 transition-all duration-300 shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 hover:scale-105 flex items-center gap-2"
            >
              Shop Now
              <ShoppingBag size={18} className="group-hover:rotate-12 transition-transform" />
            </Link>
            <Link 
              to="/categories" 
              className="px-8 py-4 bg-white/5 text-slate-200 font-semibold rounded-full hover:bg-white/10 transition-all duration-300 border border-white/10 hover:border-purple-400/50 backdrop-blur-sm"
            >
              Browse Categories
            </Link>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center gap-8 mt-12">
            <div className="flex items-center gap-2 text-slate-400 text-sm">
              <Truck size={18} className="text-green-400" />
              <span>Free Shipping $100+</span>
            </div>
            <div className="flex items-center gap-2 text-slate-400 text-sm">
              <RotateCcw size={18} className="text-green-400" />
              <span>30-Day Returns</span>
            </div>
            <div className="flex items-center gap-2 text-slate-400 text-sm">
              <ShieldCheck size={18} className="text-green-400" />
              <span>Secure Checkout</span>
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Featured Products</h2>
              <p className="text-slate-400">Handpicked favorites just for you</p>
            </div>
            <Link 
              to="/shop" 
              className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors font-medium group"
            >
              View All Products
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product, index) => (
              <div 
                key={product._id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 75}ms`, animationFillMode: 'both' }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>

          {products.length === 0 && (
            <div className="text-center py-16 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
              <ShoppingBag size={48} className="text-slate-500 mx-auto mb-4" />
              <p className="text-slate-400 text-lg">No products available yet.</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}