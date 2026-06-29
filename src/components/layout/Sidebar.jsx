import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import {
  LayoutDashboard,
  Gavel,
  PlusCircle,
  List,
  Bell,
  User,
  ShieldCheck
} from 'lucide-react';
import { ROUTES } from '../../constants/routes';

export const Sidebar = () => {
  const { currentUser } = useAuth();
  if (!currentUser) return null;

  const role = currentUser.role;

  const buyerLinks = [
    { to: ROUTES.BUYER_DASHBOARD, label: 'Overview', icon: LayoutDashboard },
    { to: ROUTES.BUYER_BIDS, label: 'My Bids', icon: Gavel },
    { to: ROUTES.BUYER_NOTIFICATIONS, label: 'Notifications', icon: Bell },
    { to: ROUTES.BUYER_PROFILE, label: 'My Profile', icon: User }
  ];

  const sellerLinks = [
    { to: ROUTES.SELLER_DASHBOARD, label: 'Overview', icon: LayoutDashboard },
    { to: ROUTES.SELLER_LISTINGS, label: 'My Listings', icon: List },
    { to: ROUTES.SELLER_ADD_LAPTOP, label: 'Add Laptop', icon: PlusCircle },
    { to: ROUTES.SELLER_NOTIFICATIONS, label: 'Notifications', icon: Bell },
    { to: ROUTES.SELLER_PROFILE, label: 'My Profile', icon: User }
  ];

  const dealerLinks = [
    { to: ROUTES.DEALER_DASHBOARD, label: 'Overview', icon: LayoutDashboard },
    { to: ROUTES.DEALER_LISTINGS, label: 'Dealer Listings', icon: List },
    { to: ROUTES.DEALER_ADD_LAPTOP, label: 'Add Laptop', icon: PlusCircle },
    { to: ROUTES.DEALER_NOTIFICATIONS, label: 'Notifications', icon: Bell },
    { to: ROUTES.DEALER_PROFILE, label: 'My Profile', icon: User }
  ];

  const getLinks = () => {
    switch (role) {
      case 'buyer': return buyerLinks;
      case 'seller': return sellerLinks;
      case 'dealer': return dealerLinks;
      default: return [];
    }
  };

  const links = getLinks();

  return (
    <aside className="glass-panel" style={{
      width: '260px',
      padding: '24px 16px',
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
      minHeight: 'calc(100vh - 120px)',
      position: 'sticky',
      top: '100px',
      alignSelf: 'flex-start'
    }}>
      {/* Header Info */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '0 8px 20px 8px',
        borderBottom: '1px solid var(--border-glass)',
        marginBottom: '16px'
      }}>
        <div style={{
          backgroundColor: 'var(--primary-glow)',
          color: 'var(--primary-hover)',
          padding: '10px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <User size={20} />
        </div>
        <div style={{ overflow: 'hidden' }}>
          <h4 style={{ fontSize: '0.95rem', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>{currentUser.name}</h4>
          <span style={{
            fontSize: '0.75rem',
            color: 'var(--text-secondary)',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            textTransform: 'capitalize'
          }}>
            <ShieldCheck size={12} color="var(--secondary)" />
            {role === 'dealer' ? 'Premium Dealer' : role}
          </span>
        </div>
      </div>

      {/* Nav Links */}
      <nav style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        {links.map((link) => {
          const Icon = link.icon;
          return (
            <NavLink
              key={link.to}
              to={link.to}
              end
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 16px',
                borderRadius: 'var(--radius-md)',
                color: isActive ? 'white' : 'var(--text-secondary)',
                backgroundColor: isActive ? 'var(--primary)' : 'transparent',
                fontWeight: isActive ? 600 : 400,
                transition: 'var(--transition-fast)'
              })}
              onMouseOver={(e) => {
                if (!e.currentTarget.classList.contains('active')) {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.03)';
                  e.currentTarget.style.color = 'var(--text-primary)';
                }
              }}
              onMouseOut={(e) => {
                if (!e.currentTarget.classList.contains('active')) {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = 'var(--text-secondary)';
                }
              }}
            >
              <Icon size={18} />
              <span style={{ fontSize: '0.9rem' }}>{link.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;
