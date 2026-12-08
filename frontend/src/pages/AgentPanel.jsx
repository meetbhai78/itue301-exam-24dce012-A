import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

const AgentPanel = () => {
  const { role, token } = useAuth();
  const navigate = useNavigate();
  const [hubs, setHubs] = useState([]);
  const [parcelId, setParcelId] = useState('');
  const [nextStatus, setNextStatus] = useState('in-transit');
  const [statusMsg, setStatusMsg] = useState('');
  const [statusErr, setStatusErr] = useState('');
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    if (role !== 'agent') {
      navigate('/my-parcels', { replace: true });
      return;
    }

    fetch(`${API_URL}/hubs`)
      .then((res) => res.json())
      .then((data) => {
        if (data.hubs) setHubs(data.hubs);
      })
      .catch(() => {});
  }, [role, navigate]);

  const toggleHub = async (id) => {
    try {
      const res = await fetch(`${API_URL}/hubs/${id}`, {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok && data.hub) {
        setHubs((prev) => prev.map((h) => (h._id === data.hub._id ? data.hub : h)));
      }
    } catch {
      // ignore
    }
  };

  const handleStatusUpdate = async (e) => {
    e.preventDefault();
    setStatusMsg('');
    setStatusErr('');
    setUpdating(true);

    try {
      const res = await fetch(`${API_URL}/parcels/${parcelId.trim()}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: nextStatus }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to update parcel status');
      }
      setStatusMsg(
        `Parcel ${data.parcel.trackingId} updated to "${data.parcel.status}"`
      );
      setParcelId('');
    } catch (err) {
      setStatusErr(err.message);
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="container fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Agent Operations Panel</h1>
          <p className="page-subtitle">
            Lazy-loaded command center for delivery agents
          </p>
        </div>
        <span className="pill" style={{ backgroundColor: '#4f46e5' }}>
          Agent Verified
        </span>
      </div>

      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: '0.45rem' }}>
          Shipment Status Updates
        </h2>
        <p style={{ color: '#94a3b8', marginBottom: '1.15rem', fontSize: '0.92rem' }}>
          Forward-only lifecycle: booked → in-transit → out-for-delivery → delivered.
        </p>

        {statusErr && <div className="alert alert-error">{statusErr}</div>}
        {statusMsg && <div className="alert alert-success">{statusMsg}</div>}

        <form onSubmit={handleStatusUpdate} style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr auto', gap: '0.85rem', alignItems: 'end' }}>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label htmlFor="parcelIdInput">Parcel ID (_id from Compass / API)</label>
            <input
              id="parcelIdInput"
              type="text"
              value={parcelId}
              onChange={(e) => setParcelId(e.target.value)}
              required
              placeholder="e.g. 6b17bcc747ea450216f9a778"
            />
          </div>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label htmlFor="nextStatusSelect">Next Status</label>
            <select
              id="nextStatusSelect"
              value={nextStatus}
              onChange={(e) => setNextStatus(e.target.value)}
            >
              <option value="in-transit">in-transit</option>
              <option value="out-for-delivery">out-for-delivery</option>
              <option value="delivered">delivered</option>
            </select>
          </div>

          <button type="submit" className="btn btn-primary" disabled={updating}>
            {updating ? 'Updating...' : 'Update Status'}
          </button>
        </form>
      </div>

      <div className="card">
        <h2 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: '0.85rem' }}>
          Regional Hub Status ({hubs.length})
        </h2>
        <div style={{ display: 'grid', gap: '0.75rem' }}>
          {hubs.map((hub) => (
            <div
              key={hub._id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.95rem 1.15rem',
                borderRadius: '12px',
                border: '1px solid rgba(148, 163, 184, 0.16)',
                background: 'rgba(15, 23, 42, 0.75)',
              }}
            >
              <div>
                <div style={{ fontWeight: 700 }}>{hub.name}</div>
                <div style={{ fontSize: '0.82rem', color: '#94a3b8' }}>
                  {hub.city} · {hub.pincode}
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span
                  className="pill"
                  style={{
                    backgroundColor: hub.isOperational ? '#16a34a' : '#dc2626',
                  }}
                >
                  {hub.isOperational ? 'Operational' : 'Closed'}
                </span>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => toggleHub(hub._id)}
                >
                  Toggle
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AgentPanel;
