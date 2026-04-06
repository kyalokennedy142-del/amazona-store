// src/components/layout/Footer.jsx
import { Link } from 'react-router-dom';
import { Mail, Globe, Link as LinkIcon } from 'lucide-react'; // ✅ Safe imports

export default function Footer() {
  return (
    <footer className="bg-linear-to-b from-surface to-obsidian border-t border-border/50 mt-auto">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="text-2xl font-bold gradient-text inline-block">
              Amazona
            </Link>
            <p className="text-muted text-sm leading-relaxed">
              Premium e-commerce platform built for learning. 
              Quality products, seamless checkout, admin management.
            </p>
            {/* Social Links - Using safe icons */}
            <div className="flex gap-3">
              <a href="#" className="p-2.5 bg-white/5 rounded-lg text-muted hover:text-gold hover:bg-gold/10 transition-all duration-200 hover:scale-105" aria-label="Website">
                <Globe size={18} />
              </a>
              <a href="#" className="p-2.5 bg-white/5 rounded-lg text-muted hover:text-gold hover:bg-gold/10 transition-all duration-200 hover:scale-105" aria-label="Contact">
                <Mail size={18} />
              </a>
              <a href="#" className="p-2.5 bg-white/5 rounded-lg text-muted hover:text-gold hover:bg-gold/10 transition-all duration-200 hover:scale-105" aria-label="Links">
                <LinkIcon size={18} />
              </a>
            </div>
          </div>
          
          {/* Shop Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Shop</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/shop" className="text-muted hover:text-gold transition-colors duration-200">All Products</Link></li>
              <li><Link to="/shop?category=electronics" className="text-muted hover:text-gold transition-colors duration-200">Electronics</Link></li>
              <li><Link to="/shop?category=fashion" className="text-muted hover:text-gold transition-colors duration-200">Fashion</Link></li>
              <li><Link to="/shop?category=home" className="text-muted hover:text-gold transition-colors duration-200">Home & Living</Link></li>
            </ul>
          </div>
          
          {/* Account Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Account</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/profile" className="text-muted hover:text-gold transition-colors duration-200">My Profile</Link></li>
              <li><Link to="/my-orders" className="text-muted hover:text-gold transition-colors duration-200">Order History</Link></li>
              <li><Link to="/cart" className="text-muted hover:text-gold transition-colors duration-200">Shopping Cart</Link></li>
              <li><Link to="/signin" className="text-muted hover:text-gold transition-colors duration-200">Sign In</Link></li>
            </ul>
          </div>
          
          {/* Support Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Support</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/contact" className="text-muted hover:text-gold transition-colors duration-200">Contact Us</Link></li>
              <li><Link to="/faq" className="text-muted hover:text-gold transition-colors duration-200">FAQ</Link></li>
              <li><Link to="/shipping" className="text-muted hover:text-gold transition-colors duration-200">Shipping Info</Link></li>
              <li><Link to="/returns" className="text-muted hover:text-gold transition-colors duration-200">Returns</Link></li>
            </ul>
          </div>
        </div>
      </div>
      
      {/* Bottom Bar */}
      <div className="border-t border-border/50 py-5">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted">
          <p>© {new Date().getFullYear()} Amazona. Built for learning.</p>
          <div className="flex items-center gap-5">
            <Link to="/privacy" className="hover:text-gold transition-colors duration-200">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-gold transition-colors duration-200">Terms of Service</Link>
            <Link to="/contact" className="hover:text-gold transition-colors duration-200">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}