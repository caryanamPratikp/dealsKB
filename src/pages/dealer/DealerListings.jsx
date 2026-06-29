import React from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { useAuth } from '../../hooks/useAuth';
import { formatCurrency } from '../../utils/formatCurrency';
import { Link } from 'react-router-dom';

export const DealerListings = () => {
  const { currentUser, laptops } = useAuth();

  const dealerListings = laptops.filter(l => l.sellerId === currentUser.id);

  return (
    <DashboardLayout>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }} className="animate-fade-in">
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ fontSize: '1.75rem', fontFamily: 'var(--font-display)', fontWeight: 800 }}>Storefront Listings</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>
              Monitor customer bids, manage warranty allocations, and track gross transaction volumes.
            </p>
          </div>
          <Link to="/dealer/add-laptop" className="btn btn-secondary" style={{ padding: '10px 18px', fontSize: '0.85rem' }}>
            Add Inventory Listing
          </Link>
        </div>

        <div className="glass-panel" style={{ padding: '24px' }}>
          {dealerListings.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', padding: '20px 0', textAlign: 'center' }}>
              Your storefront catalog is currently empty.
            </p>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem', textAlign: 'left' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-glass)', color: 'var(--text-muted)' }}>
                    <th style={{ padding: '12px' }}>Laptop Title</th>
                    <th style={{ padding: '12px' }}>Condition</th>
                    <th style={{ padding: '12px' }}>Starting Bid</th>
                    <th style={{ padding: '12px' }}>Highest Bid</th>
                    <th style={{ padding: '12px' }}>Bids Count</th>
                    <th style={{ padding: '12px' }}>Status</th>
                    <th style={{ padding: '12px', textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {dealerListings.map(lap => {
                    const isClosed = new Date(lap.endTime).getTime() <= Date.now() || lap.status === 'completed';
                    return (
                      <tr key={lap.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)' }}>
                        <td style={{ padding: '16px 12px', fontWeight: 600 }}>{lap.title}</td>
                        <td style={{ padding: '16px 12px' }}>{lap.condition}</td>
                        <td style={{ padding: '16px 12px' }}>{formatCurrency(lap.startingBid)}</td>
                        <td style={{ padding: '16px 12px' }}>{lap.highestBid ? formatCurrency(lap.highestBid) : '--'}</td>
                        <td style={{ padding: '16px 12px' }}>{lap.bidCount}</td>
                        <td style={{ padding: '16px 12px' }}>
                          {lap.status === 'completed' ? (
                            <span className="badge badge-success">Completed</span>
                          ) : isClosed ? (
                            <span className="badge badge-warning">Awaiting Pay</span>
                          ) : (
                            <span className="badge badge-live">Live Auction</span>
                          )}
                        </td>
                        <td style={{ padding: '16px 12px', textAlign: 'right' }}>
                          <Link to={`/auctions/${lap.id}`} className="btn btn-outline" style={{ padding: '6px 12px', fontSize: '0.8rem' }}>
                            View
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </DashboardLayout>
  );
};

export default DealerListings;
