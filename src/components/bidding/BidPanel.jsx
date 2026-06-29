import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Gavel, Wallet, AlertCircle } from 'lucide-react';
import { formatCurrency } from '../../utils/formatCurrency';
import Button from '../common/Button';

export const BidPanel = ({ laptop, onBidSuccess }) => {
  const { currentUser, placeBid, addFunds } = useAuth();
  const navigate = useNavigate();
  const [bidAmount, setBidAmount] = useState('');
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const currentPrice = laptop.highestBid || laptop.startingBid;
  const minBid = laptop.highestBid ? currentPrice + 10 : currentPrice;

  useEffect(() => {
    // Set default input amount
    setBidAmount(minBid.toString());
    setError('');
    setSuccessMsg('');
  }, [laptop]);

  const handleIncrement = (amount) => {
    setError('');
    setSuccessMsg('');
    const currentVal = parseFloat(bidAmount) || minBid;
    setBidAmount((currentVal + amount).toString());
  };

  const handleCustomBidChange = (e) => {
    setError('');
    setSuccessMsg('');
    setBidAmount(e.target.value);
  };

  const handlePlaceBid = async (e) => {
    e.preventDefault();
    if (!currentUser) {
      navigate('/login');
      return;
    }
    
    setError('');
    setSuccessMsg('');
    const numericBid = parseFloat(bidAmount);
    
    if (isNaN(numericBid)) {
      setError('Please enter a valid number.');
      return;
    }

    if (numericBid < minBid) {
      setError(`Minimum bid must be ${formatCurrency(minBid)}`);
      return;
    }

    if (currentUser.balance < numericBid) {
      setError('Insufficient wallet funds.');
      return;
    }

    setLoading(true);
    // Simulate slight network delay
    setTimeout(() => {
      const res = placeBid(laptop.id, numericBid);
      setLoading(false);
      if (res.success) {
        setSuccessMsg(res.message);
        onBidSuccess && onBidSuccess(numericBid);
      } else {
        setError(res.message);
      }
    }, 600);
  };

  if (!currentUser) {
    return (
      <div className="glass-panel" style={{ padding: '24px', textAlign: 'center', backgroundColor: 'rgba(20, 20, 43, 0.8)' }}>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '16px' }}>
          Interested in this laptop? Log in to participate in the live auction.
        </p>
        <Button variant="primary" onClick={() => navigate('/login')} style={{ width: '100%' }}>
          Sign In to Place Bid
        </Button>
      </div>
    );
  }

  if (currentUser.role !== 'buyer') {
    return (
      <div className="glass-panel" style={{ padding: '24px', textAlign: 'center', display: 'flex', gap: '12px', alignItems: 'center' }}>
        <AlertCircle color="var(--warning)" size={24} style={{ flexShrink: 0 }} />
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', textAlign: 'left', lineHeight: 1.4 }}>
          You are logged in as a <strong>{currentUser.role}</strong>. Only buyer accounts can participate in auctions and place bids.
        </p>
      </div>
    );
  }

  return (
    <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px', backgroundColor: 'rgba(20, 20, 43, 0.8)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Gavel size={18} color="var(--primary)" />
          Place Your Bid
        </h3>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          Min Bid: <strong>{formatCurrency(minBid)}</strong>
        </span>
      </div>

      <form onSubmit={handlePlaceBid} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {/* Bid Input */}
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
          <span style={{ position: 'absolute', left: '16px', color: 'var(--text-muted)', fontWeight: 600 }}>$</span>
          <input
            type="number"
            className="form-control"
            value={bidAmount}
            onChange={handleCustomBidChange}
            style={{ paddingLeft: '32px', fontSize: '1.2rem', fontWeight: 700, color: 'var(--secondary-hover)' }}
            disabled={loading}
            min={minBid}
            required
          />
        </div>

        {/* Suggestion Chips */}
        <div style={{ display: 'flex', gap: '8px' }}>
          {[10, 50, 100].map(inc => (
            <button
              key={inc}
              type="button"
              onClick={() => handleIncrement(inc)}
              className="btn btn-outline"
              style={{ flex: 1, padding: '8px', fontSize: '0.85rem', fontWeight: 600 }}
              disabled={loading}
            >
              +{inc}
            </button>
          ))}
        </div>

        {/* Wallet check */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '0.8rem',
          backgroundColor: 'rgba(255,255,255,0.02)',
          padding: '10px 14px',
          borderRadius: 'var(--radius-md)'
        }}>
          <span style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Wallet size={14} /> Wallet Balance
          </span>
          <span style={{ fontWeight: 700, color: currentUser.balance < minBid ? 'var(--error)' : 'var(--success)' }}>
            {formatCurrency(currentUser.balance)}
          </span>
        </div>

        {/* Feedback Messages */}
        {error && (
          <p style={{ color: 'var(--error)', fontSize: '0.85rem', display: 'flex', gap: '6px', alignItems: 'center' }}>
            <span>⚠️</span> {error}
          </p>
        )}
        {successMsg && (
          <p style={{ color: 'var(--success)', fontSize: '0.85rem', display: 'flex', gap: '6px', alignItems: 'center' }}>
            <span>✅</span> {successMsg}
          </p>
        )}

        <Button
          type="submit"
          variant="secondary"
          loading={loading}
          disabled={currentUser.balance < minBid}
          style={{ width: '100%', gap: '8px' }}
        >
          <Gavel size={18} />
          Place Bid Now
        </Button>
      </form>
    </div>
  );
};

export default BidPanel;
