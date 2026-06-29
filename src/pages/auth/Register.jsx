import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../../components/layout/AuthLayout';
import { User, ClipboardList, Briefcase, ChevronRight } from 'lucide-react';
import { ROUTES } from '../../constants/routes';

export const Register = () => {
  const navigate = useNavigate();

  const options = [
    {
      title: 'Buyer Account',
      description: 'Explore live laptop auctions, top-up your wallet, and bid on premium hardware.',
      icon: User,
      route: ROUTES.REGISTER_BUYER,
      color: 'var(--secondary)'
    },
    {
      title: 'Individual Seller',
      description: 'Clean up your desk. List your personal pre-owned laptop for auction safely.',
      icon: ClipboardList,
      route: ROUTES.REGISTER_SELLER,
      color: 'var(--primary)'
    },
    {
      title: 'Corporate Dealer',
      description: 'List certified bulk/refurbished computers. Verify your license and build a storefront.',
      icon: Briefcase,
      route: ROUTES.REGISTER_DEALER,
      color: 'var(--accent)'
    }
  ];

  return (
    <AuthLayout title="Create Account" subtitle="Select your role to register on the platform">
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {options.map((opt, idx) => {
          const Icon = opt.icon;
          return (
            <div
              key={idx}
              onClick={() => navigate(opt.route)}
              className="glass-card"
              style={{
                padding: '20px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                backgroundColor: 'rgba(25,25,54,0.3)',
                borderRadius: 'var(--radius-md)',
                transform: 'none',
                transition: 'var(--transition-normal)'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.borderColor = opt.color;
                e.currentTarget.style.boxShadow = `0 0 15px rgba(255, 255, 255, 0.05)`;
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-glass)';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.transform = 'none';
              }}
            >
              <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                <div style={{
                  color: opt.color,
                  backgroundColor: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid var(--border-glass)',
                  padding: '12px',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Icon size={22} />
                </div>
                <div>
                  <h4 style={{ fontSize: '1rem', fontWeight: 600 }}>{opt.title}</h4>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginTop: '4px', lineHeight: 1.4, maxWidth: '240px' }}>
                    {opt.description}
                  </p>
                </div>
              </div>
              <ChevronRight size={18} color="var(--text-muted)" />
            </div>
          );
        })}
      </div>

      <p style={{ textAlign: 'center', fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '24px' }}>
        Already have an account? <Link to={ROUTES.LOGIN} style={{ color: 'var(--primary-hover)', fontWeight: 600 }}>Sign In</Link>
      </p>

    </AuthLayout>
  );
};

export default Register;
