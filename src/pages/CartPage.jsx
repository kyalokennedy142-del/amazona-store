// src/pages/CartPage.jsx
import { Link, useNavigate } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';
import { Trash2, Plus, Minus, ShoppingCart, ArrowLeft } from 'lucide-react';

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, clearCart } = useCartStore();
  const { isAuthenticated } = useAuthStore();
  const navigate = useNavigate();
  
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 100 ? 0 : 9.99;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 gradient-bg-dark rounded-3xl border border-border/30">
        <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mb-6">
          <ShoppingCart size={40} className="text-gold" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Your Cart is Empty</h2>
        <p className="text-muted mb-6">Looks like you haven't added anything yet.</p>
        <Link to="/" className="px-8 py-3 bg-gold text-obsidian font-semibold rounded-full hover:bg-gold-light transition shadow-lg shadow-gold/20">
          Continue Shopping
        </Link>
      </div>
    );
  }

  const handleCheckout = () => {
    if (!isAuthenticated) {
      navigate('/signin?redirect=/checkout');
      return;
    }
    navigate('/checkout');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <Link to="/" className="inline-flex items-center gap-2 text-muted hover:text-gold mb-6 transition">
        <ArrowLeft size={16} /> Back to Shop
      </Link>
      
      <h1 className="text-3xl font-bold text-white mb-8">Shopping Cart <span className="text-gold">({items.length})</span></h1>
      
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div key={item._id} className="gradient-card-dark rounded-2xl p-5 border border-border/30 flex gap-4">
              <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-xl border border-border/30" />
              <div className="flex-1">
                <h3 className="font-semibold text-white">{item.name}</h3>
                <p className="text-gold font-medium">${item.price.toFixed(2)}</p>
                
                <div className="flex items-center gap-3 mt-3">
                  <button onClick={() => updateQuantity(item._id, Math.max(1, item.quantity - 1))} className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition">
                    <Minus size={14} className="text-white" />
                  </button>
                  <span className="text-white font-medium w-8 text-center">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item._id, item.quantity + 1)} className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition">
                    <Plus size={14} className="text-white" />
                  </button>
                </div>
              </div>
              <div className="flex flex-col items-end justify-between">
                <button onClick={() => removeFromCart(item._id)} className="p-2 text-muted hover:text-red-400 transition">
                  <Trash2 size={18} />
                </button>
                <span className="font-bold text-gold text-lg">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            </div>
          ))}
          <button onClick={clearCart} className="text-sm text-muted hover:text-red-400 underline mt-4 transition">Clear Cart</button>
        </div>

        {/* Order Summary */}
        <div className="gradient-card-dark rounded-2xl p-6 h-fit border border-border/30">
          <h2 className="text-xl font-bold text-white mb-6">Order Summary</h2>
          <div className="space-y-3 text-muted">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="text-white">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span className={shipping === 0 ? 'text-green-400' : 'text-white'}>
                {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
              </span>
            </div>
            <div className="border-t border-border/30 pt-3 flex justify-between text-white font-bold text-lg">
              <span>Total</span>
              <span className="text-gold">${total.toFixed(2)}</span>
            </div>
          </div>
          <button 
            onClick={handleCheckout} 
            className="w-full mt-6 py-3 bg-gold text-obsidian font-semibold rounded-full hover:bg-gold-light transition shadow-lg shadow-gold/20"
          >
            {isAuthenticated ? 'Proceed to Checkout' : 'Sign In to Checkout'}
          </button>
        </div>
      </div>
    </div>
  );
}