import { mockFetch } from './api';

export const paymentService = {
  createIntent: async (laptopId, amount) => {
    return mockFetch(() => {
      const laptops = JSON.parse(localStorage.getItem('kb_laptops') || '[]');
      const laptop = laptops.find(l => l.id === laptopId);
      if (!laptop) throw new Error('Laptop not found.');

      return {
        clientSecret: 'secret_' + Math.random().toString(36).substr(2, 9),
        laptopId,
        laptopTitle: laptop.title,
        amount,
        currency: 'USD'
      };
    });
  },

  processPayment: async (paymentData) => {
    return mockFetch(() => {
      const { paymentMethod, amount, laptopId, buyerId } = paymentData;
      
      if (!paymentMethod) throw new Error('Payment method is required.');
      
      // Randomly fail 5% of payments for simulation testing if they type "fail" in credit card or UPI
      if (paymentMethod === 'upi' && paymentData.upiId === 'fail@upi') {
        return { success: false, message: 'Transaction declined by bank.' };
      }
      
      // Success! Update laptop status to paid/completed in local database
      const laptops = JSON.parse(localStorage.getItem('kb_laptops') || '[]');
      const updated = laptops.map(l => l.id === laptopId ? { ...l, status: 'completed' } : l);
      localStorage.setItem('kb_laptops', JSON.stringify(updated));

      // Append transaction notification
      const notifications = JSON.parse(localStorage.getItem('kb_notifications') || '[]');
      notifications.unshift({
        id: 'not_' + Math.random().toString(36).substr(2, 9),
        userId: buyerId,
        title: 'Payment Successful',
        message: `Your payment of $${amount} for laptop auction was processed successfully!`,
        read: false,
        createdAt: new Date().toISOString()
      });
      localStorage.setItem('kb_notifications', JSON.stringify(notifications));

      return {
        success: true,
        transactionId: 'TXN_' + Math.random().toString(36).substr(2, 9).toUpperCase(),
        amount,
        timestamp: new Date().toISOString()
      };
    }, 600); // slightly longer latency to simulate gateway handshakes
  }
};
