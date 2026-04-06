// src/pages/OrderHistoryPage.jsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getMyOrders } from '../services/orderService';

export default function OrderHistoryPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const data = await getMyOrders();
        setOrders(data);
      } catch (err) {
        setError('Failed to load orders');
      } finally {
        setLoading(false);
      }
    };
    loadOrders();
  }, []);

  if (loading) return <div className="p-8 text-center text-gold">Loading orders...</div>;
  if (error) return <div className="p-8 text-center text-red-500">{error}</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-white mb-6">Order History</h1>
      {orders.length === 0 ? (
        <div className="text-center text-muted py-12">
          <p className="mb-4">No orders yet.</p>
          <Link to="/" className="text-gold hover:underline">Start Shopping</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order._id} className="bg-surface border border-border rounded-xl p-4">
              <div className="flex justify-between items-start mb-2">
                <span className="text-muted text-sm">Order ID: {order._id}</span>
                <span className={`text-xs px-2 py-1 rounded ${order.isDelivered ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                  {order.isDelivered ? 'Delivered' : 'Processing'}
                </span>
              </div>
              <div className="flex justify-between text-white">
                <span>{order.orderItems.length} item(s)</span>
                <span className="font-bold text-gold">${order.totalPrice}</span>
              </div>
              <div className="text-muted text-sm mt-1">
                {new Date(order.createdAt).toLocaleDateString()} • {order.paymentMethod}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}