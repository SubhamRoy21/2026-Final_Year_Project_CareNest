
import { Link } from 'react-router-dom';
import '../Signup.css';
function Signup() {
  return (
    <div className="signup-page">
      <div className="signup-container">

        <Link to="/" className="logo">
          <span className="logo-icon">✦</span>
          Care<span>Nest</span>
        </Link>

        <h1>Join CareNest</h1>

        <p>Choose how you want to use our platform.</p>

        <div className="signup-options">

          <div className="signup-option">
            
            <h2>Caregiver</h2>
            <p>Join our network and provide quality care to clients.</p>
            <button className="option-btn" disabled>
              Coming Soon
            </button>
          </div>

          <div className="signup-option">
            
            <h2>Client</h2>
            <p>Find suitable caregivers for your care requirements.</p>
            <Link to="/client-login" className="option-btn">
              Continue as Client →
            </Link>
          </div>

        </div>

        <Link to="/" className="back-link">
          ← Back to Home
        </Link>

      </div>
    </div>
  );
}

export default Signup;
