import React from 'react';

export const Loader = ({ fullPage = false, size = 'md' }) => {
  const getLoaderSize = () => {
    switch (size) {
      case 'sm': return '1.5rem';
      case 'lg': return '4rem';
      case 'md':
      default:
        return '2.5rem';
    }
  };

  const loaderContent = (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
      <div
        className="pulse-glow"
        style={{
          width: getLoaderSize(),
          height: getLoaderSize(),
          borderRadius: '50%',
          border: '3px solid rgba(139, 92, 246, 0.1)',
          borderTopColor: 'var(--primary)',
          animation: 'spin 1s linear infinite'
        }}
      />
      <span style={{
        fontFamily: 'var(--font-display)',
        fontSize: size === 'sm' ? '0.85rem' : '1rem',
        color: 'var(--text-secondary)',
        letterSpacing: '0.05em'
      }}>
        Loading DealsKB...
      </span>
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );

  if (fullPage) {
    return (
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        backgroundColor: 'var(--bg-primary)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 99999
      }}>
        {loaderContent}
      </div>
    );
  }

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 20px',
      width: '100%'
    }}>
      {loaderContent}
    </div>
  );
};

export default Loader;
