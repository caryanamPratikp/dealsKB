import React, { useState, useEffect } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { useAuth } from '../../hooks/useAuth';
import { dealerService } from '../../services/dealerService';
import { formatCurrency } from '../../utils/formatCurrency';
import { List, Tag, DollarSign, Star, Gavel, ShieldCheck } from 'lucide-react';
import Loader from '../../components/common/Loader';
import { Link } from 'react-router-dom';

export const DealerDashboard = () => {
  const { currentUser, laptops } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDealerStats = async () => {
      if (!currentUser) return;
      try {
        const statsData = await dealerService.getStats(currentUser.id);
        setStats(statsData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDealerStats();
  }, [currentUser, laptops]);

  if (loading) {
    return (
      <DashboardLayout>
        <Loader />
      </DashboardLayout>
    );
  }

  // Get active listings for table
  const dealerListings = laptops.filter(l => l.sellerId === currentUser.id);

  const statCards = [
    { title: 'Dealer Listings', value: stats?.totalListings || 0, icon: List, color: 'var(--primary)' },
    { title: 'Total Bids Recd', value: stats?.bidsReceived || 0, icon: Gavel, color: 'var(--secondary)' },
    { title: 'Laptops Sold', value: stats?.soldCount || 0, icon: Tag, color: 'var(--success)' },
    { title: 'Dealer Rating', value: `${stats?.rating || 0} / 5.0`, icon: Star, color: 'var(--warning)' },
    { title: 'Total Revenue', value: formatCurrency(stats?.revenue || 0), icon: DollarSign, color: 'var(--accent)' }
  ];

  return (
    <DashboardLayout>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }} className="animate-fade-in">
        
        {/* Welcome */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <h1 style={{ fontSize: '1.75rem', fontFamily: 'var(--font-display)', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '10px' }}>
              Dealer Command Station
              <span style={{ color: 'var(--secondary-hover)', display: 'flex', alignItems: 'center' }} title="Verified Merchant Partner">
                <ShieldCheck size={22} />
              </span>
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>
              Manage commercial bulk computer listings, watch real-time auction timelines, and track revenue.
            </p>
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Reg: <strong>{currentUser.businessReg || 'N/A'}</strong>
          </div>
        </div>

        {/* Stats Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '20px'
        }}>
          {statCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div key={idx} className="glass-panel" style={{
                padding: '20px',
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                backgroundColor: 'rgba(25, 25, 54, 0.25)'
              }}>
                <div style={{
                  color: card.color,
                  backgroundColor: 'rgba(255, 255, 255, 0.02)',
                  padding: '10px',
                  borderRadius: '10px',
                  border: '1px solid var(--border-glass)'
                }}>
                  <Icon size={20} />
                </div>
                <div>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>{card.title}</span>
                  <h3 style={{ fontSize: '1.3rem', fontWeight: 700, fontFamily: 'var(--font-display)', marginTop: '2px' }}>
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
            Storefront Inventory
          </h3>

          {dealerListings.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', padding: '20px 0', textAlign: 'center' }}>
              You don't have any commercial listings. <Link to="/dealer/add-laptop" style={{ color: 'var(--primary-hover)', fontWeight: 600 }}>Create dealer listing</Link> to start.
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
                  {dealerListings.slice(0, 5).map(lap => (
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

export default DealerDashboard;
