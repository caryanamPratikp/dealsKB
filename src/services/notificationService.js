import { mockFetch } from './api';

export const notificationService = {
  getByUserId: async (userId) => {
    return mockFetch(() => {
      const list = JSON.parse(localStorage.getItem('kb_notifications') || '[]');
      return list.filter(n => n.userId === userId);
    });
  },

  markAsRead: async (notifId) => {
    return mockFetch(() => {
      const list = JSON.parse(localStorage.getItem('kb_notifications') || '[]');
      const updated = list.map(n => n.id === notifId ? { ...n, read: true } : n);
      localStorage.setItem('kb_notifications', JSON.stringify(updated));
      return { success: true };
    });
  },

  clearAll: async (userId) => {
    return mockFetch(() => {
      const list = JSON.parse(localStorage.getItem('kb_notifications') || '[]');
      const filtered = list.filter(n => n.userId !== userId);
      localStorage.setItem('kb_notifications', JSON.stringify(filtered));
      return { success: true };
    });
  }
};
