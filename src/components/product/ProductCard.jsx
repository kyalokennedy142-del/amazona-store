// src/components/product/ProductCard.jsx
import { Link } from 'react-router-dom';
import { ShoppingCart, Eye, Heart } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';
import { useCartStore } from '../../store/cartStore';
import { memo } from 'react';

function ProductCard({ product }) {
  const { addToCart } = useCartStore();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (product.countInStock > 0) {
      addToCart({ ...product, quantity: 1 });
    }
  };

  return (
    <div className="group relative flex flex-col h-full">
      {/* Image Container */}
      <div 
        onClick={() => window.location.href = `/product/${product.slug}`}
        className="relative aspect-square overflow-hidden rounded-2xl bg-slate-900/50 mb-4 border border-white/5 hover:border-gold/30 transition-all duration-300 cursor-pointer"
      >
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
          onError={(e) => {
            e.target.src = 'https://placehold.co/600x600/1a1a2e/ffd700?text=Product&font=roboto';
          }}
        />
        
        {/* FIXED: Changed bg-linear-to-t to bg-gradient-to-t */}
        <div className="absolute inset-0 bg-linear-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Quick Actions Overlay */}
        <div className="absolute inset-0 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
          <button 
            onClick={handleAddToCart}
            disabled={product.countInStock === 0}
            className="p-3 bg-gold text-slate-950 rounded-full hover:bg-gold-light transition-all duration-200 hover:scale-110 shadow-lg shadow-gold/20 disabled:opacity-50 disabled:cursor-not-allowed z-10"
            title="Add to Cart"
          >
            <ShoppingCart size={18} />
          </button>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              window.location.href = `/product/${product.slug}`;
            }}
            className="p-3 bg-white/10 backdrop-blur-md text-white rounded-full hover:bg-white/20 transition-all duration-200 hover:scale-110 z-10"
            title="Quick View"
          >
            <Eye size={18} />
          </button>
          <button 
            onClick={(e) => e.stopPropagation()}
            className="p-3 bg-white/10 backdrop-blur-md text-white rounded-full hover:bg-white/20 transition-all duration-200 hover:scale-110 z-10"
            title="Wishlist"
          >
            <Heart size={18} />
          </button>
        </div>
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2 pointer-events-none">
          {product.countInStock === 0 && (
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-red-500/20 text-red-400 border border-red-500/30">
              Out of Stock
            </span>
          )}
          {product.countInStock > 0 && product.countInStock <= 5 && (
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-yellow-500/20 text-yellow-400 border border-yellow-500/30">
              Only {product.countInStock} left
            </span>
          )}
        </div>
        
        {product.onSale && (
          <span className="absolute top-3 right-3 inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-gold/20 text-gold border border-gold/30 pointer-events-none">
            Sale
          </span>
        )}
      </div>
      
      {/* Content */}
      <div className="flex-1 flex flex-col">
        <span className="text-xs text-slate-400 uppercase tracking-wider mb-1">
          {product.category}
        </span>
        
        <Link 
          to={`/product/${product.slug}`}
          className="font-semibold text-white line-clamp-2 hover:text-gold transition-colors duration-200 mb-2"
        >
          {product.name}
        </Link>
        
        {/* Rating */}
        {product.rating > 0 && (
          <div className="flex items-center gap-1 mb-3">
            <div className="flex text-gold">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`w-3.5 h-3.5 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-slate-600 fill-current'}`}
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-xs text-slate-400">
              ({product.numReviews || 0})
            </span>
          </div>
        )}
        
        {/* Price & Action */}
        <div className="mt-auto flex items-center justify-between pt-2">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-gold">
              {formatCurrency(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-slate-500 line-through">
                {formatCurrency(product.originalPrice)}
              </span>
            )}
          </div>
          
          {product.countInStock > 0 ? (
            <button 
              onClick={handleAddToCart}
              className="text-sm text-slate-400 hover:text-gold transition-colors duration-200 flex items-center gap-1"
            >
              Add <span className="hidden sm:inline">to Cart</span>
            </button>
          ) : (
            <span className="text-sm text-red-400">Out of Stock</span>
          )}
        </div>
      </div>
    </div>
  );
}

export default memo(ProductCard);