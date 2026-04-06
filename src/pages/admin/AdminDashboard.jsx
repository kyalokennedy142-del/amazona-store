// src/pages/admin/AdminDashboard.jsx
import { useEffect, useState } from 'react';
import { Package, ShoppingCart, Users, DollarSign, TrendingUp } from 'lucide-react';
import { fetchDashboardStats } from '../../services/adminService';

function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await fetchDashboardStats();
        setStats(data);
        setError(null);
      } catch (err) {
        console.error('Failed to load stats:', err);
        setError('Using mock data (backend not ready)');
        // Fallback mock data
        setStats({
          totalUsers: 3,
          totalProducts: 6,
          totalOrders: 2,
          totalRevenue: '259.98',
          recentOrders: [
            { _id: 'mock1', user: { name: 'Kenny' }, createdAt: new Date(), totalPrice: 129.99, isDelivered: false },
            { _id: 'mock2', user: { name: 'Test User' }, createdAt: new Date(), totalPrice: 129.99, isDelivered: true },
          ],
        });
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <div className="text-center text-gold py-12">Loading dashboard...</div>;

  const statCards = [
    { label: 'Total Revenue', value: `$${stats?.totalRevenue || '0'}`, icon: DollarSign, color: 'text-gold' },
    { label: 'Total Orders', value: stats?.totalOrders || 0, icon: ShoppingCart, color: 'text-blue-400' },
    { label: 'Total Users', value: stats?.totalUsers || 0, icon: Users, color: 'text-purple-400' },
    { label: 'Total Products', value: stats?.totalProducts || 0, icon: Package, color: 'text-green-400' },
  ];

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-white">Dashboard</h1>
      
      {error && <div className="p-3 bg-yellow-500/10 border border-yellow-500 text-yellow-400 rounded">{error}</div>}
      
      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => (
          <div key={stat.label} className="bg-surface border border-border rounded-xl p-5 hover:border-gold/50 transition">
            <div className="flex items-center justify-between mb-2">
              <span className="text-muted text-sm font-medium">{stat.label}</span>
              <stat.icon className={stat.color} size={20} />
            </div>
            <p className="text-3xl font-bold text-white">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="bg-surface border border-border rounded-xl overflow-hidden">
        <div className="p-4 border-b border-border flex items-center gap-2">
          <TrendingUp size={18} className="text-gold" />
          <h2 className="text-lg font-semibold text-white">Recent Orders</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-obsidian text-muted text-sm">
              <tr>
                <th className="p-4">Order ID</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Date</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {stats?.recentOrders?.length === 0 ? (
                <tr><td colSpan="5" className="p-6 text-center text-muted">No orders yet</td></tr>
              ) : (
                stats?.recentOrders?.map(order => (
                  <tr key={order._id} className="hover:bg-border/20 transition">
                    <td className="p-4 text-muted text-xs truncate max-w-[120px]">{order._id}</td>
                    <td className="p-4 text-white">{order.user?.name || 'Guest'}</td>
                    <td className="p-4 text-muted text-sm">{new Date(order.createdAt).toLocaleDateString()}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded text-xs ${order.isDelivered ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                        {order.isDelivered ? 'Delivered' : 'Processing'}
                      </span>
                    </td>
                    <td className="p-4 text-right font-bold text-gold">${order.totalPrice}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
export default AdminDashboard;