import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Activity, ShieldCheck, Zap, Award, Calendar, ArrowRight, CheckCircle2 } from 'lucide-react';
import { getBackendHealth } from '../services/healthService';

export const Home = () => {
  const [healthStatus, setHealthStatus] = useState({ status: 'Checking...', environment: '' });

  useEffect(() => {
    getBackendHealth().then((data) => {
      setHealthStatus(data);
    });
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-grid">
            <div>
              <div className="hero-tag">
                <Zap size={14} />
                <span>Next-Gen Sports Arena Management</span>
              </div>
              <h1 className="hero-title">
                Elevate Your Game at <span>ArenaHub</span>
              </h1>
              <p className="hero-subtitle">
                Book premier indoor box cricket pitches and FIFA-grade 5v5/7v7 football astro-turf fields with instant database-backed slot availability and advance payment verification.
              </p>
              <div className="hero-actions">
                <Link to="/booking" className="btn-book-now">
                  <span>Explore Available Slots</span>
                  <ArrowRight size={18} />
                </Link>
                <Link to="/about" className="btn-secondary">
                  Learn More
                </Link>
              </div>
            </div>

            <div>
              <div className="hero-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                  <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem' }}>API Connection Status</h3>
                  <span className={`status-badge ${healthStatus.status === 'Healthy' ? 'status-healthy' : ''}`}>
                    <Activity size={14} />
                    {healthStatus.status}
                  </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', background: 'rgba(255, 255, 255, 0.03)', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                    <span style={{ color: 'var(--color-text-muted)' }}>Backend Stack:</span>
                    <strong style={{ color: 'var(--color-text-main)' }}>ASP.NET Core .NET 9 Web API</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                    <span style={{ color: 'var(--color-text-muted)' }}>Frontend Framework:</span>
                    <strong style={{ color: 'var(--color-text-main)' }}>React.js + Vite</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                    <span style={{ color: 'var(--color-text-muted)' }}>Environment:</span>
                    <strong style={{ color: 'var(--color-primary)' }}>{healthStatus.environment || 'Development'}</strong>
                  </div>
                </div>

                <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--color-text-subtle)' }}>
                  <ShieldCheck size={16} color="var(--color-primary)" />
                  <span>Real database slot verification & anti-overlap engine active</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sports Highlights Section */}
      <section className="section-padding" style={{ background: 'rgba(19, 25, 38, 0.5)' }}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Supported Sports Arenas</h2>
            <p className="section-subtitle">
              Engineered for high-intensity competitive play with professional netting, anti-glare floodlighting, and shock-absorbent synthetic turf.
            </p>
          </div>

          <div className="sports-grid">
            <div className="sport-card">
              <div className="sport-icon">
                <Award size={28} />
              </div>
              <h3 className="sport-name">Indoor Box Cricket</h3>
              <p className="sport-desc">
                High-tensile bounce pitches with side netting, automated bowling machine options, and digital score tracking. Ideal for 6v6 to 8v8 fast-paced matches.
              </p>
            </div>

            <div className="sport-card">
              <div className="sport-icon">
                <Activity size={28} />
              </div>
              <h3 className="sport-name">5v5 & 7v7 AstroTurf Football</h3>
              <p className="sport-desc">
                FIFA-approved synthetic turf with optimal ball traction and cushioned rubber infill. Features wall rebounds, player benches, and tournament scoreboards.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
