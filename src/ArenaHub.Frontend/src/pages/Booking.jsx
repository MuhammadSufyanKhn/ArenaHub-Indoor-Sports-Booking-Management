import React from 'react';
import { Calendar, Clock, MapPin, DollarSign } from 'lucide-react';

export const Booking = () => {
  return (
    <div className="container section-padding">
      <div className="section-header">
        <h1 className="section-title">Turf & Pitch Booking</h1>
        <p className="section-subtitle">
          Select your desired sport, date, and available time slot below to lock in your booking.
        </p>
      </div>

      <div style={{ background: 'var(--color-bg-card)', padding: '3rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', textAlign: 'center' }}>
        <Calendar size={48} color="var(--color-primary)" style={{ marginBottom: '1.5rem' }} />
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.75rem', marginBottom: '1rem' }}>
          Booking Engine Ready for Integration
        </h2>
        <p style={{ color: 'var(--color-text-muted)', maxWidth: '600px', margin: '0 auto 2rem' }}>
          Day 1 setup complete. Real database slot availability, dynamic rate calculation, and manual payment proof upload workflow will be connected in upcoming feature milestones.
        </p>
      </div>
    </div>
  );
};
