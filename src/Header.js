import React, { useState } from 'react';
import { NavLink } from "react-router-dom";
import logo from './assets/logo.png'; // Make sure your logo is placed in src/assets/logo.png
import './Header.css'; 

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="nav-container">
      <div className="nav-wrapper">
        
        {/* Logo and Branding Container */}
        <div className="logo-container">
          <div className="logo-icon-box">
            <img src={logo} alt="Nexora Tech Logo" className="header-logo-img" />
          </div>
          <div className="logo-text-group">
            <span className="logo-title">NEXORA TECH</span>
            <span className="logo-subtitle">SMARTER DIGITAL FUTURE</span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className="desktop-menu">
          <NavLink to="/" className="nav-link">
            Home
          </NavLink>
          <NavLink to="/about" className="nav-link">
            About Us
          </NavLink>
          <NavLink to="/services" className="nav-link">
            Services
          </NavLink>
          <NavLink to='/admin' className="nav-link">
            Admin
          </NavLink>
          <NavLink to="/contact" className="btn-cta">
            Get in Touch
          </NavLink>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="mobile-toggle-btn">
          {isMenuOpen ? (
            /* Inline Custom X (Close) Icon */
            <svg className="w-6 h-6" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          ) : (
            /* Inline Custom Menu (Hamburger) Icon */
            <svg className="w-6 h-6" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Navigation Dropdown */}
      {isMenuOpen && (
        <div className="mobile-menu-dropdown">
          <NavLink to="/" onClick={() => setIsMenuOpen(false)} className="mobile-link">
            Home
          </NavLink>
          <NavLink to="/about" onClick={() => setIsMenuOpen(false)} className="mobile-link">
            About Us
          </NavLink>
          <NavLink to="/services" onClick={() => setIsMenuOpen(false)} className="mobile-link">
            Services
          </NavLink>
          <NavLink to="/contact" onClick={() => setIsMenuOpen(false)} className="mobile-btn-cta">
            Get in Touch
          </NavLink>
        </div>
      )}
    </nav>
  );
};

export default Header;