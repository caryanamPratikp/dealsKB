import React from 'react';
import { Link } from 'react-router-dom';
import { Cpu, HardDrive, ShieldCheck, Clock, ArrowRight } from 'lucide-react';
import { useCountdown } from '../../hooks/useCountdown';
import { formatCurrency } from '../../utils/formatCurrency';
import { getImageUrl } from '../../utils/getImageUrl';

export const LaptopCard = ({ laptop }) => {
  const { timeLeft, isEnded } = useCountdown(laptop.endTime);
  const currentPrice = laptop.highestBid || laptop.startingBid;

  const getStatusBadge = () => {
    if (laptop.status === 'completed') {
      return <span className="badge badge-success">Closed / Sold</span>;
    }
    if (isEnded || laptop.status === 'ended') {
      return <span className="badge badge-warning">Awaiting Payment</span>;
    }
    return <span className="badge badge-live">Live</span>;
  };

  return (
    <div className="glass-card" style={{
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      position: 'relative',
      overflow: 'hidden',
      borderRadius: 'var(--radius-md)',
      boxShadow: 'var(--shadow-md)',
      background: 'rgba(20, 20, 43, 0.6)'
    }}>
      {/* Top Banner Status */}
      <div style={{
        position: 'absolute',
        top: '12px',
        left: '12px',
        zIndex: 10
      }}>
        {getStatusBadge()}
      </div>

      {/* Image Panel */}
      <div style={{
        height: '180px',
        width: '100%',
        backgroundColor: '#16162a',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <img
          src={getImageUrl(laptop.images[0], laptop.id.charCodeAt(0))}
          alt={laptop.title}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.5s ease'
          }}
          onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.08)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
        />
        {laptop.sellerType === 'dealer' && (
          <span style={{
            position: 'absolute',
            bottom: '8px',
            right: '8px',
            backgroundColor: 'rgba(5, 5, 10, 0.75)',
            backdropFilter: 'blur(4px)',
            color: 'var(--secondary)',
            fontSize: '0.7rem',
            fontWeight: 700,
            padding: '4px 8px',
            borderRadius: '4px',
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}>
            <ShieldCheck size={12} /> Verified Dealer
          </span>
        )}
      </div>

      {/* Info Body */}
      <div style={{
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        gap: '12px'
      }}>
        <div>
          <span style={{
            fontSize: '0.75rem',
            fontWeight: 700,
            color: 'var(--primary-hover)',
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
          }}>
            {laptop.brand} &bull; {laptop.condition}
          </span>
          <h3 style={{
            fontSize: '1.1rem',
            fontWeight: 600,
            lineHeight: 1.3,
            marginTop: '4px',
            fontFamily: 'var(--font-display)',
            textOverflow: 'ellipsis',
            overflow: 'hidden',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical'
          }}>
            {laptop.title}
          </h3>
        </div>

        {/* Spec Chips */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            fontSize: '0.75rem',
            color: 'var(--text-secondary)',
            backgroundColor: 'rgba(255,255,255,0.03)',
            padding: '4px 8px',
            borderRadius: '4px'
          }}>
            <Cpu size={12} />
            <span>{laptop.processor.split(' ')[0]}</span>
          </div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            fontSize: '0.75rem',
            color: 'var(--text-secondary)',
            backgroundColor: 'rgba(255,255,255,0.03)',
            padding: '4px 8px',
            borderRadius: '4px'
          }}>
            <HardDrive size={12} />
            <span>{laptop.ram} / {laptop.storage.split(' ')[0]}</span>
          </div>
        </div>

        {/* Pricing Panel */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          marginTop: 'auto',
          paddingTop: '12px',
          borderTop: '1px solid var(--border-glass)'
        }}>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              {laptop.bidCount > 0 ? 'Current Bid' : 'Starting Bid'}
            </span>
            <p style={{
              fontSize: '1.25rem',
              fontWeight: 700,
              color: laptop.bidCount > 0 ? 'var(--secondary-hover)' : 'var(--text-primary)',
              fontFamily: 'var(--font-display)',
              marginTop: '2px'
            }}>
              {formatCurrency(currentPrice)}
            </p>
          </div>

          <div style={{ textAlign: 'right' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px', justifyContent: 'flex-end' }}>
              <Clock size={12} /> {isEnded || laptop.status === 'completed' ? 'Status' : 'Time Left'}
            </span>
            <p style={{
              fontSize: '0.85rem',
              fontWeight: 600,
              color: isEnded || laptop.status === 'completed' ? 'var(--text-secondary)' : 'var(--accent)',
              marginTop: '4px'
            }}>
              {timeLeft}
            </p>
          </div>
        </div>

        {/* Action Button */}
        <Link
          to={`/auctions/${laptop.id}`}
          className={`btn ${isEnded || laptop.status === 'completed' ? 'btn-outline' : 'btn-primary'}`}
          style={{
            width: '100%',
            padding: '8px 16px',
            fontSize: '0.85rem',
            marginTop: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px'
          }}
        >
          <span>{isEnded || laptop.status === 'completed' ? 'View Auction' : 'Place Bid'}</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
};

export default LaptopCard;
