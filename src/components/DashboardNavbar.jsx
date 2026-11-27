
import { Link } from 'react-router-dom';

function DashboardNavbar() {
  return (
    <header className="navbar dashboard-navbar">
      <Link to="/" className="logo">
        <span className="logo-icon">✦</span>
        Care<span>Nest</span>
      </Link>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/dashboard" className="active">Dashboard</Link>
        <a href="#">Caregivers</a>
        <a href="#">Recruitment</a>
        <a href="#">Scheduling</a>
      </nav>

      <div className="admin">
        <div className="admin-avatar">A</div>
        <span>Admin</span>
      </div>
    </header>
  );
}

export default DashboardNavbar;
