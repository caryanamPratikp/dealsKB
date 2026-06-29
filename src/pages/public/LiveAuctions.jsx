import React, { useState, useEffect } from 'react';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import LaptopFilters from '../../components/laptop/LaptopFilters';
import LaptopGrid from '../../components/laptop/LaptopGrid';
import { laptopService } from '../../services/laptopService';
import { useDebounce } from '../../hooks/useDebounce';
import { Search } from 'lucide-react';

export const LiveAuctions = () => {
  const [filters, setFilters] = useState({
    search: '',
    brand: '',
    condition: '',
    sortBy: 'ending_soon',
    status: 'active'
  });

  const [laptops, setLaptops] = useState([]);
  const [loading, setLoading] = useState(true);
  const debouncedSearch = useDebounce(filters.search, 300);

  useEffect(() => {
    const fetchLaptops = async () => {
      setLoading(true);
      try {
        const data = await laptopService.getAll({
          ...filters,
          search: debouncedSearch
        });
        setLaptops(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchLaptops();
  }, [filters.brand, filters.condition, filters.sortBy, debouncedSearch]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    setFilters({
      search: '',
      brand: '',
      condition: '',
      sortBy: 'ending_soon',
      status: 'active'
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      
      <div style={{
        maxWidth: '1200px',
        width: '100%',
        margin: '0 auto',
        padding: '40px 24px',
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        gap: '30px'
      }}>
        {/* Header Title & Quick Search */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '20px'
        }}>
          <div>
            <h1 style={{ fontSize: '2rem', fontFamily: 'var(--font-display)', fontWeight: 800 }}>Live Auctions</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>
              Explore available hardware, watch timers, and place secure bids.
            </p>
          </div>

          {/* Quick Search */}
          <div style={{
            position: 'relative',
            width: '100%',
            maxWidth: '320px',
            display: 'flex',
            alignItems: 'center'
          }}>
            <span style={{ position: 'absolute', left: '16px', color: 'var(--text-muted)' }}>
              <Search size={18} />
            </span>
            <input
              type="text"
              placeholder="Search make, model, GPU..."
              className="form-control"
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
              style={{
                paddingLeft: '44px',
                backgroundColor: 'rgba(20,20,43,0.4)',
                border: '1px solid var(--border-glass)'
              }}
            />
          </div>
        </div>

        {/* Content Layout */}
        <div style={{
          display: 'flex',
          gap: '32px',
          flexDirection: 'row',
          alignItems: 'flex-start'
        }} className="responsive-container">
          
          {/* Filters Sidebar */}
          <LaptopFilters
            filters={filters}
            onFilterChange={handleFilterChange}
            onReset={handleResetFilters}
          />

          {/* Main Grid Panel */}
          <div style={{ flex: 1 }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '20px',
              fontSize: '0.85rem',
              color: 'var(--text-secondary)'
            }}>
              <span>Showing <strong>{laptops.length}</strong> active listing{laptops.length !== 1 ? 's' : ''}</span>
            </div>

            <LaptopGrid
              laptops={laptops}
              loading={loading}
              onClearFilters={handleResetFilters}
            />
          </div>

        </div>
      </div>

      <Footer />
      
      <style>{`
        @media (max-width: 768px) {
          .responsive-container {
            flex-direction: column !important;
          }
          .responsive-container > div {
            width: 100% !important;
            position: static !important;
          }
        }
      `}</style>
    </div>
  );
};

export default LiveAuctions;
