import React from 'react';
import { Clock } from 'lucide-react';
import { useCountdown } from '../../hooks/useCountdown';
import { formatDate } from '../../utils/formatDate';

export const AuctionTimer = ({ endTime }) => {
  const { timeLeft, isEnded } = useCountdown(endTime);

  const isUrgent = () => {
    if (isEnded) return false;
    return timeLeft.includes('s') && !timeLeft.includes('d') && !timeLeft.includes('h'); // under an hour/minutes/seconds
  };

  const getTimerStyles = () => {
    if (isEnded) {
      return {
        color: 'var(--text-muted)',
        backgroundColor: 'rgba(255,255,255,0.02)',
        borderColor: 'var(--border-glass)'
      };
    }
    if (isUrgent()) {
      return {
        color: 'white',
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        borderColor: 'rgba(239, 68, 68, 0.4)',
        animation: 'pulse 1.5s infinite'
      };
    }
    return {
      color: 'var(--accent)',
      backgroundColor: 'rgba(236, 72, 153, 0.05)',
      borderColor: 'rgba(236, 72, 153, 0.2)'
    };
  };

  const styles = getTimerStyles();

  return (
    <div className="glass-panel" style={{
      padding: '20px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      border: '1px solid',
      ...styles,
      transition: 'var(--transition-normal)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <Clock size={20} />
        <div>
          <p style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)' }}>
            {isEnded ? 'Auction Status' : 'Time Remaining'}
          </p>
          <p style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-display)', marginTop: '2px' }}>
            {timeLeft}
          </p>
        </div>
      </div>
      
      <div style={{ textAlign: 'right' }}>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Ends On</span>
        <p style={{ fontSize: '0.85rem', fontWeight: 600, color: 'white', marginTop: '2px' }}>
          {formatDate(endTime)}
        </p>
      </div>
    </div>
  );
};

export default AuctionTimer;
