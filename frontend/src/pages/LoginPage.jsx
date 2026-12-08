import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

const LoginPage = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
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
    <div className="auth-wrapper">
      <div className="auth-hero">
        <div>
          <span
            style={{
              display: 'inline-block',
              fontSize: '0.75rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              color: '#38bdf8',
              marginBottom: '0.75rem',
            }}
          >
            Regional Express Network
          </span>
          <h2>Fast, Reliable Parcel Booking & Live Tracking</h2>
          <p>
            Book standard or express shipments across Gujarat hubs, get instant fare
            estimates, and track every milestone in real time.
          </p>

          <ul className="feature-list">
            <li>
              <span className="feature-dot" />
              Instant live fare calculation before booking
            </li>
            <li>
              <span className="feature-dot" />
              Real-time status pills & client-side filtering
            </li>
            <li>
              <span className="feature-dot" />
              Event-driven SMS notifications & cached hub lookup
            </li>
          </ul>
        </div>

        <div style={{ fontSize: '0.8rem', color: '#94a3b8', marginTop: '2rem' }}>
          SwiftParcel Logistics Platform · ITUE301
        </div>
      </div>

      <div className="card">
        <h1 className="page-title" style={{ marginBottom: '0.25rem' }}>
          {isRegister ? 'Create Account' : 'Welcome Back'}
        </h1>
        <p className="page-subtitle" style={{ marginBottom: '1.25rem' }}>
          {isRegister
            ? 'Register as a SwiftParcel customer'
            : 'Sign in to book and track your parcels'}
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
                  placeholder="Enter your full name"
                />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  id="phone"
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit mobile number"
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
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Enter password"
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%' }}
            disabled={submitting}
          >
            {submitting ? 'Please wait...' : isRegister ? 'Create Account' : 'Sign In'}
          </button>
        </form>

        <div style={{ marginTop: '1rem', textAlign: 'center', fontSize: '0.88rem', color: '#64748b' }}>
          {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
          <button
            type="button"
            onClick={() => {
              setIsRegister(!isRegister);
              setError('');
              setMessage('');
            }}
            style={{
              background: 'none',
              border: 'none',
              color: '#2563eb',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {isRegister ? 'Sign In' : 'Register'}
          </button>
        </div>

        {!isRegister && (
          <div className="demo-box">
            <div className="demo-box-title">Quick Demo Fill</div>
            <div className="demo-buttons">
              <button
                type="button"
                className="btn btn-outline btn-sm"
                style={{ flex: 1 }}
                onClick={() => fillDemo('customer@swiftparcel.com', 'Customer@123')}
              >
                Customer Demo
              </button>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                style={{ flex: 1 }}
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
