// backend/src/controllers/paymentController.js
import Order from '../models/Order.js';

export const verifyPayPalPayment = async (req, res) => {
  try {
    const { orderId, paypalPaymentId, paypalPayerId, payerEmail, status } = req.body;
    
    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Update order with PayPal payment details
    order.isPaid = true;
    order.paidAt = Date.now();
    order.paymentResult = {
      id: paypalPaymentId,
      status: status || 'COMPLETED',
      update_time: new Date().toISOString(),
      email_address: payerEmail,
    };

    const updatedOrder = await order.save();
    res.json({ message: 'Payment verified', order: updatedOrder });
    
  } catch (error) {
    console.error('Payment verification error:', error);
    res.status(500).json({ message: error.message || 'Server error' });
  }
};