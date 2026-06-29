import { mockFetch } from './api';

export const dealerService = {
  getStats: async (dealerId) => {
    return mockFetch(() => {
      const laptops = JSON.parse(localStorage.getItem('kb_laptops') || '[]');
      const dealerLaptops = laptops.filter(l => l.sellerId === dealerId);
      
      const active = dealerLaptops.filter(l => l.status === 'active' && new Date(l.endTime).getTime() > Date.now());
      const completed = dealerLaptops.filter(l => new Date(l.endTime).getTime() <= Date.now() || l.status === 'completed');
      const sold = completed.filter(l => l.highestBidderId !== null);
      
      const totalRevenue = sold.reduce((sum, l) => sum + (l.highestBid || 0), 0);
      const totalBidsReceived = dealerLaptops.reduce((sum, l) => sum + l.bidCount, 0);
      
      return {
        totalListings: dealerLaptops.length,
        activeListingsCount: active.length,
        soldCount: sold.length,
        revenue: totalRevenue,
        bidsReceived: totalBidsReceived,
        rating: 4.8 // Mock rating for premium dealers
      };
    });
  }
};
