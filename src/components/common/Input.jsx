import React from 'react';

export const Input = ({
  label,
  error,
  type = 'text',
  id,
  className = '',
  icon: Icon = null,
  ...props
}) => {
  const uniqueId = id || 'input_' + Math.random().toString(36).substr(2, 9);

  return (
    <div className={`form-group ${className}`}>
      {label && (
        <label htmlFor={uniqueId} className="form-label">
          {label}
        </label>
      )}
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        {Icon && (
          <span style={{
            position: 'absolute',
            left: '16px',
            color: 'var(--text-muted)',
            display: 'flex',
            alignItems: 'center',
            pointerEvents: 'none'
          }}>
            <Icon size={18} />
          </span>
        )}
        <input
          id={uniqueId}
          type={type}
          className="form-control"
          style={{
            paddingLeft: Icon ? '46px' : '16px'
          }}
          {...props}
        />
      </div>
      {error && (
        <p style={{
          color: 'var(--error)',
          fontSize: '0.8rem',
          marginTop: '6px',
          fontFamily: 'var(--font-body)',
          display: 'flex',
          alignItems: 'center',
          gap: '4px'
        }}>
          <span>⚠️</span> {error}
        </p>
      )}
    </div>
  );
};

export default Input;
