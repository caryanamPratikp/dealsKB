import React from 'react';
import LaptopCard from './LaptopCard';
import EmptyState from '../common/EmptyState';
import { Gavel } from 'lucide-react';

export const LaptopGrid = ({ laptops, loading, onClearFilters }) => {
  if (loading) {
    // Render 6 skeleton cards
    return (
      <div className="grid-container animate-fade-in">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="glass-panel"
            style={{
              height: '380px',
              display: 'flex',
              flexDirection: 'column',
              borderRadius: 'var(--radius-md)',
              overflow: 'hidden',
              backgroundColor: 'rgba(20, 20, 43, 0.4)',
              border: '1px solid var(--border-glass)'
            }}
          >
            <div style={{ height: '180px', backgroundColor: 'rgba(255,255,255,0.02)', animation: 'skeleton-pulse 1.5s infinite ease-in-out' }} />
            <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px', flex: 1 }}>
              <div style={{ height: '12px', width: '40%', backgroundColor: 'rgba(255,255,255,0.03)', borderRadius: '4px', animation: 'skeleton-pulse 1.5s infinite ease-in-out' }} />
              <div style={{ height: '20px', width: '90%', backgroundColor: 'rgba(255,255,255,0.03)', borderRadius: '4px', animation: 'skeleton-pulse 1.5s infinite ease-in-out' }} />
              <div style={{ height: '14px', width: '70%', backgroundColor: 'rgba(255,255,255,0.03)', borderRadius: '4px', animation: 'skeleton-pulse 1.5s infinite ease-in-out', marginBottom: 'auto' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--border-glass)', paddingTop: '12px' }}>
                <div style={{ height: '24px', width: '35%', backgroundColor: 'rgba(255,255,255,0.03)', borderRadius: '4px', animation: 'skeleton-pulse 1.5s infinite ease-in-out' }} />
                <div style={{ height: '24px', width: '35%', backgroundColor: 'rgba(255,255,255,0.03)', borderRadius: '4px', animation: 'skeleton-pulse 1.5s infinite ease-in-out' }} />
              </div>
            </div>
          </div>
        ))}
        <style>{`
          @keyframes skeleton-pulse {
            0% { opacity: 0.3; }
            50% { opacity: 0.7; }
            100% { opacity: 0.3; }
          }
        `}</style>
      </div>
    );
  }

  if (!laptops || laptops.length === 0) {
    return (
      <EmptyState
        icon={Gavel}
        title="No Laptop Auctions Found"
        description="Try adjusting your filters, modifying your search, or listing a new laptop to kickstart the bidding."
        actionText="Clear All Filters"
        onActionClick={onClearFilters}
      />
    );
  }

  return (
    <div className="grid-container animate-fade-in">
      {laptops.map(laptop => (
        <div key={laptop.id}>
          <LaptopCard laptop={laptop} />
        </div>
      ))}
    </div>
  );
};

export default LaptopGrid;
