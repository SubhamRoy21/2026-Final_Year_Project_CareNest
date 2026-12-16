
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="logo">
        <span className="logo-icon">✦</span>
        Care<span>Nest</span>
      </Link>

      <nav>
        <Link to="/">Home</Link>
        <a href="/#features">Features</a>
        <a href="/#how">How It Works</a>
      </nav>

      <div className="navbar-actions">
        <Link to="/signup" className="signup-btn">
          Sign Up
        </Link>

        <Link to="/hr-login" className="login-btn">
          HR Login →
        </Link>

        <Link to="/admin-login" className="login-btn">
          System Admin →
        </Link>
      </div>
    </header>
  );
}

export default Navbar;
