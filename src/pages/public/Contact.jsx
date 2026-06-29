import React, { useState } from 'react';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { Mail, Phone, MapPin } from 'lucide-react';

export const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 800);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      
      <main style={{ maxWidth: '1000px', width: '100%', margin: '60px auto', padding: '0 24px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px' }} className="animate-fade-in">
        
        {/* Info Left */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div>
            <span style={{ fontSize: '0.8rem', color: 'var(--primary-hover)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Get In Touch</span>
            <h1 style={{ fontSize: '2.25rem', fontFamily: 'var(--font-display)', marginTop: '8px' }}>Contact Support</h1>
            <p style={{ color: 'var(--text-secondary)', marginTop: '10px', fontSize: '0.95rem', lineHeight: 1.5 }}>
              Need help placing a bid, claiming wallet funds, or verifying your corporate dealer credentials? Send our trust team a message.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="glass-panel" style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '16px', backgroundColor: 'rgba(25,25,54,0.2)' }}>
              <Mail size={18} color="var(--primary)" />
              <div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Email Address</p>
                <p style={{ fontSize: '0.9rem', fontWeight: 600 }}>support@dealskb.com</p>
              </div>
            </div>

            <div className="glass-panel" style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '16px', backgroundColor: 'rgba(25,25,54,0.2)' }}>
              <Phone size={18} color="var(--secondary)" />
              <div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Phone Number</p>
                <p style={{ fontSize: '0.9rem', fontWeight: 600 }}>+1 (555) 234-5678</p>
              </div>
            </div>

            <div className="glass-panel" style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '16px', backgroundColor: 'rgba(25,25,54,0.2)' }}>
              <MapPin size={18} color="var(--accent)" />
              <div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Global Headquarters</p>
                <p style={{ fontSize: '0.9rem', fontWeight: 600 }}>100 Trust Tower Blvd, Tech City</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form Right */}
        <div className="glass-panel" style={{ padding: '32px', backgroundColor: 'rgba(15,15,30,0.85)' }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '20px' }}>Send a Message</h3>
          
          {success ? (
            <div style={{ padding: '32px 0', textAlign: 'center' }}>
              <span style={{ fontSize: '2.5rem' }}>✉️</span>
              <h4 style={{ fontSize: '1.1rem', marginTop: '16px', color: 'var(--success)' }}>Message Sent Successfully!</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '8px', lineHeight: 1.5 }}>
                Thank you for reaching out. A trust team representative will respond within 4 hours.
              </p>
              <Button variant="outline" onClick={() => setSuccess(false)} style={{ marginTop: '20px' }}>
                Send Another Message
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <Input
                label="Full Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Alex Smith"
                required
              />
              <Input
                label="Email Address"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="e.g. alex@example.com"
                required
              />
              <Input
                label="Subject"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="e.g. Bidding Inquiry"
                required
              />
              <div className="form-group">
                <label className="form-label">Message Details</label>
                <textarea
                  className="form-control"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Explain your inquiry in detail..."
                  style={{ resize: 'none' }}
                  required
                />
              </div>
              <Button type="submit" variant="secondary" loading={loading} style={{ width: '100%' }}>
                Send Message
              </Button>
            </form>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
