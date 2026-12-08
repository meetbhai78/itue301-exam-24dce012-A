import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

const BookParcelPage = () => {
  const [hubs, setHubs] = useState([]);
  const [originHubId, setOriginHubId] = useState('');
  const [destinationCity, setDestinationCity] = useState('');
  const [weightKg, setWeightKg] = useState('2');
  const [serviceType, setServiceType] = useState('standard');

  const [loadingHubs, setLoadingHubs] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [bookedTrackingId, setBookedTrackingId] = useState('');

  const { token, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchHubs = async () => {
      try {
        const res = await fetch(`${API_URL}/hubs`);
        const data = await res.json();
        if (res.ok && data.hubs) {
          setHubs(data.hubs);
          const firstOperational = data.hubs.find((h) => h.isOperational);
          if (firstOperational) {
            setOriginHubId(firstOperational._id);
          }
        }
      } catch {
        setError('Failed to load hubs.');
      } finally {
        setLoadingHubs(false);
      }
    };

    fetchHubs();
  }, []);

  // Derived during render (not stored in separate state)
  const parsedWeight = parseFloat(weightKg);
  const validWeight = Number.isFinite(parsedWeight) && parsedWeight > 0 ? parsedWeight : 0;
  const weightCost = Math.round(20 * validWeight);
  const baseCharge = 50 + 20 * validWeight;
  const estimatedCharge = Math.round(
    serviceType === 'express' ? baseCharge * 1.5 : baseCharge
  );

  const selectedHub = hubs.find((h) => h._id === originHubId);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setBookedTrackingId('');
    setSubmitting(true);

    try {
      const res = await fetch(`${API_URL}/parcels`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          originHubId,
          destinationCity,
          weightKg: Number(weightKg),
          serviceType,
        }),
      });

      if (res.status === 401) {
        logout();
        navigate('/');
        return;
      }

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Could not book parcel');
      }

      setBookedTrackingId(data.parcel.trackingId);
      setDestinationCity('');
      setWeightKg('2');
      setServiceType('standard');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Book a Parcel</h1>
          <p className="page-subtitle">
            Dispatch from any operational hub with real-time fare calculation
          </p>
        </div>
      </div>

      <div className="booking-grid">
        <div className="card">
          {error && <div className="alert alert-error">{error}</div>}
          {bookedTrackingId && (
            <div className="alert alert-success">
              Parcel booked successfully! Tracking ID:{' '}
              <strong style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                {bookedTrackingId}
              </strong>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="originHub">Origin Hub</label>
              <select
                id="originHub"
                value={originHubId}
                onChange={(e) => setOriginHubId(e.target.value)}
                required
                disabled={loadingHubs}
              >
                <option value="">
                  {loadingHubs ? 'Loading hubs...' : 'Select an origin hub'}
                </option>
                {hubs.map((hub) => (
                  <option key={hub._id} value={hub._id}>
                    {hub.name} — {hub.city} ({hub.isOperational ? 'Operational' : 'Closed'})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="destinationCity">Destination City</label>
              <input
                id="destinationCity"
                type="text"
                value={destinationCity}
                onChange={(e) => setDestinationCity(e.target.value)}
                required
                placeholder="e.g. Mumbai, Pune, Bengaluru"
              />
            </div>

            <div className="form-group">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                <label htmlFor="weightKg" style={{ marginBottom: 0 }}>
                  Parcel Weight (kg)
                </label>
                <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#4f46e5' }}>
                  {validWeight.toFixed(1)} kg
                </span>
              </div>
              <input
                type="range"
                min="0.1"
                max="30"
                step="0.1"
                value={validWeight || 0.1}
                onChange={(e) => setWeightKg(e.target.value)}
                className="weight-slider"
              />
              <input
                id="weightKg"
                type="number"
                step="0.1"
                min="0.1"
                max="30"
                value={weightKg}
                onChange={(e) => setWeightKg(e.target.value)}
                required
                style={{ marginTop: '0.5rem' }}
              />
            </div>

            <div className="form-group">
              <label>Service Speed</label>
              <div className="service-cards">
                <button
                  type="button"
                  className={`service-option ${serviceType === 'standard' ? 'selected' : ''}`}
                  onClick={() => setServiceType('standard')}
                >
                  <div style={{ fontWeight: 800, fontSize: '1rem', color: '#ffffff' }}>
                    Standard
                  </div>
                  <div style={{ fontSize: '0.82rem', color: '#94a3b8', marginTop: '0.2rem' }}>
                    1.0× base rate · 2–4 days
                  </div>
                </button>

                <button
                  type="button"
                  className={`service-option ${serviceType === 'express' ? 'selected' : ''}`}
                  onClick={() => setServiceType('express')}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontWeight: 800, fontSize: '1rem', color: '#ffffff' }}>
                      Express
                    </span>
                    <span className="express-tag">1.5×</span>
                  </div>
                  <div style={{ fontSize: '0.82rem', color: '#94a3b8', marginTop: '0.2rem' }}>
                    Priority air/surface · Next day
                  </div>
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%', marginTop: '0.4rem' }}
              disabled={submitting || loadingHubs}
            >
              {submitting ? 'Booking Parcel...' : 'Confirm & Book Parcel'}
            </button>
          </form>
        </div>

        <div style={{ display: 'grid', gap: '1.5rem' }}>
          <div className="summary-card">
            <div style={{ fontSize: '0.76rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#67e8f9', marginBottom: '0.75rem' }}>
              Live Shipment Summary
            </div>

            <div className="route-visualizer">
              <div>
                <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>ORIGIN</div>
                <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>
                  {selectedHub ? selectedHub.city : 'Select Hub'}
                </div>
              </div>
              <div className="route-track">
                <span className="route-track-fill" />
                <span className="route-runner" />
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>DESTINATION</div>
                <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>
                  {destinationCity.trim() || '—'}
                </div>
              </div>
            </div>

            <div className="summary-row">
              <span>Base booking fee</span>
              <strong>₹50</strong>
            </div>
            <div className="summary-row">
              <span>Weight charge ({validWeight} kg × ₹20)</span>
              <strong>₹{weightCost}</strong>
            </div>
            <div className="summary-row" style={{ borderBottom: 'none' }}>
              <span>Service multiplier</span>
              <strong>{serviceType === 'express' ? '1.5× (Express)' : '1.0× (Standard)'}</strong>
            </div>

            <div className="estimate-box">
              <span>Estimated charge:</span>
              <span>₹{estimatedCharge}</span>
            </div>
          </div>

          <div className="card" style={{ padding: '1.5rem' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#38bdf8', marginBottom: '0.65rem' }}>
              SwiftParcel Guarantees
            </div>
            <div style={{ display: 'grid', gap: '0.6rem', fontSize: '0.9rem', color: '#cbd5e1' }}>
              <div>✓ Instant unique tracking ID on booking</div>
              <div>✓ Free cancellation while status is booked</div>
              <div>✓ Real-time SMS dispatch alert</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookParcelPage;
