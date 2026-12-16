
import { Link, useNavigate } from 'react-router-dom';

function DashboardNavbar() {
  const navigate = useNavigate();

  const hr = JSON.parse(
    localStorage.getItem('carenestCurrentHR') || 'null'
  );

  function handleLogout() {
    localStorage.removeItem('carenestCurrentHR');
    navigate('/hr-login', { replace: true });
  }

  return (
    <header className="navbar dashboard-navbar">
      <Link to="/" className="logo">
        <span className="logo-icon">✦</span>
        Care<span>Nest</span>
      </Link>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/dashboard" className="active">Dashboard</Link>
        <Link to="/hr-caregivers">Caregivers</Link>
        <a href="#">Recruitment</a>
        <a href="#">Scheduling</a>
      </nav>

      <div className="admin">
        <div className="admin-avatar">
          {hr?.name?.charAt(0).toUpperCase() || 'H'}
        </div>

        <span>{hr?.name || 'HR Personnel'}</span>

        <button onClick={handleLogout}>
          Logout
        </button>
      </div>
    </header>
  );
}

export default DashboardNavbar;
