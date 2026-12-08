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
      <div className="card">
        <h1 className="page-title" style={{ marginBottom: '0.75rem' }}>
          Agent Operations Panel
        </h1>
        <p style={{ color: '#475569', marginBottom: '1rem' }}>
          Manage parcel status transitions (booked → in-transit → out-for-delivery → delivered)
          and toggle hub operational status.
        </p>
        <div
          style={{
            padding: '1rem',
            background: '#f8fafc',
            border: '1px dashed #cbd5e1',
            borderRadius: '8px',
            color: '#64748b',
          }}
        >
          Placeholder: Parcel status update & hub management controls appear here.
        </div>
      </div>
    </div>
  );
};

export default AgentPanel;
