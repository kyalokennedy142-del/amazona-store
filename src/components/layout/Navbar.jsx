// src/components/layout/Navbar.jsx
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, LogOut } from 'lucide-react';
import { useCartStore } from '../../store/cartStore';
import { useAuthStore } from '../../store/authStore';

export default function Navbar() {
  const itemCount = useCartStore((state) => state.items.length);
  const { user, isAuthenticated, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleSignOut = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-obsidian border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-gold hover:opacity-90 transition">
          Amazona
        </Link>
        
        {/* Right Side Actions */}
        <div className="flex items-center gap-4 md:gap-6">
          
          {/* Auth Section */}
          {isAuthenticated ? (
            <div className="flex items-center gap-4">
              {/* User Name */}
              <span className="text-muted hidden sm:inline">
                Hi, {user?.name?.split(' ')[0]}
              </span>
              
              {/* Sign Out Button */}
              <button 
                onClick={handleSignOut}
                className="flex items-center gap-2 text-muted hover:text-white transition"
                title="Sign Out"
              >
                <LogOut size={20} />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            </div>
          ) : (
            <Link 
              to="/signin" 
              className="flex items-center gap-2 text-muted hover:text-white transition"
            >
              <User size={20} />
              <span className="hidden sm:inline">Sign In</span>
            </Link>
          )}
          
          {/* Cart */}
          <Link to="/cart" className="relative flex items-center gap-2 text-muted hover:text-white transition">
            <ShoppingCart size={20} />
            <span className="hidden sm:inline">Cart</span>
            
            {/* Dynamic Badge */}
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-gold text-obsidian text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                {itemCount}
              </span>
            )}
          </Link>
          
        </div>
      </div>
    </nav>
  );
}