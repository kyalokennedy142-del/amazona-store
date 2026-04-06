// src/pages/NotFoundPage.jsx
import { Link } from 'react-router-dom';
import { ArrowLeft, Search, Package } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      {/* 404 Illustration */}
      <div className="relative mb-8">
        <div className="w-32 h-32 bg-linear-to-br from-gold/20 to-orange-400/20 rounded-full flex items-center justify-center mb-4 animate-pulse">
          <span className="text-6xl font-bold gradient-text">404</span>
        </div>
        <div className="absolute -top-2 -right-2 w-8 h-8 bg-gold rounded-full flex items-center justify-center">
          <Search size={16} className="text-obsidian" />
        </div>
      </div>

      {/* Message */}
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
        Page Not Found
      </h1>
      <p className="text-muted text-lg max-w-md mb-8">
        The page you're looking for doesn't exist or has been moved. 
        Let's get you back on track.
      </p>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link 
          to="/" 
          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gold text-obsidian font-semibold rounded-lg hover:bg-gold-light transition shadow-lg shadow-gold/20"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>
        <Link 
          to="/shop" 
          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/10 text-white font-semibold rounded-lg hover:bg-white/20 transition border border-white/20"
        >
          <Package size={18} />
          Browse Products
        </Link>
      </div>

      {/* Helpful Links */}
      <div className="mt-12 pt-8 border-t border-border/50 w-full max-w-lg">
        <p className="text-muted text-sm mb-4">Popular pages:</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/shop" className="text-gold hover:text-gold-light text-sm transition">Shop</Link>
          <span className="text-border">•</span>
          <Link to="/cart" className="text-gold hover:text-gold-light text-sm transition">Cart</Link>
          <span className="text-border">•</span>
          <Link to="/profile" className="text-gold hover:text-gold-light text-sm transition">Profile</Link>
          <span className="text-border">•</span>
          <Link to="/signin" className="text-gold hover:text-gold-light text-sm transition">Sign In</Link>
        </div>
      </div>
    </div>
  );
}