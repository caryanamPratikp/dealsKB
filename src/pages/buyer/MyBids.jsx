import React, { useState, useEffect } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { useAuth } from '../../hooks/useAuth';
import { bidService } from '../../services/bidService';
import { formatCurrency } from '../../utils/formatCurrency';
import Loader from '../../components/common/Loader';
import { Link } from 'react-router-dom';

export const MyBids = () => {
  const { currentUser } = useAuth();
  const [bids, setBids] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBids = async () => {
      if (!currentUser) return;
      try {
        const data = await bidService.getByBuyerId(currentUser.id);
        setBids(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchBids();
  }, [currentUser]);

  if (loading) {
    return (
      <DashboardLayout>
        <Loader />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }} className="animate-fade-in">
        
        <div>
          <h1 style={{ fontSize: '1.75rem', fontFamily: 'var(--font-display)', fontWeight: 800 }}>My Active Bids</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>
            Review winning bids, check ending soon listings, and execute checkout payments.
          </p>
        </div>

        <div className="glass-panel" style={{ padding: '24px' }}>
          {bids.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', padding: '20px 0', textAlign: 'center' }}>
              No active bids. Explore auctions to get started.
            </p>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem', textAlign: 'left' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-glass)', color: 'var(--text-muted)' }}>
                    <th style={{ padding: '12px' }}>Listing</th>
                    <th style={{ padding: '12px' }}>My Max Bid</th>
                    <th style={{ padding: '12px' }}>Current High</th>
                    <th style={{ padding: '12px' }}>Bid Status</th>
                    <th style={{ padding: '12px', textAlign: 'right' }}>Checkout / Action</th>
                  </tr>
                </thead>
                <tbody>
                  {bids.map(bid => {
                    const isClosed = bid.status === 'completed' || bid.status === 'ended';
                    return (
                      <tr key={bid.bidId} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)' }}>
                        <td style={{ padding: '16px 12px', fontWeight: 600 }}>{bid.laptopTitle}</td>
                        <td style={{ padding: '16px 12px' }}>{formatCurrency(bid.myBidAmount)}</td>
                        <td style={{ padding: '16px 12px' }}>{formatCurrency(bid.currentHighestBid)}</td>
                        <td style={{ padding: '16px 12px' }}>
                          {bid.isWinning ? (
                            isClosed ? (
                              <span className="badge badge-success">Won / Awaiting Pay</span>
                            ) : (
                              <span className="badge badge-success">Winning</span>
                            )
                          ) : (
                            <span className="badge badge-warning">Outbid</span>
                          )}
                        </td>
                        <td style={{ padding: '16px 12px', textAlign: 'right' }}>
                          <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                            {bid.isWinning && isClosed && bid.status !== 'completed' ? (
                              <Link to={`/payment/${bid.laptopId}`} className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '0.8rem' }}>
                                Pay Now
                              </Link>
                            ) : (
                              <Link to={`/auctions/${bid.laptopId}`} className="btn btn-outline" style={{ padding: '6px 12px', fontSize: '0.8rem' }}>
                                View Auction
                              </Link>
                            )}
                          </div>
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

export default MyBids;
