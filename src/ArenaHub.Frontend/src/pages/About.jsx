import React from 'react';
import { Target, Users, ShieldCheck, Zap } from 'lucide-react';

export const About = () => {
  return (
    <div className="container section-padding">
      <div className="section-header">
        <h1 className="section-title">About ArenaHub</h1>
        <p className="section-subtitle">
          Pakistan's next-generation sports management platform for indoor cricket and football arenas.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', marginTop: '2rem' }}>
        <div style={{ background: 'var(--color-bg-card)', padding: '2.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)' }}>
          <Target size={32} color="var(--color-primary)" style={{ marginBottom: '1rem' }} />
          <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', marginBottom: '1rem' }}>Our Purpose</h3>
          <p style={{ color: 'var(--color-text-muted)' }}>
            ArenaHub bridges the gap between sports enthusiasts and facility operators. By eliminating double bookings and simplifying 50% advance payment proof workflows (Easypaisa, JazzCash, SadaPay, Bank Transfer), we ensure your match starts on time without hassle.
          </p>
        </div>

        <div style={{ background: 'var(--color-bg-card)', padding: '2.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)' }}>
          <Users size={32} color="var(--color-secondary)" style={{ marginBottom: '1rem' }} />
          <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', marginBottom: '1rem' }}>Guest Booking Experience</h3>
          <p style={{ color: 'var(--color-text-muted)' }}>
            No account creation required! Select your sport, pick your venue & time slot, view instant dynamic pricing, submit payment proof, and receive automated booking status notifications via email.
          </p>
        </div>
      </div>
    </div>
  );
};
