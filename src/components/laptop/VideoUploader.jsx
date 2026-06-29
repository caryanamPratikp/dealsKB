import React, { useState } from 'react';
import { Video, X, Upload } from 'lucide-react';

export const VideoUploader = ({ video, onChange }) => {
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
      addFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      addFile(e.target.files[0]);
    }
  };

  const addFile = (file) => {
    if (!file.type.startsWith('video/')) return;
    const url = URL.createObjectURL(file);
    onChange(url);
  };

  const removeVideo = () => {
    onChange('');
  };

  return (
    <div>
      <label className="form-label" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
        Laptop Video Preview (Optional)
      </label>

      {!video ? (
        <div
          onDragEnter={handleDrag}
          onDragOver={handleDrag}
          onDragLeave={handleDrag}
          onDrop={handleDrop}
          style={{
            border: dragActive ? '2px dashed var(--secondary)' : '2px dashed var(--border-glass-hover)',
            borderRadius: 'var(--radius-md)',
            padding: '30px 20px',
            textAlign: 'center',
            cursor: 'pointer',
            backgroundColor: dragActive ? 'rgba(6, 182, 212, 0.05)' : 'rgba(25, 25, 54, 0.3)',
            transition: 'var(--transition-normal)',
            position: 'relative'
          }}
        >
          <input
            type="file"
            accept="video/*"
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
            <div style={{ color: 'var(--secondary-hover)', backgroundColor: 'var(--secondary-glow)', padding: '10px', borderRadius: '50%' }}>
              <Video size={20} />
            </div>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: 500 }}>
              Drag & Drop video here, or <span style={{ color: 'var(--secondary-hover)' }}>browse</span>
            </p>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Supports MP4, WEBM (Max 20MB)
            </p>
          </div>
        </div>
      ) : (
        <div style={{
          position: 'relative',
          borderRadius: 'var(--radius-md)',
          overflow: 'hidden',
          border: '1px solid var(--border-glass)',
          backgroundColor: '#0a0a14',
          aspectRatio: '16/9'
        }}>
          <video
            src={video}
            controls
            style={{
              width: '100%',
              height: '100%',
              display: 'block'
            }}
          />
          <button
            type="button"
            onClick={removeVideo}
            style={{
              position: 'absolute',
              top: '12px',
              right: '12px',
              backgroundColor: 'rgba(239, 68, 68, 0.85)',
              color: 'white',
              borderRadius: '50%',
              padding: '6px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: 'var(--shadow-md)',
              zIndex: 10
            }}
          >
            <X size={14} />
          </button>
        </div>
      )}
    </div>
  );
};

export default VideoUploader;
