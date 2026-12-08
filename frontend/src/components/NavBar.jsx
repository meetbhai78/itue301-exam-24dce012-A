import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const NavBar = () => {
  const { token, customer, role, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => (location.pathname === path ? 'nav-link active' : 'nav-link');
  const initial = customer?.name ? customer.name.charAt(0).toUpperCase() : 'U';

  const brandTarget = !token ? '/' : role === 'agent' ? '/agent' : '/my-parcels';

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to={brandTarget} className="navbar-brand">
          <span className="brand-badge">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
              <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
              <line x1="12" y1="22.08" x2="12" y2="12" />
            </svg>
          </span>
          <span>SwiftParcel</span>
        </Link>

        <div className="navbar-links">
          {!token && (
            <Link to="/" className={isActive('/')}>
              Sign In
            </Link>
          )}
          {token && role !== 'agent' && (
            <>
              <Link to="/book" className={isActive('/book')}>
                Book Parcel
              </Link>
              <Link to="/my-parcels" className={isActive('/my-parcels')}>
                My Parcels
              </Link>
            </>
          )}
          {token && role === 'agent' && (
            <Link to="/agent" className={isActive('/agent')}>
              Agent Panel
            </Link>
          )}
        </div>

        {token ? (
          <div className="navbar-user">
            <div className="user-chip">
              <span className="user-avatar">{initial}</span>
              <span>{customer?.name}</span>
              <span className="role-tag">{role}</span>
            </div>
            <button type="button" className="btn btn-secondary btn-sm" onClick={handleLogout}>
              Logout
            </button>
          </div>
        ) : (
          <div style={{ fontSize: '0.84rem', color: '#94a3b8', fontWeight: 600 }}>
            Express Logistics Portal
          </div>
        )}
      </div>
    </nav>
  );
};

export default NavBar;
