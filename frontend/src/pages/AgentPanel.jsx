import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AgentPanel = () => {
  const { role } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (role !== 'agent') {
      navigate('/my-parcels', { replace: true });
    }
  }, [role, navigate]);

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

      <div className="card">
        <h2 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: '0.5rem' }}>
          Shipment Status Pipeline
        </h2>
        <p style={{ color: '#64748b', marginBottom: '1.25rem', fontSize: '0.94rem' }}>
          Forward-only lifecycle: booked → in-transit → out-for-delivery → delivered.
        </p>
        <div
          style={{
            padding: '2rem',
            background: '#f8fafc',
            border: '1.5px dashed #c7d2fe',
            borderRadius: '14px',
            color: '#475569',
            textAlign: 'center',
            fontWeight: 600,
          }}
        >
          Placeholder: Parcel status update & hub operational toggle controls appear here.
        </div>
      </div>
    </div>
  );
};

export default AgentPanel;
