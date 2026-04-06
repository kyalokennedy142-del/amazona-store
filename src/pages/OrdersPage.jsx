import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { formatCurrency, formatDate } from '../utils/formatters';

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  useEffect(() => {
    // Fetch user orders
    // fetch('/api/orders/mine')
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-white mb-6">My Orders</h1>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-white">
          <thead className="bg-obsidian text-muted">
            <tr>
              <th className="p-4">ID</th>
              <th className="p-4">Date</th>
              <th className="p-4">Total</th>
              <th className="p-4">Paid</th>
              <th className="p-4">Delivered</th>
              <th className="p-4">Details</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order._id} className="border-b border-border">
                <td className="p-4">{order._id}</td>
                <td className="p-4">{formatDate(order.createdAt)}</td>
                <td className="p-4">{formatCurrency(order.totalPrice)}</td>
                <td className="p-4">{order.isPaid ? '✅ Yes' : '❌ No'}</td>
                <td className="p-4">{order.isDelivered ? '✅ Yes' : '❌ No'}</td>
                <td className="p-4"><Link to={`/order/${order._id}`} className="text-gold hover:underline">Details</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}