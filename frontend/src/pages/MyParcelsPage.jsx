import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ParcelCard from '../components/ParcelCard';
import { useAuth } from '../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

const STATUS_OPTIONS = [
  'All',
  'booked',
  'in-transit',
  'out-for-delivery',
  'delivered',
  'cancelled',
];

const MyParcelsPage = () => {
  const [parcels, setParcels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const { token, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchParcels = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await fetch(`${API_URL}/parcels/my`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (res.status === 401) {
          logout();
          navigate('/');
          return;
        }

        if (!res.ok) {
          throw new Error('Failed to load parcels');
        }

        const data = await res.json();
        setParcels(data.parcels || []);
      } catch {
        setError('Unable to load your parcels. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchParcels();
  }, [token, logout, navigate]);

  const handleCancel = async (trackingId) => {
    const target = parcels.find((p) => p.trackingId === trackingId);
    if (!target) return;

    try {
      const res = await fetch(`${API_URL}/parcels/${target._id}/cancel`, {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.status === 401) {
        logout();
        navigate('/');
        return;
      }

      const data = await res.json();
      if (!res.ok) {
        setError(data.message || 'Failed to cancel parcel');
        return;
      }

      setParcels((prev) =>
        prev.map((p) => (p._id === data.parcel._id ? data.parcel : p))
      );
    } catch {
      setError('Unable to cancel parcel. Please try again.');
    }
  };

  const filteredParcels = parcels.filter((parcel) => {
    const matchesStatus = statusFilter === 'All' || parcel.status === statusFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      parcel.trackingId.toLowerCase().includes(q) ||
      parcel.destinationCity.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const activeCount = parcels.filter(
    (p) => p.status !== 'delivered' && p.status !== 'cancelled'
  ).length;
  const deliveredCount = parcels.filter((p) => p.status === 'delivered').length;

  return (
    <div className="container fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">My Parcels</h1>
          <p className="page-subtitle">
            Monitor live shipment progress or cancel booked orders
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <input
            type="text"
            className="search-input"
            placeholder="Search tracking ID or city..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <div className="filter-bar">
            <label htmlFor="statusFilter" style={{ fontWeight: 700, fontSize: '0.86rem', color: '#cbd5e1' }}>
              Filter Status:
            </label>
            <select
              id="statusFilter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              {STATUS_OPTIONS.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <Link to="/book" className="btn btn-primary btn-sm" style={{ textDecoration: 'none' }}>
            + Book Parcel
          </Link>
        </div>
      </div>

      {!loading && !error && (
        <div className="stats-strip">
          <div className="stat-tile">
            <div>
              <div className="stat-label">Total Shipments</div>
              <div className="stat-value">{parcels.length}</div>
            </div>
            <div className="stat-icon" style={{ background: '#eef2ff', color: '#4f46e5' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
              </svg>
            </div>
          </div>

          <div className="stat-tile">
            <div>
              <div className="stat-label">Active in Transit</div>
              <div className="stat-value" style={{ color: '#2563eb' }}>{activeCount}</div>
            </div>
            <div className="stat-icon" style={{ background: '#eff6ff', color: '#2563eb' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <rect x="1" y="3" width="15" height="13" />
                <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                <circle cx="5.5" cy="18.5" r="2.5" />
                <circle cx="18.5" cy="18.5" r="2.5" />
              </svg>
            </div>
          </div>

          <div className="stat-tile">
            <div>
              <div className="stat-label">Delivered</div>
              <div className="stat-value" style={{ color: '#16a34a' }}>{deliveredCount}</div>
            </div>
            <div className="stat-icon" style={{ background: '#ecfdf5', color: '#16a34a' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
          </div>
        </div>
      )}

      {loading && (
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
          <div className="spinner" />
          <span style={{ fontWeight: 600, color: '#475569' }}>Loading your parcels...</span>
        </div>
      )}

      {!loading && error && <div className="alert alert-error">{error}</div>}

      {!loading && !error && filteredParcels.length === 0 && (
        <div className="card" style={{ textAlign: 'center', color: '#64748b', padding: '2.75rem' }}>
          <div style={{ fontWeight: 700, fontSize: '1.05rem', color: '#0f172a', marginBottom: '0.4rem' }}>
            No parcels found
          </div>
          <p style={{ fontSize: '0.9rem', marginBottom: '1.1rem' }}>
            No shipments match the selected filter.
          </p>
          <Link to="/book" className="btn btn-primary btn-sm" style={{ textDecoration: 'none' }}>
            Book a New Parcel
          </Link>
        </div>
      )}

      {!loading && !error && filteredParcels.length > 0 && (
        <div className="parcel-grid">
          {filteredParcels.map((parcel) => (
            <ParcelCard
              key={parcel._id || parcel.trackingId}
              trackingId={parcel.trackingId}
              destinationCity={parcel.destinationCity}
              weightKg={parcel.weightKg}
              serviceType={parcel.serviceType}
              status={parcel.status}
              charge={parcel.charge}
              onCancel={handleCancel}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default MyParcelsPage;
