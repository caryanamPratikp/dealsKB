import React from 'react';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import { Award, ShieldAlert, HeartHandshake } from 'lucide-react';

export const About = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      
      <main style={{ maxWidth: '800px', width: '100%', margin: '60px auto', padding: '0 24px', display: 'flex', flexDirection: 'column', gap: '32px' }} className="animate-fade-in">
        <div style={{ textAlign: 'center' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--primary-hover)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Who We Are</span>
          <h1 style={{ fontSize: '2.5rem', fontFamily: 'var(--font-display)', marginTop: '8px' }}>About DealsKB</h1>
        </div>

        <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.7, textAlign: 'center' }}>
          DealsKB AuctionHub was established to solve a critical issue in the secondary computer market: <strong>lack of trust</strong>. We built a platform where individual buyers can acquire verified hardware from individual sellers and premium corporate dealers under secure, transparent live auction rules.
        </p>

        <hr style={{ border: 'none', borderTop: '1px solid var(--border-glass)' }} />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <h2 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-display)', textAlign: 'center', marginBottom: '8px' }}>Our Core Pillars</h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '20px' }}>
            <div className="glass-panel" style={{ padding: '24px', display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
              <div style={{ color: 'var(--primary-hover)', backgroundColor: 'var(--primary-glow)', padding: '10px', borderRadius: '12px', flexShrink: 0 }}>
                <Award size={20} />
              </div>
              <div>
                <h4 style={{ fontSize: '1.05rem', marginBottom: '6px' }}>Quality Verification</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.5 }}>
                  Every laptop listing contains specific conditions, components and wear details. Sellers are held accountable for description accuracy.
                </p>
              </div>
            </div>

            <div className="glass-panel" style={{ padding: '24px', display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
              <div style={{ color: 'var(--secondary-hover)', backgroundColor: 'var(--secondary-glow)', padding: '10px', borderRadius: '12px', flexShrink: 0 }}>
                <ShieldAlert size={20} />
              </div>
              <div>
                <h4 style={{ fontSize: '1.05rem', marginBottom: '6px' }}>Secure Escrow Payments</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.5 }}>
                  Funds are secured safely when you win. Payments are released to the seller only after transit and validation parameters are satisfied.
                </p>
              </div>
            </div>

            <div className="glass-panel" style={{ padding: '24px', display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
              <div style={{ color: 'var(--accent)', backgroundColor: 'rgba(236,72,153,0.1)', padding: '10px', borderRadius: '12px', flexShrink: 0 }}>
                <HeartHandshake size={20} />
              </div>
              <div>
                <h4 style={{ fontSize: '1.05rem', marginBottom: '6px' }}>Fair Competition</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.5 }}>
                  Our bidding mechanism checks balances, enforces incremental thresholds, and triggers automatic alerts to maintain a clean level playing field.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default About;
