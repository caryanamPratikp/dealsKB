import React from 'react';
import { Bell, BellOff, Check } from 'lucide-react';
import { formatDate } from '../../utils/formatDate';
import Button from '../common/Button';

export const NotificationList = ({ notifications, onMarkAsRead, onClearAll }) => {
  return (
    <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottom: '1px solid var(--border-glass)',
        paddingBottom: '16px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Bell size={20} color="var(--primary)" />
          <h3 style={{ fontSize: '1.1rem', fontFamily: 'var(--font-display)' }}>Notifications</h3>
        </div>
        {notifications.length > 0 && (
          <button
            onClick={onClearAll}
            style={{ color: 'var(--text-muted)', fontSize: '0.8rem', cursor: 'pointer', transition: 'color 0.2s' }}
            onMouseOver={(e) => e.currentTarget.style.color = 'var(--error)'}
            onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
          >
            Clear All
          </button>
        )}
      </div>

      {/* List */}
      {notifications.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
          <div style={{ backgroundColor: 'rgba(255,255,255,0.02)', color: 'var(--text-muted)', padding: '16px', borderRadius: '50%' }}>
            <BellOff size={24} />
          </div>
          <div>
            <h4 style={{ fontSize: '0.95rem', color: 'var(--text-primary)' }}>Your inbox is clean</h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>We'll notify you when someone bids on your laptop or outbids you.</p>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {notifications.map(n => (
            <div
              key={n.id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                padding: '16px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: n.read ? 'rgba(255,255,255,0.01)' : 'rgba(139, 92, 246, 0.04)',
                border: n.read ? '1px solid transparent' : '1px solid rgba(139, 92, 246, 0.2)',
                transition: 'var(--transition-fast)'
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', flex: 1, marginRight: '16px' }}>
                <span style={{
                  fontSize: '0.9rem',
                  fontWeight: n.read ? 600 : 700,
                  color: n.read ? 'var(--text-primary)' : 'white'
                }}>
                  {n.title}
                </span>
                <span style={{ fontSize: '0.825rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                  {n.message}
                </span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                  {formatDate(n.createdAt)}
                </span>
              </div>

              {!n.read && (
                <button
                  onClick={() => onMarkAsRead(n.id)}
                  style={{
                    backgroundColor: 'var(--primary-glow)',
                    color: 'var(--primary-hover)',
                    border: '1px solid rgba(139, 92, 246, 0.3)',
                    borderRadius: '50%',
                    padding: '6px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    transition: 'var(--transition-fast)'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--primary)'}
                  onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--primary-glow)'}
                  title="Mark as Read"
                >
                  <Check size={12} />
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default NotificationList;
