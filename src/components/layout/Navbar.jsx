// src/components/layout/Navbar.jsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, LogOut, Menu, X, ChevronDown } from 'lucide-react';
import { useCartStore } from '../../store/cartStore';
import { useAuthStore } from '../../store/authStore';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  
  const itemCount = useCartStore((state) => state.items.length);
  const { user, isAuthenticated, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleSignOut = () => {
    logout();
    navigate('/');
    setUserMenuOpen(false);
  };

  return (
    <nav className="bg-obsidian/95 backdrop-blur-sm border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <Link 
            to="/" 
            className="text-2xl font-bold gradient-text hover:opacity-90 transition flex items-center gap-2"
          >
            <span className="text-gold">⚡</span>
            Amazona
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link to="/shop" className="text-muted hover:text-white transition font-medium">Shop</Link>
            <Link to="/contact" className="text-muted hover:text-white transition font-medium">Contact</Link>
            
            <Link to="/faq" className="text-muted hover:text-white transition font-medium">FAQ</Link>
            <Link to="/shipping" className="text-muted hover:text-white transition font-medium">Shipping</Link>
            <Link to="/returns" className="text-muted hover:text-white transition font-medium">Returns</Link>

            
            {isAuthenticated && user?.isAdmin && (
              <Link to="/admin" className="text-muted hover:text-white transition font-medium">Admin</Link>
            )}
          </div>
          
          {/* Right Side Actions */}
          <div className="flex items-center gap-2 md:gap-4">
            
            {/* Search (Desktop) */}
            <div className="hidden lg:block relative">
              <input 
                type="search" 
                placeholder="Search products..." 
                className="w-48 xl:w-64 px-4 py-2 pl-10 bg-obsidian border border-border rounded-lg text-white placeholder-muted focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition"
              />
              <span className="absolute left-3 top-2.5 text-muted">🔍</span>
            </div>
            
            {/* Auth Section */}
            {isAuthenticated ? (
              <div className="relative">
                {/* User Menu Trigger */}
                <button 
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 text-muted hover:text-white transition p-2 rounded-lg hover:bg-border"
                  aria-label="User menu"
                >
                  <div className="w-8 h-8 bg-linear-to-br from-gold to-orange-400 rounded-full flex items-center justify-center text-obsidian font-bold text-sm">
                    {user?.name?.charAt(0) || 'U'}
                  </div>
                  <span className="hidden lg:inline text-sm font-medium">{user?.name?.split(' ')[0]}</span>
                  <ChevronDown size={14} className={`transition ${userMenuOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {/* User Dropdown */}
                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-surface border border-border rounded-xl shadow-lg py-2 animate-fade-in-up">
                    <Link to="/profile" className="block px-4 py-2 text-sm text-muted hover:text-white hover:bg-border transition" onClick={() => setUserMenuOpen(false)}>
                      My Profile
                    </Link>
                    <Link to="/my-orders" className="block px-4 py-2 text-sm text-muted hover:text-white hover:bg-border transition" onClick={() => setUserMenuOpen(false)}>
                      Order History
                    </Link>
                    {user?.isAdmin && (
                      <Link to="/admin" className="block px-4 py-2 text-sm text-muted hover:text-white hover:bg-border transition" onClick={() => setUserMenuOpen(false)}>
                        Admin Dashboard
                      </Link>
                    )}
                    <hr className="my-2 border-border" />
                    <button 
                      onClick={handleSignOut}
                      className="w-full text-left px-4 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 transition flex items-center gap-2"
                    >
                      <LogOut size={14} /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link 
                to="/signin" 
                className="flex items-center gap-2 text-muted hover:text-white transition p-2 rounded-lg hover:bg-border"
              >
                <User size={18} />
                <span className="hidden sm:inline text-sm font-medium">Sign In</span>
              </Link>
            )}
            
            {/* Cart */}
            <Link 
              to="/cart" 
              className="relative flex items-center gap-2 text-muted hover:text-white transition p-2 rounded-lg hover:bg-border group"
              aria-label={`Shopping cart with ${itemCount} items`}
            >
              <ShoppingCart size={18} className="group-hover:text-gold transition" />
              <span className="hidden sm:inline text-sm font-medium">Cart</span>
              
              {/* Dynamic Badge */}
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-linear-to-r from-gold to-orange-400 text-obsidian text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center shadow-glow">
                  {itemCount > 9 ? '9+' : itemCount}
                </span>
              )}
            </Link>
            
            {/* Mobile Menu Toggle */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-muted hover:text-white transition rounded-lg hover:bg-border"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-obsidian/95 backdrop-blur-sm animate-fade-in-up">
          <div className="container mx-auto px-4 py-4 space-y-2">
            {/* Mobile Search */}
            <div className="relative mb-4">
              <input 
                type="search" 
                placeholder="Search products..." 
                className="w-full px-4 py-2 pl-10 bg-obsidian border border-border rounded-lg text-white placeholder-muted focus:ring-2 focus:ring-gold outline-none"
              />
              <span className="absolute left-3 top-2.5 text-muted">🔍</span>
            </div>
            
            {/* Mobile Links */}
            <Link to="/shop" className="block py-2 text-muted hover:text-white transition" onClick={() => setMobileMenuOpen(false)}>Shop</Link>
            <Link to="/categories" className="block py-2 text-muted hover:text-white transition" onClick={() => setMobileMenuOpen(false)}>Categories</Link>
            {isAuthenticated && user?.isAdmin && (
              <Link to="/admin" className="block py-2 text-muted hover:text-white transition" onClick={() => setMobileMenuOpen(false)}>Admin Dashboard</Link>
            )}
            <Link to="/profile" className="block py-2 text-muted hover:text-white transition" onClick={() => setMobileMenuOpen(false)}>My Profile</Link>
            <Link to="/my-orders" className="block py-2 text-muted hover:text-white transition" onClick={() => setMobileMenuOpen(false)}>Order History</Link>
          </div>
        </div>
      )}
    </nav>
  );
}