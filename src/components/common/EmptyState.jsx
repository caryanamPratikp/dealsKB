import React from 'react';
import Button from './Button';

export const EmptyState = ({
  icon: Icon,
  title = 'No Items Found',
  description = 'There is nothing to display here right now.',
  actionText,
  onActionClick
}) => {
  return (
    <div
      className="glass-panel"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '60px 40px',
        textAlign: 'center',
        maxWidth: '500px',
        margin: '40px auto',
        gap: '20px'
      }}
    >
      {Icon && (
        <div style={{
          backgroundColor: 'rgba(139, 92, 246, 0.1)',
          color: 'var(--primary)',
          padding: '20px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: 'var(--shadow-primary)'
        }}>
          <Icon size={36} />
        </div>
      )}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <h3 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-display)' }}>{title}</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.5 }}>
          {description}
        </p>
      </div>
      {actionText && onActionClick && (
        <Button variant="outline" onClick={onActionClick}>
          {actionText}
        </Button>
      )}
    </div>
  );
};

export default EmptyState;
