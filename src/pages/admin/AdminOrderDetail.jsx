// Admin view of a single order
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Truck, CheckCircle } from 'lucide-react';

export default function AdminOrderDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Fetch order details from /api/admin/orders/:id
    // Mock data for now:
    setOrder({
      _id: id,
      user: { name: 'Kenny', email: 'kenny@test.com' },
      orderItems: [{ name: 'Wireless Headphones', qty: 1, price: 129.99, image: 'https://via.placeholder.com/100' }],
      shippingAddress: { address: '123 Main St', city: 'Nairobi', zipCode: '00100' },
      paymentMethod: 'paypal',
      totalPrice: 139.98,
      isPaid: true,
      isDelivered: false,
      createdAt: new Date().toISOString(),
    });
    setLoading(false);
  }, [id]);

  const markDelivered = async () => {
    // TODO: Call API to mark order as delivered
    // await axios.put(`/api/admin/orders/${id}/deliver`, {}, { headers: { Authorization: `Bearer ${token}` }});
    setOrder(prev => ({ ...prev, isDelivered: true }));
    alert('✅ Order marked as delivered');
  };

  if (loading) return <div className="text-center text-gold py-8">Loading order...</div>;
  if (!order) return <div className="text-center text-red-400 py-8">Order not found</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <button onClick={() => navigate('/admin/orders')} className="inline-flex items-center gap-2 text-muted hover:text-gold mb-6">
        <ArrowLeft size={16} /> Back to Orders
      </button>

      <div className="bg-surface border border-border rounded-2xl p-6 space-y-6">
        {/* Order Header */}
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold text-white">Order #{order._id.slice(-8)}</h1>
            <p className="text-muted">{new Date(order.createdAt).toLocaleDateString()}</p>
          </div>
          <span className={`px-3 py-1 rounded text-sm font-medium ${order.isDelivered ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
            {order.isDelivered ? 'Delivered' : 'Processing'}
          </span>
        </div>

        {/* Customer Info */}
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-obsidian rounded-lg p-4">
            <h3 className="font-semibold text-white mb-2">Customer</h3>
            <p className="text-white">{order.user?.name}</p>
            <p className="text-muted text-sm">{order.user?.email}</p>
          </div>
          <div className="bg-obsidian rounded-lg p-4">
            <h3 className="font-semibold text-white mb-2">Shipping Address</h3>
            <p className="text-white">{order.shippingAddress?.address}</p>
            <p className="text-muted text-sm">{order.shippingAddress?.city}, {order.shippingAddress?.zipCode}</p>
          </div>
        </div>

        {/* Order Items */}
        <div>
          <h3 className="font-semibold text-white mb-3">Items</h3>
          <div className="space-y-3">
            {order.orderItems?.map((item, idx) => (
              <div key={idx} className="flex gap-4 bg-obsidian rounded-lg p-3">
                <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
                <div className="flex-1">
                  <p className="text-white font-medium">{item.name}</p>
                  <p className="text-muted text-sm">Qty: {item.qty} × ${item.price}</p>
                </div>
                <span className="text-gold font-bold">${(item.qty * item.price).toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Payment & Actions */}
        <div className="border-t border-border pt-4">
          <div className="flex justify-between text-lg mb-4">
            <span className="text-white">Total</span>
            <span className="text-gold font-bold">${order.totalPrice}</span>
          </div>
          
          {!order.isDelivered && (
            <button onClick={markDelivered} className="w-full md:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition">
              <Truck size={18} /> Mark as Delivered
            </button>
          )}
          {order.isDelivered && (
            <div className="flex items-center gap-2 text-green-400">
              <CheckCircle size={18} /> Order Delivered
            </div>
          )}
        </div>
      </div>
    </div>
  );
}