import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { laptopService } from '../../services/laptopService';
import LaptopCard from '../../components/laptop/LaptopCard';
import Loader from '../../components/common/Loader';
import { Gavel, ShieldCheck, Zap, Laptop, ArrowRight } from 'lucide-react';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';

export const Home = () => {
  const navigate = useNavigate();
  const [featuredLaptops, setFeaturedLaptops] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const data = await laptopService.getAll({ sortBy: 'ending_soon', status: 'active' });
        setFeaturedLaptops(data.slice(0, 3));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />

      {/* Hero Section */}
      <section style={{
        padding: '80px 24px',
        textAlign: 'center',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        maxWidth: '1000px',
        margin: '0 auto',
        gap: '24px'
      }}>
        <div className="pulse-glow" style={{
          fontSize: '0.75rem',
          backgroundColor: 'var(--primary-glow)',
          color: 'var(--primary-hover)',
          padding: '6px 16px',
          borderRadius: 'var(--radius-full)',
          fontWeight: 700,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          border: '1px solid rgba(139,92,246,0.3)',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px'
        }}>
          <Zap size={12} /> Next-Gen Auction Marketplace
        </div>

        <h1 style={{
          fontSize: '3.5rem',
          fontWeight: 800,
          fontFamily: 'var(--font-display)',
          lineHeight: 1.1,
          letterSpacing: '-0.03em'
        }}>
          Secure the Best Deals on{' '}
          <span style={{
            background: 'linear-gradient(135deg, var(--primary-hover), var(--secondary-hover))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            Premium Laptops
          </span>
        </h1>

        <p style={{
          color: 'var(--text-secondary)',
          fontSize: '1.2rem',
          maxWidth: '650px',
          lineHeight: 1.6
        }}>
          DealsKB AuctionHub brings you high-fidelity bidding for verified laptops. Individual sellers and authorized business dealers, competing transparently.
        </p>

        <div style={{ display: 'flex', gap: '16px', marginTop: '12px' }}>
          <button onClick={() => navigate('/auctions')} className="btn btn-primary" style={{ padding: '12px 28px', gap: '8px' }}>
            <span>Explore Live Auctions</span>
            <ArrowRight size={18} />
          </button>
          <button onClick={() => navigate('/register')} className="btn btn-outline" style={{ padding: '12px 28px' }}>
            List Your Laptop
          </button>
        </div>
      </section>

      {/* Stats Section */}
      <section style={{
        maxWidth: '1200px',
        width: '100%',
        margin: '0 auto 80px auto',
        padding: '0 24px'
      }}>
        <div className="glass-panel" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          padding: '40px',
          gap: '30px',
          backgroundColor: 'rgba(15, 15, 30, 0.4)',
          textAlign: 'center'
        }}>
          <div>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--primary-hover)', fontFamily: 'var(--font-display)' }}>$120K+</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginTop: '6px' }}>Total Bid Volumes</p>
          </div>
          <div>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--secondary-hover)', fontFamily: 'var(--font-display)' }}>2,400+</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginTop: '6px' }}>Verified Laptops Sold</p>
          </div>
          <div>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--accent)', fontFamily: 'var(--font-display)' }}>99.8%</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginTop: '6px' }}>Client Satisfaction Rate</p>
          </div>
        </div>
      </section>

      {/* Featured Ending Soon Auctions */}
      <section style={{
        maxWidth: '1200px',
        width: '100%',
        margin: '0 auto 80px auto',
        padding: '0 24px'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '32px' }}>
          <div>
            <span style={{ fontSize: '0.8rem', color: 'var(--primary-hover)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Hot Deals</span>
            <h2 style={{ fontSize: '1.75rem', fontFamily: 'var(--font-display)', marginTop: '4px' }}>Ending Soon</h2>
          </div>
          <Link to="/auctions" style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.9rem' }} onMouseOver={(e) => e.currentTarget.style.color = 'white'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>
            <span>View All Auctions</span> <ArrowRight size={14} />
          </Link>
        </div>

        {loading ? (
          <Loader />
        ) : featuredLaptops.length === 0 ? (
          <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No live auctions available.</p>
        ) : (
          <div className="grid-container">
            {featuredLaptops.map(lap => (
              <LaptopCard key={lap.id} laptop={lap} />
            ))}
          </div>
        )}
      </section>

      {/* Highlights Section */}
      <section style={{
        backgroundColor: 'rgba(10, 10, 20, 0.4)',
        borderTop: '1px solid var(--border-glass)',
        borderBottom: '1px solid var(--border-glass)',
        padding: '80px 24px'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', fontSize: '2rem', fontFamily: 'var(--font-display)', marginBottom: '48px' }}>
            Built for Secure, transparent Bidding
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '32px'
          }}>
            <div className="glass-panel" style={{ padding: '32px', backgroundColor: 'rgba(20, 20, 43, 0.3)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ color: 'var(--primary-hover)', backgroundColor: 'var(--primary-glow)', width: 'fit-content', padding: '12px', borderRadius: '12px' }}>
                <ShieldCheck size={24} />
              </div>
              <h3 style={{ fontSize: '1.15rem' }}>Verified Sellers</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.5 }}>
                Every merchant undergoes commercial checkups. Look for the "Verified Dealer" badge for business sellers.
              </p>
            </div>
            <div className="glass-panel" style={{ padding: '32px', backgroundColor: 'rgba(20, 20, 43, 0.3)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ color: 'var(--secondary-hover)', backgroundColor: 'var(--secondary-glow)', width: 'fit-content', padding: '12px', borderRadius: '12px' }}>
                <Gavel size={24} />
              </div>
              <h3 style={{ fontSize: '1.15rem' }}>Dynamic Counter</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.5 }}>
                Instantly watch bid increments, timeline shifts, and live win indicators to ensure zero delayed updates.
              </p>
            </div>
            <div className="glass-panel" style={{ padding: '32px', backgroundColor: 'rgba(20, 20, 43, 0.3)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ color: 'var(--accent)', backgroundColor: 'rgba(236,72,153,0.1)', width: 'fit-content', padding: '12px', borderRadius: '12px' }}>
                <Laptop size={24} />
              </div>
              <h3 style={{ fontSize: '1.15rem' }}>Detailed Specification Cards</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.5 }}>
                Filter exact GPU, CPU cores, battery wear condition, and storage variants. No surprises upon arrival.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
