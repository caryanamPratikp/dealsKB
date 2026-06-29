import React from 'react';
import { Bell } from 'lucide-react';

export const NotificationBell = ({ count, onClick }) => {
  return (
    <button
      onClick={onClick}
      style={{
        color: 'var(--text-secondary)',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        padding: '8px',
        borderRadius: '50%',
        backgroundColor: 'rgba(255,255,255,0.03)',
        transition: 'var(--transition-fast)'
      }}
      onMouseOver={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
      onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
    >
      <Bell size={18} />
      {count > 0 && (
        <span style={{
          position: 'absolute',
          top: '2px',
          right: '2px',
          backgroundColor: 'var(--accent)',
          color: 'white',
          fontSize: '0.65rem',
          fontWeight: 700,
          borderRadius: '50%',
          width: '16px',
          height: '16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: '2px solid var(--bg-primary)',
          boxShadow: 'var(--shadow-sm)'
        }}>
          {count > 9 ? '9+' : count}
        </span>
      )}
    </button>
  );
};

export default NotificationBell;
