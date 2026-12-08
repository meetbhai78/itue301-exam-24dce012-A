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
    <div className="container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Agent Operations Panel</h1>
          <p className="page-subtitle">
            Lazy-loaded workspace for delivery agents
          </p>
        </div>
        <span className="pill" style={{ backgroundColor: '#0ea5e9' }}>
          Agent Access
        </span>
      </div>

      <div className="card">
        <h2 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.5rem' }}>
          Parcel Status & Hub Controls
        </h2>
        <p style={{ color: '#64748b', marginBottom: '1.25rem', fontSize: '0.94rem' }}>
          Manage forward-only parcel transitions (booked → in-transit → out-for-delivery → delivered)
          and toggle hub operational status.
        </p>
        <div
          style={{
            padding: '1.5rem',
            background: '#f8fafc',
            border: '1px dashed #cbd5e1',
            borderRadius: '12px',
            color: '#64748b',
            textAlign: 'center',
            fontWeight: 500,
          }}
        >
          Placeholder: Parcel status update & hub management controls appear here.
        </div>
      </div>
    </div>
  );
};

export default AgentPanel;
