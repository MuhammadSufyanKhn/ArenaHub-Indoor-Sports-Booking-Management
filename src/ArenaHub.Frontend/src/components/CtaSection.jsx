import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ArrowRight, Zap } from 'lucide-react';


export const CtaSection = () => {
  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-card">
          <div className="cta-content">
            <div className="cta-badge">
              <Zap size={14} />
              <span>Instant Slot Booking</span>
            </div>
            <h2 className="cta-title">Ready to Book Your Next Match?</h2>
            <p className="cta-desc">
              Experience seamless indoor box cricket and 5v5/7v7 football pitch bookings with zero slot conflicts and instant verification.
            </p>

            <div className="cta-actions">
              <Link to="/booking" className="btn-cta-primary">
                <Calendar size={18} />
                <span>Reserve Pitch Now</span>
                <ArrowRight size={18} />
              </Link>
              <Link to="/customer-reviews" className="btn-cta-secondary">
                View Player Ratings
              </Link>
            </div>
          </div>

          <div className="cta-stats-grid">
            <div className="cta-stat-card">
              <div className="stat-number">10+</div>
              <div className="stat-title">Premium Indoor Turfs</div>
              <div className="stat-sub">Cricket & Football grounds</div>
            </div>

            <div className="cta-stat-card">
              <div className="stat-number">5,000+</div>
              <div className="stat-title">Matches Hosted</div>
              <div className="stat-sub">Zero booking overlaps</div>
            </div>

            <div className="cta-stat-card">
              <div className="stat-number">4.9 / 5</div>
              <div className="stat-title">Player Satisfaction</div>
              <div className="stat-sub">Verified customer reviews</div>
            </div>

            <div className="cta-stat-card">
              <div className="stat-number">24/7</div>
              <div className="stat-title">Real-Time Access</div>
              <div className="stat-sub">Automated slot management</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
