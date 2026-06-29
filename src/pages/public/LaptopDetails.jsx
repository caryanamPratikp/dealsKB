import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import Loader from '../../components/common/Loader';
import { laptopService } from '../../services/laptopService';
import { bidService } from '../../services/bidService';
import { getImageUrl } from '../../utils/getImageUrl';
import AuctionTimer from '../../components/bidding/AuctionTimer';
import HighestBidBox from '../../components/bidding/HighestBidBox';
import BidPanel from '../../components/bidding/BidPanel';
import BidHistory from '../../components/bidding/BidHistory';
import { ArrowLeft, Cpu, HardDrive, Compass, Award, Video, Image as ImageIcon } from 'lucide-react';
import confetti from 'canvas-confetti';

export const LaptopDetails = () => {
  const { id } = useParams();
  const [laptop, setLaptop] = useState(null);
  const [bids, setBids] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeMedia, setActiveMedia] = useState('image'); // image, video
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const fetchLaptopDetails = async () => {
    try {
      const data = await laptopService.getById(id);
      setLaptop(data);
      const bidsData = await bidService.getByLaptopId(id);
      setBids(bidsData);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLaptopDetails();
  }, [id]);

  const handleBidSuccess = (newAmount) => {
    // Trigger celebratory confetti!
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#8b5cf6', '#06b6d4', '#ec4899']
    });
    // Reload data
    fetchLaptopDetails();
  };

  if (loading) return <Loader fullPage />;
  if (!laptop) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <p style={{ color: 'var(--text-muted)' }}>Laptop listing not found.</p>
        </div>
        <Footer />
      </div>
    );
  }

  const isAuctionClosed = new Date(laptop.endTime).getTime() <= Date.now() || laptop.status === 'completed';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />

      <main style={{
        maxWidth: '1200px',
        width: '100%',
        margin: '0 auto',
        padding: '30px 24px',
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        gap: '24px'
      }}>
        {/* Back Link */}
        <Link to="/auctions" style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          color: 'var(--text-secondary)',
          fontSize: '0.9rem',
          width: 'fit-content'
        }} onMouseOver={(e) => e.currentTarget.style.color = 'white'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>
          <ArrowLeft size={16} /> Back to Live Auctions
        </Link>

        {/* Content Layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '7fr 5fr',
          gap: '32px'
        }} className="details-responsive">
          
          {/* Left Column: Media & Specifications */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            
            {/* Media Box */}
            <div className="glass-panel" style={{ padding: '16px', backgroundColor: 'rgba(20,20,43,0.3)', overflow: 'hidden' }}>
              
              {/* Media Type Toggle */}
              {laptop.video && (
                <div style={{ display: 'flex', gap: '10px', marginBottom: '12px', justifyContent: 'flex-end' }}>
                  <button
                    onClick={() => setActiveMedia('image')}
                    className={`btn ${activeMedia === 'image' ? 'btn-secondary' : 'btn-outline'}`}
                    style={{ padding: '6px 12px', fontSize: '0.75rem', gap: '4px' }}
                  >
                    <ImageIcon size={12} /> Images
                  </button>
                  <button
                    onClick={() => setActiveMedia('video')}
                    className={`btn ${activeMedia === 'video' ? 'btn-secondary' : 'btn-outline'}`}
                    style={{ padding: '6px 12px', fontSize: '0.75rem', gap: '4px' }}
                  >
                    <Video size={12} /> Video
                  </button>
                </div>
              )}

              {/* Display Area */}
              <div style={{
                height: '380px',
                backgroundColor: '#0a0a14',
                borderRadius: 'var(--radius-md)',
                overflow: 'hidden',
                position: 'relative'
              }}>
                {activeMedia === 'image' ? (
                  <img
                    src={getImageUrl(laptop.images[activeImageIndex], laptop.id.charCodeAt(0) + activeImageIndex)}
                    alt={laptop.title}
                    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                  />
                ) : (
                  <video
                    src={laptop.video}
                    controls
                    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                  />
                )}
              </div>

              {/* Thumbnails list (images mode only) */}
              {activeMedia === 'image' && laptop.images.length > 1 && (
                <div style={{ display: 'flex', gap: '10px', marginTop: '12px' }}>
                  {laptop.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      style={{
                        width: '70px',
                        height: '50px',
                        borderRadius: '4px',
                        overflow: 'hidden',
                        border: activeImageIndex === idx ? '2px solid var(--primary)' : '2px solid transparent',
                        backgroundColor: '#0a0a14',
                        padding: 0
                      }}
                    >
                      <img
                        src={getImageUrl(img, laptop.id.charCodeAt(0) + idx)}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Specifications Card */}
            <div className="glass-panel" style={{ padding: '24px', backgroundColor: 'rgba(20,20,43,0.3)' }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '20px', borderBottom: '1px solid var(--border-glass)', paddingBottom: '10px' }}>
                Hardware Specifications
              </h3>
              
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '20px'
              }}>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <Cpu size={20} color="var(--primary-hover)" />
                  <div>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Processor (CPU)</p>
                    <p style={{ fontSize: '0.9rem', fontWeight: 600 }}>{laptop.processor}</p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <HardDrive size={20} color="var(--secondary-hover)" />
                  <div>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>RAM & Storage</p>
                    <p style={{ fontSize: '0.9rem', fontWeight: 600 }}>{laptop.ram} RAM / {laptop.storage}</p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <Compass size={20} color="var(--accent)" />
                  <div>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Hardware Condition</p>
                    <p style={{ fontSize: '0.9rem', fontWeight: 600 }}>{laptop.condition}</p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <Award size={20} color="var(--success)" />
                  <div>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Seller Profile</p>
                    <p style={{ fontSize: '0.9rem', fontWeight: 600 }}>{laptop.sellerName} ({laptop.sellerType === 'dealer' ? 'Verified Dealer' : 'Private'})</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Description Card */}
            <div className="glass-panel" style={{ padding: '24px', backgroundColor: 'rgba(20,20,43,0.3)', lineHeight: 1.6 }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '16px', borderBottom: '1px solid var(--border-glass)', paddingBottom: '10px' }}>
                Item Description
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', whiteSpace: 'pre-line' }}>
                {laptop.description}
              </p>
            </div>

          </div>

          {/* Right Column: Timer, Current Bid, Bid Input, History */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            
            {/* Timer */}
            <AuctionTimer endTime={laptop.endTime} />

            {/* High Bid Box */}
            <HighestBidBox laptop={laptop} />

            {/* Bid Panel - disable if ended */}
            {!isAuctionClosed ? (
              <BidPanel laptop={laptop} onBidSuccess={handleBidSuccess} />
            ) : (
              <div className="glass-panel" style={{
                padding: '24px',
                textAlign: 'center',
                backgroundColor: 'rgba(239, 68, 68, 0.05)',
                border: '1px solid rgba(239, 68, 68, 0.2)'
              }}>
                <h4 style={{ color: 'var(--error)' }}>Auction Has Closed</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '6px' }}>
                  This listing is no longer accepting bids.
                </p>
                {laptop.highestBidderId && (
                  <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid var(--border-glass)' }}>
                    <p style={{ fontSize: '0.9rem' }}>
                      Winning Bid: <strong>{formatCurrency(laptop.highestBid)}</strong>
                    </p>
                    {/* If current user is the winning buyer, show Payment CTA */}
                    {currentUser && currentUser.id === laptop.highestBidderId && (
                      <Link to={`/payment/${laptop.id}`} className="btn btn-secondary" style={{ width: '100%', marginTop: '12px' }}>
                        Proceed to Checkout
                      </Link>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Bid History */}
            <BidHistory bids={bids} />

          </div>

        </div>
      </main>

      <Footer />

      <style>{`
        @media (max-width: 900px) {
          .details-responsive {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};

export default LaptopDetails;
