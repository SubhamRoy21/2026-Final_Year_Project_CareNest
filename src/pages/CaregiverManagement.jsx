
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function CaregiverManagement() {
  const navigate = useNavigate();

  const admin = JSON.parse(
    localStorage.getItem('carenestCurrentAdmin') || 'null'
  );

  const [caregivers, setCaregivers] = useState([]);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');

  const emptyForm = {
    name: '',
    email: '',
    password: '',
    phone: '',
    gender: '',
    dateOfBirth: '',
    address: '',
    experience: '',
    specialization: '',
    skills: '',
    languages: '',
    qualifications: '',
    certifications: '',
    availability: 'Full-time',
    status: 'Active'
  };

  const [formData, setFormData] = useState(emptyForm);
    useEffect(() => {
    if (!admin) {
      navigate('/admin-login', { replace: true });
    }
  }, [admin, navigate]);

  useEffect(() => {
    loadCaregivers();
  }, []);

  function loadCaregivers() {
    const saved = JSON.parse(
      localStorage.getItem('carenestCaregivers') || '[]'
    );
    setCaregivers(saved);
  }

  function saveCaregivers(updatedCaregivers) {
    localStorage.setItem(
      'carenestCaregivers',
      JSON.stringify(updatedCaregivers)
    );
    setCaregivers(updatedCaregivers);
  }

  function handleInputChange(e) {
    const { name, value } = e.target;
    setFormData(previous => ({
      ...previous,
      [name]: value
    }));
  }

  function convertQualifications(value) {
    return value
      .split('\n')
      .map(item => item.trim())
      .filter(Boolean)
      .map(item => {
        const [title, institution = '', year = ''] =
          item.split('|').map(part => part.trim());

        return { title, institution, year };
      });
  }

  function convertCertifications(value) {
    return value
      .split('\n')
      .map(item => item.trim())
      .filter(Boolean)
      .map(item => {
        const [title, issuer = '', issueDate = '', expiryDate = ''] =
          item.split('|').map(part => part.trim());

        return { title, issuer, issueDate, expiryDate };
      });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const normalizedEmail = formData.email.trim().toLowerCase();

    const emailExists = caregivers.some(
      caregiver =>
        caregiver.email?.toLowerCase() === normalizedEmail &&
        caregiver.id !== editingId
    );

    if (emailExists) {
      setMessage('A caregiver with this email address already exists.');
      return;
    }

    const existingCaregiver = caregivers.find(
      caregiver => caregiver.id === editingId
    );

    const caregiverRecord = {
      id: editingId || Date.now(),
      name: formData.name.trim(),
      email: normalizedEmail,
      phone: formData.phone.trim(),
      gender: formData.gender,
      dateOfBirth: formData.dateOfBirth,
      address: formData.address.trim(),
      experience: formData.experience.trim(),
      specialization: formData.specialization.trim(),
      skills: formData.skills
        .split(',')
        .map(item => item.trim())
        .filter(Boolean),
      languages: formData.languages
        .split(',')
        .map(item => item.trim())
        .filter(Boolean),
      qualifications: convertQualifications(formData.qualifications),
      certifications: convertCertifications(formData.certifications),
      availability: formData.availability,
      status: formData.status,
      password: formData.password || existingCaregiver?.password || ''
    };

    const updatedCaregivers = editingId
      ? caregivers.map(caregiver =>
          caregiver.id === editingId ? caregiverRecord : caregiver
        )
      : [...caregivers, caregiverRecord];

    saveCaregivers(updatedCaregivers);

    setMessage(
      editingId
        ? 'Caregiver information updated successfully.'
        : 'Caregiver added successfully. Login credentials are ready.'
    );

    setFormData(emptyForm);
    setEditingId(null);
    setShowForm(false);
  }

  function handleEdit(caregiver) {
    setEditingId(caregiver.id);

    setFormData({
      name: caregiver.name || '',
      email: caregiver.email || '',
      password: '',
      phone: caregiver.phone || '',
      gender: caregiver.gender || '',
      dateOfBirth: caregiver.dateOfBirth || '',
      address: caregiver.address || '',
      experience: caregiver.experience || '',
      specialization: caregiver.specialization || '',
      skills: (caregiver.skills || []).join(', '),
      languages: (caregiver.languages || []).join(', '),
      qualifications: (caregiver.qualifications || [])
        .map(item =>
          [item.title, item.institution, item.year].join('|')
        ).join('\n'),
      certifications: (caregiver.certifications || [])
        .map(item =>
          [item.title, item.issuer, item.issueDate, item.expiryDate].join('|')
        ).join('\n'),
      availability: caregiver.availability || 'Full-time',
      status: caregiver.status || 'Active'
    });

    setMessage('');
    setShowForm(true);
  }

  function handleDelete(id) {
    const confirmed = window.confirm(
      'Are you sure you want to remove this caregiver record?'
    );

    if (!confirmed) return;

    const updatedCaregivers = caregivers.filter(
      caregiver => caregiver.id !== id
    );

    saveCaregivers(updatedCaregivers);

    const currentCaregiver = JSON.parse(
      localStorage.getItem('carenestCurrentCaregiver') || 'null'
    );

    if (currentCaregiver?.id === id) {
      localStorage.removeItem('carenestCurrentCaregiver');
    }

    setMessage('Caregiver record removed successfully.');
  }

  function handleCancel() {
    setFormData(emptyForm);
    setEditingId(null);
    setShowForm(false);
    setMessage('');
  }

  const filteredCaregivers = caregivers.filter(caregiver => {
    const query = search.toLowerCase();

    return (
      caregiver.name?.toLowerCase().includes(query) ||
      caregiver.email?.toLowerCase().includes(query) ||
      caregiver.specialization?.toLowerCase().includes(query)
    );
  });

  return (
    <div className="caregiver-management-page">

      <header className="caregiver-management-header">
  <Link to="/admin-dashboard" className="management-brand">
    <span>✦</span> Care<span>Nest</span>
  </Link>

  <div className="management-header-right">
    <span>System Administrator Panel</span>
    <Link to="/admin-dashboard">← Back to Dashboard</Link>
  </div>
</header>

      <main className="caregiver-management-main">

        <section className="management-welcome">
          <div>
            <p className="small-heading">SYSTEM ADMINISTRATION</p>
            <h1>Caregiver Management</h1>
            <p>
              Add, update and manage caregiver profiles, professional
information and login credentials across the platform.
            </p>
          </div>

          <div className="management-welcome-icon">👥</div>
        </section>

        <section className="management-summary">
          <div className="management-summary-card">
            <span>👥</span>
            <div>
              <p>Total Caregivers</p>
              <h2>{caregivers.length}</h2>
            </div>
          </div>

          <div className="management-summary-card">
            <span>✓</span>
            <div>
              <p>Active Caregivers</p>
              <h2>
                {caregivers.filter(item => item.status === 'Active').length}
              </h2>
            </div>
          </div>

          <div className="management-summary-card">
            <span>⏸</span>
            <div>
              <p>Inactive Caregivers</p>
              <h2>
                {caregivers.filter(item => item.status === 'Inactive').length}
              </h2>
            </div>
          </div>
        </section>

        {message && (
          <div className="management-message">
            {message}
            <button onClick={() => setMessage('')}>×</button>
          </div>
        )}

        <section className="management-directory">

          <div className="management-directory-heading">
            <div>
              <p className="small-heading">CAREGIVER DATABASE</p>
              <h2>Caregiver Directory</h2>
            </div>

            <button
              className="add-caregiver-btn"
              onClick={() => {
                setEditingId(null);
                setFormData(emptyForm);
                setMessage('');
                setShowForm(!showForm);
              }}
            >
              + Add Caregiver
            </button>
          </div>

          {showForm && (
            <form className="caregiver-admin-form" onSubmit={handleSubmit}>

              <div className="admin-form-heading">
                <h2>
                  {editingId ? 'Update Caregiver' : 'Add New Caregiver'}
                </h2>
                <button type="button" onClick={handleCancel}>×</button>
              </div>

              <p className="admin-form-note">
                Fields marked with * are required.
              </p>

              <h3>Personal Information</h3>

              <div className="admin-form-grid">
                <div className="admin-form-field">
                  <label>Full Name *</label>
                  <input name="name" value={formData.name} onChange={handleInputChange} required />
                </div>

                <div className="admin-form-field">
                  <label>Email Address *</label>
                  <input name="email" type="email" value={formData.email} onChange={handleInputChange} required />
                </div>

                <div className="admin-form-field">
                  <label>Phone Number *</label>
                  <input name="phone" value={formData.phone} onChange={handleInputChange} required />
                </div>

                <div className="admin-form-field">
                  <label>Gender</label>
                  <select name="gender" value={formData.gender} onChange={handleInputChange}>
                    <option value="">Select Gender</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="admin-form-field">
                  <label>Date of Birth</label>
                  <input name="dateOfBirth" type="date" value={formData.dateOfBirth} onChange={handleInputChange} />
                </div>

                <div className="admin-form-field">
                  <label>Address</label>
                  <input name="address" value={formData.address} onChange={handleInputChange} />
                </div>
              </div>

              <h3>Login Credentials</h3>

              <div className="admin-form-grid">
                <div className="admin-form-field">
                  <label>
                    {editingId ? 'New Password (leave blank to keep current)' : 'Initial Password *'}
                  </label>
                  <input
                    name="password"
                    type="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    required={!editingId}
                    minLength="6"
                    placeholder={editingId ? 'Leave blank to keep current password' : 'Create login password'}
                  />
                </div>
              </div>

              <h3>Professional Information</h3>

              <div className="admin-form-grid">
                <div className="admin-form-field">
                  <label>Experience</label>
                  <input name="experience" value={formData.experience} onChange={handleInputChange} placeholder="e.g. 5 Years" />
                </div>

                <div className="admin-form-field">
                  <label>Specialisation</label>
                  <input name="specialization" value={formData.specialization} onChange={handleInputChange} placeholder="e.g. Elderly Care" />
                </div>

                <div className="admin-form-field">
                  <label>Availability</label>
                  <select name="availability" value={formData.availability} onChange={handleInputChange}>
                    <option>Full-time</option>
                    <option>Part-time</option>
                    <option>Day Shift</option>
                    <option>Night Shift</option>
                    <option>Flexible</option>
                  </select>
                </div>

                <div className="admin-form-field">
                  <label>Employment Status</label>
                  <select name="status" value={formData.status} onChange={handleInputChange}>
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                </div>

                <div className="admin-form-field admin-form-full">
                  <label>Skills (separate using commas)</label>
                  <textarea name="skills" value={formData.skills} onChange={handleInputChange} placeholder="Patient Monitoring, First Aid, Mobility Assistance" rows="3" />
                </div>

                <div className="admin-form-field admin-form-full">
                  <label>Languages (separate using commas)</label>
                  <input name="languages" value={formData.languages} onChange={handleInputChange} placeholder="Bengali, Hindi, English" />
                </div>
              </div>

              <h3>Qualifications</h3>

              <div className="admin-form-field admin-form-full">
                <label>One qualification per line</label>
                <textarea
                  name="qualifications"
                  value={formData.qualifications}
                  onChange={handleInputChange}
                  rows="4"
                  placeholder={'Format: Qualification | Institution | Year\nExample: GNM | ABC Nursing Institute | 2018'}
                />
              </div>

              <h3>Certifications</h3>

              <div className="admin-form-field admin-form-full">
                <label>One certification per line</label>
                <textarea
                  name="certifications"
                  value={formData.certifications}
                  onChange={handleInputChange}
                  rows="4"
                  placeholder={'Format: Certificate | Issuer | Issue Date | Expiry Date\nExample: First Aid | ABC Centre | 2024-01-15 | 2027-01-15'}
                />
              </div>

              <div className="admin-form-actions">
                <button type="button" className="admin-cancel-btn" onClick={handleCancel}>
                  Cancel
                </button>
                <button type="submit" className="admin-save-btn">
                  {editingId ? 'Save Changes' : 'Create Caregiver'}
                </button>
              </div>

            </form>
          )}

          <div className="management-search">
            <input
              type="search"
              placeholder="Search by name, email or specialisation..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          {filteredCaregivers.length > 0 ? (
            <div className="caregiver-table-wrapper">
              <table className="caregiver-admin-table">
                <thead>
                  <tr>
                    <th>Caregiver</th>
                    <th>Contact</th>
                    <th>Specialisation</th>
                    <th>Experience</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredCaregivers.map(caregiver => (
                    <tr key={caregiver.id}>
                      <td>
                        <strong>{caregiver.name}</strong>
                        <small>{caregiver.email}</small>
                      </td>
                      <td>{caregiver.phone || '—'}</td>
                      <td>{caregiver.specialization || '—'}</td>
                      <td>{caregiver.experience || '—'}</td>
                      <td>
                        <span className={`caregiver-admin-status ${caregiver.status === 'Active' ? 'active' : 'inactive'}`}>
                          {caregiver.status || 'Active'}
                        </span>
                      </td>
                      <td>
                        <div className="caregiver-admin-actions">
                          <button onClick={() => handleEdit(caregiver)}>
                            Edit
                          </button>
                          <button className="delete" onClick={() => handleDelete(caregiver.id)}>
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="management-empty">
              <span>👥</span>
              <h3>No caregivers found</h3>
              <p>
                {search
                  ? 'Try another search term.'
                  : 'Add your first caregiver to begin building the database.'}
              </p>
            </div>
          )}

        </section>

      </main>
    </div>
  );
}

export default CaregiverManagement;
