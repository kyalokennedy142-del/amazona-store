// src/components/layout/Sidebar.jsx
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingBag, Users, LogOut, Settings, ChevronRight } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

export default function Sidebar() {
  const { logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navItems = [
    { to: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/admin/products', label: 'Products', icon: Package },
    { to: '/admin/orders', label: 'Orders', icon: ShoppingBag },
    { to: '/admin/users', label: 'Users', icon: Users },
    { to: '/admin/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="h-full bg-gradient-to-b from-obsidian to-surface border-r border-border flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold gradient-text">
          <span className="text-gold">⚡</span>
          <span>Amazona Admin</span>
        </Link>
      </div>
      
      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.to;
          
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition group ${
                isActive 
                  ? 'bg-gold/10 text-gold border border-gold/30' 
                  : 'text-muted hover:text-white hover:bg-border'
              }`}
            >
              <Icon size={18} className={isActive ? 'text-gold' : 'group-hover:text-gold transition'} />
              <span className="font-medium">{item.label}</span>
              {isActive && <ChevronRight size={14} className="ml-auto text-gold" />}
            </Link>
          );
        })}
      </nav>
      
      {/* User Section */}
      <div className="p-4 border-t border-border space-y-3">
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="w-10 h-10 bg-gradient-to-br from-gold to-orange-400 rounded-full flex items-center justify-center text-obsidian font-bold">
            {useAuthStore.getState().user?.name?.charAt(0) || 'A'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white font-medium truncate">{useAuthStore.getState().user?.name}</p>
            <p className="text-muted text-xs truncate">{useAuthStore.getState().user?.email}</p>
          </div>
        </div>
        
        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition"
        >
          <LogOut size={18} />
          <span className="font-medium">Sign Out</span>
        </button>
      </div>
    </aside>
  );
}