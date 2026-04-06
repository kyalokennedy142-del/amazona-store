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
  
  // Show error if Client ID is missing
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
        style={{ 
          layout: 'vertical', 
          color: 'gold', 
          label: 'paypal',
          shape: 'rect'
        }}
        disabled={loading}
        
// Fix the createOrder function to return proper PayPal format:
createOrder={async (data, actions) => {
  return actions.order.create({
    purchase_units: [{
      amount: {
        value: parseFloat(totalPrice).toFixed(2), // Must be string with 2 decimals
        currency_code: 'USD'
      },
      description: 'Amazona Store Order'
    }]
  });
}}        
        // ✅ Handle successful payment approval
        onApprove={async (data, actions) => {
          setLoading(true);
          setError(null);
          
          try {
            // 1. Capture the payment on PayPal's servers
            const capture = await actions.order.capture();
            console.log('✅ PayPal capture:', capture);
            
            // 2. Send verification to YOUR backend
            await axios.post(
              'http://localhost:5000/api/payments/verify-paypal',
              {
                orderId,
                paypalPaymentId: capture.id,
                paypalPayerId: data.payerID,
                payerEmail: capture.payer?.email_address,
                status: capture.status,
              },
              { 
                headers: { 
                  Authorization: `Bearer ${token}`,
                  'Content-Type': 'application/json'
                }
              }
            );
            
            // 3. Clear cart & redirect to success page
            clearCart();
            navigate(`/order-success?orderId=${orderId}`);
            
          } catch (err) {
            console.error('❌ Payment verification failed:', err);
            setError(err.response?.data?.message || 'Payment verification failed. Please contact support.');
          } finally {
            setLoading(false);
          }
        }}
        
        // ✅ Handle errors
        onError={(err) => {
          console.error('❌ PayPal SDK error:', err);
          setError('PayPal error. Please try again or use Cash on Delivery.');
          setLoading(false);
        }}
        
        // ✅ Optional: Show loading while PayPal initializes
        onCancel={() => {
          setError('Payment cancelled. You can try again anytime.');
        }}
      />
      
      {loading && (
        <div className="text-center text-gold mt-3 text-sm animate-pulse">
          Processing payment...
        </div>
      )}
      
      {error && (
        <div className="text-center text-red-400 mt-2 text-sm bg-red-500/10 p-2 rounded">
          {error}
        </div>
      )}
    </PayPalScriptProvider>
  );
}