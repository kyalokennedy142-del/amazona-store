// src/pages/OrderSuccessPage.jsx
import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CheckCircle, ArrowLeft, Package, Truck } from 'lucide-react';

export default function OrderSuccessPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const orderId = searchParams.get('orderId');
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (orderId) {
      setOrder({ _id: orderId });
      setLoading(false);
    }
  }, [orderId]);

  if (loading) {
    return <div className="min-h-[60vh] flex items-center justify-center text-gold">Loading order details...</div>;
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      {/* Success Card */}
      <div className="gradient-card-dark rounded-3xl p-8 text-center border border-border/30">
        {/* Success Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center animate-pulse">
            <CheckCircle className="w-14 h-14 text-green-400" />
          </div>
        </div>

        {/* Success Message */}
        <h1 className="text-3xl font-bold text-white mb-3">Order Confirmed! 🎉</h1>
        <p className="text-muted mb-2">Thank you for your purchase.</p>
        <p className="text-muted mb-8">
          Order ID: <span className="text-white font-mono bg-white/10 px-3 py-1 rounded-full">{orderId?.slice(-12)}</span>
        </p>

        {/* Timeline */}
        <div className="space-y-4 mb-8 text-left">
          <div className="flex items-center gap-4 p-4 bg-white/5 rounded-xl">
            <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center">
              <CheckCircle className="text-green-400" size={20} />
            </div>
            <div>
              <p className="text-white font-medium">Order Received</p>
              <p className="text-muted text-sm">We've confirmed your order</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 bg-white/5 rounded-xl">
            <div className="w-10 h-10 bg-gold/20 rounded-full flex items-center justify-center">
              <Package className="text-gold" size={20} />
            </div>
            <div>
              <p className="text-white font-medium">Processing</p>
              <p className="text-muted text-sm">Preparing your items</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 bg-white/5 rounded-xl opacity-60">
            <div className="w-10 h-10 bg-border rounded-full flex items-center justify-center">
              <Truck className="text-muted" size={20} />
            </div>
            <div>
              <p className="text-muted font-medium">Shipping Soon</p>
              <p className="text-muted text-sm">Estimated: 3-5 business days</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={() => navigate('/order-history')} 
            className="px-8 py-3 bg-gold text-obsidian font-semibold rounded-full hover:bg-gold-light transition shadow-lg shadow-gold/20"
          >
            View Order History
          </button>
          <button 
            onClick={() => navigate('/')} 
            className="px-8 py-3 bg-white/10 text-white font-semibold rounded-full hover:bg-white/20 transition border border-white/20 flex items-center justify-center gap-2"
          >
            <ArrowLeft size={16} /> Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}