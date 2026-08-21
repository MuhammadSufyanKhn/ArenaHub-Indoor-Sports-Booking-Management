import React, { useState } from 'react';
import { Trophy, Activity, CheckCircle2, Zap, Sparkles } from 'lucide-react';


export const SportsSection = () => {
  const [activeTab, setActiveTab] = useState('all');

  const sportsData = [
    {
      id: 'cricket',
      name: 'Indoor Box Cricket',
      category: 'Cricket',
      tagline: 'High-Tensile Netting & Fast-Pace Pitch Matting',
      description:
        'Engineered for intense 6v6 to 8v8 indoor matches. Features high-density rebound side netting, anti-glare canopy floodlights, digital scoreboard wiring, and shock-absorbent synthetic pitch matting.',
      specs: [
        'Enclosed high-tensile safety netting',
        'Automated bowling machine support',
        'Standard 60ft-80ft pitch lengths',
        'Padded wall barriers & digital scoring',
      ],
      icon: Trophy,
      badge: 'Cricket Pitch',
      accentColor: '#10b981',
    },
    {
      id: 'football-5v5',
      name: '5v5 Artificial Turf Football',
      category: 'Football',
      tagline: 'FIFA Quality Synthetic Grass & Perimeter Walls',
      description:
        'Designed for high-speed 5-a-side futsal and football matches. Features non-abrasive monofilament synthetic turf with shock-absorbing SBR rubber granule infill.',
      specs: [
        'FIFA-grade synthetic turf carpet',
        'Impact-reducing shock pad backing',
        'Continuous perimeter rebound boards',
        'Dedicated player benches & match lighting',
      ],
      icon: Activity,
      badge: '5v5 Field',
      accentColor: '#06b6d4',
    },
    {
      id: 'football-7v7',
      name: '7v7 AstroTurf Championship Field',
      category: 'Football',
      tagline: 'Tournament Arena & Stadium-Grade Lighting',
      description:
        'Expansive 7v7 AstroTurf pitch suitable for official regional leagues, corporate tournaments, and weekend friendlies. High-intensity LED towers ensure daylight visibility for evening fixtures.',
      specs: [
        'Expansive 70m x 45m pitch area',
        'Heavy-duty aluminum goalposts & netting',
        'Spectator seating bleachers',
        'Broadcast HD camera recording mounts',
      ],
      icon: Zap,
      badge: '7v7 Field',
      accentColor: '#f59e0b',
    },
  ];

  const filteredSports = sportsData.filter((sport) => {
    if (activeTab === 'cricket') return sport.category === 'Cricket';
    if (activeTab === 'football') return sport.category === 'Football';
    return true;
  });

  return (
    <section className="section-padding sports-section-container">
      <div className="container">
        <div className="section-header">
          <div className="section-badge">
            <Sparkles size={14} />
            <span>Built for Athletes</span>
          </div>
          <h2 className="section-title">Supported Sports Arenas</h2>
          <p className="section-subtitle">
            Explore world-class indoor sports facilities purpose-built for Box Cricket and Artificial Turf Football matches.
          </p>

          <div className="tab-navigation">
            <button
              type="button"
              className={`tab-btn ${activeTab === 'all' ? 'active' : ''}`}
              onClick={() => setActiveTab('all')}
            >
              All Arenas
            </button>
            <button
              type="button"
              className={`tab-btn ${activeTab === 'cricket' ? 'active' : ''}`}
              onClick={() => setActiveTab('cricket')}
            >
              Box Cricket
            </button>
            <button
              type="button"
              className={`tab-btn ${activeTab === 'football' ? 'active' : ''}`}
              onClick={() => setActiveTab('football')}
            >
              AstroTurf Football
            </button>
          </div>
        </div>

        <div className="sports-grid">
          {filteredSports.map((sport) => {
            const IconComponent = sport.icon;
            return (
              <div className="sport-card" key={sport.id}>
                <div className="sport-card-top">
                  <div className="sport-icon" style={{ borderColor: sport.accentColor }}>
                    <IconComponent size={28} color={sport.accentColor} />
                  </div>
                  <span className="sport-badge-tag">{sport.badge}</span>
                </div>

                <h3 className="sport-name">{sport.name}</h3>
                <p className="sport-tagline">{sport.tagline}</p>
                <p className="sport-desc">{sport.description}</p>

                <div className="sport-specs-list">
                  {sport.specs.map((spec, index) => (
                    <div className="spec-item" key={index}>
                      <CheckCircle2 size={16} className="check-icon" />
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
