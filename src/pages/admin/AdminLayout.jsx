// src/pages/admin/AdminLayout.jsx
import { Outlet, Link, Navigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { LayoutDashboard, Package, ShoppingCart, Users, LogOut } from 'lucide-react';

export default function AdminLayout() {
  const { user, logout } = useAuthStore();

  // ✅ Use <Navigate> for redirects (not navigate() during render)
  if (!user?.isAdmin) {
    return <Navigate to="/" replace />;
  }

  const handleSignOut = () => {
    logout();
    window.location.href = '/';
  };

  return (
    <div className="flex min-h-screen bg-surface text-white">
      {/* Sidebar */}
      <aside className="w-64 bg-obsidian border-r border-border p-4 flex flex-col">
        <div className="mb-8">
          <h1 className="text-xl font-bold text-gold">Admin Panel</h1>
          <p className="text-muted text-sm">Welcome, {user?.name}</p>
        </div>
        
        <nav className="space-y-2 flex-1">
          <Link to="/admin" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-border transition">
            <LayoutDashboard size={18} /> Dashboard
          </Link>
          <Link to="/admin/products" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-border transition">
            <Package size={18} /> Products
          </Link>
          <Link to="/admin/orders" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-border transition">
            <ShoppingCart size={18} /> Orders
          </Link>
          <Link to="/admin/users" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-border transition">
            <Users size={18} /> Users
          </Link>
        </nav>
        
        <button onClick={handleSignOut} className="mt-4 flex items-center gap-3 px-3 py-2 text-red-400 hover:bg-red-500/10 rounded-lg transition w-full">
          <LogOut size={18} /> Sign Out
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}