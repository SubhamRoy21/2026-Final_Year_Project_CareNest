
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer>
      <div className="footer-content">
        <div>
          <Link to="/" className="logo footer-logo">
            <span className="logo-icon">✦</span>
            Care<span>Nest</span>
          </Link>

          <p>
            A digital HR management platform
            designed for better caregiver operations.
          </p>
        </div>

        <div>
          <h4>Modules</h4>
          <p>Caregiver Management</p>
          <p>Recruitment</p>
          <p>Scheduling</p>
          <p>Performance</p>
        </div>

        <div>
          <h4>System</h4>
          <Link to="/dashboard">Dashboard</Link>
          <p>Matching</p>
          <p>Attendance</p>
          <p>Reports</p>
        </div>
      </div>

      <div className="copyright">
        © 2026 CareNest HR · Final Year Project
      </div>
    </footer>
  );
}

export default Footer;
