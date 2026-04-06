// backend/src/services/emailService.js
// MOCK VERSION - logs to console instead of sending real emails
// (Replace with Nodemailer code when ready for production)

export const sendOrderConfirmation = async (userEmail, order) => {
  console.log('📧 [MOCK EMAIL] Order Confirmation');
  console.log('   To:', userEmail);
  console.log('   Order ID:', order._id?.toString?.() || order._id); // Safe toString
  console.log('   Total: $', order.totalPrice);
  console.log('   Items:', order.orderItems?.map(i => `${i.name} x${i.qty}`).join(', '));
  console.log('   ---');
  
  // Return a resolved promise so the app doesn't break
  return { 
    messageId: 'mock-' + Date.now(), 
    accepted: [userEmail] 
  };
};

export const sendOrderShipped = async (userEmail, order) => {
  console.log('📧 [MOCK EMAIL] Order Shipped');
  console.log('   To:', userEmail);
  console.log('   Order ID:', order._id?.toString?.() || order._id);
  console.log('   ---');
  return { 
    messageId: 'mock-' + Date.now(), 
    accepted: [userEmail] 
  };
};