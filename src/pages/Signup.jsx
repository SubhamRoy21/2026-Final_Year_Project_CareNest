
import { Link } from 'react-router-dom';

function Signup() {
  return (
    <div className="signup-page">

      <div className="signup-container">

        <div className="signup-heading">
          <p className="small-heading">JOIN CARENEST</p>

          <h1>How would you like to use CareNest?</h1>

          <p>
            Choose your account type to get started with
            our caregiver management platform.
          </p>
        </div>

        <div className="signup-options">

          {/* Client Option */}
          <div className="signup-card client-signup">

            <div className="signup-icon">🏠</div>

            <span className="signup-tag">FOR FAMILIES</span>

            <h2>I'm looking for care</h2>

            <p>
              Find suitable caregivers for yourself or
              your loved ones. Submit care requests and
              manage your caregiving requirements.
            </p>

            <ul>
              <li>Post care requirements</li>
              <li>Explore recommended caregivers</li>
              <li>Track your care requests</li>
              <li>Manage assigned caregivers</li>
            </ul>

            <Link to="/client-login" className="signup-card-btn">
              Continue as Client →
            </Link>

          </div>

          {/* Caregiver Option */}
          <div className="signup-card caregiver-signup">

            <div className="signup-icon">🤝</div>

            <span className="signup-tag">FOR CAREGIVERS</span>

            <h2>I'm a Caregiver</h2>

            <p>
              Access your personal CareNest account to
              view your registered professional information
              and caregiver profile.
            </p>

            <ul>
              <li>View your personal profile</li>
              <li>View qualifications and certifications</li>
              <li>Check your professional experience</li>
              <li>Download your caregiver profile as PDF</li>
            </ul>

            <Link to="/caregiver-login" className="signup-card-btn">
              Caregiver Login →
            </Link>

          </div>

        </div>

        <div className="signup-bottom">
          Already have an account? <Link to="/client-login">Client Login</Link>
        </div>

      </div>

    </div>
  );
}

export default Signup;
