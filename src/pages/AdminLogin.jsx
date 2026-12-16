import '../AdminLogin.css';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();

    // Temporary predefined System Admin credentials
    const adminEmail = 'admin@carenest.com';
    const adminPassword = 'Admin@123';

    if (email === adminEmail && password === adminPassword) {
      localStorage.setItem(
        'carenestCurrentAdmin',
        JSON.stringify({
          name: 'System Administrator',
          email: adminEmail,
          role: 'Admin'
        })
      );

      navigate('/admin-dashboard');
    } else {
      alert('Invalid Admin email or password.');
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <h2>System Administrator</h2>
        <p>Log in to manage the CareNest platform.</p>

        <form onSubmit={handleLogin}>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter admin email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Admin Login</button>
        </form>
      </div>
    </div>
  );
}

export default AdminLogin;
