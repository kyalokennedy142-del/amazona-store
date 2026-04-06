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

  // Create pending order in database BEFORE showing PayPal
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
            isPaid: false, // Pending PayPal confirmation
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

  // Handle non-PayPal payments (COD, etc.)
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!isAuthenticated) {
      navigate('/signin?redirect=/checkout');
      return;
    }
    
    // Only handle non-PayPal methods here (PayPal has its own flow)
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

  // Show sign-in prompt if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8 text-center">
        <h2 className="text-2xl font-bold text-white mb-4">Sign In Required</h2>
        <p className="text-muted mb-6">Please sign in to proceed with checkout.</p>
        <button 
          onClick={() => navigate('/signin?redirect=/checkout')} 
          className="px-6 py-3 bg-gold text-obsidian font-semibold rounded-lg hover:bg-gold-light transition"
        >
          Sign In to Checkout
        </button>
      </div>
    );
  }

  // Show empty cart message
  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8 text-center">
        <h2 className="text-2xl font-bold text-white mb-4">Your Cart is Empty</h2>
        <button 
          onClick={() => navigate('/')} 
          className="px-6 py-3 bg-gold text-obsidian font-semibold rounded-lg hover:bg-gold-light transition"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-white mb-6">Checkout</h1>
      
      {error && (
        <div className="mb-4 p-3 bg-red-500/10 border border-red-500 text-red-400 rounded text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6 bg-surface border border-border rounded-2xl p-6">
        {/* Shipping Address */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-white">Shipping Address</h2>
          <input 
            type="text" 
            placeholder="Full Address" 
            value={address} 
            onChange={(e) => setAddress(e.target.value)} 
            className="w-full px-4 py-2 bg-obsidian border border-border rounded-lg text-white focus:ring-2 focus:ring-gold focus:outline-none" 
            required 
          />
          <div className="grid grid-cols-2 gap-4">
            <input 
              type="text" 
              placeholder="City" 
              value={city} 
              onChange={(e) => setCity(e.target.value)} 
              className="w-full px-4 py-2 bg-obsidian border border-border rounded-lg text-white focus:ring-2 focus:ring-gold focus:outline-none" 
              required 
            />
            <input 
              type="text" 
              placeholder="ZIP Code" 
              value={zipCode} 
              onChange={(e) => setZipCode(e.target.value)} 
              className="w-full px-4 py-2 bg-obsidian border border-border rounded-lg text-white focus:ring-2 focus:ring-gold focus:outline-none" 
              required 
            />
          </div>
        </div>

        {/* Payment Method */}
        <div className="space-y-2">
          <h2 className="text-xl font-semibold text-white">Payment Method</h2>
          <div className="grid grid-cols-2 gap-4">
            {['paypal', 'cod'].map((method) => (
              <label 
                key={method} 
                className={`flex items-center gap-2 p-3 border rounded-lg cursor-pointer transition ${
                  paymentMethod === method ? 'border-gold bg-gold/10' : 'border-border hover:border-muted'
                }`}
              >
                <input 
                  type="radio" 
                  name="payment" 
                  value={method} 
                  checked={paymentMethod === method} 
                  onChange={(e) => setPaymentMethod(e.target.value)} 
                  className="accent-gold" 
                />
                <span className="capitalize text-white">
                  {method === 'cod' ? 'Cash on Delivery' : method.toUpperCase()}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Order Summary & Payment Button */}
        <div className="border-t border-border pt-4">
          <div className="flex justify-between text-white font-bold text-lg mb-4">
            <span>Total to Pay</span>
            <span className="text-gold">${totalPrice}</span>
          </div>
          
          {paymentMethod === 'paypal' ? (
            tempOrderId ? (
              <PayPalButton orderId={tempOrderId} totalPrice={totalPrice} />
            ) : (
              <div className="text-center text-muted py-4 animate-pulse">
                Initializing secure payment...
              </div>
            )
          ) : (
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gold text-obsidian font-semibold rounded-lg hover:bg-gold-light transition disabled:opacity-50"
            >
              {loading ? 'Processing...' : `Place Order • $${totalPrice}`}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}