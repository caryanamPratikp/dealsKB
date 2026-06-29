import React from 'react';

export const Button = ({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  disabled = false,
  loading = false,
  className = '',
  icon: Icon = null,
  ...props
}) => {
  const getButtonClass = () => {
    if (disabled || loading) return 'btn btn-disabled';
    switch (variant) {
      case 'secondary': return 'btn btn-secondary';
      case 'outline': return 'btn btn-outline';
      case 'danger': return 'btn btn-danger';
      case 'primary':
      default:
        return 'btn btn-primary';
    }
  };

  return (
    <button
      type={type}
      className={`${getButtonClass()} ${className}`}
      onClick={onClick}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <svg className="animate-spin" style={{ width: '1.25rem', height: '1.25rem', marginRight: '8px' }} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" style={{ opacity: 0.25 }} />
          <path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      )}
      {!loading && Icon && <Icon size={18} />}
      <span>{children}</span>
    </button>
  );
};

export default Button;
