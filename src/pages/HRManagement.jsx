import '../HRManagement.css';
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function HRManagement() {
  const navigate = useNavigate();

  const admin = JSON.parse(
    localStorage.getItem('carenestCurrentAdmin') || 'null'
  );

  const [personnel, setPersonnel] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');

  const emptyForm = {
    name: '',
    email: '',
    password: '',
    phone: '',
    status: 'Active'
  };

  const [formData, setFormData] = useState(emptyForm);

  useEffect(() => {
    if (!admin) {
      navigate('/admin-login', { replace: true });
      return;
    }

    loadPersonnel();
  }, []);

  function loadPersonnel() {
    const saved = JSON.parse(
      localStorage.getItem('carenestHRPersonnel') || '[]'
    );
    setPersonnel(saved);
  }

  function savePersonnel(updated) {
    localStorage.setItem(
      'carenestHRPersonnel',
      JSON.stringify(updated)
    );
    setPersonnel(updated);
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData(previous => ({
      ...previous,
      [name]: value
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    const email = formData.email.trim().toLowerCase();

    const duplicate = personnel.some(
      person =>
        person.email?.toLowerCase() === email &&
        person.id !== editingId
    );

    if (duplicate) {
      setMessage('An HR account with this email already exists.');
      return;
    }

    const existing = personnel.find(
      person => person.id === editingId
    );

    if (!editingId && !formData.password.trim()) {
      setMessage('Please provide an initial password.');
      return;
    }

    const record = {
      id: editingId || Date.now(),
      name: formData.name.trim(),
      email,
      phone: formData.phone.trim(),
      status: formData.status,
      password: formData.password || existing?.password || ''
    };

    const updated = editingId
      ? personnel.map(person =>
          person.id === editingId ? record : person
        )
      : [...personnel, record];

    savePersonnel(updated);

    setMessage(
      editingId
        ? 'HR account updated successfully.'
        : 'HR account created successfully.'
    );

    setFormData(emptyForm);
    setEditingId(null);
    setShowForm(false);
  }

  function handleEdit(person) {
    setEditingId(person.id);

    setFormData({
      name: person.name || '',
      email: person.email || '',
      password: '',
      phone: person.phone || '',
      status: person.status || 'Active'
    });

    setShowForm(true);
    setMessage('');
  }

  function handleDelete(id) {
    if (!window.confirm('Delete this HR account?')) return;

    savePersonnel(
      personnel.filter(person => person.id !== id)
    );

    setMessage('HR account deleted successfully.');
  }

  function handleCancel() {
    setFormData(emptyForm);
    setEditingId(null);
    setShowForm(false);
    setMessage('');
  }

  if (!admin) return null;

  return (
    <div className="hr-management-page">
      <header className="hr-management-header">
        <Link to="/admin-dashboard" className="management-brand">
          ✦ Care<span>Nest</span>
        </Link>

        <Link to="/admin-dashboard">
          ← Back to Admin Dashboard
        </Link>
      </header>

      <main className="hr-management-main">
        <section>
          <p className="small-heading">SYSTEM ADMINISTRATION</p>
          <h1>HR Personnel Management</h1>
          <p>
            Create and manage HR personnel accounts responsible
            for client-caregiver coordination.
          </p>
        </section>

        <section className="hr-management-summary">
          <div>
            <span>Total HR Personnel</span>
            <h2>{personnel.length}</h2>
          </div>

          <div>
            <span>Active Accounts</span>
            <h2>
              {personnel.filter(p => p.status === 'Active').length}
            </h2>
          </div>

          <div>
            <span>Inactive Accounts</span>
            <h2>
              {personnel.filter(p => p.status === 'Inactive').length}
            </h2>
          </div>
        </section>

        {message && (
          <div className="hr-management-message">
            {message}
            <button onClick={() => setMessage('')}>×</button>
          </div>
        )}

        <section className="hr-management-directory">
          <div className="hr-management-heading">
            <h2>HR Personnel Directory</h2>

            <button
              onClick={() => {
                setEditingId(null);
                setFormData(emptyForm);
                setMessage('');
                setShowForm(!showForm);
              }}
            >
              + Add HR Personnel
            </button>
          </div>

          {showForm && (
            <form onSubmit={handleSubmit} className="hr-personnel-form">
              <h3>
                {editingId ? 'Update HR Account' : 'Create HR Account'}
              </h3>

              <label>Full Name *</label>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <label>Email Address *</label>
              <input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <label>Phone Number</label>
              <input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />

              <label>
                {editingId
                  ? 'New Password (leave blank to keep current)'
                  : 'Initial Password *'}
              </label>
              <input
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                required={!editingId}
                minLength="6"
                placeholder={
                  editingId ? 'Leave blank to keep current password' : ''
                }
              />

              <label>Account Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option>Active</option>
                <option>Inactive</option>
              </select>

              <div className="hr-personnel-form-actions">
                <button type="button" onClick={handleCancel}>
                  Cancel
                </button>
                <button type="submit">
                  {editingId ? 'Save Changes' : 'Create Account'}
                </button>
              </div>
            </form>
          )}

          {personnel.length > 0 ? (
            <div className="hr-personnel-table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {personnel.map(person => (
                    <tr key={person.id}>
                      <td>{person.name}</td>
                      <td>{person.email}</td>
                      <td>{person.phone || '—'}</td>
                      <td>{person.status}</td>
                      <td>
                        <button onClick={() => handleEdit(person)}>
                          Edit
                        </button>
                        <button onClick={() => handleDelete(person.id)}>
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p>No HR personnel accounts have been created yet.</p>
          )}
        </section>
      </main>
    </div>
  );
}

export default HRManagement;
