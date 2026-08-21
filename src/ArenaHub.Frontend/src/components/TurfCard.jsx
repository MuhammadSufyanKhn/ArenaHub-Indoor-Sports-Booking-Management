import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Users, Star, ArrowRight } from 'lucide-react';

export const TurfCard = ({ turf }) => {
  const {
    id,
    name,
    sportName,
    turfTypeName,
    location,
    hourlyRate,
    capacity,
    rating = 4.8,
    imageUrl,
    description,
    features = ['Night Lighting', 'Clean Locker Rooms', 'Parking Available'],
  } = turf;

  const defaultImage =
    sportName === 'Cricket'
      ? 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=800&q=80'
      : 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80';

  return (
    <div className="turf-card">
      <div className="turf-card-media">
        <Link to={`/turfs/${id}`}>
          <img
            src={imageUrl || defaultImage}
            alt={name}
            className="turf-card-img"
            loading="lazy"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = defaultImage;
            }}
          />
        </Link>
        <div className="turf-card-badges">
          <span className="badge-sport">{sportName || 'Sports'}</span>
          <span className="badge-type">{turfTypeName || 'Indoor Arena'}</span>
        </div>
        <div className="turf-card-rating">
          <Star size={14} fill="#f59e0b" color="#f59e0b" />
          <span>{rating}</span>
        </div>
      </div>

      <div className="turf-card-body">
        <h3 className="turf-card-title">
          <Link to={`/turfs/${id}`} className="title-link">
            {name}
          </Link>
        </h3>

        <div className="turf-card-meta">
          <div className="meta-item">
            <MapPin size={15} className="meta-icon" />
            <span>{location}</span>
          </div>
          <div className="meta-item">
            <Users size={15} className="meta-icon" />
            <span>Up to {capacity || 12} Players</span>
          </div>
        </div>

        <p className="turf-card-desc">
          {description
            ? description.slice(0, 110) + (description.length > 110 ? '...' : '')
            : 'High performance indoor turf featuring premium synthetic grass, night floodlights, and spectator seating.'}
        </p>

        {features && features.length > 0 && (
          <div className="turf-card-features">
            {features.slice(0, 3).map((feature, idx) => (
              <span className="feature-chip" key={idx}>
                {feature}
              </span>
            ))}
          </div>
        )}

        <div className="turf-card-footer">
          <div className="turf-price-box">
            <span className="price-currency">PKR</span>
            <span className="price-amount">{hourlyRate ? hourlyRate.toLocaleString() : '1,500'}</span>
            <span className="price-unit">/ hr</span>
          </div>

          <Link to={`/turfs/${id}`} className="btn-turf-action">
            <span>View Details</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
};
