import React from 'react';
import { LayoutDashboard, CheckCircle, Clock, DollarSign, Activity } from 'lucide-react';

export const AdminDashboard = () => {
  return (
    <div>
      <div className="admin-header">
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem' }}>Administrator Dashboard</h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>
          Overview of bookings, payment proof verifications, and sports facility analytics.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '2.5rem' }}>
        <div style={{ background: 'var(--color-bg-card)', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>
            <span>Today's Bookings</span>
            <Clock size={18} color="var(--color-secondary)" />
          </div>
          <h3 style={{ fontSize: '1.75rem', fontFamily: 'var(--font-heading)' }}>0</h3>
        </div>

        <div style={{ background: 'var(--color-bg-card)', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>
            <span>Pending Payments</span>
            <Clock size={18} color="var(--color-accent)" />
          </div>
          <h3 style={{ fontSize: '1.75rem', fontFamily: 'var(--font-heading)' }}>0</h3>
        </div>

        <div style={{ background: 'var(--color-bg-card)', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>
            <span>Confirmed Bookings</span>
            <CheckCircle size={18} color="var(--color-primary)" />
          </div>
          <h3 style={{ fontSize: '1.75rem', fontFamily: 'var(--font-heading)' }}>0</h3>
        </div>

        <div style={{ background: 'var(--color-bg-card)', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>
            <span>Total Revenue</span>
            <DollarSign size={18} color="var(--color-primary)" />
          </div>
          <h3 style={{ fontSize: '1.75rem', fontFamily: 'var(--font-heading)' }}>PKR 0</h3>
        </div>
      </div>
    </div>
  );
};
