import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getTurfById } from '../services/turfService';
import {
  MapPin,
  Users,
  Clock,
  Calendar,
  ArrowLeft,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Sparkles,
  Trophy,
  Zap,
  Info,
} from 'lucide-react';

export const TurfDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [turf, setTurf] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTurfDetails = async () => {
    setLoading(true);
    setError(null);
    try {
      if (!id || isNaN(Number(id))) {
        throw new Error(`Invalid venue ID '${id}'. Please select a valid sports facility.`);
      }

      const data = await getTurfById(id);
      if (!data) {
        throw new Error(`Turf facility with ID ${id} was not found.`);
      }
      setTurf(data);
    } catch (err) {
      setError(err.message || 'Failed to load venue details from backend API.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let isMounted = true;

    const loadData = async () => {
      setLoading(true);
      setError(null);
      try {
        if (!id || isNaN(Number(id))) {
          throw new Error(`Invalid venue ID '${id}'. Please select a valid sports facility.`);
        }

        const data = await getTurfById(id);
        if (isMounted) {
          if (!data) {
            throw new Error(`Turf facility with ID ${id} was not found.`);
          }
          setTurf(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Failed to load venue details from backend API.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadData();

    return () => {
      isMounted = false;
    };
  }, [id]);

  const handleBookNow = () => {
    if (turf && turf.id) {
      navigate(`/booking?turfId=${turf.id}`);
    }
  };

  // Loading State
  if (loading) {
    return (
      <div className="turf-details-page">
        <div className="container">
          <div className="details-loading-card">
            <Loader2 size={42} className="spinner" />
            <h3>Loading Venue Details...</h3>
            <p>Retrieving pitch specifications and availability from ASP.NET Core API.</p>
          </div>
        </div>
      </div>
    );
  }

  // Error State
  if (error || !turf) {
    return (
      <div className="turf-details-page">
        <div className="container">
          <div className="details-error-card">
            <div className="error-icon-box">
              <AlertCircle size={40} />
            </div>
            <h2>Venue Details Unavailable</h2>
            <p>{error || 'The requested indoor sports facility could not be found.'}</p>
            <div className="error-actions">
              <button type="button" onClick={fetchTurfDetails} className="btn-secondary">
                Retry Loading
              </button>
              <Link to="/" className="btn-book-now">
                <ArrowLeft size={18} />
                <span>Return to Home</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const defaultImage =
    turf.sportName === 'Cricket'
      ? 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1200&q=80'
      : 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80';

  return (
    <div className="turf-details-page">
      <div className="container">
        {/* Breadcrumb Navigation */}
        <div className="details-breadcrumb">
          <Link to="/" className="breadcrumb-link">Home</Link>
          <span className="breadcrumb-separator">/</span>
          <Link to="/" className="breadcrumb-link">Venues</Link>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-active">{turf.name}</span>
        </div>

        {/* Hero Media Section */}
        <div className="details-hero-banner">
          <img
            src={turf.imageUrl || defaultImage}
            alt={turf.name}
            className="details-banner-img"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = defaultImage;
            }}
          />
          <div className="details-banner-overlay">
            <div className="banner-badge-group">
              <span className="badge-sport-tag">{turf.sportName || 'Sports'}</span>
              <span className="badge-type-tag">{turf.turfTypeName || 'Indoor Field'}</span>
              <span className={`badge-status-tag ${turf.isActive !== false ? 'active' : 'inactive'}`}>
                {turf.isActive !== false ? 'Active & Bookable' : 'Temporarily Unavailable'}
              </span>
            </div>
            <h1 className="details-venue-title">{turf.name}</h1>
            <div className="details-venue-location">
              <MapPin size={18} className="icon-emerald" />
              <span>{turf.location}</span>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="details-grid">
          {/* Left Column: Venue Specifications & Overview */}
          <div className="details-main-content">
            {/* Quick Specs Bar */}
            <div className="quick-specs-bar">
              <div className="quick-spec-item">
                <Trophy size={20} className="icon-emerald" />
                <div>
                  <span className="spec-label">Sport Category</span>
                  <strong className="spec-value">{turf.sportName}</strong>
                </div>
              </div>

              <div className="quick-spec-divider"></div>

              <div className="quick-spec-item">
                <Zap size={20} className="icon-cyan" />
                <div>
                  <span className="spec-label">Field Type</span>
                  <strong className="spec-value">{turf.turfTypeName}</strong>
                </div>
              </div>

              <div className="quick-spec-divider"></div>

              <div className="quick-spec-item">
                <Users size={20} className="icon-amber" />
                <div>
                  <span className="spec-label">Capacity</span>
                  <strong className="spec-value">Up to {turf.capacity || 12} Players</strong>
                </div>
              </div>

              <div className="quick-spec-divider"></div>

              <div className="quick-spec-item">
                <Clock size={20} className="icon-emerald" />
                <div>
                  <span className="spec-label">Operating Hours</span>
                  <strong className="spec-value">{turf.operatingHours || '06:00 AM - 12:00 AM'}</strong>
                </div>
              </div>
            </div>

            {/* Detailed Description Section */}
            <div className="details-section-card">
              <h2 className="card-section-title">
                <Info size={20} className="icon-emerald" />
                <span>Venue Overview & Description</span>
              </h2>
              <p className="details-description-text">
                {turf.description ||
                  'Professional indoor sports facility equipped with high-tensile safety netting, anti-glare floodlighting towers, and shock-absorbent turf matting suitable for competitive league matches and casual friendlies.'}
              </p>
            </div>

            {/* Key Features & Amenities */}
            <div className="details-section-card">
              <h2 className="card-section-title">
                <Sparkles size={20} className="icon-cyan" />
                <span>Pitch Specifications & Amenities</span>
              </h2>
              <div className="amenities-grid">
                {(turf.features && turf.features.length > 0
                  ? turf.features
                  : [
                      'High Tensile Safety Netting',
                      'Anti-Glare Night Lighting',
                      'Automated Bowling Machine Support',
                      'Changing Rooms & Shower Access',
                      'Free Player Parking',
                      'Digital Scoreboard Support',
                    ]
                ).map((feature, idx) => (
                  <div className="amenity-chip" key={idx}>
                    <CheckCircle2 size={18} className="icon-emerald" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Operating Rules & Guidelines */}
            <div className="details-section-card">
              <h2 className="card-section-title">
                <ShieldCheck size={20} className="icon-amber" />
                <span>Venue Rules & Booking Guidelines</span>
              </h2>
              <ul className="guidelines-list">
                <li>Non-marking sports shoes or AstroTurf boots are required on the pitch surface.</li>
                <li>Please arrive 10 minutes prior to your reserved slot start time.</li>
                <li>Advance payment verification via receipt upload is mandatory to lock slot reservation.</li>
                <li>Slot cancellations are permitted up to 12 hours prior to scheduled booking start.</li>
              </ul>
            </div>
          </div>

          {/* Right Column: Sticky Booking Card Sidebar */}
          <div className="details-sidebar">
            <div className="booking-summary-card">
              <div className="summary-card-header">
                <span className="summary-label">Hourly Rental Rate</span>
                <div className="summary-price-box">
                  <span className="summary-currency">PKR</span>
                  <span className="summary-amount">
                    {turf.hourlyRate ? turf.hourlyRate.toLocaleString() : '1,500'}
                  </span>
                  <span className="summary-unit">/ hour</span>
                </div>
              </div>

              <div className="summary-meta-list">
                <div className="summary-meta-row">
                  <span className="meta-label">Facility Name</span>
                  <strong className="meta-val">{turf.name}</strong>
                </div>

                <div className="summary-meta-row">
                  <span className="meta-label">Sport</span>
                  <strong className="meta-val">{turf.sportName}</strong>
                </div>

                <div className="summary-meta-row">
                  <span className="meta-label">Turf Format</span>
                  <strong className="meta-val">{turf.turfTypeName}</strong>
                </div>

                <div className="summary-meta-row">
                  <span className="meta-label">Player Limit</span>
                  <strong className="meta-val">{turf.capacity || 12} Players Max</strong>
                </div>

                <div className="summary-meta-row">
                  <span className="meta-label">Operating Schedule</span>
                  <strong className="meta-val">{turf.operatingHours || '06:00 AM - 12:00 AM'}</strong>
                </div>

                <div className="summary-meta-row">
                  <span className="meta-label">Booking Status</span>
                  <span className={`status-pill ${turf.isActive !== false ? 'active' : 'inactive'}`}>
                    {turf.isActive !== false ? 'Available Now' : 'Closed'}
                  </span>
                </div>
              </div>

              {/* Dynamic Book Now Button */}
              <button
                type="button"
                onClick={handleBookNow}
                className="btn-book-now full-width-btn"
                disabled={turf.isActive === false}
              >
                <Calendar size={18} />
                <span>Book Pitch Now</span>
              </button>

              <div className="summary-footer-note">
                <ShieldCheck size={16} className="icon-emerald" />
                <span>Instant database slot lock & anti-overlap engine</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TurfDetails;
