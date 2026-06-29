import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import LaptopForm from '../../components/laptop/LaptopForm';
import { useAuth } from '../../hooks/useAuth';
import { ROUTES } from '../../constants/routes';

export const AddDealerLaptop = () => {
  const { createListing } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleFormSubmit = async (formData) => {
    setLoading(true);
    // Simulate API delay
    setTimeout(() => {
      const res = createListing(formData);
      setLoading(false);
      if (res.success) {
        navigate(ROUTES.DEALER_LISTINGS);
      } else {
        alert(res.message || 'Failed to create commercial listing');
      }
    }, 800);
  };

  return (
    <DashboardLayout>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }} className="animate-fade-in">
        
        <div>
          <h1 style={{ fontSize: '1.75rem', fontFamily: 'var(--font-display)', fontWeight: 800 }}>Create Commercial Laptop Listing</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>
            List high-performance computers. Verified seller status applies automatically.
          </p>
        </div>

        <div className="glass-panel" style={{ padding: '32px', maxWidth: '800px', backgroundColor: 'rgba(15,15,30,0.8)' }}>
          <LaptopForm onSubmit={handleFormSubmit} loading={loading} />
        </div>

      </div>
    </DashboardLayout>
  );
};

export default AddDealerLaptop;
