import { mockFetch } from './api';

export const buyerService = {
  getStats: async (buyerId) => {
    return mockFetch(() => {
      const bids = JSON.parse(localStorage.getItem('kb_bids') || '[]');
      const laptops = JSON.parse(localStorage.getItem('kb_laptops') || '[]');
      
      const buyerBids = bids.filter(b => b.buyerId === buyerId);
      const uniqueLaptopsBidOn = new Set(buyerBids.map(b => b.laptopId));
      
      // Calculate how many of those auctions are still active
      const activeAuctions = laptops.filter(l => uniqueLaptopsBidOn.has(l.id) && new Date(l.endTime).getTime() > Date.now());
      const wonAuctions = laptops.filter(l => uniqueLaptopsBidOn.has(l.id) && new Date(l.endTime).getTime() <= Date.now() && l.highestBidderId === buyerId);
      
      const totalBidsCount = buyerBids.length;
      
      return {
        totalBids: totalBidsCount,
        activeBidsCount: activeAuctions.length,
        wonBidsCount: wonAuctions.length,
        totalSpent: wonAuctions.reduce((sum, l) => sum + (l.highestBid || 0), 0)
      };
    });
  }
};
