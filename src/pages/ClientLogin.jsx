
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function ClientLogin() {
  const [isRegister, setIsRegister] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const navigate = useNavigate();

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const clients = JSON.parse(
      localStorage.getItem('carenestClients') || '[]'
    );

    const email = formData.email.trim().toLowerCase();

    // REGISTRATION
    if (isRegister) {

      if (formData.password !== formData.confirmPassword) {
        alert('Passwords do not match!');
        return;
      }

      const existingClient = clients.find(
        client => client.email === email
      );

      if (existingClient) {
        alert('An account with this email already exists!');
        return;
      }

      const newClient = {
  id: Date.now(),
  name: formData.name.trim(),
  phone: formData.phone.trim(),
  email: email,
  password: formData.password,
  status: 'Active'
};

      clients.push(newClient);

      localStorage.setItem(
        'carenestClients',
        JSON.stringify(clients)
      );

      alert('Account created successfully! Please login.');

      setIsRegister(false);

      setFormData({
        name: '',
        phone: '',
        email: email,
        password: '',
        confirmPassword: ''
      });

      return;
    }

    // LOGIN
    const matchedClient = clients.find(
      client =>
        client.email === email &&
        client.password === formData.password
    );

    if (!matchedClient) {
      alert('Invalid email or password!');
      return;
    }
    if (
  matchedClient.status &&
  matchedClient.status.toLowerCase() !== 'active'
) {
  alert('Your account is inactive. Please contact CareNest administration.');
  return;
}

    localStorage.setItem(
      'carenestCurrentClient',
      JSON.stringify({
        name: matchedClient.name,
        email: matchedClient.email,
        phone: matchedClient.phone
      })
    );

    alert('Login successful! Welcome to CareNest.');

    navigate('/client-home');
  }

  return (
    <div className="client-auth-page">

      <div className="auth-container">

        <div className="auth-info">
          <p className="small-heading">CARENEST CLIENT PORTAL</p>

          <h1>
            Quality care begins with the right connection.
          </h1>

          <p>
            Connect with suitable caregivers, submit your care
            requirements and manage your caregiving journey
            through one simple platform.
          </p>

          <div className="auth-benefits">
            <div>✓ Find suitable caregivers</div>
            <div>✓ Submit and track care requests</div>
            <div>✓ Manage your care arrangements</div>
          </div>

          <div className="auth-decoration">
            <span>✦</span>
            <div>
              <b>CareNest</b>
              <small>Care made simpler. People made priority.</small>
            </div>
          </div>
        </div>

        <div className="auth-form-section">

          <div className="auth-form-header">
            <span className="auth-icon">👤</span>

            <h2>
              {isRegister ? 'Create your account' : 'Welcome back'}
            </h2>

            <p>
              {isRegister
                ? 'Register to get started with CareNest.'
                : 'Sign in to access your client account.'}
            </p>
          </div>

          <form onSubmit={handleSubmit}>

            {isRegister && (
              <>
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />

                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </>
            )}

            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
            />

            {isRegister && (
              <>
                <label>Confirm Password</label>
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />
              </>
            )}

            <button type="submit" className="auth-submit">
              {isRegister ? 'Create Account →' : 'Login to CareNest →'}
            </button>

          </form>

          <div className="auth-switch">
            {isRegister
              ? 'Already have an account?'
              : "Don't have an account?"}

            <button
              type="button"
              onClick={() => setIsRegister(!isRegister)}
            >
              {isRegister ? 'Login' : 'Create Account'}
            </button>
          </div>

          <div className="auth-back">
            <Link to="/signup">← Back to account selection</Link>
          </div>

        </div>

      </div>

    </div>
  );
}

export default ClientLogin;
