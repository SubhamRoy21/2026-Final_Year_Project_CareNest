
import { useNavigate, Link } from 'react-router-dom';
import '../ClientLogin.css';

function ClientLogin() {
  const navigate = useNavigate();

  function handleLogin(event) {
    event.preventDefault();

    // Temporary authentication bypass
    navigate('/client-home');
  }

  return (
    <div className="client-login-page">

      <div className="client-login-card">

        <Link to="/" className="logo">
          <span className="logo-icon">✦</span>
          Care<span>Nest</span>
        </Link>

        <h1>Welcome Back</h1>

        <p className="login-subtitle">
          Login to access your client account.
        </p>

        <form onSubmit={handleLogin}>

          <div className="login-field">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email address"
              required
            />
          </div>

          <div className="login-field">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit" className="client-login-btn">
            Login →
          </button>

        </form>

        <p className="login-bottom">
          New to CareNest?
          <Link to="/signup"> Create an account</Link>
        </p>

        <Link to="/signup" className="login-back">
          ← Back to account selection
        </Link>

      </div>

    </div>
  );
}

export default ClientLogin;
