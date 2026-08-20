import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Calendar, ChevronRight } from 'lucide-react';

export const Navbar = () => {
  return (
    <header className="navbar">
      <div className="container">
        <div className="navbar-inner">
          <Link to="/" className="logo">
            <span className="logo-badge">AH</span>
            <span className="logo-text">ArenaHub</span>
          </Link>

          <nav>
            <ul className="nav-links">
              <li>
                <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/about" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                  About
                </NavLink>
              </li>
              <li>
                <NavLink to="/booking" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                  Booking
                </NavLink>
              </li>
              <li>
                <NavLink to="/gallery" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                  Gallery
                </NavLink>
              </li>
              <li>
                <NavLink to="/customer-reviews" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                  Customer Reviews
                </NavLink>
              </li>
            </ul>
          </nav>

          <div>
            <Link to="/booking" className="btn-book-now">
              <Calendar size={18} />
              <span>Book Turf</span>
              <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};
