
import { useNavigate } from 'react-router-dom';

function AdminDashboard() {
  const navigate = useNavigate();

  const admin = JSON.parse(
    localStorage.getItem('carenestCurrentAdmin') || 'null'
  );

  const handleLogout = () => {
    localStorage.removeItem('carenestCurrentAdmin');
    navigate('/admin-login');
  };

  if (!admin) {
    navigate('/admin-login');
    return null;
  }

  return (
    <div className="admin-dashboard">
      <header className="admin-header">
        <div>
          <h2>CareNest</h2>
          <span>System Administration</span>
        </div>

        <div className="admin-user">
          <span>{admin.name}</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <main className="admin-main">
        <section className="admin-welcome">
          <h1>System Administrator Dashboard</h1>
          <p>
            Manage users, oversee platform activities and maintain
            the CareNest system.
          </p>
        </section>

        <section className="admin-stats">
          <div className="admin-stat-card">
            <h3>Total Caregivers</h3>
            <p>Manage caregiver accounts</p>
          </div>

          <div className="admin-stat-card">
            <h3>Total Clients</h3>
            <p>Manage registered clients</p>
          </div>

          <div className="admin-stat-card">
            <h3>HR Personnel</h3>
            <p>Manage HR accounts</p>
          </div>
        </section>

        <section className="admin-management">
          <h2>Platform Management</h2>

          <div className="admin-management-grid">
            <div className="admin-management-card">
              <h3>Caregiver Management</h3>
              <p>Add, update and manage caregiver profiles.</p>
              <button onClick={() => navigate('/caregiver-management')}>
                Manage Caregivers
              </button>
            </div>

            <div className="admin-management-card">
              <h3>Client Management</h3>
              <p>View and manage registered client accounts.</p>
              <button onClick={() => navigate('/client-management')}>
  Manage Clients →
</button>
            </div>

            <div className="admin-management-card">
              <h3>HR Personnel Management</h3>
              <p>Create and manage HR personnel accounts.</p>
              <button onClick={() => navigate('/hr-management')}>
  Manage HR Personnel
</button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default AdminDashboard;
