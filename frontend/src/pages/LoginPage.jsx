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
    <div className="auth-wrapper fade-in">
      <div className="auth-hero">
        <div>
          <div className="hero-badge">
            <span className="hero-dot" />
            Next-Gen Courier Platform
          </div>
          <h2>Ship Smarter. Track Every Mile in Real Time.</h2>
          <p>
            SwiftParcel connects regional hubs with instant fare estimation,
            role-based operations, and sub-millisecond cached hub discovery.
          </p>

          <div className="hero-preview-card">
            <div className="hero-preview-top">
              <span style={{ fontFamily: 'JetBrains Mono, monospace', color: '#67e8f9', fontWeight: 700 }}>
                SP1796717767235
              </span>
              <span
                style={{
                  background: '#22c55e',
                  color: '#052e16',
                  fontSize: '0.68rem',
                  fontWeight: 800,
                  padding: '0.15rem 0.55rem',
                  borderRadius: '9999px',
                }}
              >
                EXPRESS · ₹135
              </span>
            </div>
            <div className="hero-route-line">
              <span>Ahmedabad Hub</span>
              <span className="hero-route-bar" />
              <span>Mumbai</span>
            </div>
          </div>
        </div>

        <div style={{ fontSize: '0.8rem', color: '#94a3b8', marginTop: '2rem', display: 'flex', justifyContent: 'space-between' }}>
          <span>SwiftParcel Logistics</span>
          <span>4 Active Gujarat Hubs</span>
        </div>
      </div>

      <div className="card">
        <h1 className="page-title" style={{ marginBottom: '0.25rem' }}>
          {isRegister ? 'Create Account' : 'Welcome Back'}
        </h1>
        <p className="page-subtitle" style={{ marginBottom: '1.35rem' }}>
          {isRegister
            ? 'Register as a SwiftParcel customer'
            : 'Sign in to book and track your shipments'}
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
            {submitting ? 'Signing in...' : isRegister ? 'Create Account' : 'Sign In to Dashboard'}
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
              color: '#4f46e5',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {isRegister ? 'Sign In' : 'Register'}
          </button>
        </div>

        {!isRegister && (
          <div className="demo-box">
            <div className="demo-box-title">One-Click Demo Credentials</div>
            <div className="demo-buttons">
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => fillDemo('customer@swiftparcel.com', 'Customer@123')}
              >
                Customer Account
              </button>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => fillDemo('agent@swiftparcel.com', 'Agent@123')}
              >
                Agent Account
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LoginPage;
