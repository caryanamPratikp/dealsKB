import { mockFetch } from './api';

export const authService = {
  login: async (email, password, role) => {
    return mockFetch(() => {
      const users = JSON.parse(localStorage.getItem('kb_users') || '[]');
      const found = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password && u.role === role);
      if (found) {
        return { success: true, user: found };
      }
      throw new Error('Invalid email or password.');
    });
  },

  register: async (userData) => {
    return mockFetch(() => {
      const users = JSON.parse(localStorage.getItem('kb_users') || '[]');
      const exists = users.some(u => u.email.toLowerCase() === userData.email.toLowerCase());
      if (exists) {
        throw new Error('Email already exists.');
      }
      const newUser = {
        id: 'u_' + Math.random().toString(36).substr(2, 9),
        balance: userData.role === 'buyer' ? 5000 : undefined,
        ...userData
      };
      users.push(newUser);
      localStorage.setItem('kb_users', JSON.stringify(users));
      return { success: true, user: newUser };
    });
  },

  updateProfile: async (userId, profileData) => {
    return mockFetch(() => {
      const users = JSON.parse(localStorage.getItem('kb_users') || '[]');
      const index = users.findIndex(u => u.id === userId);
      if (index === -1) throw new Error('User not found.');
      
      users[index] = { ...users[index], ...profileData };
      localStorage.setItem('kb_users', JSON.stringify(users));
      return { success: true, user: users[index] };
    });
  }
};
