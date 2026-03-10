import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiMail, FiPhone, FiMapPin, FiClock } from 'react-icons/fi';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    e.target.reset();
  };

  return (
    <>
      <section className="page-hero">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1600&h=400&fit=crop"
          alt="Contact Us"
        />
        <div className="page-hero-overlay" />
        <div className="page-hero-content">
          <h1>Contact Us</h1>
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <span className="current">Contact</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-form">
              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.8rem', textTransform: 'uppercase', marginBottom: 30 }}>
                Send Us A Message
              </h2>
              <form onSubmit={handleSubmit}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                  <div className="form-group">
                    <label>First Name</label>
                    <input type="text" required placeholder="Your first name" />
                  </div>
                  <div className="form-group">
                    <label>Last Name</label>
                    <input type="text" required placeholder="Your last name" />
                  </div>
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input type="email" required placeholder="your@email.com" />
                </div>
                <div className="form-group">
                  <label>Subject</label>
                  <select required>
                    <option value="">Select a subject</option>
                    <option>General Inquiry</option>
                    <option>Wholesale Partnership</option>
                    <option>Order Support</option>
                    <option>Returns & Exchanges</option>
                    <option>Product Information</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Message</label>
                  <textarea required placeholder="Tell us how we can help..." />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  {submitted ? 'MESSAGE SENT!' : 'SEND MESSAGE'}
                </button>
              </form>
            </div>

            <div>
              <div className="contact-info-card">
                <h3>Get In Touch</h3>
                <div className="info-item">
                  <div className="icon"><FiMail /></div>
                  <div>
                    <h4>Email</h4>
                    <p>Billywholesale123@gmail.com</p>
                  </div>
                </div>
                <div className="info-item">
                  <div className="icon"><FiPhone /></div>
                  <div>
                    <h4>Phone</h4>
                    <p>+44 7460 663903</p>
                  </div>
                </div>
                <div className="info-item">
                  <div className="icon"><FiMapPin /></div>
                  <div>
                    <h4>Address</h4>
                    <p>Billy Wholesale Ltd<br />Company No. 16558297<br />Unit 20 B88 Withworth House,<br />28 Charles Street, Stockport,<br />Greater Manchester, SK1 3JR<br />United Kingdom</p>
                  </div>
                </div>
                <div className="info-item">
                  <div className="icon"><FiClock /></div>
                  <div>
                    <h4>Business Hours</h4>
                    <p>Monday - Friday: 9:00 AM - 6:00 PM GMT<br />Saturday: 10:00 AM - 4:00 PM GMT<br />Sunday: Closed</p>
                  </div>
                </div>
              </div>

              <div className="contact-info-card">
                <h3>Wholesale Inquiries</h3>
                <p style={{ color: 'var(--light-grey)', lineHeight: 1.8 }}>
                  Interested in partnering with Billy Wholesale? We offer competitive
                  bulk pricing and reliable supply for retailers and marketplace sellers.
                  Contact us for a wholesale catalog and pricing sheet.
                </p>
                <p style={{ color: 'var(--neon)', marginTop: 15 }}>
                  Billywholesale123@gmail.com
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
