import React from 'react';
import { formatCurrency } from '../../utils/formatCurrency';
import { formatDate } from '../../utils/formatDate';
import { Award, History } from 'lucide-react';

export const BidHistory = ({ bids = [] }) => {
  return (
    <div className="glass-panel" style={{ padding: '24px', backgroundColor: 'rgba(20, 20, 43, 0.4)' }}>
      <h3 style={{ fontSize: '1.1rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <History size={18} color="var(--primary)" />
        Bid History ({bids.length})
      </h3>

      {bids.length === 0 ? (
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', textAlign: 'center', padding: '20px 0' }}>
          No bids placed yet. Be the first to bid!
        </p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '300px', overflowY: 'auto', paddingRight: '4px' }}>
          {bids.map((bid, index) => {
            const isHighest = index === 0;
            return (
              <div
                key={bid.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '12px 16px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: isHighest ? 'rgba(139, 92, 246, 0.08)' : 'rgba(255,255,255,0.02)',
                  border: isHighest ? '1px solid rgba(139, 92, 246, 0.3)' : '1px solid transparent',
                  transition: 'var(--transition-fast)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  {isHighest ? (
                    <span style={{ color: 'var(--primary-hover)', display: 'flex', alignItems: 'center' }}>
                      <Award size={18} />
                    </span>
                  ) : (
                    <span style={{
                      width: '6px',
                      height: '6px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--text-muted)'
                    }} />
                  )}
                  <div>
                    <p style={{ fontSize: '0.9rem', fontWeight: 600, color: isHighest ? 'white' : 'var(--text-secondary)' }}>
                      {bid.buyerName}
                      {isHighest && (
                        <span style={{
                          fontSize: '0.65rem',
                          backgroundColor: 'var(--primary)',
                          color: 'white',
                          padding: '2px 6px',
                          borderRadius: '4px',
                          marginLeft: '8px',
                          textTransform: 'uppercase',
                          fontWeight: 700
                        }}>
                          Winning
                        </span>
                      )}
                    </p>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                      {formatDate(bid.timestamp)}
                    </p>
                  </div>
                </div>

                <span style={{
                  fontSize: '1.05rem',
                  fontWeight: 700,
                  color: isHighest ? 'var(--secondary-hover)' : 'var(--text-primary)',
                  fontFamily: 'var(--font-display)'
                }}>
                  {formatCurrency(bid.amount)}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default BidHistory;
