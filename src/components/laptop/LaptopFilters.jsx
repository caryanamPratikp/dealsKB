import React from 'react';
import { Filter, RotateCcw } from 'lucide-react';
import { BRANDS, CONDITIONS } from '../../constants/laptopOptions';

export const LaptopFilters = ({ filters, onFilterChange, onReset }) => {
  const handleBrandChange = (brand) => {
    const activeBrand = filters.brand === brand ? '' : brand;
    onFilterChange('brand', activeBrand);
  };

  const handleConditionChange = (condition) => {
    const activeCondition = filters.condition === condition ? '' : condition;
    onFilterChange('condition', activeCondition);
  };

  return (
    <div className="glass-panel" style={{
      width: '260px',
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      gap: '24px',
      alignSelf: 'flex-start',
      position: 'sticky',
      top: '100px'
    }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottom: '1px solid var(--border-glass)',
        paddingBottom: '12px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Filter size={18} color="var(--primary)" />
          <h3 style={{ fontSize: '1.05rem', fontFamily: 'var(--font-display)' }}>Filters</h3>
        </div>
        <button
          onClick={onReset}
          style={{
            color: 'var(--text-muted)',
            fontSize: '0.8rem',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            cursor: 'pointer',
            transition: 'color 0.2s'
          }}
          onMouseOver={(e) => e.currentTarget.style.color = 'var(--primary-hover)'}
          onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
        >
          <RotateCcw size={12} /> Reset
        </button>
      </div>

      {/* Sort By */}
      <div>
        <label className="form-label" style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: '12px' }}>
          Sort Auctions
        </label>
        <select
          value={filters.sortBy || 'ending_soon'}
          onChange={(e) => onFilterChange('sortBy', e.target.value)}
          className="form-control"
          style={{
            backgroundColor: 'rgba(255,255,255,0.02)',
            cursor: 'pointer'
          }}
        >
          <option value="ending_soon" style={{ background: 'var(--bg-secondary)' }}>Ending Soon</option>
          <option value="newly_listed" style={{ background: 'var(--bg-secondary)' }}>Newly Listed</option>
          <option value="bid_high_to_low" style={{ background: 'var(--bg-secondary)' }}>Price: High to Low</option>
          <option value="bid_low_to_high" style={{ background: 'var(--bg-secondary)' }}>Price: Low to High</option>
        </select>
      </div>

      {/* Brands checklist */}
      <div>
        <label className="form-label" style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: '12px' }}>
          Brand
        </label>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '180px', overflowY: 'auto', paddingRight: '8px' }}>
          {BRANDS.map((brand) => (
            <label key={brand} style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              fontSize: '0.875rem',
              color: filters.brand === brand ? 'var(--text-primary)' : 'var(--text-secondary)',
              cursor: 'pointer',
              fontWeight: filters.brand === brand ? 600 : 400
            }}>
              <input
                type="checkbox"
                checked={filters.brand === brand}
                onChange={() => handleBrandChange(brand)}
                style={{
                  accentColor: 'var(--primary)',
                  cursor: 'pointer',
                  width: '15px',
                  height: '15px'
                }}
              />
              <span>{brand}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Condition Checklist */}
      <div>
        <label className="form-label" style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: '12px' }}>
          Condition
        </label>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {Object.entries(CONDITIONS).map(([key, label]) => (
            <label key={key} style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              fontSize: '0.875rem',
              color: filters.condition === label ? 'var(--text-primary)' : 'var(--text-secondary)',
              cursor: 'pointer',
              fontWeight: filters.condition === label ? 600 : 400
            }}>
              <input
                type="checkbox"
                checked={filters.condition === label}
                onChange={() => handleConditionChange(label)}
                style={{
                  accentColor: 'var(--primary)',
                  cursor: 'pointer',
                  width: '15px',
                  height: '15px'
                }}
              />
              <span>{label}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LaptopFilters;
