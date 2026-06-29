import React, { useState } from 'react';
import Button from '../common/Button';
import Input from '../common/Input';
import ImageUploader from './ImageUploader';
import VideoUploader from './VideoUploader';
import { BRANDS, PROCESSORS, RAM_OPTIONS, STORAGE_OPTIONS, CONDITIONS, LAPTOP_CATEGORIES } from '../../constants/laptopOptions';

export const LaptopForm = ({ onSubmit, loading = false }) => {
  const [activeTab, setActiveTab] = useState('basic'); // basic, specs, media
  
  const [formData, setFormData] = useState({
    title: '',
    brand: BRANDS[0],
    processor: PROCESSORS[0],
    ram: RAM_OPTIONS[1], // default 16GB
    storage: STORAGE_OPTIONS[1], // default 512GB SSD
    condition: CONDITIONS.LIKE_NEW,
    category: LAPTOP_CATEGORIES[0],
    description: '',
    startingBid: '',
    durationHours: '24', // default 1 day
    images: [],
    video: ''
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error
    if (errors[name]) {
      setErrors(prev => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.title || formData.title.trim().length < 5) {
      newErrors.title = 'Title must be at least 5 characters.';
    }
    if (!formData.description || formData.description.trim().length < 15) {
      newErrors.description = 'Description must be at least 15 characters.';
    }
    if (!formData.startingBid || isNaN(formData.startingBid) || parseFloat(formData.startingBid) <= 0) {
      newErrors.startingBid = 'Starting bid must be a valid positive number.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    
    // Convert duration to end Date string
    const endTime = new Date(Date.now() + 1000 * 60 * 60 * parseFloat(formData.durationHours)).toISOString();
    
    const { durationHours, startingBid, ...rest } = formData;
    onSubmit({
      ...rest,
      startingBid: parseFloat(startingBid),
      endTime
    });
  };

  return (
    <form onSubmit={handleSubmit} className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Tabs */}
      <div style={{
        display: 'flex',
        borderBottom: '1px solid var(--border-glass)',
        paddingBottom: '4px',
        gap: '24px'
      }}>
        {['basic', 'specs', 'media'].map(tab => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            style={{
              paddingBottom: '8px',
              borderBottom: activeTab === tab ? '2px solid var(--primary)' : '2px solid transparent',
              color: activeTab === tab ? 'white' : 'var(--text-secondary)',
              fontWeight: activeTab === tab ? 600 : 400,
              fontSize: '0.95rem',
              textTransform: 'capitalize',
              transition: 'var(--transition-fast)'
            }}
          >
            {tab === 'basic' ? '1. Basic Info' : tab === 'specs' ? '2. Specifications' : '3. Media & Upload'}
          </button>
        ))}
      </div>

      {/* Tab: Basic Info */}
      {activeTab === 'basic' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <Input
            label="Listing Title"
            value={formData.title}
            onChange={(e) => handleInputChange('title', e.target.value)}
            placeholder="e.g. Apple MacBook Pro 16-inch M3 Max (Late 2023)"
            error={errors.title}
            required
          />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label className="form-label">Category</label>
              <select
                value={formData.category}
                onChange={(e) => handleInputChange('category', e.target.value)}
                className="form-control"
              >
                {LAPTOP_CATEGORIES.map(cat => (
                  <option key={cat} value={cat} style={{ background: 'var(--bg-secondary)' }}>{cat}</option>
                ))}
              </select>
            </div>
            
            <div className="form-group">
              <label className="form-label">Condition</label>
              <select
                value={formData.condition}
                onChange={(e) => handleInputChange('condition', e.target.value)}
                className="form-control"
              >
                {Object.entries(CONDITIONS).map(([key, label]) => (
                  <option key={key} value={label} style={{ background: 'var(--bg-secondary)' }}>{label}</option>
                ))}
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <Input
              label="Starting Bid (USD)"
              type="number"
              value={formData.startingBid}
              onChange={(e) => handleInputChange('startingBid', e.target.value)}
              placeholder="e.g. 500"
              error={errors.startingBid}
              required
            />
            
            <div className="form-group">
              <label className="form-label">Auction Duration</label>
              <select
                value={formData.durationHours}
                onChange={(e) => handleInputChange('durationHours', e.target.value)}
                className="form-control"
              >
                <option value="1" style={{ background: 'var(--bg-secondary)' }}>1 Hour</option>
                <option value="6" style={{ background: 'var(--bg-secondary)' }}>6 Hours</option>
                <option value="12" style={{ background: 'var(--bg-secondary)' }}>12 Hours</option>
                <option value="24" style={{ background: 'var(--bg-secondary)' }}>24 Hours (1 Day)</option>
                <option value="72" style={{ background: 'var(--bg-secondary)' }}>72 Hours (3 Days)</option>
                <option value="168" style={{ background: 'var(--bg-secondary)' }}>168 Hours (7 Days)</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Item Description</label>
            <textarea
              className="form-control"
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              placeholder="Provide a detailed description of the laptop. Include battery health, scratches, display condition, warranty, and package contents..."
              rows={5}
              style={{ resize: 'vertical' }}
              required
            />
            {errors.description && (
              <p style={{ color: 'var(--error)', fontSize: '0.8rem', marginTop: '6px' }}>⚠️ {errors.description}</p>
            )}
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '12px' }}>
            <Button type="button" onClick={() => setActiveTab('specs')}>
              Next: Specifications
            </Button>
          </div>
        </div>
      )}

      {/* Tab: Specs */}
      {activeTab === 'specs' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          <div className="form-group">
            <label className="form-label">Brand</label>
            <select
              value={formData.brand}
              onChange={(e) => handleInputChange('brand', e.target.value)}
              className="form-control"
            >
              {BRANDS.map(brand => (
                <option key={brand} value={brand} style={{ background: 'var(--bg-secondary)' }}>{brand}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Processor (CPU)</label>
            <select
              value={formData.processor}
              onChange={(e) => handleInputChange('processor', e.target.value)}
              className="form-control"
            >
              {PROCESSORS.map(proc => (
                <option key={proc} value={proc} style={{ background: 'var(--bg-secondary)' }}>{proc}</option>
              ))}
            </select>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label className="form-label">RAM Memory</label>
              <select
                value={formData.ram}
                onChange={(e) => handleInputChange('ram', e.target.value)}
                className="form-control"
              >
                {RAM_OPTIONS.map(ram => (
                  <option key={ram} value={ram} style={{ background: 'var(--bg-secondary)' }}>{ram}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Storage Capacity</label>
              <select
                value={formData.storage}
                onChange={(e) => handleInputChange('storage', e.target.value)}
                className="form-control"
              >
                {STORAGE_OPTIONS.map(st => (
                  <option key={st} value={st} style={{ background: 'var(--bg-secondary)' }}>{st}</option>
                ))}
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '12px' }}>
            <Button type="button" variant="outline" onClick={() => setActiveTab('basic')}>
              Back
            </Button>
            <Button type="button" onClick={() => setActiveTab('media')}>
              Next: Media & Upload
            </Button>
          </div>
        </div>
      )}

      {/* Tab: Media */}
      {activeTab === 'media' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          <ImageUploader
            images={formData.images}
            onChange={(imgs) => handleInputChange('images', imgs)}
          />

          <VideoUploader
            video={formData.video}
            onChange={(vid) => handleInputChange('video', vid)}
          />

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginTop: '12px',
            borderTop: '1px solid var(--border-glass)',
            paddingTop: '20px'
          }}>
            <Button type="button" variant="outline" onClick={() => setActiveTab('specs')} disabled={loading}>
              Back
            </Button>
            <Button type="submit" variant="secondary" loading={loading}>
              Launch Auction Listing
            </Button>
          </div>
        </div>
      )}

    </form>
  );
};

export default LaptopForm;
