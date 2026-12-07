
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function CaregiverLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  function handleLogin(e) {
    e.preventDefault();
    setError('');

    const caregivers = JSON.parse(
      localStorage.getItem('carenestCaregivers') || '[]'
    );

    const normalizedEmail = email.trim().toLowerCase();

    const caregiver = caregivers.find(
      item =>
        item.email?.toLowerCase() === normalizedEmail &&
        item.password === password
    );

    if (!caregiver) {
      setError(
        'Invalid email or password. Please check your login details or contact HR.'
      );
      return;
    }

    // Store the logged-in caregiver profile without the password
    const { password: savedPassword, ...caregiverProfile } = caregiver;

    localStorage.setItem(
      'carenestCurrentCaregiver',
      JSON.stringify(caregiverProfile)
    );

    navigate('/caregiver-dashboard');
  }

  return (
    <div className="caregiver-login-page">

      <div className="caregiver-login-card">

        <Link to="/" className="caregiver-login-brand">
          <span>✦</span> Care<span>Nest</span>
        </Link>

        <div className="caregiver-login-icon">🤝</div>

        <div className="caregiver-login-heading">
          <p className="small-heading">CAREGIVER PORTAL</p>
          <h1>Welcome Back</h1>
          <p>
            Sign in to access your personal caregiver profile
            and professional information.
          </p>
        </div>

        <form onSubmit={handleLogin}>

          <div className="caregiver-login-field">
            <label htmlFor="caregiver-email">Registered Email Address</label>
            <input
              id="caregiver-email"
              type="email"
              placeholder="Enter your registered email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="caregiver-login-field">
            <label htmlFor="caregiver-password">Password</label>

            <div className="caregiver-password-wrapper">
              <input
                id="caregiver-password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          {error && (
            <div className="caregiver-login-error">
              {error}
            </div>
          )}

          <button type="submit" className="caregiver-login-btn">
            Login to Caregiver Portal →
          </button>

        </form>

        <div className="caregiver-login-help">
          <span>🔒</span>
          <p>
            Caregiver accounts are created and managed by
            CareNest HR. Contact your HR administrator if
            you need login assistance.
          </p>
        </div>

        <div className="caregiver-login-bottom">
          Not a caregiver? <Link to="/signup">Back to account selection</Link>
        </div>

      </div>

    </div>
  );
}

export default CaregiverLogin;
