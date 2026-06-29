import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Bell, Wallet, Plus, LogOut, LayoutDashboard, User } from 'lucide-react';
import { formatCurrency } from '../../utils/formatCurrency';
import { ROUTES } from '../../constants/routes';

export const Navbar = () => {
  const { currentUser, logout, notifications, markNotificationRead, addFunds } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  const [fundingAmount, setFundingAmount] = useState('');
  const [showAddFunds, setShowAddFunds] = useState(false);

  const unreadNotifications = notifications.filter(n => !n.read);

  const getDashboardRoute = () => {
    if (!currentUser) return '/';
    switch (currentUser.role) {
      case 'buyer': return ROUTES.BUYER_DASHBOARD;
      case 'seller': return ROUTES.SELLER_DASHBOARD;
      case 'dealer': return ROUTES.DEALER_DASHBOARD;
      default: return '/';
    }
  };

  const handleAddFundsSubmit = (e) => {
    e.preventDefault();
    if (!fundingAmount || isNaN(fundingAmount) || parseFloat(fundingAmount) <= 0) return;
    addFunds(parseFloat(fundingAmount));
    setFundingAmount('');
    setShowAddFunds(false);
  };

  const activeLinkStyle = (path) => {
    const isActive = location.pathname === path;
    return {
      color: isActive ? 'var(--primary-hover)' : 'var(--text-secondary)',
      borderBottom: isActive ? '2px solid var(--primary)' : '2px solid transparent',
      paddingBottom: '4px',
      fontWeight: isActive ? '600' : '400'
    };
  };

  return (
    <nav style={{
      position: 'sticky',
      top: 0,
      zIndex: 999,
      background: 'var(--bg-glass)',
      backdropFilter: 'blur(16px)',
      borderBottom: '1px solid var(--border-glass)',
      padding: '16px 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }}>
      {/* Brand Logo & Name */}
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <img src="/logo.png" alt="DealsKB Logo" style={{ height: '36px', width: 'auto', objectFit: 'contain' }} />
        <span style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.25rem',
          fontWeight: 700,
          background: 'linear-gradient(135deg, var(--text-primary), var(--secondary))',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          letterSpacing: '-0.02em'
        }}>
          DealsKB <span style={{ color: 'var(--primary)', WebkitTextFillColor: 'initial' }}>AuctionHub</span>
        </span>
      </Link>

      {/* Main Nav Links */}
      <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
        <Link to="/" style={activeLinkStyle('/')}>Home</Link>
        <Link to="/auctions" style={activeLinkStyle('/auctions')}>Live Auctions</Link>
        <Link to="/about" style={activeLinkStyle('/about')}>About</Link>
        <Link to="/contact" style={activeLinkStyle('/contact')}>Contact</Link>
      </div>

      {/* Auth-Based Panel */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        {currentUser ? (
          <>
            {/* Wallet (Buyer Only) */}
            {currentUser.role === 'buyer' && (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                background: 'rgba(6, 182, 212, 0.1)',
                border: '1px solid rgba(6, 182, 212, 0.2)',
                padding: '6px 12px',
                borderRadius: 'var(--radius-md)',
                color: 'var(--secondary)'
              }}>
                <Wallet size={16} />
                <span style={{ fontSize: '0.9rem', fontWeight: 600, fontFamily: 'var(--font-display)' }}>
                  {formatCurrency(currentUser.balance || 0)}
                </span>
                <button
                  onClick={() => setShowAddFunds(!showAddFunds)}
                  style={{
                    backgroundColor: 'var(--secondary)',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '4px',
                    padding: '2px'
                  }}
                  title="Add Funds"
                >
                  <Plus size={14} />
                </button>
              </div>
            )}

            {/* Quick Add Funds Modal-popover */}
            {showAddFunds && (
              <div className="glass-panel" style={{
                position: 'absolute',
                top: '70px',
                right: '250px',
                padding: '16px',
                width: '240px',
                zIndex: 1000,
                backgroundColor: 'var(--bg-secondary)'
              }}>
                <form onSubmit={handleAddFundsSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Top Up Wallet (USD)</span>
                  <input
                    type="number"
                    placeholder="Enter amount ($)"
                    value={fundingAmount}
                    onChange={(e) => setFundingAmount(e.target.value)}
                    className="form-control"
                    style={{ padding: '6px 12px' }}
                    min="1"
                    required
                  />
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button type="submit" className="btn btn-secondary" style={{ padding: '6px 12px', flex: 1, fontSize: '0.8rem' }}>
                      Add
                    </button>
                    <button type="button" onClick={() => setShowAddFunds(false)} className="btn btn-outline" style={{ padding: '6px', fontSize: '0.8rem' }}>
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Notification Bell */}
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setShowNotifDropdown(!showNotifDropdown)}
                style={{
                  color: 'var(--text-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  padding: '8px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255,255,255,0.03)'
                }}
              >
                <Bell size={18} />
                {unreadNotifications.length > 0 && (
                  <span style={{
                    position: 'absolute',
                    top: '2px',
                    right: '2px',
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--accent)'
                  }} />
                )}
              </button>

              {/* Notification Dropdown */}
              {showNotifDropdown && (
                <div className="glass-panel" style={{
                  position: 'absolute',
                  top: '40px',
                  right: 0,
                  width: '320px',
                  maxHeight: '400px',
                  overflowY: 'auto',
                  zIndex: 1000,
                  backgroundColor: 'var(--bg-secondary)',
                  padding: '12px'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-glass)', paddingBottom: '8px', marginBottom: '8px' }}>
                    <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>Notifications</span>
                    <button
                      onClick={() => navigate(getDashboardRoute() + '/notifications')}
                      style={{ fontSize: '0.75rem', color: 'var(--primary-hover)' }}
                    >
                      View All
                    </button>
                  </div>
                  {notifications.length === 0 ? (
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textAlign: 'center', padding: '16px 0' }}>
                      No notifications yet.
                    </p>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {notifications.slice(0, 4).map(n => (
                        <div
                          key={n.id}
                          onClick={() => {
                            markNotificationRead(n.id);
                            setShowNotifDropdown(false);
                            navigate(getDashboardRoute() + '/notifications');
                          }}
                          style={{
                            padding: '8px',
                            borderRadius: '4px',
                            backgroundColor: n.read ? 'transparent' : 'rgba(139, 92, 246, 0.05)',
                            borderLeft: n.read ? 'none' : '3px solid var(--primary)',
                            cursor: 'pointer'
                          }}
                        >
                          <p style={{ fontSize: '0.85rem', fontWeight: n.read ? 500 : 700, color: 'var(--text-primary)' }}>{n.title}</p>
                          <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>{n.message}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Dashboard & Profile Links */}
            <Link
              to={getDashboardRoute()}
              className="btn btn-outline"
              style={{ display: 'inline-flex', padding: '8px 14px', fontSize: '0.85rem', gap: '6px' }}
            >
              <LayoutDashboard size={14} />
              <span>Dashboard</span>
            </Link>

            <button
              onClick={logout}
              style={{
                color: 'var(--text-secondary)',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px',
                borderRadius: '50%'
              }}
              title="Logout"
              onMouseOver={(e) => e.currentTarget.style.color = 'var(--error)'}
              onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
            >
              <LogOut size={18} />
            </button>
          </>
        ) : (
          <>
            <Link to={ROUTES.LOGIN} style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', fontWeight: 500 }}>
              Sign In
            </Link>
            <Link to={ROUTES.REGISTER} className="btn btn-primary" style={{ padding: '8px 18px', fontSize: '0.9rem' }}>
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
