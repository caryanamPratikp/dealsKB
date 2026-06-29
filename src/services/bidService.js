import { mockFetch } from './api';

export const bidService = {
  getByLaptopId: async (laptopId) => {
    return mockFetch(() => {
      const bids = JSON.parse(localStorage.getItem('kb_bids') || '[]');
      const users = JSON.parse(localStorage.getItem('kb_users') || '[]');
      
      return bids
        .filter(b => b.laptopId === laptopId)
        .map(b => {
          const user = users.find(u => u.id === b.buyerId);
          return {
            ...b,
            buyerName: user ? user.name : 'Anonymous Buyer'
          };
        })
        .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    });
  },

  getByBuyerId: async (buyerId) => {
    return mockFetch(() => {
      const bids = JSON.parse(localStorage.getItem('kb_bids') || '[]');
      const laptops = JSON.parse(localStorage.getItem('kb_laptops') || '[]');
      
      const buyerBids = bids.filter(b => b.buyerId === buyerId);
      
      // Get the highest bid placed by this buyer on each laptop
      const highestBidsPerLaptop = {};
      buyerBids.forEach(b => {
        if (!highestBidsPerLaptop[b.laptopId] || highestBidsPerLaptop[b.laptopId].amount < b.amount) {
          highestBidsPerLaptop[b.laptopId] = b;
        }
      });
      
      return Object.values(highestBidsPerLaptop).map(b => {
        const laptop = laptops.find(l => l.id === b.laptopId);
        return {
          bidId: b.id,
          laptopId: b.laptopId,
          laptopTitle: laptop ? laptop.title : 'Deleted Laptop',
          myBidAmount: b.amount,
          currentHighestBid: laptop ? (laptop.highestBid || laptop.startingBid) : 0,
          isWinning: laptop ? (laptop.highestBidderId === buyerId) : false,
          endTime: laptop ? laptop.endTime : null,
          status: laptop ? laptop.status : 'unknown',
          image: laptop ? laptop.images[0] : ''
        };
      });
    });
  }
};
