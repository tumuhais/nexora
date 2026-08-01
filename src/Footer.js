import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="footer-container">
        
        {/* Main Columns */}
        <div className="footer-main-grid">
          
          {/* Brand block */}
          <div className="footer-brand-col">
            <h3 className="footer-brand-title">
              {/* Custom Inline CPU SVG */}
              <svg className="w-4 h-4 text-cyan-400" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect>
                <rect x="9" y="9" width="6" height="6"></rect>
                <line x1="9" y1="1" x2="9" y2="4"></line>
                <line x1="15" y1="1" x2="15" y2="4"></line>
                <line x1="9" y1="20" x2="9" y2="23"></line>
                <line x1="15" y1="20" x2="15" y2="23"></line>
                <line x1="20" y1="9" x2="23" y2="9"></line>
                <line x1="20" y1="15" x2="23" y2="15"></line>
                <line x1="1" y1="9" x2="4" y2="9"></line>
                <line x1="1" y1="15" x2="4" y2="15"></line>
              </svg>
              <span>ANSO TECH</span>
            </h3>
            <p className="footer-brand-desc">
              Configuring production-grade software applications, structural network configurations, and robust enterprise assets.
            </p>
          </div>

          {/* Quick Links Block */}
          <div>
            <h4 className="footer-col-title">Navigation</h4>
            <ul className="footer-links-list">
              <li className="footer-link-item">
                <Link to="/about" className="footer-nav-link">
                  {/* Custom Inline ChevronRight SVG */}
                  <svg className="w-3 h-3 chevron-icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg> 
                  About Us
                </Link>
              </li>
              <li className="footer-link-item">
                <Link to="/services" className="footer-nav-link">
                  <svg className="w-3 h-3 chevron-icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg> 
                  Services
                </Link>
              </li>
              <li className="footer-link-item">
                <Link to="/contact" className="footer-nav-link">
                  <svg className="w-3 h-3 chevron-icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg> 
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info Block */}
          <div>
            <h4 className="footer-col-title">Contact Desk</h4>
            <ul className="footer-links-list">
              <li className="footer-contact-item">
                {/* Custom Inline Mail SVG */}
                <svg className="w-3.5 h-3.5 footer-contact-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
                <span>info@ansotech.com</span>
              </li>
              <li className="footer-contact-item">
                {/* Custom Inline Phone SVG */}
                <svg className="w-3.5 h-3.5 footer-contact-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92
                  v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                <span>+256 (0) 700 000000</span>
              </li>
              <li className="footer-contact-item">
                {/* Custom Inline MapPin SVG */}
                <svg className="w-3.5 h-3.5 footer-contact-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                <span>Kampala, Uganda</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar Matrix */}
        <div className="footer-bottom-bar">
          <div className="footer-bottom-item">
            {/* Custom Inline Terminal SVG */}
            <svg className="w-3.5 h-3.5 footer-icon-inline" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="4 17 10 11 4 5"></polyline>
              <line x1="12" y1="19" x2="20" y2="19"></line>
            </svg>
            <span>&copy; {new Date().getFullYear()} ANSO TECH. All Rights Reserved.</span>
          </div>
          <div className="footer-bottom-item brand-tagline">
            <span>Your Technology Partner for a Smarter Future.</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;