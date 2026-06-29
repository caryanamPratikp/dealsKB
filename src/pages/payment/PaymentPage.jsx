import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import Loader from '../../components/common/Loader';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { useAuth } from '../../hooks/useAuth';
import { paymentService } from '../../services/paymentService';
import { laptopService } from '../../services/laptopService';
import { formatCurrency } from '../../utils/formatCurrency';
import { CreditCard, Wallet, AlertTriangle, ShieldCheck } from 'lucide-react';

export const PaymentPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  
  const [laptop, setLaptop] = useState(null);
  const [loading, setLoading] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState('credit_card'); // credit_card, upi
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');

  // Form states
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [upiId, setUpiId] = useState('');

  useEffect(() => {
    const fetchLaptop = async () => {
      try {
        const data = await laptopService.getById(id);
        setLaptop(data);
      } catch (err) {
        console.error(err);
        navigate('/404');
      } finally {
        setLoading(false);
      }
    };
    fetchLaptop();
  }, [id, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!currentUser || !laptop) return;

    setError('');
    setProcessing(true);

    const paymentDetails = {
      paymentMethod,
      amount: laptop.highestBid,
      laptopId: laptop.id,
      buyerId: currentUser.id,
      cardName,
      cardNumber,
      upiId
    };

    try {
      const res = await paymentService.processPayment(paymentDetails);
      setProcessing(false);
      if (res.success) {
        navigate('/payment/success', { state: { transaction: res, laptop } });
      } else {
        navigate('/payment/failed', { state: { message: res.message, laptop } });
      }
    } catch (err) {
      setProcessing(false);
      setError(err.message || 'Payment processing failed.');
    }
  };

  if (loading) return <Loader fullPage />;
  if (!laptop) return null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />

      <main style={{ maxWidth: '900px', width: '100%', margin: '40px auto', padding: '0 24px', display: 'grid', gridTemplateColumns: '5fr 4fr', gap: '32px' }} className="payment-responsive">
        
        {/* Left: Payment Form */}
        <div className="glass-panel" style={{ padding: '32px', backgroundColor: 'rgba(15,15,30,0.85)' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '8px', fontFamily: 'var(--font-display)' }}>Checkout</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '24px' }}>
            Complete your security escrow payment to dispatch transit details.
          </p>

          {/* Payment Method Selector */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
            <button
              type="button"
              onClick={() => setPaymentMethod('credit_card')}
              className={`btn ${paymentMethod === 'credit_card' ? 'btn-secondary' : 'btn-outline'}`}
              style={{ flex: 1, padding: '12px', fontSize: '0.85rem', gap: '8px' }}
            >
              <CreditCard size={16} /> Credit Card
            </button>
            <button
              type="button"
              onClick={() => setPaymentMethod('upi')}
              className={`btn ${paymentMethod === 'upi' ? 'btn-secondary' : 'btn-outline'}`}
              style={{ flex: 1, padding: '12px', fontSize: '0.85rem', gap: '8px' }}
            >
              <Wallet size={16} /> UPI
            </button>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            
            {paymentMethod === 'credit_card' && (
              <>
                <Input
                  label="Cardholder Name"
                  placeholder="e.g. Alex Smith"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                  required
                />
                <Input
                  label="Card Number"
                  placeholder="XXXX XXXX XXXX XXXX"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  required
                />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <Input
                    label="Expiry Date"
                    placeholder="MM/YY"
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    required
                  />
                  <Input
                    label="CVV"
                    type="password"
                    placeholder="123"
                    value={cardCvv}
                    maxLength="3"
                    onChange={(e) => setCardCvv(e.target.value)}
                    required
                  />
                </div>
              </>
            )}

            {paymentMethod === 'upi' && (
              <>
                <Input
                  label="UPI Address"
                  placeholder="e.g. buyer@upi"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  required
                />
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  💡 Enter <strong>fail@upi</strong> to simulate a banking transaction failure.
                </span>
              </>
            )}

            {error && (
              <p style={{ color: 'var(--error)', fontSize: '0.85rem', display: 'flex', gap: '6px', alignItems: 'center' }}>
                <AlertTriangle size={14} /> {error}
              </p>
            )}

            <Button type="submit" variant="secondary" loading={processing} style={{ width: '100%', marginTop: '12px' }}>
              Authorize Payment of {formatCurrency(laptop.highestBid)}
            </Button>
          </form>
        </div>

        {/* Right: Summary Box */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="glass-panel" style={{ padding: '24px', backgroundColor: 'rgba(25,25,54,0.3)' }}>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '16px', borderBottom: '1px solid var(--border-glass)', paddingBottom: '10px' }}>
              Order Summary
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.9rem' }}>
              <div>
                <span style={{ color: 'var(--text-secondary)' }}>Item:</span>
                <p style={{ fontWeight: 600, color: 'white', marginTop: '2px' }}>{laptop.title}</p>
              </div>
              <div>
                <span style={{ color: 'var(--text-secondary)' }}>Seller:</span>
                <p style={{ fontWeight: 600, color: 'white', marginTop: '2px' }}>{laptop.sellerName}</p>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--border-glass)', paddingTop: '12px', marginTop: '12px' }}>
                <span style={{ fontWeight: 700 }}>Total Due:</span>
                <span style={{ fontWeight: 700, color: 'var(--secondary-hover)', fontFamily: 'var(--font-display)', fontSize: '1.2rem' }}>
                  {formatCurrency(laptop.highestBid)}
                </span>
              </div>
            </div>
          </div>

          <div style={{
            display: 'flex',
            gap: '10px',
            alignItems: 'center',
            fontSize: '0.8rem',
            color: 'var(--text-muted)',
            padding: '12px'
          }}>
            <ShieldCheck size={28} color="var(--success)" style={{ flexShrink: 0 }} />
            <span>Escrow Guarantee: Funds are held securely and released only when laptop is delivered and verified by you.</span>
          </div>
        </div>

      </main>

      <Footer />

      <style>{`
        @media (max-width: 768px) {
          .payment-responsive {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};

export default PaymentPage;
