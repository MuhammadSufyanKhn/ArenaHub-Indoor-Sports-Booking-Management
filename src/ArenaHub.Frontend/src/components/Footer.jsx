import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ShieldCheck } from 'lucide-react';


export const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Info */}
          <div className="footer-brand">
            <Link to="/" className="logo">
              <span className="logo-badge">AH</span>
              <span className="logo-text">ArenaHub</span>
            </Link>
            <p className="footer-description">
              Premier indoor sports booking and venue management platform. Built for Cricket and Football enthusiasts with real-time database slot availability and advance payment verification.
            </p>
            <div className="footer-contact-info">
              <div className="contact-item">
                <MapPin size={16} className="contact-icon" />
                <span>Sports Complex Rd, Zone A, Arena City</span>
              </div>
              <div className="contact-item">
                <Phone size={16} className="contact-icon" />
                <span>+92 300 1234567</span>
              </div>
              <div className="contact-item">
                <Mail size={16} className="contact-icon" />
                <span>support@arenahub.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-column">
            <h4 className="footer-title">Platform Navigation</h4>
            <ul className="footer-links">
              <li><Link to="/">Home Overview</Link></li>
              <li><Link to="/about">About Platform</Link></li>
              <li><Link to="/booking">Book Turf Pitch</Link></li>
              <li><Link to="/gallery">Arena Gallery</Link></li>
              <li><Link to="/customer-reviews">Player Reviews</Link></li>
            </ul>
          </div>

          {/* Supported Sports */}
          <div className="footer-column">
            <h4 className="footer-title">Supported Sports</h4>
            <ul className="footer-links">
              <li><span className="sports-tag">Indoor Box Cricket (High Bounce)</span></li>
              <li><span className="sports-tag">5v5 Synthetic AstroTurf Football</span></li>
              <li><span className="sports-tag">7v7 League Championship Field</span></li>
              <li><span className="sports-tag">Corporate & Tournament Arenas</span></li>
            </ul>
          </div>

          {/* Tech Stack Info */}
          <div className="footer-column">
            <h4 className="footer-title">System Architecture</h4>
            <div className="footer-tech-badge">
              <div className="tech-chip">
                <ShieldCheck size={14} color="#10b981" />
                <span>ASP.NET Core Web API</span>
              </div>
              <div className="tech-chip">
                <ShieldCheck size={14} color="#06b6d4" />
                <span>SQL Server Anti-Overlap</span>
              </div>
              <div className="tech-chip">
                <ShieldCheck size={14} color="#f59e0b" />
                <span>React.js Responsive UI</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} ArenaHub Indoor Sports Booking Platform. All rights reserved.</p>
          <div className="footer-bottom-links">
            <Link to="/admin/login" className="admin-link">Admin Portal Login</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
