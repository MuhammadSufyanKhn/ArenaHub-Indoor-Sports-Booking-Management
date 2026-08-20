import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, User, ShieldAlert } from 'lucide-react';

export const AdminLogin = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Day 1 Login simulation / placeholder guard
    if (username && password) {
      localStorage.setItem('arenahub_admin_token', 'demo_jwt_token_day1');
      navigate('/admin/dashboard');
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#070a0f', padding: '1.5rem' }}>
      <div style={{ width: '100%', maxWidth: '420px', background: 'var(--color-bg-card)', padding: '2.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div className="logo" style={{ justifyContent: 'center', marginBottom: '0.75rem' }}>
            <span className="logo-badge">AH</span>
            <span className="logo-text">Admin</span>
          </div>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem' }}>ArenaHub Management Portal</h2>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', marginTop: '0.25rem' }}>
            Authorized Personnel Only
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1.25rem' }}>
            <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>Username</label>
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Admin username"
                required
                style={{ width: '100%', background: '#0b0f17', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', padding: '0.75rem 0.75rem 0.75rem 2.5rem', color: '#fff', outline: 'none' }}
              />
              <User size={16} color="var(--color-text-subtle)" style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)' }} />
            </div>
          </div>

          <div style={{ marginBottom: '1.75rem' }}>
            <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>Password</label>
            <div style={{ position: 'relative' }}>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                style={{ width: '100%', background: '#0b0f17', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', padding: '0.75rem 0.75rem 0.75rem 2.5rem', color: '#fff', outline: 'none' }}
              />
              <Lock size={16} color="var(--color-text-subtle)" style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)' }} />
            </div>
          </div>

          <button type="submit" className="btn-book-now" style={{ width: '100%', justifyContent: 'center' }}>
            Sign In to Admin Portal
          </button>
        </form>
      </div>
    </div>
  );
};
