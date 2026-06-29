import React, { useState } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';

export const ImageUploader = ({ images, onChange }) => {
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      addFiles(e.dataTransfer.files);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      addFiles(e.target.files);
    }
  };

  const addFiles = (fileList) => {
    const filesArray = Array.from(fileList);
    // Convert to mock blob URLs for frontend display
    const newImageUrls = filesArray.map(file => URL.createObjectURL(file));
    onChange([...images, ...newImageUrls].slice(0, 4)); // limit to 4 images max
  };

  const removeImage = (indexToRemove) => {
    const updated = images.filter((_, idx) => idx !== indexToRemove);
    onChange(updated);
  };

  return (
    <div>
      <label className="form-label" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
        Laptop Images (Max 4)
      </label>
      
      {/* Upload Box */}
      {images.length < 4 && (
        <div
          onDragEnter={handleDrag}
          onDragOver={handleDrag}
          onDragLeave={handleDrag}
          onDrop={handleDrop}
          style={{
            border: dragActive ? '2px dashed var(--primary)' : '2px dashed var(--border-glass-hover)',
            borderRadius: 'var(--radius-md)',
            padding: '30px 20px',
            textAlign: 'center',
            cursor: 'pointer',
            backgroundColor: dragActive ? 'rgba(139, 92, 246, 0.05)' : 'rgba(25, 25, 54, 0.3)',
            transition: 'var(--transition-normal)',
            position: 'relative',
            marginBottom: '16px'
          }}
        >
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleChange}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              opacity: 0,
              cursor: 'pointer'
            }}
          />
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
            <div style={{ color: 'var(--primary-hover)', backgroundColor: 'var(--primary-glow)', padding: '10px', borderRadius: '50%' }}>
              <Upload size={20} />
            </div>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: 500 }}>
              Drag & Drop files here, or <span style={{ color: 'var(--primary-hover)' }}>browse</span>
            </p>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Supports JPG, PNG, WEBP (Max 5MB each)
            </p>
          </div>
        </div>
      )}

      {/* Preview Grid */}
      {images.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
          {images.map((img, idx) => (
            <div key={idx} style={{
              aspectRatio: '1',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-glass)',
              position: 'relative',
              overflow: 'hidden',
              backgroundColor: '#16162a'
            }}>
              <img src={img} alt={`Preview ${idx + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <button
                type="button"
                onClick={() => removeImage(idx)}
                style={{
                  position: 'absolute',
                  top: '6px',
                  right: '6px',
                  backgroundColor: 'rgba(239, 68, 68, 0.85)',
                  color: 'white',
                  borderRadius: '50%',
                  padding: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: 'var(--shadow-sm)'
                }}
              >
                <X size={12} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ImageUploader;
