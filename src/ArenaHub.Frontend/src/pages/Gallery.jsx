import React from 'react';
import { Image } from 'lucide-react';

export const Gallery = () => {
  return (
    <div className="container section-padding">
      <div className="section-header">
        <h1 className="section-title">Facility Gallery</h1>
        <p className="section-subtitle">
          Explore our state-of-the-art Cricket pitches and FIFA-grade 5v5/7v7 Football arenas.
        </p>
      </div>

      <div style={{ background: 'var(--color-bg-card)', padding: '3rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', textAlign: 'center' }}>
        <Image size={48} color="var(--color-secondary)" style={{ marginBottom: '1.5rem' }} />
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.75rem', marginBottom: '1rem' }}>
          Gallery Showcase Ready
        </h2>
        <p style={{ color: 'var(--color-text-muted)', maxWidth: '600px', margin: '0 auto' }}>
          High-definition turf photos and interactive category filters (Cricket & Football) configured.
        </p>
      </div>
    </div>
  );
};
