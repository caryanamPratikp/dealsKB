import React from 'react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer style={{
      background: 'rgba(10, 10, 20, 0.95)',
      borderTop: '1px solid var(--border-glass)',
      padding: '48px 24px 24px 24px',
      marginTop: 'auto'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '40px',
        marginBottom: '40px'
      }}>
        {/* Brand */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <img src="/logo.png" alt="DealsKB Logo" style={{ height: '30px' }} />
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem' }}>
              DealsKB <span style={{ color: 'var(--primary)' }}>AuctionHub</span>
            </span>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: 1.6 }}>
            The premier online auction marketplace for high-performance laptops and workstations. Secure bidding, authenticated products.
          </p>
        </div>

        {/* Links */}
        <div>
          <h4 style={{ fontSize: '0.95rem', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Platform</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            <li><Link to="/auctions" style={{ transition: 'color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--primary-hover)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>Live Auctions</Link></li>
            <li><Link to="/about" style={{ transition: 'color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--primary-hover)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>How it Works</Link></li>
            <li><Link to="/about" style={{ transition: 'color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--primary-hover)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>About Us</Link></li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h4 style={{ fontSize: '0.95rem', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Legal & Trust</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            <li><a href="#" style={{ transition: 'color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--primary-hover)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>Privacy Policy</a></li>
            <li><a href="#" style={{ transition: 'color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--primary-hover)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>Terms of Service</a></li>
            <li><a href="#" style={{ transition: 'color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--primary-hover)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>Buyer Protection</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 style={{ fontSize: '0.95rem', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Contact</h4>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: 1.6, marginBottom: '8px' }}>
            Email: support@dealskb.com
          </p>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: 1.6 }}>
            Phone: +1 (555) 234-5678
          </p>
        </div>
      </div>

      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        borderTop: '1px solid var(--border-glass)',
        paddingTop: '24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '16px',
        fontSize: '0.8rem',
        color: 'var(--text-muted)'
      }}>
        <span>&copy; {new Date().getFullYear()} DealsKB. All rights reserved.</span>
        <span>Made with ❤️ for high-performance computing.</span>
      </div>
    </footer>
  );
};

export default Footer;
