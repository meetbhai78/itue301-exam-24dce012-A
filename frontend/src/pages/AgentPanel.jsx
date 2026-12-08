import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

const AgentPanel = () => {
  const { role, token } = useAuth();
  const navigate = useNavigate();
  const [hubs, setHubs] = useState([]);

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
        <p style={{ color: '#64748b', marginBottom: '1rem', fontSize: '0.92rem' }}>
          Forward-only lifecycle: booked → in-transit → out-for-delivery → delivered.
        </p>
        <div
          style={{
            padding: '2rem',
            background: 'rgba(15, 23, 42, 0.7)',
            border: '1.5px dashed rgba(99, 102, 241, 0.45)',
            borderRadius: '14px',
            color: '#cbd5e1',
            textAlign: 'center',
            fontWeight: 600,
          }}
        >
          Placeholder: Parcel status update controls appear here.
        </div>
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
                <div style={{ fontSize: '0.82rem', color: '#64748b' }}>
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
