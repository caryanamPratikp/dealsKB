import React, { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { useAuth } from '../../hooks/useAuth';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { User, Phone, MapPin, Briefcase } from 'lucide-react';

export const DealerProfile = () => {
  const { currentUser, updateProfile } = useAuth();
  const [name, setName] = useState(currentUser?.name || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [address, setAddress] = useState(currentUser?.address || '');
  const [businessReg, setBusinessReg] = useState(currentUser?.businessReg || '');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    setTimeout(() => {
      updateProfile({ name, phone, address, businessReg });
      setLoading(false);
      setSuccess(true);
    }, 600);
  };

  return (
    <DashboardLayout>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }} className="animate-fade-in">
        
        <div>
          <h1 style={{ fontSize: '1.75rem', fontFamily: 'var(--font-display)', fontWeight: 800 }}>Merchant Profile</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>
            Update corporate contact info and license parameters.
          </p>
        </div>

        <div className="glass-panel" style={{ padding: '32px', maxWidth: '600px', backgroundColor: 'rgba(15,15,30,0.8)' }}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <Input
              label="Merchant Storefront / Company Name"
              icon={User}
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <Input
              label="Commercial Registry Registration #"
              icon={Briefcase}
              value={businessReg}
              placeholder="e.g. DL-998877"
              onChange={(e) => setBusinessReg(e.target.value)}
              required
            />
            <Input
              label="Support Hotline Phone"
              icon={Phone}
              value={phone}
              placeholder="+1 (800) 000-0000"
              onChange={(e) => setPhone(e.target.value)}
              required
            />
            <Input
              label="Corporate Registry Address"
              icon={MapPin}
              value={address}
              placeholder="e.g. 456 Business Blvd, Suite 200, Boston, MA"
              onChange={(e) => setAddress(e.target.value)}
              required
            />

            {success && (
              <p style={{ color: 'var(--success)', fontSize: '0.85rem', display: 'flex', gap: '6px', alignItems: 'center' }}>
                <span>✅</span> Storefront settings updated.
              </p>
            )}

            <Button type="submit" variant="secondary" loading={loading} style={{ alignSelf: 'flex-start' }}>
              Save Corporate Profile
            </Button>
          </form>
        </div>

      </div>
    </DashboardLayout>
  );
};

export default DealerProfile;
