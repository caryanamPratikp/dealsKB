# DealsKB AuctionHub Frontend

A premium, modern React frontend built on top of Vite and Vanilla CSS, featuring a glassmorphic design system and fully-functional local storage state simulations.

## 🚀 Key Features

- **Live Bidding Terminal**: Place bids, watch countdown timers, and view real-time feedback. Includes quick-increment shortcut bidding (+$10, +$50, +$100).
- **Wallet & Funds Manager**: Buyers can top up virtual wallet balances to place bids. Enforces holds and sufficient fund checks.
- **Unified Auth & Role Engine**: Built-in support for three distinct user types:
  - **Buyers**: Can search, filter, bid, and pay for won auctions.
  - **Sellers**: Can list pre-owned laptops, monitor bids, and ship items.
  - **Dealers**: Commercial merchants listing verified computers with business licenses.
- **Glassmorphic Theme**: Sleek deep-dark space backgrounds with pulsing neon indicators, smooth transitions, and celebratory particle animations upon bid success.
- **Persistent Local Database**: No backend needed to run! The state context automatically reads/writes users, laptops, bids, and notifications directly to `localStorage`.

## 📂 Project Structure

```text
dealskb-auctionhub-frontend/
│
├── public/
│   └── logo.png             # Modern high-tech logo asset
│
├── src/
│   ├── assets/              # Static files
│   │
│   ├── components/
│   │   ├── common/          # Button, Input, Modal, ConfirmDialog, Loader, EmptyState
│   │   ├── layout/          # Navbar, Footer, Sidebar, AuthLayout, DashboardLayout
│   │   ├── laptop/          # LaptopCard, LaptopGrid, LaptopForm, LaptopFilters, ImageUploader, VideoUploader
│   │   ├── bidding/         # BidPanel, BidHistory, HighestBidBox, AuctionTimer
│   │   └── notification/    # NotificationBell, NotificationList
│   │
│   ├── pages/
│   │   ├── public/          # Home, About, Contact, LiveAuctions, LaptopDetails, NotFound
│   │   ├── auth/            # Login, Register, Buyer/Seller/Dealer registrations
│   │   ├── buyer/           # Dashboard, Profile, My Bids, Notifications
│   │   ├── seller/          # Dashboard, Profile, Add Laptop, Listings, Notifications
│   │   ├── dealer/          # Dashboard, Profile, Add Laptop, Listings, Notifications
│   │   └── payment/         # PaymentPage (mock gateway), Success, Failed
│   │
│   ├── routes/              # AppRoutes (browser Router), ProtectedRoute, RoleBasedRoute guards
│   ├── services/            # mock api.js, authService, buyerService, sellerService, dealerService, laptopService, bidService, paymentService, notificationService
│   ├── context/             # AuthContext (Central state provider simulating localStorage DB)
│   ├── hooks/               # useAuth, useDebounce, useCountdown
│   ├── constants/           # roles, routes, laptopOptions, paymentTypes
│   ├── utils/               # formatCurrency, formatDate, getImageUrl, apiResponse
│   ├── styles/              # index.css (Central design system variables and glassmorphism)
│   │
│   ├── App.jsx              # App shell binding router & context
│   └── main.jsx             # Entry file
│
├── .env                     # App configurations
├── package.json             # Build configurations & npm packages
├── vite.config.js           # Vite settings
└── README.md                # Project documentation
```

## 🛠️ Getting Started

### 1. Install Dependencies
Run the command below using `npm` to install dependencies (React 19+, React Router DOM, Lucide Icons, Canvas Confetti):
```bash
npm install
```

### 2. Start Development Server
Run the local dev server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser to experience the platform.

## 🔑 Quick Demo Credentials

Log in as a buyer, seller, or dealer directly from the sign-in portal using the **Quick Credentials** buttons, or use:
* **Buyer**: `buyer@dealskb.com` (password: `password`)
* **Seller**: `seller@dealskb.com` (password: `password`)
* **Dealer**: `dealer@dealskb.com` (password: `password`)
