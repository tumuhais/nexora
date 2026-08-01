import React, { useState, useEffect } from 'react';
import { db } from './firebase'; 
import { collection, addDoc, query, where, orderBy, onSnapshot, serverTimestamp } from 'firebase/firestore'; 
import './ContactUs.css'; 

const ContactUs = () => {
  // Contact Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Public Comment Form State
  const [commentData, setCommentData] = useState({ name: '', comment: '' });
  const [commentLoading, setCommentLoading] = useState(false);
  const [commentSubmitted, setCommentSubmitted] = useState(false);
  const [commentError, setCommentError] = useState('');
  
  // Real-time Approved Comments
  const [publicComments, setPublicComments] = useState([]);

  // Fetch only approved comments for public display
  useEffect(() => {
    const q = query(
      collection(db, 'comments'),
      where('isApproved', '==', true),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const docs = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      }));
      setPublicComments(docs);
    }, (err) => {
      console.error("Error fetching approved comments: ", err);
    });

    return () => unsubscribe();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCommentChange = (e) => {
    setCommentData({ ...commentData, [e.target.name]: e.target.value });
  };

  // Submit Contact Request
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await addDoc(collection(db, 'contacts'), {
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
        createdAt: serverTimestamp()
      });

      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      setTimeout(() => {
        setSubmitted(false);
      }, 5000);

    } catch (err) {
      console.error("Error submitting contact form: ", err);
      setError('Something went wrong. Please check your network connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  // Submit Public Comment (Requires Admin Approval)
  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    setCommentLoading(true);
    setCommentError('');

    try {
      await addDoc(collection(db, 'comments'), {
        name: commentData.name,
        comment: commentData.comment,
        isApproved: false, // Must be approved by admin
        createdAt: serverTimestamp()
      });

      setCommentSubmitted(true);
      setCommentData({ name: '', comment: '' });

      setTimeout(() => {
        setCommentSubmitted(false);
      }, 6000);

    } catch (err) {
      console.error("Error submitting comment: ", err);
      setCommentError('Failed to post comment. Please try again.');
    } finally {
      setCommentLoading(false);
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
            {/* Email */}
            <div className="contact-meta-item">
              <div className="meta-icon-wrapper">
                <svg className="contact-meta-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
              </div>
              <div className="meta-text">
                <span className="meta-label">Email Us</span>
                <span className="meta-value">info@ansotech.com</span>
              </div>
            </div>

            {/* Phone */}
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

            {/* Location */}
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
        
        {/* Right Form Panel - White Card */}
        <div className="contact-form-panel">
          <h3 className="white-form-title">Send a Direct Inquiry</h3>
          {submitted ? (
            <div className="form-success-alert">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#0284c7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
              </svg>
              <h3>Message Dispatched!</h3>
              <p>An AnsoTech engineer has received your request and will follow up shortly.</p>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              {error && <div className="contact-error-message">{error}</div>}
              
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
                rows="4" 
                placeholder="Describe your project requirements..." 
                className="contact-field" 
                required
                disabled={loading}
              ></textarea>
              
              <button type="submit" className="contact-submit-btn" disabled={loading}>
                <span>{loading ? 'Transmitting Data...' : 'Submit Project Request'}</span>
              </button>
            </form>
          )}
        </div>

      </div>

      {/* --- PUBLIC COMMENTS SECTION --- */}
      <div className="comments-section-container">
        <div className="comments-grid">
          
          {/* Submit Comment White Form */}
          <div className="comment-form-panel">
            <h3 className="white-form-title">Leave a Comment</h3>
            <p className="comment-form-sub">Your comment will be posted publicly once verified by our moderation team.</p>
            
            {commentSubmitted ? (
              <div className="comment-success-box">
                Thank you! Your comment has been submitted and is pending administrator review.
              </div>
            ) : (
              <form onSubmit={handleCommentSubmit} className="comment-form">
                {commentError && <div className="contact-error-message">{commentError}</div>}
                
                <input
                  type="text"
                  name="name"
                  value={commentData.name}
                  onChange={handleCommentChange}
                  placeholder="Your Name / Handle"
                  className="contact-field"
                  required
                  disabled={commentLoading}
                />
                
                <textarea
                  name="comment"
                  value={commentData.comment}
                  onChange={handleCommentChange}
                  rows="3"
                  placeholder="Write your public comment or review here..."
                  className="contact-field"
                  required
                  disabled={commentLoading}
                ></textarea>

                <button type="submit" className="comment-submit-btn" disabled={commentLoading}>
                  {commentLoading ? 'Submitting...' : 'Post Comment for Approval'}
                </button>
              </form>
            )}
          </div>

          {/* Approved Public Comments Stream */}
          <div className="approved-comments-panel">
            <h3 className="comments-stream-title">Community Feedback</h3>
            
            {publicComments.length === 0 ? (
              <p className="no-comments-text">No approved comments posted yet. Be the first to share your experience!</p>
            ) : (
              <div className="comments-list">
                {publicComments.map((c) => (
                  <div key={c.id} className="comment-card">
                    <div className="comment-card-header">
                      <span className="comment-author">{c.name}</span>
                      <span className="comment-date">
                        {c.createdAt?.toDate ? c.createdAt.toDate().toLocaleDateString() : 'Recently'}
                      </span>
                    </div>
                    <p className="comment-body">{c.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>

      {/* --- GOOGLE MAP SECTION --- */}
      <div className="map-wrapper">
        <h3 className="map-title">Find Us Here</h3>
        <div className="map-iframe-container">
          <iframe
            title="AnsoTech Location Map"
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