// src/pages/OrderSuccessPage.jsx
import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CheckCircle, ArrowLeft, Package } from 'lucide-react';

export default function OrderSuccessPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const orderId = searchParams.get('orderId');
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  // Optional: Fetch order details for display
  useEffect(() => {
    if (orderId) {
      // TODO: Fetch order from API if you want to show details
      // For now, just show the ID
      setOrder({ _id: orderId });
      setLoading(false);
    }
  }, [orderId]);

  if (loading) {
    return <div className="text-center text-gold py-20">Loading order details...</div>;
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center">
      {/* Success Icon */}
      <div className="flex justify-center mb-6">
        <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center">
          <CheckCircle className="w-12 h-12 text-green-500" />
        </div>
      </div>

      {/* Success Message */}
      <h1 className="text-3xl font-bold text-white mb-4">Order Confirmed! 🎉</h1>
      <p className="text-muted mb-2">Thank you for your purchase.</p>
      <p className="text-muted mb-6">
        Order ID: <span className="text-white font-mono text-sm">{orderId?.slice(-8)}</span>
      </p>

      {/* Order Summary Preview */}
      <div className="bg-surface border border-border rounded-xl p-6 mb-8 text-left">
        <div className="flex items-center gap-3 mb-4">
          <Package className="text-gold" size={20} />
          <h3 className="font-semibold text-white">What's Next?</h3>
        </div>
        <ul className="space-y-2 text-muted text-sm">
          <li>✅ Order received and confirmed</li>
          <li>📦 Preparing your items for shipment</li>
          <li>📧 You'll receive a shipping confirmation email soon</li>
          <li>🚚 Estimated delivery: 3-5 business days</li>
        </ul>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button 
          onClick={() => navigate('/order-history')} 
          className="px-6 py-3 bg-gold text-obsidian font-semibold rounded-lg hover:bg-gold-light transition"
        >
          View Order History
        </button>
        <button 
          onClick={() => navigate('/')} 
          className="px-6 py-3 bg-border text-white rounded-lg hover:bg-muted transition flex items-center justify-center gap-2"
        >
          <ArrowLeft size={16} /> Continue Shopping
        </button>
      </div>
    </div>
  );
}