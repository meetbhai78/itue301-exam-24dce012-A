import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

const LoginPage = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const fillDemo = (demoEmail, demoPassword) => {
    setIsRegister(false);
    setEmail(demoEmail);
    setPassword(demoPassword);
    setError('');
    setMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setSubmitting(true);

    try {
      const endpoint = isRegister ? '/auth/register' : '/auth/login';
      const payload = isRegister
        ? { name, email, password, phone }
        : { email, password };

      const res = await fetch(`${API_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Authentication failed');
      }

      if (isRegister) {
        setMessage('Account created successfully! Sign in to continue.');
        setIsRegister(false);
        setPassword('');
      } else {
        login(data.customer, data.token);
        navigate(data.customer.role === 'agent' ? '/agent' : '/my-parcels');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-wrapper fade-in">
      <div className="auth-hero">
        <div className="hero-glow" />
        <div style={{ position: 'relative', zIndex: 2 }}>
          <div className="hero-badge">
            <span className="hero-dot" />
            SwiftParcel Network · Live
          </div>
          <h2>
            Deliver Across Cities at{' '}
            <span className="gradient-text">Lightning Speed.</span>
          </h2>
          <p>
            Book parcels in seconds, calculate transparent fares live, and
            track every hub handoff from dispatch to doorstep.
          </p>

          {/* Animated Route Card */}
          <div className="hero-preview-card">
            <div className="hero-preview-top">
              <span
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  color: '#67e8f9',
                  fontWeight: 700,
                }}
              >
                SP1796717767235
              </span>
              <span className="express-tag">EXPRESS · ₹135</span>
            </div>
            <div className="hero-route-line">
              <span>Ahmedabad</span>
              <span className="route-track">
                <span className="route-track-fill" />
                <span className="route-runner" />
              </span>
              <span>Mumbai</span>
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginTop: '0.65rem',
                fontSize: '0.75rem',
                color: '#94a3b8',
              }}
            >
              <span>Status: Out for Delivery</span>
              <span>2.0 kg · Insured</span>
            </div>
          </div>

          {/* Metrics Row */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '0.75rem',
              marginTop: '1.25rem',
            }}
          >
            <div className="hero-stat">
              <div className="hero-stat-val">99.8%</div>
              <div className="hero-stat-lbl">On-Time</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-val">&lt;1 ms</div>
              <div className="hero-stat-lbl">Cached Hubs</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-val">24/7</div>
              <div className="hero-stat-lbl">SMS Alerts</div>
            </div>
          </div>
        </div>

        <div
          style={{
            position: 'relative',
            zIndex: 2,
            fontSize: '0.8rem',
            color: '#94a3b8',
            marginTop: '1.75rem',
            display: 'flex',
            justifyContent: 'space-between',
          }}
        >
          <span>SwiftParcel Logistics</span>
          <span>ITUE301 · Set A</span>
        </div>
      </div>

      <div className="card">
        {/* Segmented Tab Switcher */}
        <div className="segmented-tabs">
          <button
            type="button"
            className={`seg-tab ${!isRegister ? 'active' : ''}`}
            onClick={() => {
              setIsRegister(false);
              setError('');
              setMessage('');
            }}
          >
            Sign In
          </button>
          <button
            type="button"
            className={`seg-tab ${isRegister ? 'active' : ''}`}
            onClick={() => {
              setIsRegister(true);
              setError('');
              setMessage('');
            }}
          >
            Create Account
          </button>
        </div>

        <h1 className="page-title" style={{ fontSize: '1.55rem', marginBottom: '0.2rem' }}>
          {isRegister ? 'Join SwiftParcel' : 'Welcome Back'}
        </h1>
        <p className="page-subtitle" style={{ marginBottom: '1.25rem' }}>
          {isRegister
            ? 'Create your customer account to start shipping'
            : 'Sign in to manage bookings and live tracking'}
        </p>

        {error && <div className="alert alert-error">{error}</div>}
        {message && <div className="alert alert-success">{message}</div>}

        <form onSubmit={handleSubmit}>
          {isRegister && (
            <>
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="Meet Patel"
                />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  id="phone"
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="9876543210"
                />
              </div>
            </>
          )}

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="you@swiftparcel.com"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="password-wrap">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                style={{ paddingRight: '3.5rem' }}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%' }}
            disabled={submitting}
          >
            {submitting
              ? 'Please wait...'
              : isRegister
                ? 'Create Customer Account'
                : 'Sign In to Dashboard'}
          </button>
        </form>

        {!isRegister && (
          <div className="demo-box">
            <div className="demo-box-title">Quick Demo Login Fill</div>
            <div className="demo-buttons">
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => fillDemo('customer@swiftparcel.com', 'Customer@123')}
              >
                Customer Demo
              </button>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => fillDemo('agent@swiftparcel.com', 'Agent@123')}
              >
                Agent Demo
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LoginPage;
