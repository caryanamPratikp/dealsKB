import React, { useState, useEffect } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { useAuth } from '../../hooks/useAuth';
import { buyerService } from '../../services/buyerService';
import { bidService } from '../../services/bidService';
import { formatCurrency } from '../../utils/formatCurrency';
import { Gavel, Trophy, Wallet, ShoppingBag } from 'lucide-react';
import Loader from '../../components/common/Loader';
import { Link } from 'react-router-dom';

export const BuyerDashboard = () => {
  const { currentUser } = useAuth();
  const [stats, setStats] = useState(null);
  const [activeBids, setActiveBids] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBuyerData = async () => {
      if (!currentUser) return;
      try {
        const statsData = await buyerService.getStats(currentUser.id);
        setStats(statsData);
        const bidsData = await bidService.getByBuyerId(currentUser.id);
        setActiveBids(bidsData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchBuyerData();
  }, [currentUser]);

  if (loading) {
    return (
      <DashboardLayout>
        <Loader />
      </DashboardLayout>
    );
  }

  const statCards = [
    { title: 'Total Bids Placed', value: stats?.totalBids || 0, icon: Gavel, color: 'var(--primary)' },
    { title: 'Active Bids', value: stats?.activeBidsCount || 0, icon: ShoppingBag, color: 'var(--secondary)' },
    { title: 'Auctions Won', value: stats?.wonBidsCount || 0, icon: Trophy, color: 'var(--success)' },
    { title: 'Total Capital Spent', value: formatCurrency(stats?.totalSpent || 0), icon: Wallet, color: 'var(--accent)' }
  ];

  return (
    <DashboardLayout>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }} className="animate-fade-in">
        
        {/* Welcome */}
        <div>
          <h1 style={{ fontSize: '1.75rem', fontFamily: 'var(--font-display)', fontWeight: 800 }}>Buyer Command Center</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>
            Monitor your bids, process checkout transactions, and review won auctions.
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

        {/* Active Bids Preview */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <h3 style={{ fontSize: '1.15rem', marginBottom: '20px', borderBottom: '1px solid var(--border-glass)', paddingBottom: '12px' }}>
            Active Bidding Summary
          </h3>

          {activeBids.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', padding: '20px 0', textAlign: 'center' }}>
              You have not placed any bids yet. <Link to="/auctions" style={{ color: 'var(--primary-hover)', fontWeight: 600 }}>Explore auctions</Link> to start bidding.
            </p>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem', textAlign: 'left' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-glass)', color: 'var(--text-muted)' }}>
                    <th style={{ padding: '12px' }}>Laptop Title</th>
                    <th style={{ padding: '12px' }}>My Bid</th>
                    <th style={{ padding: '12px' }}>Current High Bid</th>
                    <th style={{ padding: '12px' }}>Status</th>
                    <th style={{ padding: '12px', textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {activeBids.slice(0, 5).map(bid => (
                    <tr key={bid.bidId} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)' }}>
                      <td style={{ padding: '16px 12px', fontWeight: 600 }}>{bid.laptopTitle}</td>
                      <td style={{ padding: '16px 12px' }}>{formatCurrency(bid.myBidAmount)}</td>
                      <td style={{ padding: '16px 12px' }}>{formatCurrency(bid.currentHighestBid)}</td>
                      <td style={{ padding: '16px 12px' }}>
                        {bid.isWinning ? (
                          <span className="badge badge-success">Winning</span>
                        ) : (
                          <span className="badge badge-warning">Outbid</span>
                        )}
                      </td>
                      <td style={{ padding: '16px 12px', textAlign: 'right' }}>
                        <Link to={`/auctions/${bid.laptopId}`} className="btn btn-outline" style={{ padding: '6px 12px', fontSize: '0.8rem' }}>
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

export default BuyerDashboard;
