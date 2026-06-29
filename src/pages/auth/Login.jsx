import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import AuthLayout from '../../components/layout/AuthLayout';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { Mail, Lock } from 'lucide-react';
import { ROUTES } from '../../constants/routes';

export const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState('buyer'); // buyer, seller, dealer
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    setTimeout(() => {
      const res = login(email, password, role);
      setLoading(false);
      if (res.success) {
        // Redirect to dashboard
        if (role === 'buyer') navigate(ROUTES.BUYER_DASHBOARD);
        else if (role === 'seller') navigate(ROUTES.SELLER_DASHBOARD);
        else if (role === 'dealer') navigate(ROUTES.DEALER_DASHBOARD);
      } else {
        setError(res.message);
      }
    }, 600);
  };

  const fillMockCredentials = (type) => {
    setRole(type);
    setPassword('password');
    if (type === 'buyer') setEmail('buyer@dealskb.com');
    else if (type === 'seller') setEmail('seller@dealskb.com');
    else if (type === 'dealer') setEmail('dealer@dealskb.com');
  };

  return (
    <AuthLayout title="Welcome Back" subtitle="Sign in to resume active bidding listings">
      
      {/* Role Selection Tabs */}
      <div style={{
        display: 'flex',
        backgroundColor: 'rgba(255,255,255,0.03)',
        borderRadius: 'var(--radius-md)',
        padding: '4px',
        marginBottom: '24px'
      }}>
        {['buyer', 'seller', 'dealer'].map(r => (
          <button
            key={r}
            type="button"
            onClick={() => setRole(r)}
            style={{
              flex: 1,
              padding: '8px',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.85rem',
              fontWeight: 600,
              textTransform: 'capitalize',
              backgroundColor: role === r ? 'var(--primary)' : 'transparent',
              color: role === r ? 'white' : 'var(--text-secondary)',
              transition: 'var(--transition-fast)'
            }}
          >
            {r}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <Input
          label="Email Address"
          type="email"
          icon={Mail}
          placeholder="e.g. alex@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Input
          label="Password"
          type="password"
          icon={Lock}
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && (
          <p style={{ color: 'var(--error)', fontSize: '0.85rem', display: 'flex', gap: '6px', alignItems: 'center' }}>
            <span>⚠️</span> {error}
          </p>
        )}

        <Button type="submit" variant="primary" loading={loading} style={{ width: '100%', marginTop: '8px' }}>
          Sign In
        </Button>
      </form>

      {/* Mock login helper */}
      <div className="glass-panel" style={{
        marginTop: '24px',
        padding: '12px 16px',
        fontSize: '0.8rem',
        backgroundColor: 'rgba(255,255,255,0.02)'
      }}>
        <p style={{ fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '8px' }}>🚀 Quick Demo Credentials (password: password):</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          <button onClick={() => fillMockCredentials('buyer')} className="btn btn-outline" style={{ padding: '4px 8px', fontSize: '0.75rem' }}>Buyer</button>
          <button onClick={() => fillMockCredentials('seller')} className="btn btn-outline" style={{ padding: '4px 8px', fontSize: '0.75rem' }}>Seller</button>
          <button onClick={() => fillMockCredentials('dealer')} className="btn btn-outline" style={{ padding: '4px 8px', fontSize: '0.75rem' }}>Dealer</button>
        </div>
      </div>

      <p style={{ textAlign: 'center', fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '24px' }}>
        New to DealsKB? <Link to={ROUTES.REGISTER} style={{ color: 'var(--primary-hover)', fontWeight: 600 }}>Create Account</Link>
      </p>

    </AuthLayout>
  );
};

export default Login;
