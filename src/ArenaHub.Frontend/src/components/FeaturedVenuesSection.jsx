import React, { useEffect, useState } from 'react';
import { TurfCard } from './TurfCard';
import { getAllTurfs } from '../services/turfService';
import { Trophy, Loader2, Sparkles } from 'lucide-react';


export const FeaturedVenuesSection = () => {
  const [turfs, setTurfs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedSport, setSelectedSport] = useState('all');

  useEffect(() => {
    let isMounted = true;
    const fetchTurfs = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getAllTurfs();
        if (isMounted) {
          setTurfs(data || []);
        }
      } catch (err) {
        if (isMounted) {
          setError('Failed to retrieve venues from API.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchTurfs();
    return () => {
      isMounted = false;
    };
  }, []);

  const filteredTurfs = turfs.filter((turf) => {
    if (selectedSport === 'all') return true;
    if (selectedSport === 'cricket') return turf.sportName?.toLowerCase().includes('cricket');
    if (selectedSport === 'football-5v5') return turf.sportName?.toLowerCase().includes('football') && turf.turfTypeName?.includes('5v5');
    if (selectedSport === 'football-7v7') return turf.sportName?.toLowerCase().includes('football') && turf.turfTypeName?.includes('7v7');
    if (selectedSport === 'football') return turf.sportName?.toLowerCase().includes('football');
    return true;
  });

  return (
    <section className="section-padding featured-venues-container">
      <div className="container">
        <div className="section-header-flex">
          <div>
            <div className="section-badge">
              <Sparkles size={14} />
              <span>Verified Grounds</span>
            </div>
            <h2 className="section-title">Featured Sports Venues</h2>
            <p className="section-subtitle">
              Browse top-rated indoor box cricket grounds and astro-turf football pitches available for reservation.
            </p>
          </div>

          <div className="filter-pill-group">
            <button
              type="button"
              className={`filter-pill ${selectedSport === 'all' ? 'active' : ''}`}
              onClick={() => setSelectedSport('all')}
            >
              All Venues
            </button>
            <button
              type="button"
              className={`filter-pill ${selectedSport === 'cricket' ? 'active' : ''}`}
              onClick={() => setSelectedSport('cricket')}
            >
              Box Cricket
            </button>
            <button
              type="button"
              className={`filter-pill ${selectedSport === 'football-5v5' ? 'active' : ''}`}
              onClick={() => setSelectedSport('football-5v5')}
            >
              5v5 Football
            </button>
            <button
              type="button"
              className={`filter-pill ${selectedSport === 'football-7v7' ? 'active' : ''}`}
              onClick={() => setSelectedSport('football-7v7')}
            >
              7v7 Football
            </button>
          </div>
        </div>

        {loading ? (
          <div className="loading-state">
            <Loader2 size={36} className="spinner" />
            <p>Fetching real-time venue availability from backend API...</p>
          </div>
        ) : error ? (
          <div className="error-state">
            <p>{error}</p>
          </div>
        ) : filteredTurfs.length === 0 ? (
          <div className="empty-state">
            <Trophy size={40} className="empty-icon" />
            <h3>No venues found</h3>
            <p>No active turf facilities match the selected filter category.</p>
          </div>
        ) : (
          <div className="venues-grid">
            {filteredTurfs.map((turf) => (
              <TurfCard key={turf.id} turf={turf} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
