// src/pages/CartPage.jsx
import { Link, useNavigate } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';
import { Trash2, Plus, Minus, ShoppingCart, ArrowLeft } from 'lucide-react';

function CartPage() {
  const { items, removeFromCart, updateQuantity, clearCart } = useCartStore();
  const { isAuthenticated } = useAuthStore();
  const navigate = useNavigate();
  
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 100 ? 0 : 9.99;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <ShoppingCart size={64} className="text-muted mb-4" />
        <h2 className="text-2xl font-bold text-white mb-2">Your Cart is Empty</h2>
        <p className="text-muted mb-6">Looks like you haven't added anything yet.</p>
        <Link to="/" className="px-6 py-3 bg-gold text-obsidian font-semibold rounded-lg hover:bg-gold-light transition">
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
      <Link to="/" className="inline-flex items-center gap-2 text-muted hover:text-gold mb-6">
        <ArrowLeft size={16} /> Back to Shop
      </Link>
      
      <h1 className="text-3xl font-bold text-white mb-8">Shopping Cart ({items.length})</h1>
      
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div key={item._id} className="flex gap-4 bg-surface border border-border rounded-xl p-4">
              <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-lg" />
              <div className="flex-1">
                <h3 className="font-semibold text-white">{item.name}</h3>
                <p className="text-muted text-sm">${item.price.toFixed(2)}</p>
                
                <div className="flex items-center gap-3 mt-2">
                  <button onClick={() => updateQuantity(item._id, Math.max(1, item.quantity - 1))} className="p-1 border border-border rounded hover:bg-border">
                    <Minus size={14} />
                  </button>
                  <span className="text-white w-6 text-center">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item._id, item.quantity + 1)} className="p-1 border border-border rounded hover:bg-border">
                    <Plus size={14} />
                  </button>
                </div>
              </div>
              <div className="flex flex-col items-end justify-between">
                <button onClick={() => removeFromCart(item._id)} className="text-muted hover:text-red-500 transition">
                  <Trash2 size={18} />
                </button>
                <span className="font-bold text-gold">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            </div>
          ))}
          <button onClick={clearCart} className="text-sm text-muted hover:text-red-400 underline mt-2">Clear Cart</button>
        </div>

        <div className="bg-surface border border-border rounded-xl p-6 h-fit">
          <h2 className="text-xl font-bold text-white mb-4">Order Summary</h2>
          <div className="space-y-2 text-muted">
            <div className="flex justify-between"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span></div>
            <div className="border-t border-border pt-2 flex justify-between text-white font-bold text-lg"><span>Total</span><span>${total.toFixed(2)}</span></div>
          </div>
          <button onClick={handleCheckout} className="w-full mt-6 py-3 bg-gold text-obsidian font-semibold rounded-lg hover:bg-gold-light transition">
            {isAuthenticated ? 'Proceed to Checkout' : 'Sign In to Checkout'}
          </button>
        </div>
      </div>
    </div>
  );
}
export default CartPage;