// src/pages/OrderHistoryPage.jsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getMyOrders } from '../services/orderService';
import { Package, ArrowRight, Loader2, AlertCircle, ShoppingBag } from 'lucide-react';

export default function OrderHistoryPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const data = await getMyOrders();
        setOrders(data);
        setError(null);
      } catch (err) {
        setError('Failed to load orders. Please try again.');
        console.error('Orders fetch error:', err);
      } finally {
        setLoading(false);
      }
    };
    loadOrders();
  }, []);

  // 🔄 Loading State - Skeleton Cards
  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="h-10 w-48 bg-white/10 rounded-lg animate-pulse mb-8" />
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="gradient-card-dark rounded-2xl p-6 border border-border/30 animate-pulse">
              <div className="flex justify-between items-start mb-4">
                <div className="h-4 w-24 bg-white/10 rounded" />
                <div className="h-6 w-20 bg-white/10 rounded-full" />
              </div>
              <div className="flex justify-between items-center">
                <div className="space-y-2">
                  <div className="h-4 w-32 bg-white/10 rounded" />
                  <div className="h-3 w-48 bg-white/10 rounded" />
                </div>
                <div className="h-6 w-16 bg-white/10 rounded" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ❌ Error State - User Friendly with Retry
  if (error) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <div className="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center mb-6 animate-bounce">
          <AlertCircle size={40} className="text-red-400" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Unable to Load Orders</h2>
        <p className="text-muted mb-6 max-w-md text-center">{error}</p>
        <button 
          onClick={() => window.location.reload()}
          className="px-6 py-3 bg-gold text-obsidian font-semibold rounded-full hover:bg-gold-light transition shadow-lg shadow-gold/20 flex items-center gap-2"
        >
          <Loader2 size={18} className="animate-spin" />
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header with Order Count */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-white">Order History</h1>
        {orders.length > 0 && (
          <span className="text-muted text-sm">
            {orders.length} {orders.length === 1 ? 'order' : 'orders'}
          </span>
        )}
      </div>
      
      {orders.length === 0 ? (
        // 🛒 Empty State - Illustrated with CTA
        <div className="min-h-[50vh] flex flex-col items-center justify-center gradient-bg-dark rounded-3xl border border-border/30 p-8">
          <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <ShoppingBag size={48} className="text-muted" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">No Orders Yet</h2>
          <p className="text-muted mb-8 max-w-md text-center">
            Your order history will appear here once you make your first purchase.
          </p>
          <Link 
            to="/" 
            className="group inline-flex items-center gap-2 px-8 py-4 bg-gold text-obsidian font-semibold rounded-full hover:bg-gold-light transition shadow-lg shadow-gold/20 hover:shadow-gold/40 hover:scale-105"
          >
            Start Shopping 
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      ) : (
        // 📦 Orders List - Enhanced Cards
        <div className="space-y-4">
          {orders.map((order, index) => (
            <Link 
              key={order._id} 
              to={`/order/${order._id}`}
              className="gradient-card-dark rounded-2xl p-6 border border-border/30 hover:border-gold/50 transition-all duration-300 block group hover:shadow-lg hover:shadow-gold/10 hover:-translate-y-0.5"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <Package size={20} className="text-muted group-hover:text-gold transition-colors" />
                  <span className="text-muted text-sm font-mono tracking-wider">
                    #{order._id.slice(-8).toUpperCase()}
                  </span>
                </div>
                <StatusBadge isDelivered={order.isDelivered} isPaid={order.isPaid} />
              </div>
              
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
                <div className="space-y-1">
                  <p className="text-white font-medium text-lg">
                    {order.orderItems.length} {order.orderItems.length === 1 ? 'item' : 'items'}
                  </p>
                  <p className="text-muted text-sm flex items-center gap-2">
                    <span>{new Date(order.createdAt).toLocaleDateString('en-US', { 
                      month: 'short', 
                      day: 'numeric', 
                      year: 'numeric' 
                    })}</span>
                    <span className="w-1 h-1 bg-muted rounded-full" />
                    <span className="capitalize">{order.paymentMethod.replace('_', ' ')}</span>
                  </p>
                </div>
                
                <div className="text-left sm:text-right">
                  <p className="text-gold font-bold text-xl">${order.totalPrice.toFixed(2)}</p>
                  <span className="text-muted text-sm group-hover:text-gold transition-colors flex items-center sm:justify-end gap-1 mt-1">
                    View Details 
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

// 🏷️ Reusable Status Badge Component
function StatusBadge({ isDelivered, isPaid }) {
  const getStatusConfig = () => {
    if (isDelivered) {
      return {
        label: 'Delivered',
        className: 'bg-green-500/20 text-green-400 border border-green-500/30',
        dotColor: 'bg-green-400'
      };
    }
    if (isPaid) {
      return {
        label: 'Processing',
        className: 'bg-gold/20 text-gold border border-gold/30',
        dotColor: 'bg-gold'
      };
    }
    return {
      label: 'Pending Payment',
      className: 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30',
      dotColor: 'bg-yellow-400'
    };
  };

  const config = getStatusConfig();

  return (
    <span className={`text-xs px-3 py-1.5 rounded-full font-medium flex items-center gap-1.5 ${config.className}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${config.dotColor} animate-pulse`} />
      {config.label}
    </span>
  );
}