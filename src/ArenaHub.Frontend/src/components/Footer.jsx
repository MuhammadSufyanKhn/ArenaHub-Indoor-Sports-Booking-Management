import React from 'react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="logo">
              <span className="logo-badge">AH</span>
              <span className="logo-text">ArenaHub</span>
            </div>
            <p>
              Premier indoor sports booking and venue management platform. Built for Cricket and Football enthusiasts. Real-time availability, hassle-free booking.
            </p>
          </div>

          <div>
            <h4 className="footer-title">Navigation</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/booking">Book Turf</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/customer-reviews">Customer Reviews</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title">Supported Sports</h4>
            <ul className="footer-links">
              <li><span>Indoor Box Cricket</span></li>
              <li><span>5v5 Artificial Turf Football</span></li>
              <li><span>7v7 AstroTurf Football</span></li>
              <li><span>Tournament Arenas</span></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} ArenaHub Sports Platform. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
