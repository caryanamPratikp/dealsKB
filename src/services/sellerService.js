import { mockFetch } from './api';

export const sellerService = {
  getStats: async (sellerId) => {
    return mockFetch(() => {
      const laptops = JSON.parse(localStorage.getItem('kb_laptops') || '[]');
      const sellerLaptops = laptops.filter(l => l.sellerId === sellerId);
      
      const active = sellerLaptops.filter(l => l.status === 'active' && new Date(l.endTime).getTime() > Date.now());
      const completed = sellerLaptops.filter(l => new Date(l.endTime).getTime() <= Date.now() || l.status === 'completed');
      const sold = completed.filter(l => l.highestBidderId !== null);
      
      const totalRevenue = sold.reduce((sum, l) => sum + (l.highestBid || 0), 0);
      
      return {
        totalListings: sellerLaptops.length,
        activeListingsCount: active.length,
        soldCount: sold.length,
        revenue: totalRevenue
      };
    });
  }
};
