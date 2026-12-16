
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../ClientManagement.css';

function ClientManagement() {
  const navigate = useNavigate();

  const [clients, setClients] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClient, setSelectedClient] = useState(null);

  useEffect(() => {
    const admin = JSON.parse(
      localStorage.getItem('carenestCurrentAdmin') || 'null'
    );

    if (!admin) {
      navigate('/admin-login', { replace: true });
      return;
    }

    loadClients();
  }, [navigate]);

  function loadClients() {
    const storedClients = JSON.parse(
      localStorage.getItem('carenestClients') || '[]'
    );

    setClients(storedClients);
  }

  function updateClientStatus(email) {
    const updatedClients = clients.map(client =>
      client.email === email
        ? {
            ...client,
            status:
              client.status?.toLowerCase() === 'inactive'
                ? 'Active'
                : 'Inactive'
          }
        : client
    );

    localStorage.setItem(
      'carenestClients',
      JSON.stringify(updatedClients)
    );

    setClients(updatedClients);

    if (selectedClient?.email === email) {
      setSelectedClient(
        updatedClients.find(client => client.email === email)
      );
    }
  }

  function deleteClient(email) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this client account? Their existing care request history will remain stored.'
    );

    if (!confirmed) return;

    const updatedClients = clients.filter(
      client => client.email !== email
    );

    localStorage.setItem(
      'carenestClients',
      JSON.stringify(updatedClients)
    );

    setClients(updatedClients);

    const currentClient = JSON.parse(
      localStorage.getItem('carenestCurrentClient') || 'null'
    );

    if (currentClient?.email === email) {
      localStorage.removeItem('carenestCurrentClient');
    }

    if (selectedClient?.email === email) {
      setSelectedClient(null);
    }
  }

  const filteredClients = clients.filter(client => {
    const search = searchTerm.toLowerCase();

    return (
      client.name?.toLowerCase().includes(search) ||
      client.email?.toLowerCase().includes(search) ||
      client.phone?.toLowerCase().includes(search)
    );
  });

  const activeCount = clients.filter(
    client => client.status?.toLowerCase() !== 'inactive'
  ).length;

  const inactiveCount = clients.length - activeCount;

  if (
    !JSON.parse(
      localStorage.getItem('carenestCurrentAdmin') || 'null'
    )
  ) {
    return null;
  }

  return (
    <div className="client-management-page">

      <header className="client-management-header">
        <Link to="/admin-dashboard" className="management-brand">
          ✦ Care<span>Nest</span>
        </Link>

        <Link to="/admin-dashboard" className="management-back">
          ← Back to Admin Dashboard
        </Link>
      </header>

      <main className="client-management-main">

        <section className="client-management-intro">
          <p className="small-heading">SYSTEM ADMINISTRATION</p>
          <h1>Client Management</h1>
          <p>
            View and manage registered CareNest client accounts.
            Monitor account status and maintain client records.
          </p>
        </section>

        <section className="client-management-summary">

          <div className="client-summary-card">
            <span>Total Clients</span>
            <h2>{clients.length}</h2>
          </div>

          <div className="client-summary-card">
            <span>Active Clients</span>
            <h2>{activeCount}</h2>
          </div>

          <div className="client-summary-card">
            <span>Inactive Clients</span>
            <h2>{inactiveCount}</h2>
          </div>

        </section>

        <section className="client-management-directory">

          <div className="client-management-heading">
            <div>
              <h2>Registered Clients</h2>
              <p>Manage client accounts across the platform.</p>
            </div>
          </div>

          <div className="client-search">
            <input
              type="text"
              placeholder="Search by name, email or phone..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>

          {filteredClients.length === 0 ? (
            <div className="client-empty-state">
              <h3>No clients found</h3>
              <p>
                {clients.length === 0
                  ? 'No client accounts have been registered yet.'
                  : 'Try searching with a different name, email or phone number.'}
              </p>
            </div>
          ) : (
            <div className="client-table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Client Name</th>
                    <th>Email Address</th>
                    <th>Phone</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredClients.map((client, index) => {
                    const isActive =
                      client.status?.toLowerCase() !== 'inactive';

                    return (
                      <tr key={client.email || index}>
                        <td>{client.name}</td>
                        <td>{client.email}</td>
                        <td>{client.phone}</td>
                        <td>
                          <span
                            className={`client-status ${
                              isActive ? 'active' : 'inactive'
                            }`}
                          >
                            {isActive ? 'Active' : 'Inactive'}
                          </span>
                        </td>
                        <td>
                          <div className="client-actions">
                            <button
                              className="client-view-btn"
                              onClick={() => setSelectedClient(client)}
                            >
                              View
                            </button>

                            <button
                              className="client-toggle-btn"
                              onClick={() =>
                                updateClientStatus(client.email)
                              }
                            >
                              {isActive ? 'Deactivate' : 'Activate'}
                            </button>

                            <button
                              className="client-delete-btn"
                              onClick={() => deleteClient(client.email)}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

        </section>

        {selectedClient && (
          <div
            className="client-modal-overlay"
            onClick={() => setSelectedClient(null)}
          >
            <div
              className="client-modal"
              onClick={e => e.stopPropagation()}
            >
              <button
                className="client-modal-close"
                onClick={() => setSelectedClient(null)}
              >
                ×
              </button>

              <p className="small-heading">CLIENT INFORMATION</p>
              <h2>{selectedClient.name}</h2>

              <div className="client-detail-list">
                <div>
                  <span>Email Address</span>
                  <strong>{selectedClient.email}</strong>
                </div>

                <div>
                  <span>Phone Number</span>
                  <strong>{selectedClient.phone}</strong>
                </div>

                <div>
                  <span>Account Status</span>
                  <strong>
                    {selectedClient.status || 'Active'}
                  </strong>
                </div>
              </div>

              <button
                className="client-modal-action"
                onClick={() => setSelectedClient(null)}
              >
                Close
              </button>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}

export default ClientManagement;
