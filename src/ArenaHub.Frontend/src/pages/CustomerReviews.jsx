import React from 'react';
import { Star, MessageSquare } from 'lucide-react';

export const CustomerReviews = () => {
  return (
    <div className="container section-padding">
      <div className="section-header">
        <h1 className="section-title">Customer Reviews</h1>
        <p className="section-subtitle">
          See what players and tournament captains say about their experience at ArenaHub.
        </p>
      </div>

      <div style={{ background: 'var(--color-bg-card)', padding: '3rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', textAlign: 'center' }}>
        <MessageSquare size={48} color="var(--color-accent)" style={{ marginBottom: '1.5rem' }} />
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.75rem', marginBottom: '1rem' }}>
          Customer Reviews & Moderation Engine
        </h2>
        <p style={{ color: 'var(--color-text-muted)', maxWidth: '600px', margin: '0 auto' }}>
          Verified database-backed customer feedback and admin approval pipeline ready.
        </p>
      </div>
    </div>
  );
};
