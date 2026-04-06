// src/pages/admin/AdminOrderList.jsx
import { useState, useEffect } from 'react';
import { fetchAdminOrders, markOrderDelivered } from '../../services/adminService';
import { CheckCircle, Eye } from 'lucide-react';

export default function AdminOrderList() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { loadOrders(); }, []);

  const loadOrders = async () => {
    try {
      const data = await fetchAdminOrders();
      setOrders(data);
    } catch { alert('Failed to load orders'); }
    finally { setLoading(false); }
  };

  const handleDeliver = async (id) => {
    if (!confirm('Mark this order as delivered?')) return;
    try {
      await markOrderDelivered(id);
      loadOrders();
    } catch { alert('Failed to update order status'); }
  };

  if (loading) return <div className="text-gold text-center py-8">Loading orders...</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">Orders Management</h1>
      <div className="bg-surface border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-obsidian text-muted">
              <tr>
                <th className="p-4">ORDER ID</th>
                <th className="p-4">USER</th>
                <th className="p-4">DATE</th>
                <th className="p-4">TOTAL</th>
                <th className="p-4">STATUS</th>
                <th className="p-4">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {orders.map(o => (
                <tr key={o._id} className="hover:bg-border/30 transition">
                  <td className="p-4 text-muted text-xs truncate max-w-[100px]">{o._id}</td>
                  <td className="p-4 text-white">{o.user?.name || 'Guest'}</td>
                  <td className="p-4 text-muted">{new Date(o.createdAt).toLocaleDateString()}</td>
                  <td className="p-4 text-gold font-bold">${o.totalPrice}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded text-xs ${o.isDelivered ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                      {o.isDelivered ? 'Delivered' : 'Processing'}
                    </span>
                  </td>
                  <td className="p-4 flex gap-2">
                    {!o.isDelivered && (
                      <button onClick={() => handleDeliver(o._id)} className="p-2 text-green-400 hover:bg-green-500/10 rounded transition" title="Mark Delivered">
                        <CheckCircle size={16} />
                      </button>
                    )}
                    <button className="p-2 text-blue-400 hover:bg-blue-500/10 rounded transition" title="View Details" onClick={() => alert(`Order Details:\n${JSON.stringify(o, null, 2)}`)}>
                      <Eye size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}