// src/components/payment/PayPalButton.jsx
import { PayPalButtons, PayPalScriptProvider } from '@paypal/react-paypal-js';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCartStore } from '../../store/cartStore';
import { useAuthStore } from '../../store/authStore';
import axios from 'axios';

export default function PayPalButton({ orderId, totalPrice }) {
  const navigate = useNavigate();
  const { clearCart } = useCartStore();
  const { token } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const clientId = import.meta.env.VITE_PAYPAL_CLIENT_ID;
  
  if (!clientId) {
    return (
      <div className="p-4 bg-red-500/10 border border-red-500 rounded-lg text-red-400 text-sm">
        ⚠️ PayPal Client ID missing.<br />
        Add <code className="bg-obsidian px-1 rounded">VITE_PAYPAL_CLIENT_ID=your_id</code> to <code className="bg-obsidian px-1 rounded">frontend/.env</code>
      </div>
    );
  }

  return (
    <PayPalScriptProvider 
      options={{ 
        clientId, 
        currency: 'USD', 
        intent: 'capture',
        components: 'buttons'
      }}
    >
      <PayPalButtons
        style={{ layout: 'vertical', color: 'gold', label: 'paypal', shape: 'rect' }}
        disabled={loading}
        
        // ✅ CRITICAL FIX: Return proper PayPal order object
        createOrder={async (data, actions) => {
          return actions.order.create({
            purchase_units: [{
              amount: {
                value: parseFloat(totalPrice).toFixed(2),
                currency_code: 'USD'
              },
              description: 'Amazona Store Order'
            }]
          });
        }}
        
        onApprove={async (data, actions) => {
          setLoading(true);
          setError(null);
          try {
            const capture = await actions.order.capture();
            await axios.post(
              `${import.meta.env.VITE_API_URL || (import.meta.env.MODE === 'development' ? 'http://localhost:5000/api' : 'https://amazona-backend-syuo.onrender.com/api')}/payments/verify-paypal`,
              {
                orderId,
                paypalPaymentId: capture.id,
                paypalPayerId: data.payerID,
                payerEmail: capture.payer?.email_address,
                status: capture.status,
              },
              { headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' } }
            );
            clearCart();
            navigate(`/order-success?orderId=${orderId}`);
          } catch (err) {
            console.error('Payment verification failed:', err);
            setError(err.response?.data?.message || 'Payment verification failed.');
          } finally {
            setLoading(false);
          }
        }}
        
        onError={(err) => {
          console.error('PayPal SDK error:', err);
          setError('PayPal error. Please try again.');
          setLoading(false);
        }}
      />
      
      {loading && <div className="text-center text-gold mt-3 text-sm animate-pulse">Processing payment...</div>}
      {error && <div className="text-center text-red-400 mt-2 text-sm bg-red-500/10 p-2 rounded">{error}</div>}
    </PayPalScriptProvider>
  );
}