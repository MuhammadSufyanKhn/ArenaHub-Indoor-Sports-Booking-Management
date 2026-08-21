import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Calendar, ChevronRight, Menu, X } from 'lucide-react';

export const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen((prev) => !prev);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container">
        <div className="navbar-inner">
          <Link to="/" className="logo" onClick={closeMobileMenu}>
            <span className="logo-badge">AH</span>
            <span className="logo-text">ArenaHub</span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="desktop-nav">
            <ul className="nav-links">
              <li>
                <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/about" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                  About Us
                </NavLink>
              </li>
              <li>
                <NavLink to="/booking" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                  Book Turf
                </NavLink>
              </li>
              <li>
                <NavLink to="/gallery" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                  Gallery
                </NavLink>
              </li>
              <li>
                <NavLink to="/customer-reviews" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                  Reviews
                </NavLink>
              </li>
            </ul>
          </nav>

          {/* Action CTA & Mobile Toggle */}
          <div className="nav-actions">
            <Link to="/booking" className="btn-book-now desktop-only">
              <Calendar size={18} />
              <span>Book Pitch</span>
              <ChevronRight size={16} />
            </Link>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={toggleMobileMenu}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu Overlay */}
      {mobileMenuOpen && (
        <div className="mobile-drawer-overlay" onClick={closeMobileMenu}>
          <div className="mobile-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="mobile-drawer-header">
              <div className="logo">
                <span className="logo-badge">AH</span>
                <span className="logo-text">ArenaHub</span>
              </div>
              <button type="button" className="mobile-close-btn" onClick={closeMobileMenu}>
                <X size={24} />
              </button>
            </div>

            <nav className="mobile-nav">
              <ul className="mobile-nav-links">
                <li>
                  <NavLink to="/" className="mobile-nav-link" onClick={closeMobileMenu}>
                    Home
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/about" className="mobile-nav-link" onClick={closeMobileMenu}>
                    About Us
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/booking" className="mobile-nav-link" onClick={closeMobileMenu}>
                    Book Turf
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/gallery" className="mobile-nav-link" onClick={closeMobileMenu}>
                    Gallery
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/customer-reviews" className="mobile-nav-link" onClick={closeMobileMenu}>
                    Customer Reviews
                  </NavLink>
                </li>
              </ul>
            </nav>

            <div className="mobile-drawer-footer">
              <Link to="/booking" className="btn-book-now full-width" onClick={closeMobileMenu}>
                <Calendar size={18} />
                <span>Reserve Pitch Now</span>
                <ChevronRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
