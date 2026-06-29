import React, { useState, useEffect } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { useAuth } from '../../hooks/useAuth';
import { sellerService } from '../../services/sellerService';
import { formatCurrency } from '../../utils/formatCurrency';
import { List, Tag, DollarSign, Award, Clock } from 'lucide-react';
import Loader from '../../components/common/Loader';
import { Link } from 'react-router-dom';

export const SellerDashboard = () => {
  const { currentUser, laptops } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSellerStats = async () => {
      if (!currentUser) return;
      try {
        const statsData = await sellerService.getStats(currentUser.id);
        setStats(statsData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchSellerStats();
  }, [currentUser, laptops]);

  if (loading) {
    return (
      <DashboardLayout>
        <Loader />
      </DashboardLayout>
    );
  }

  // Get active listings for table
  const sellerListings = laptops.filter(l => l.sellerId === currentUser.id);

  const statCards = [
    { title: 'Total Listings', value: stats?.totalListings || 0, icon: List, color: 'var(--primary)' },
    { title: 'Active Listings', value: stats?.activeListingsCount || 0, icon: Clock, color: 'var(--secondary)' },
    { title: 'Laptops Sold', value: stats?.soldCount || 0, icon: Tag, color: 'var(--success)' },
    { title: 'Gross Revenue', value: formatCurrency(stats?.revenue || 0), icon: DollarSign, color: 'var(--accent)' }
  ];

  return (
    <DashboardLayout>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }} className="animate-fade-in">
        
        {/* Welcome */}
        <div>
          <h1 style={{ fontSize: '1.75rem', fontFamily: 'var(--font-display)', fontWeight: 800 }}>Seller Dashboard</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>
            Track active listings, monitor real-time bids, and review transaction revenue.
          </p>
        </div>

        {/* Stats Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '20px'
        }}>
          {statCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div key={idx} className="glass-panel" style={{
                padding: '24px',
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                backgroundColor: 'rgba(25, 25, 54, 0.25)'
              }}>
                <div style={{
                  color: card.color,
                  backgroundColor: 'rgba(255, 255, 255, 0.02)',
                  padding: '12px',
                  borderRadius: '12px',
                  border: '1px solid var(--border-glass)'
                }}>
                  <Icon size={24} />
                </div>
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{card.title}</span>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 700, fontFamily: 'var(--font-display)', marginTop: '4px' }}>
                    {card.value}
                  </h3>
                </div>
              </div>
            );
          })}
        </div>

        {/* Listings Preview */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <h3 style={{ fontSize: '1.15rem', marginBottom: '20px', borderBottom: '1px solid var(--border-glass)', paddingBottom: '12px' }}>
            Listing History
          </h3>

          {sellerListings.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', padding: '20px 0', textAlign: 'center' }}>
              You don't have any laptop listings. <Link to="/seller/add-laptop" style={{ color: 'var(--primary-hover)', fontWeight: 600 }}>Create your first listing</Link> to start auctioning.
            </p>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem', textAlign: 'left' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-glass)', color: 'var(--text-muted)' }}>
                    <th style={{ padding: '12px' }}>Title</th>
                    <th style={{ padding: '12px' }}>Start Bid</th>
                    <th style={{ padding: '12px' }}>Highest Bid</th>
                    <th style={{ padding: '12px' }}>Bids Count</th>
                    <th style={{ padding: '12px', textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {sellerListings.slice(0, 5).map(lap => (
                    <tr key={lap.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)' }}>
                      <td style={{ padding: '16px 12px', fontWeight: 600 }}>{lap.title}</td>
                      <td style={{ padding: '16px 12px' }}>{formatCurrency(lap.startingBid)}</td>
                      <td style={{ padding: '16px 12px' }}>{lap.highestBid ? formatCurrency(lap.highestBid) : '--'}</td>
                      <td style={{ padding: '16px 12px' }}>{lap.bidCount}</td>
                      <td style={{ padding: '16px 12px', textAlign: 'right' }}>
                        <Link to={`/auctions/${lap.id}`} className="btn btn-outline" style={{ padding: '6px 12px', fontSize: '0.8rem' }}>
                          View
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </DashboardLayout>
  );
};

export default SellerDashboard;
