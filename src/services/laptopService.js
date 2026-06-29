import { mockFetch } from './api';

export const laptopService = {
  getAll: async (filters = {}) => {
    return mockFetch(() => {
      let list = JSON.parse(localStorage.getItem('kb_laptops') || '[]');
      
      // Default filter out ended auctions if requested, or show all
      const { search, brand, condition, category, status, sortBy } = filters;
      
      if (status) {
        list = list.filter(l => l.status === status);
      }
      
      if (search) {
        const query = search.toLowerCase();
        list = list.filter(l => 
          l.title.toLowerCase().includes(query) || 
          l.brand.toLowerCase().includes(query) ||
          l.description.toLowerCase().includes(query)
        );
      }
      
      if (brand) {
        list = list.filter(l => l.brand.toLowerCase() === brand.toLowerCase());
      }
      
      if (condition) {
        list = list.filter(l => l.condition === condition);
      }

      if (category) {
        list = list.filter(l => l.category.toLowerCase() === category.toLowerCase());
      }
      
      // Sort logic
      if (sortBy) {
        if (sortBy === 'ending_soon') {
          list.sort((a, b) => new Date(a.endTime).getTime() - new Date(b.endTime).getTime());
        } else if (sortBy === 'bid_high_to_low') {
          list.sort((a, b) => (b.highestBid || b.startingBid) - (a.highestBid || a.startingBid));
        } else if (sortBy === 'bid_low_to_high') {
          list.sort((a, b) => (a.highestBid || a.startingBid) - (b.highestBid || b.startingBid));
        } else if (sortBy === 'newly_listed') {
          list.sort((a, b) => b.id.localeCompare(a.id));
        }
      }
      
      return list;
    });
  },

  getById: async (id) => {
    return mockFetch(() => {
      const list = JSON.parse(localStorage.getItem('kb_laptops') || '[]');
      const found = list.find(l => l.id === id);
      if (!found) throw new Error('Laptop auction not found.');
      return found;
    });
  },

  create: async (laptopData, userId, userName, userRole) => {
    return mockFetch(() => {
      const list = JSON.parse(localStorage.getItem('kb_laptops') || '[]');
      const newLaptop = {
        id: 'lap_' + Math.random().toString(36).substr(2, 9),
        highestBid: null,
        highestBidderId: null,
        bidCount: 0,
        sellerId: userId,
        sellerType: userRole,
        sellerName: userName,
        status: 'active',
        images: laptopData.images || ['', ''],
        video: laptopData.video || '',
        ...laptopData
      };
      list.unshift(newLaptop);
      localStorage.setItem('kb_laptops', JSON.stringify(list));
      
      // Add notification for the user
      const notifications = JSON.parse(localStorage.getItem('kb_notifications') || '[]');
      notifications.unshift({
        id: 'not_' + Math.random().toString(36).substr(2, 9),
        userId,
        title: 'Listing Live',
        message: `Your laptop "${newLaptop.title}" is now active in auctions.`,
        read: false,
        createdAt: new Date().toISOString()
      });
      localStorage.setItem('kb_notifications', JSON.stringify(notifications));
      
      return newLaptop;
    });
  }
};
