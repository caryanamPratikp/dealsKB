import React, { useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import Button from '../../components/common/Button';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { formatCurrency } from '../../utils/formatCurrency';
import { formatDate } from '../../utils/formatDate';
import confetti from 'canvas-confetti';

export const PaymentSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state || {};
  const { transaction, laptop } = state;

  useEffect(() => {
    // Fire victory confetti!
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#10b981', '#06b6d4', '#8b5cf6']
    });
  }, []);

  if (!transaction || !laptop) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <p style={{ color: 'var(--text-muted)' }}>Transaction details not found.</p>
        </div>
        <Footer />
      </div>
    );
  }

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
          maxWidth: '540px',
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
            color: 'var(--success)',
            backgroundColor: 'rgba(16, 185, 129, 0.1)',
            padding: '20px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 25px rgba(16, 185, 129, 0.3)'
          }}>
            <CheckCircle size={48} />
          </div>

          <div>
            <h1 style={{ fontSize: '1.75rem', fontFamily: 'var(--font-display)', fontWeight: 800 }}>Payment Successful!</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '6px', lineHeight: 1.5 }}>
              Your escrow deposit of <strong>{formatCurrency(transaction.amount)}</strong> has been secured. The seller has been notified to arrange shipment.
            </p>
          </div>

          {/* Receipt Panel */}
          <div style={{
            width: '100%',
            backgroundColor: 'rgba(255,255,255,0.01)',
            border: '1px solid var(--border-glass)',
            borderRadius: 'var(--radius-md)',
            padding: '20px',
            fontSize: '0.85rem',
            textAlign: 'left',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Transaction ID:</span>
              <strong style={{ color: 'white', fontFamily: 'monospace' }}>{transaction.transactionId}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Purchase:</span>
              <strong style={{ color: 'white', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap', maxWidth: '240px' }}>{laptop.title}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Settled Amount:</span>
              <strong style={{ color: 'var(--secondary-hover)' }}>{formatCurrency(transaction.amount)}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Timestamp:</span>
              <strong style={{ color: 'white' }}>{formatDate(transaction.timestamp)}</strong>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', width: '100%', marginTop: '8px' }}>
            <Button onClick={() => navigate('/buyer/dashboard')} variant="secondary" style={{ flex: 1 }}>
              Go to Dashboard
            </Button>
            <Button onClick={() => navigate('/auctions')} variant="outline" style={{ flex: 1 }}>
              Browse More
            </Button>
          </div>

        </div>

      </main>

      <Footer />
    </div>
  );
};

export default PaymentSuccess;
