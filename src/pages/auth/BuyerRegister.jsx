import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import AuthLayout from '../../components/layout/AuthLayout';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { Mail, Lock, User } from 'lucide-react';
import { ROUTES } from '../../constants/routes';

export const BuyerRegister = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const res = register({ name, email, password, role: 'buyer' });
      setLoading(false);
      if (res.success) {
        navigate(ROUTES.BUYER_DASHBOARD);
      } else {
        setError(res.message);
      }
    }, 600);
  };

  return (
    <AuthLayout title="Register Buyer" subtitle="Setup your credentials to bid on laptop auctions">
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <Input
          label="Full Name"
          type="text"
          icon={User}
          placeholder="e.g. Alex Buyer"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        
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
          placeholder="Choose password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <Input
          label="Confirm Password"
          type="password"
          icon={Lock}
          placeholder="Re-enter password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />

        {error && (
          <p style={{ color: 'var(--error)', fontSize: '0.85rem', display: 'flex', gap: '6px', alignItems: 'center' }}>
            <span>⚠️</span> {error}
          </p>
        )}

        <Button type="submit" variant="secondary" loading={loading} style={{ width: '100%', marginTop: '8px' }}>
          Create Buyer Account
        </Button>
      </form>

      <p style={{ textAlign: 'center', fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '24px' }}>
        Want a different role? <Link to={ROUTES.REGISTER} style={{ color: 'var(--primary-hover)', fontWeight: 600 }}>Back</Link>
      </p>

    </AuthLayout>
  );
};

export default BuyerRegister;
