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

  return (
    <nav className="navbar">
      <Link to={token ? '/my-parcels' : '/'} className="navbar-brand">
        <span className="brand-badge">SP</span>
        <span>SwiftParcel</span>
      </Link>

      <div className="navbar-links">
        {!token && (
          <Link to="/" className={isActive('/')}>
            Sign In
          </Link>
        )}
        {token && (
          <>
            <Link to="/book" className={isActive('/book')}>
              Book Parcel
            </Link>
            <Link to="/my-parcels" className={isActive('/my-parcels')}>
              My Parcels
            </Link>
            {role === 'agent' && (
              <Link to="/agent" className={isActive('/agent')}>
                Agent Panel
              </Link>
            )}
          </>
        )}
      </div>

      {token && (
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
      )}
    </nav>
  );
};

export default NavBar;
