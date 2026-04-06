import { Link, useNavigate } from 'react-router-dom';
import { LayoutDashboard, ShoppingBag, Users, Package, LogOut } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

export default function Sidebar() {
  const { logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="h-full bg-obsidian border-r border-border p-4 flex flex-col">
      <h2 className="text-xl font-bold text-gold mb-6">Admin Panel</h2>
      <nav className="space-y-2 flex-1">
        <Link to="/admin" className="flex items-center gap-3 p-2 text-muted hover:text-white hover:bg-border rounded">
          <LayoutDashboard size={20} /> Dashboard
        </Link>
        <Link to="/admin/products" className="flex items-center gap-3 p-2 text-muted hover:text-white hover:bg-border rounded">
          <Package size={20} /> Products
        </Link>
        <Link to="/admin/orders" className="flex items-center gap-3 p-2 text-muted hover:text-white hover:bg-border rounded">
          <ShoppingBag size={20} /> Orders
        </Link>
        <Link to="/admin/users" className="flex items-center gap-3 p-2 text-muted hover:text-white hover:bg-border rounded">
          <Users size={20} /> Users
        </Link>
      </nav>
      <button onClick={handleLogout} className="flex items-center gap-3 p-2 text-red-400 hover:bg-red-900/30 rounded mt-auto">
        <LogOut size={20} /> Sign Out
      </button>
    </div>
  );
}