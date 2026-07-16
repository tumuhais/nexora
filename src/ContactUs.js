import React, { useState } from 'react';
import { db } from './firebase'; // Import the db configuration
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'; 
import './ContactUs.css'; 

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // 1. Send the form data to the "contacts" collection in Firestore
      await addDoc(collection(db, 'contacts'), {
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
        createdAt: serverTimestamp() // Add a server-side timestamp for reliable record sorting
      });

      // 2. Set success state and reset form fields
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      setTimeout(() => {
        setSubmitted(false);
      }, 5000);

    } catch (err) {
      console.error("Error writing document to Firestore: ", err);
      setError('Something went wrong. Please check your network connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        
        {/* Left Info Panel */}
        <div className="contact-info-panel">
          <div>
            <span className="contact-badge-sub">Connect</span>
            <h2 className="contact-heading">Let's Build Together</h2>
          </div>
          <p className="contact-description">
            Get in touch with our solutions engineering team to discuss custom software architecture, secure local network layouts, or cloud migration tasks.
          </p>
          
          <div className="contact-meta-list">
            {/* Email Icon Block */}
            <div className="contact-meta-item">
              <div className="meta-icon-wrapper">
                <svg className="contact-meta-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
              </div>
              <div className="meta-text">
                <span className="meta-label">Email Us</span>
                <span className="meta-value">info@nexoratech.com</span>
              </div>
            </div>

            {/* Phone Icon Block */}
            <div className="contact-meta-item">
              <div className="meta-icon-wrapper">
                <svg className="contact-meta-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
              </div>
              <div className="meta-text">
                <span className="meta-label">Call Our Tech Desk</span>
                <span className="meta-value">+256 (0) 700 000000</span>
              </div>
            </div>

            {/* Location Icon Block - Updated to Nsambya, Kampala */}
            <div className="contact-meta-item">
              <div className="meta-icon-wrapper">
                <svg className="contact-meta-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
              </div>
              <div className="meta-text">
                <span className="meta-label">Headquarters</span>
                <span className="meta-value">Nsambya, Kampala, Uganda</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Right Form Panel */}
        <div className="contact-form-panel">
          {submitted ? (
            <div className="form-success-alert">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#22d3ee" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
              </svg>
              <h3>Message Dispatched!</h3>
              <p>An architect has received your project criteria and will follow up shortly.</p>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              {error && <div className="contact-error-message" style={{ color: '#ef4444', marginBottom: '1rem', fontSize: '0.9rem' }}>{error}</div>}
              <div className="contact-input-row">
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name" 
                  className="contact-field" 
                  required 
                  disabled={loading}
                />
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Business Email" 
                  className="contact-field" 
                  required 
                  disabled={loading}
                />
              </div>
              <input 
                type="text" 
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Subject" 
                className="contact-field" 
                required 
                disabled={loading}
              />
              <textarea 
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="5" 
                placeholder="Describe your project criteria (e.g. system design scaling, campus networking requirements...)" 
                className="contact-field" 
                required
                disabled={loading}
              ></textarea>
              <button type="submit" className="contact-submit-btn" disabled={loading}>
                <span>{loading ? 'Transmitting Data...' : 'Submit Project Request'}</span>
                {!loading && (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="22" y1="2" x2="11" y2="13"></line>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                  </svg>
                )}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* --- WORKABLE GOOGLE MAP SECTION --- */}
      <div className="map-wrapper">
        <h3 className="map-title">Find Us Here</h3>
        <div className="map-iframe-container">
          <iframe
            title="Nexora Tech Location Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15959.032608419619!2d32.578685834888796!3d-0.31464010537039655!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x177dbc8feaa5152b%3A0xe1001e7a469ee2f4!2sNsambya%2C%20Kampala!5e0!3m2!1sen!2sug!4v1721130000000!5m2!1sen!2sug"
            width="100%"
            height="380"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;