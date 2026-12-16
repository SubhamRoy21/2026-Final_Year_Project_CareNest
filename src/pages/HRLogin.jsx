import '../HRLogin.css';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function HRLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  function handleLogin(e) {
    e.preventDefault();

    const personnel = JSON.parse(
      localStorage.getItem('carenestHRPersonnel') || '[]'
    );

    const hr = personnel.find(
      person =>
        person.email?.toLowerCase() === email.trim().toLowerCase() &&
        person.password === password
    );

    if (!hr) {
      setMessage('Invalid email address or password.');
      return;
    }

    if (hr.status !== 'Active') {
      setMessage('Your account is inactive. Please contact the System Administrator.');
      return;
    }

    const currentHR = {
      id: hr.id,
      name: hr.name,
      email: hr.email,
      role: 'HR'
    };

    localStorage.setItem(
      'carenestCurrentHR',
      JSON.stringify(currentHR)
    );

    navigate('/dashboard');
  }

  return (
    <div className="hr-login-page">
      <div className="hr-login-card">
        <Link to="/" className="hr-login-brand">
          ✦ Care<span>Nest</span>
        </Link>

        <p className="hr-login-label">HR PERSONNEL PORTAL</p>
        <h1>Welcome Back</h1>
        <p className="hr-login-description">
          Log in to manage client requests and caregiver coordination.
        </p>

        {message && (
          <div className="hr-login-message">
            {message}
          </div>
        )}

        <form onSubmit={handleLogin}>
          <label>Email Address</label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="Enter your registered email"
            required
          />

          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
          />

          <button type="submit">Login to HR Dashboard</button>
        </form>

        <p className="hr-login-footer">
          Are you the System Administrator?{' '}
          <Link to="/admin-login">Admin Login</Link>
        </p>
      </div>
    </div>
  );
}

export default HRLogin;
