export const ROUTES = {
  // Public Routes
  HOME: '/',
  ABOUT: '/about',
  CONTACT: '/contact',
  LIVE_AUCTIONS: '/auctions',
  LAPTOP_DETAILS: '/auctions/:id',
  NOT_FOUND: '*',

  // Auth Routes
  LOGIN: '/login',
  REGISTER: '/register',
  REGISTER_BUYER: '/register/buyer',
  REGISTER_SELLER: '/register/seller',
  REGISTER_DEALER: '/register/dealer',

  // Buyer Dashboard
  BUYER_DASHBOARD: '/buyer/dashboard',
  BUYER_PROFILE: '/buyer/profile',
  BUYER_BIDS: '/buyer/my-bids',
  BUYER_NOTIFICATIONS: '/buyer/notifications',

  // Seller Dashboard
  SELLER_DASHBOARD: '/seller/dashboard',
  SELLER_PROFILE: '/seller/profile',
  SELLER_ADD_LAPTOP: '/seller/add-laptop',
  SELLER_LISTINGS: '/seller/listings',
  SELLER_NOTIFICATIONS: '/seller/notifications',

  // Dealer Dashboard
  DEALER_DASHBOARD: '/dealer/dashboard',
  DEALER_PROFILE: '/dealer/profile',
  DEALER_ADD_LAPTOP: '/dealer/add-laptop',
  DEALER_LISTINGS: '/dealer/listings',
  DEALER_NOTIFICATIONS: '/dealer/notifications',

  // Payment Routes
  PAYMENT: '/payment/:id',
  PAYMENT_SUCCESS: '/payment/success',
  PAYMENT_FAILED: '/payment/failed'
};
