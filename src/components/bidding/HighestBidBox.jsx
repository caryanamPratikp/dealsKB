import React from 'react';
import { Award, CheckCircle, TrendingUp, AlertTriangle } from 'lucide-react';
import { formatCurrency } from '../../utils/formatCurrency';
import { useAuth } from '../../hooks/useAuth';

export const HighestBidBox = ({ laptop }) => {
  const { currentUser, bids } = useAuth();
  
  const currentPrice = laptop.highestBid || laptop.startingBid;
  
  // Check if current user has bid on this laptop
  const userBids = bids.filter(b => b.laptopId === laptop.id && b.buyerId === (currentUser ? currentUser.id : null));
  const hasUserBid = userBids.length > 0;
  const isWinning = currentUser && laptop.highestBidderId === currentUser.id;

  const renderStatusBanner = () => {
    if (!currentUser) return null;
    
    // User is Seller/Dealer of this laptop
    if (currentUser.id === laptop.sellerId) {
      return (
        <div style={{
          backgroundColor: 'rgba(6, 182, 212, 0.1)',
          border: '1px solid rgba(6, 182, 212, 0.2)',
          color: 'var(--secondary-hover)',
          padding: '12px',
          borderRadius: 'var(--radius-md)',
          fontSize: '0.85rem',
          display: 'flex',
          gap: '8px',
          alignItems: 'center'
        }}>
          <TrendingUp size={16} />
          <span>This is your listing. Bids count: <strong>{laptop.bidCount}</strong>.</span>
        </div>
      );
    }

    if (currentUser.role === 'buyer') {
      if (isWinning) {
        return (
          <div className="pulse-glow" style={{
            backgroundColor: 'rgba(16, 185, 129, 0.1)',
            border: '1px solid rgba(16, 185, 129, 0.3)',
            color: '#34d399',
            padding: '12px',
            borderRadius: 'var(--radius-md)',
            fontSize: '0.85rem',
            display: 'flex',
            gap: '8px',
            alignItems: 'center'
          }}>
            <CheckCircle size={16} />
            <span>Winning! You are currently the highest bidder.</span>
          </div>
        );
      }
      
      if (hasUserBid) {
        return (
          <div style={{
            backgroundColor: 'rgba(239, 68, 68, 0.1)',
            border: '1px solid rgba(239, 68, 68, 0.3)',
            color: '#f87171',
            padding: '12px',
            borderRadius: 'var(--radius-md)',
            fontSize: '0.85rem',
            display: 'flex',
            gap: '8px',
            alignItems: 'center',
            animation: 'pulse 2s infinite'
          }}>
            <AlertTriangle size={16} />
            <span>Outbid! Place a higher bid to reclaim the lead.</span>
          </div>
        );
      }
    }

    return null;
  };

  return (
    <div className="glass-panel" style={{
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
      backgroundColor: 'rgba(25, 25, 54, 0.3)'
    }}>
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        <div style={{
          backgroundColor: laptop.highestBid ? 'var(--secondary-glow)' : 'var(--primary-glow)',
          color: laptop.highestBid ? 'var(--secondary-hover)' : 'var(--primary-hover)',
          padding: '14px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: laptop.highestBid ? 'var(--shadow-secondary)' : 'var(--shadow-primary)'
        }}>
          <Award size={28} />
        </div>
        <div>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            {laptop.highestBid ? 'CURRENT LEADING BID' : 'STARTING PRICE'}
          </span>
          <h2 style={{
            fontSize: '2rem',
            fontWeight: 800,
            fontFamily: 'var(--font-display)',
            color: laptop.highestBid ? 'var(--secondary-hover)' : 'white',
            marginTop: '4px'
          }}>
            {formatCurrency(currentPrice)}
          </h2>
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '16px',
        borderTop: '1px solid var(--border-glass)',
        paddingTop: '16px',
        fontSize: '0.85rem',
        color: 'var(--text-secondary)'
      }}>
        <div>
          <span>Starting Bid: </span>
          <strong style={{ color: 'white' }}>{formatCurrency(laptop.startingBid)}</strong>
        </div>
        <div>
          <span>Total Bids: </span>
          <strong style={{ color: 'white' }}>{laptop.bidCount} bids</strong>
        </div>
      </div>

      {renderStatusBanner()}
    </div>
  );
};

export default HighestBidBox;
