// src/pages/CheckoutPage.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';
import { createOrder } from '../services/orderService';
import PayPalButton from '../components/payment/PayPalButton';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuthStore();
  const { items, clearCart } = useCartStore();

  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('paypal');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [tempOrderId, setTempOrderId] = useState(null);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 100 ? 0 : 9.99;
  const totalPrice = (subtotal + shipping).toFixed(2);

  useEffect(() => {
    const createPendingOrder = async () => {
      if (!tempOrderId && items.length > 0 && isAuthenticated && paymentMethod === 'paypal') {
        try {
          const orderData = {
            orderItems: items.map((item) => ({
              product: item._id,
              name: item.name,
              image: item.image,
              price: item.price,
              qty: item.quantity,
            })),
            shippingAddress: { address, city, zipCode },
            paymentMethod: 'paypal',
            totalPrice,
            isPaid: false,
          };
          const saved = await createOrder(orderData);
          setTempOrderId(saved._id);
        } catch (err) {
          console.error('Failed to create pending order:', err);
          setError('Failed to initialize order. Please try again.');
        }
      }
    };
    createPendingOrder();
  }, [items, tempOrderId, isAuthenticated, paymentMethod, address, city, zipCode, totalPrice]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      navigate('/signin?redirect=/checkout');
      return;
    }
    if (paymentMethod !== 'paypal') {
      setLoading(true);
      setError(null);
      try {
        const orderData = {
          orderItems: items.map((item) => ({
            product: item._id,
            name: item.name,
            image: item.image,
            price: item.price,
            qty: item.quantity,
          })),
          shippingAddress: { address, city, zipCode },
          paymentMethod,
          totalPrice,
          isPaid: paymentMethod === 'cod' ? false : true,
        };
        const saved = await createOrder(orderData);
        clearCart();
        navigate(`/order-success?orderId=${saved._id}`);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to create order');
      } finally {
        setLoading(false);
      }
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 gradient-bg-dark rounded-3xl border border-border/30">
        <h2 className="text-2xl font-bold text-white mb-4">Sign In Required</h2>
        <p className="text-muted mb-6">Please sign in to proceed with checkout.</p>
        <button 
          onClick={() => navigate('/signin?redirect=/checkout')} 
          className="px-8 py-3 bg-gold text-obsidian font-semibold rounded-full hover:bg-gold-light transition shadow-lg shadow-gold/20"
        >
          Sign In to Checkout
        </button>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 gradient-bg-dark rounded-3xl border border-border/30">
        <h2 className="text-2xl font-bold text-white mb-4">Your Cart is Empty</h2>
        <button 
          onClick={() => navigate('/')} 
          className="px-8 py-3 bg-gold text-obsidian font-semibold rounded-full hover:bg-gold-light transition shadow-lg shadow-gold/20"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-white mb-8 text-center">Checkout</h1>
      
      {error && (
        <div className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-2xl text-red-300 text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6 gradient-card-dark rounded-3xl p-8 border border-border/30">
        {/* Shipping Address */}
        <div className="space-y-5">
          <h2 className="text-xl font-semibold text-white flex items-center gap-2">
            <span className="w-8 h-8 bg-gold/20 rounded-full flex items-center justify-center text-gold text-sm">1</span>
            Shipping Address
          </h2>
          <input 
            type="text" 
            placeholder="Full Address" 
            value={address} 
            onChange={(e) => setAddress(e.target.value)} 
            className="w-full px-4 py-3 bg-white/10 border border-border/50 rounded-xl text-white placeholder-muted focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition" 
            required 
          />
          <div className="grid grid-cols-2 gap-4">
            <input 
              type="text" 
              placeholder="City" 
              value={city} 
              onChange={(e) => setCity(e.target.value)} 
              className="w-full px-4 py-3 bg-white/10 border border-border/50 rounded-xl text-white placeholder-muted focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition" 
              required 
            />
            <input 
              type="text" 
              placeholder="ZIP Code" 
              value={zipCode} 
              onChange={(e) => setZipCode(e.target.value)} 
              className="w-full px-4 py-3 bg-white/10 border border-border/50 rounded-xl text-white placeholder-muted focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition" 
              required 
            />
          </div>
        </div>

        {/* Payment Method */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-white flex items-center gap-2">
            <span className="w-8 h-8 bg-gold/20 rounded-full flex items-center justify-center text-gold text-sm">2</span>
            Payment Method
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {['paypal', 'cod'].map((method) => (
              <label 
                key={method} 
                className={`flex items-center gap-3 p-4 rounded-xl cursor-pointer transition border-2 ${
                  paymentMethod === method 
                    ? 'border-gold bg-gold/10' 
                    : 'border-border/50 hover:border-gold/50 bg-white/5'
                }`}
              >
                <input 
                  type="radio" 
                  name="payment" 
                  value={method} 
                  checked={paymentMethod === method} 
                  onChange={(e) => setPaymentMethod(e.target.value)} 
                  className="accent-gold w-4 h-4" 
                />
                <span className="text-white font-medium capitalize">
                  {method === 'cod' ? 'Cash on Delivery' : method}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Order Summary & Payment */}
        <div className="border-t border-border/30 pt-6">
          <div className="flex justify-between text-white font-bold text-lg mb-6">
            <span>Total to Pay</span>
            <span className="text-gold text-2xl">${totalPrice}</span>
          </div>
          
          {paymentMethod === 'paypal' ? (
            tempOrderId ? (
              <PayPalButton orderId={tempOrderId} totalPrice={totalPrice} />
            ) : (
              <div className="text-center text-muted py-6 animate-pulse">
                Initializing secure payment...
              </div>
            )
          ) : (
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-gold text-obsidian font-semibold rounded-full hover:bg-gold-light transition shadow-lg shadow-gold/20 disabled:opacity-50"
            >
              {loading ? 'Processing...' : `Place Order • $${totalPrice}`}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}