import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext(null);

const DEFAULT_USERS = [
  { id: 'u1', email: 'buyer@dealskb.com', password: 'password', role: 'buyer', name: 'Alex Buyer', balance: 5000 },
  { id: 'u2', email: 'seller@dealskb.com', password: 'password', role: 'seller', name: 'John Seller', phone: '+1234567890', address: '123 Seller Lane' },
  { id: 'u3', email: 'dealer@dealskb.com', password: 'password', role: 'dealer', name: 'Elite Laptop Dealers', businessReg: 'DL-998877', phone: '+1987654321', address: '456 Business Blvd' }
];

const DEFAULT_LAPTOPS = [
  {
    id: 'lap1',
    title: 'Apple MacBook Pro 16" M3 Max',
    brand: 'Apple',
    processor: 'Apple M1/M2/M3',
    ram: '36 GB',
    storage: '1 TB SSD',
    condition: 'Like New',
    category: 'Workstation',
    description: 'Stunning space black MacBook Pro. Includes original 140W fast charger and box. Zero scratches, pristine condition.',
    startingBid: 2000,
    highestBid: 2450,
    highestBidderId: 'u1',
    bidCount: 8,
    endTime: new Date(Date.now() + 1000 * 60 * 60 * 2.5).toISOString(), // 2.5 hours from now
    sellerId: 'u2',
    sellerType: 'seller',
    sellerName: 'John Seller',
    images: ['', ''],
    video: '',
    status: 'active'
  },
  {
    id: 'lap2',
    title: 'ASUS ROG Strix SCAR 18 (2024)',
    brand: 'Asus',
    processor: 'Intel Core i9',
    ram: '32 GB',
    storage: '2 TB SSD',
    condition: 'New',
    category: 'Gaming',
    description: 'Ultimate gaming powerhouse with RTX 4090 Mobile, Cherry MX keyboard, and Nebula HDR Display. Factory sealed.',
    startingBid: 2800,
    highestBid: 3100,
    highestBidderId: null,
    bidCount: 3,
    endTime: new Date(Date.now() + 1000 * 60 * 60 * 5.25).toISOString(), // 5.2 hours from now
    sellerId: 'u3',
    sellerType: 'dealer',
    sellerName: 'Elite Laptop Dealers',
    images: ['', ''],
    video: '',
    status: 'active'
  },
  {
    id: 'lap3',
    title: 'Dell XPS 15 9530',
    brand: 'Dell',
    processor: 'Intel Core i7',
    ram: '16 GB',
    storage: '512 GB SSD',
    condition: 'Good',
    category: 'Ultrabook',
    description: 'Sleek CNC aluminum design, OLED Touch display. Minor wear on the bottom case, battery health at 92%.',
    startingBid: 900,
    highestBid: 1050,
    highestBidderId: 'u1',
    bidCount: 4,
    endTime: new Date(Date.now() + 1000 * 60 * 60 * 26).toISOString(), // 26 hours from now
    sellerId: 'u3',
    sellerType: 'dealer',
    sellerName: 'Elite Laptop Dealers',
    images: ['', ''],
    video: '',
    status: 'active'
  },
  {
    id: 'lap4',
    title: 'Lenovo ThinkPad X1 Carbon Gen 11',
    brand: 'Lenovo',
    processor: 'Intel Core i7',
    ram: '16 GB',
    storage: '512 GB SSD',
    condition: 'Like New',
    category: 'Business',
    description: 'Ultralight carbon fiber business standard. Excellent keyboard, battery life up to 12 hours. Premium support warranty active.',
    startingBid: 850,
    highestBid: 950,
    highestBidderId: null,
    bidCount: 2,
    endTime: new Date(Date.now() + 1000 * 60 * 20).toISOString(), // 20 minutes from now (Ending soon!)
    sellerId: 'u2',
    sellerType: 'seller',
    sellerName: 'John Seller',
    images: ['', ''],
    video: '',
    status: 'active'
  },
  {
    id: 'lap5',
    title: 'HP EliteBook 840 G10',
    brand: 'HP',
    processor: 'Intel Core i5',
    ram: '8 GB',
    storage: '256 GB SSD',
    condition: 'Good',
    category: 'Business',
    description: 'Corporate laptop, extremely reliable. Few minor scuffs, display is perfect. Includes Windows 11 Pro activated.',
    startingBid: 450,
    highestBid: 480,
    highestBidderId: 'u1',
    bidCount: 1,
    endTime: new Date(Date.now() + 1000 * 60 * 60 * 72).toISOString(), // 3 days
    sellerId: 'u2',
    sellerType: 'seller',
    sellerName: 'John Seller',
    images: ['', ''],
    video: '',
    status: 'active'
  }
];

const DEFAULT_NOTIFICATIONS = [
  {
    id: 'not1',
    userId: 'u1',
    title: 'Welcome to DealsKB!',
    message: 'Explore active auctions, place bids, and secure premium laptops.',
    read: false,
    createdAt: new Date().toISOString()
  },
  {
    id: 'not2',
    userId: 'u2',
    title: 'Listing Active',
    message: 'Your Apple MacBook Pro 16" listing is now live and accepting bids.',
    read: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString()
  }
];

export const AuthProvider = ({ children }) => {
  const [users, setUsers] = useState(() => {
    const local = localStorage.getItem('kb_users');
    return local ? JSON.parse(local) : DEFAULT_USERS;
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const local = localStorage.getItem('kb_current_user');
    return local ? JSON.parse(local) : null;
  });

  const [laptops, setLaptops] = useState(() => {
    const local = localStorage.getItem('kb_laptops');
    return local ? JSON.parse(local) : DEFAULT_LAPTOPS;
  });

  const [notifications, setNotifications] = useState(() => {
    const local = localStorage.getItem('kb_notifications');
    return local ? JSON.parse(local) : DEFAULT_NOTIFICATIONS;
  });

  const [bids, setBids] = useState(() => {
    const local = localStorage.getItem('kb_bids');
    return local ? JSON.parse(local) : [
      { id: 'b1', laptopId: 'lap1', buyerId: 'u1', amount: 2400, timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString() },
      { id: 'b2', laptopId: 'lap1', buyerId: 'u1', amount: 2450, timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString() },
      { id: 'b3', laptopId: 'lap3', buyerId: 'u1', amount: 1050, timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString() }
    ];
  });

  useEffect(() => {
    localStorage.setItem('kb_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('kb_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('kb_current_user');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('kb_laptops', JSON.stringify(laptops));
  }, [laptops]);

  useEffect(() => {
    localStorage.setItem('kb_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('kb_bids', JSON.stringify(bids));
  }, [bids]);

  const login = (email, password, role) => {
    const found = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password && u.role === role);
    if (found) {
      setCurrentUser(found);
      addNotification(found.id, 'Session Started', `Welcome back, ${found.name}!`);
      return { success: true, user: found };
    }
    return { success: false, message: 'Invalid credentials or role mismatch.' };
  };

  const logout = () => {
    if (currentUser) {
      addNotification(currentUser.id, 'Logged Out', 'You have been safely signed out.');
    }
    setCurrentUser(null);
  };

  const register = (userData) => {
    const emailExists = users.some(u => u.email.toLowerCase() === userData.email.toLowerCase());
    if (emailExists) {
      return { success: false, message: 'Email address is already registered.' };
    }

    const newUser = {
      id: 'u_' + Math.random().toString(36).substr(2, 9),
      balance: userData.role === 'buyer' ? 5000 : undefined,
      ...userData
    };

    setUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    addNotification(newUser.id, 'Welcome aboard!', 'Account successfully created. Thank you for joining.');
    return { success: true, user: newUser };
  };

  const updateProfile = (profileData) => {
    if (!currentUser) return { success: false, message: 'No authenticated user' };
    
    const updatedUser = { ...currentUser, ...profileData };
    setUsers(prev => prev.map(u => u.id === currentUser.id ? updatedUser : u));
    setCurrentUser(updatedUser);
    return { success: true, message: 'Profile updated successfully.' };
  };

  const addFunds = (amount) => {
    if (!currentUser || currentUser.role !== 'buyer') return { success: false, message: 'Only buyers can add funds.' };
    
    const numericAmount = parseFloat(amount);
    if (isNaN(numericAmount) || numericAmount <= 0) return { success: false, message: 'Invalid amount.' };

    const updatedUser = { ...currentUser, balance: (currentUser.balance || 0) + numericAmount };
    
    setUsers(prev => prev.map(u => u.id === currentUser.id ? updatedUser : u));
    setCurrentUser(updatedUser);
    addNotification(currentUser.id, 'Wallet Credited', `Successfully added $${numericAmount.toFixed(2)} to your wallet.`);
    
    return { success: true, balance: updatedUser.balance };
  };

  const addNotification = (userId, title, message) => {
    const newNotif = {
      id: 'not_' + Math.random().toString(36).substr(2, 9),
      userId,
      title,
      message,
      read: false,
      createdAt: new Date().toISOString()
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const markNotificationRead = (notifId) => {
    setNotifications(prev => prev.map(n => n.id === notifId ? { ...n, read: true } : n));
  };

  const clearNotifications = (userId) => {
    setNotifications(prev => prev.filter(n => n.userId !== userId));
  };

  const placeBid = (laptopId, amount) => {
    if (!currentUser) return { success: false, message: 'Please log in to place bids.' };
    if (currentUser.role !== 'buyer') return { success: false, message: 'Only buyer accounts can place bids.' };

    const laptop = laptops.find(l => l.id === laptopId);
    if (!laptop) return { success: false, message: 'Laptop not found.' };

    if (new Date(laptop.endTime).getTime() <= Date.now()) {
      return { success: false, message: 'This auction has already ended.' };
    }

    const numericAmount = parseFloat(amount);
    const minBid = laptop.highestBid ? laptop.highestBid + 10 : laptop.startingBid;
    
    if (numericAmount < minBid) {
      return { success: false, message: `Bid must be at least $${minBid.toFixed(2)}` };
    }

    if ((currentUser.balance || 0) < numericAmount) {
      return { success: false, message: 'Insufficient wallet balance. Please add funds to place bid.' };
    }

    const prevBidderId = laptop.highestBidderId;
    const prevBidAmount = laptop.highestBid;

    const newBid = {
      id: 'b_' + Math.random().toString(36).substr(2, 9),
      laptopId,
      buyerId: currentUser.id,
      amount: numericAmount,
      timestamp: new Date().toISOString()
    };

    // Deduct bid amount from user balance as a held amount (optional, but realistic)
    // For simplicity, we just keep balance intact and only do verification
    setBids(prev => [newBid, ...prev]);
    
    setLaptops(prev => prev.map(l => l.id === laptopId ? {
      ...l,
      highestBid: numericAmount,
      highestBidderId: currentUser.id,
      bidCount: l.bidCount + 1
    } : l));

    addNotification(currentUser.id, 'Bid Placed successfully', `Your bid of $${numericAmount} for ${laptop.title} has been submitted.`);

    if (prevBidderId && prevBidderId !== currentUser.id) {
      addNotification(prevBidderId, 'You have been outbid!', `Someone placed a higher bid of $${numericAmount} on ${laptop.title} (Your previous bid was $${prevBidAmount}).`);
    }

    addNotification(laptop.sellerId, 'New Bid Received', `A new bid of $${numericAmount} was placed on your listing "${laptop.title}".`);

    return { success: true, message: 'Bid placed successfully!' };
  };

  const createListing = (laptopData) => {
    if (!currentUser || currentUser.role === 'buyer') {
      return { success: false, message: 'Only sellers and dealers can create listings.' };
    }

    const newListing = {
      id: 'lap_' + Math.random().toString(36).substr(2, 9),
      highestBid: null,
      highestBidderId: null,
      bidCount: 0,
      sellerId: currentUser.id,
      sellerType: currentUser.role,
      sellerName: currentUser.name,
      status: 'active',
      ...laptopData
    };

    setLaptops(prev => [newListing, ...prev]);
    addNotification(currentUser.id, 'Listing Created', `Your auction listing "${newListing.title}" is now active.`);
    return { success: true, laptop: newListing };
  };

  const updateListingStatus = (laptopId, status) => {
    setLaptops(prev => prev.map(l => l.id === laptopId ? { ...l, status } : l));
  };

  return (
    <AuthContext.Provider value={{
      currentUser,
      users,
      laptops,
      bids,
      notifications: currentUser ? notifications.filter(n => n.userId === currentUser.id) : [],
      login,
      logout,
      register,
      updateProfile,
      addFunds,
      markNotificationRead,
      clearNotifications,
      placeBid,
      createListing,
      updateListingStatus,
      addNotification
    }}>
      {children}
    </AuthContext.Provider>
  );
};
