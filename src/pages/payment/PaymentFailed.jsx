import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import Button from '../../components/common/Button';
import { AlertOctagon } from 'lucide-react';

export const PaymentFailed = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state || {};
  const { message, laptop } = state;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />

      <main style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '60px 24px'
      }} className="animate-fade-in">
        
        <div className="glass-panel" style={{
          maxWidth: '480px',
          width: '100%',
          padding: '40px',
          textAlign: 'center',
          backgroundColor: 'rgba(15,15,30,0.85)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '24px'
        }}>
          
          <div style={{
            color: 'var(--error)',
            backgroundColor: 'rgba(239, 68, 68, 0.1)',
            padding: '20px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 25px rgba(239, 68, 68, 0.2)'
          }}>
            <AlertOctagon size={48} />
          </div>

          <div>
            <h1 style={{ fontSize: '1.75rem', fontFamily: 'var(--font-display)', fontWeight: 800 }}>Payment Failed</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '6px', lineHeight: 1.5 }}>
              We could not authorize your checkout. {message || 'Your bank declined the transaction parameters.'}
            </p>
          </div>

          <div style={{ display: 'flex', gap: '12px', width: '100%', marginTop: '8px' }}>
            {laptop && (
              <Button onClick={() => navigate(`/payment/${laptop.id}`)} variant="secondary" style={{ flex: 1 }}>
                Try Payment Again
              </Button>
            )}
            <Button onClick={() => navigate('/buyer/dashboard')} variant="outline" style={{ flex: 1 }}>
              Back to Dashboard
            </Button>
          </div>

        </div>

      </main>

      <Footer />
    </div>
  );
};

export default PaymentFailed;
