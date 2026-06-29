import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { ROUTES } from '../constants/routes';

// Public Pages
import Home from '../pages/public/Home';
import About from '../pages/public/About';
import Contact from '../pages/public/Contact';
import LiveAuctions from '../pages/public/LiveAuctions';
import LaptopDetails from '../pages/public/LaptopDetails';
import NotFound from '../pages/public/NotFound';

// Auth Pages
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import BuyerRegister from '../pages/auth/BuyerRegister';
import SellerRegister from '../pages/auth/SellerRegister';
import DealerRegister from '../pages/auth/DealerRegister';

// Buyer Pages
import BuyerDashboard from '../pages/buyer/BuyerDashboard';
import BuyerProfile from '../pages/buyer/BuyerProfile';
import MyBids from '../pages/buyer/MyBids';
import BuyerNotifications from '../pages/buyer/BuyerNotifications';

// Seller Pages
import SellerDashboard from '../pages/seller/SellerDashboard';
import SellerProfile from '../pages/seller/SellerProfile';
import AddLaptop from '../pages/seller/AddLaptop';
import MyListings from '../pages/seller/MyListings';
import SellerNotifications from '../pages/seller/SellerNotifications';

// Dealer Pages
import DealerDashboard from '../pages/dealer/DealerDashboard';
import DealerProfile from '../pages/dealer/DealerProfile';
import AddDealerLaptop from '../pages/dealer/AddDealerLaptop';
import DealerListings from '../pages/dealer/DealerListings';
import DealerNotifications from '../pages/dealer/DealerNotifications';

// Payment Pages
import PaymentPage from '../pages/payment/PaymentPage';
import PaymentSuccess from '../pages/payment/PaymentSuccess';
import PaymentFailed from '../pages/payment/PaymentFailed';

// Guards
import ProtectedRoute from './ProtectedRoute';
import RoleBasedRoute from './RoleBasedRoute';

export const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path={ROUTES.HOME} element={<Home />} />
      <Route path={ROUTES.ABOUT} element={<About />} />
      <Route path={ROUTES.CONTACT} element={<Contact />} />
      <Route path={ROUTES.LIVE_AUCTIONS} element={<LiveAuctions />} />
      <Route path={ROUTES.LAPTOP_DETAILS} element={<LaptopDetails />} />

      {/* Auth Routes */}
      <Route path={ROUTES.LOGIN} element={<Login />} />
      <Route path={ROUTES.REGISTER} element={<Register />} />
      <Route path={ROUTES.REGISTER_BUYER} element={<BuyerRegister />} />
      <Route path={ROUTES.REGISTER_SELLER} element={<SellerRegister />} />
      <Route path={ROUTES.REGISTER_DEALER} element={<DealerRegister />} />

      {/* Buyer Protected Routes */}
      <Route
        path={ROUTES.BUYER_DASHBOARD}
        element={
          <RoleBasedRoute allowedRoles={['buyer']}>
            <BuyerDashboard />
          </RoleBasedRoute>
        }
      />
      <Route
        path={ROUTES.BUYER_PROFILE}
        element={
          <RoleBasedRoute allowedRoles={['buyer']}>
            <BuyerProfile />
          </RoleBasedRoute>
        }
      />
      <Route
        path={ROUTES.BUYER_BIDS}
        element={
          <RoleBasedRoute allowedRoles={['buyer']}>
            <MyBids />
          </RoleBasedRoute>
        }
      />
      <Route
        path={ROUTES.BUYER_NOTIFICATIONS}
        element={
          <RoleBasedRoute allowedRoles={['buyer']}>
            <BuyerNotifications />
          </RoleBasedRoute>
        }
      />

      {/* Seller Protected Routes */}
      <Route
        path={ROUTES.SELLER_DASHBOARD}
        element={
          <RoleBasedRoute allowedRoles={['seller']}>
            <SellerDashboard />
          </RoleBasedRoute>
        }
      />
      <Route
        path={ROUTES.SELLER_PROFILE}
        element={
          <RoleBasedRoute allowedRoles={['seller']}>
            <SellerProfile />
          </RoleBasedRoute>
        }
      />
      <Route
        path={ROUTES.SELLER_ADD_LAPTOP}
        element={
          <RoleBasedRoute allowedRoles={['seller']}>
            <AddLaptop />
          </RoleBasedRoute>
        }
      />
      <Route
        path={ROUTES.SELLER_LISTINGS}
        element={
          <RoleBasedRoute allowedRoles={['seller']}>
            <MyListings />
          </RoleBasedRoute>
        }
      />
      <Route
        path={ROUTES.SELLER_NOTIFICATIONS}
        element={
          <RoleBasedRoute allowedRoles={['seller']}>
            <SellerNotifications />
          </RoleBasedRoute>
        }
      />

      {/* Dealer Protected Routes */}
      <Route
        path={ROUTES.DEALER_DASHBOARD}
        element={
          <RoleBasedRoute allowedRoles={['dealer']}>
            <DealerDashboard />
          </RoleBasedRoute>
        }
      />
      <Route
        path={ROUTES.DEALER_PROFILE}
        element={
          <RoleBasedRoute allowedRoles={['dealer']}>
            <DealerProfile />
          </RoleBasedRoute>
        }
      />
      <Route
        path={ROUTES.DEALER_ADD_LAPTOP}
        element={
          <RoleBasedRoute allowedRoles={['dealer']}>
            <AddDealerLaptop />
          </RoleBasedRoute>
        }
      />
      <Route
        path={ROUTES.DEALER_LISTINGS}
        element={
          <RoleBasedRoute allowedRoles={['dealer']}>
            <DealerListings />
          </RoleBasedRoute>
        }
      />
      <Route
        path={ROUTES.DEALER_NOTIFICATIONS}
        element={
          <RoleBasedRoute allowedRoles={['dealer']}>
            <DealerNotifications />
          </RoleBasedRoute>
        }
      />

      {/* Payment Escrow Checkout */}
      <Route
        path={ROUTES.PAYMENT}
        element={
          <ProtectedRoute>
            <PaymentPage />
          </ProtectedRoute>
        }
      />
      <Route
        path={ROUTES.PAYMENT_SUCCESS}
        element={
          <ProtectedRoute>
            <PaymentSuccess />
          </ProtectedRoute>
        }
      />
      <Route
        path={ROUTES.PAYMENT_FAILED}
        element={
          <ProtectedRoute>
            <PaymentFailed />
          </ProtectedRoute>
        }
      />

      {/* 404 Route */}
      <Route path={ROUTES.NOT_FOUND} element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
