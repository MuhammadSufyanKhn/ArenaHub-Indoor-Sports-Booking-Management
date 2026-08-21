import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Zap, ArrowRight, ShieldCheck, Activity } from 'lucide-react';
import { getBackendHealth } from '../services/healthService';


export const HeroSection = () => {
  const [healthStatus, setHealthStatus] = useState({ status: 'Checking...', environment: '' });

  useEffect(() => {
    getBackendHealth().then((data) => {
      setHealthStatus(data);
    });
  }, []);

  return (
    <section className="hero">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-text-content">
            <div className="hero-tag">
              <Zap size={14} />
              <span>Next-Gen Indoor Sports Arena Management</span>
            </div>

            <h1 className="hero-title">
              Elevate Your Game at <span>ArenaHub</span>
            </h1>

            <p className="hero-subtitle">
              Book premier <strong>Indoor Box Cricket pitches</strong> and <strong>FIFA-grade 5v5/7v7 Football AstroTurf fields</strong> with real-time slot availability, instant database sync, and advance payment verification.
            </p>

            <div className="hero-actions">
              <Link to="/booking" className="btn-book-now">
                <span>Explore Available Pitches</span>
                <ArrowRight size={18} />
              </Link>
              <Link to="/about" className="btn-secondary">
                Platform Architecture
              </Link>
            </div>

            <div className="hero-stats-mini">
              <div className="mini-stat-item">
                <span className="stat-value">100%</span>
                <span className="stat-label">Slot Accuracy</span>
              </div>
              <div className="mini-stat-divider"></div>
              <div className="mini-stat-item">
                <span className="stat-value">Box Cricket</span>
                <span className="stat-label">& AstroTurf Football</span>
              </div>
              <div className="mini-stat-divider"></div>
              <div className="mini-stat-item">
                <span className="stat-value">24/7</span>
                <span className="stat-label">Instant Booking</span>
              </div>
            </div>
          </div>

          <div className="hero-card-container">
            <div className="hero-card">
              <div className="hero-card-header">
                <h3 className="hero-card-title">ASP.NET Core API Integration</h3>
                <span className={`status-badge ${healthStatus.status === 'Healthy' ? 'status-healthy' : 'status-warning'}`}>
                  <Activity size={14} />
                  {healthStatus.status}
                </span>
              </div>

              <div className="hero-tech-stack">
                <div className="tech-row">
                  <span className="tech-label">Backend Web API</span>
                  <strong className="tech-value">ASP.NET Core (.NET 9)</strong>
                </div>
                <div className="tech-row">
                  <span className="tech-label">Database Engine</span>
                  <strong className="tech-value">Microsoft SQL Server</strong>
                </div>
                <div className="tech-row">
                  <span className="tech-label">Frontend Framework</span>
                  <strong className="tech-value">React.js + Vite</strong>
                </div>
                <div className="tech-row">
                  <span className="tech-label">Active Environment</span>
                  <strong className="tech-value highlight">{healthStatus.environment || 'Development'}</strong>
                </div>
              </div>

              <div className="hero-card-footer">
                <ShieldCheck size={18} className="shield-icon" />
                <span>Anti-overlap slot reservation engine active</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
