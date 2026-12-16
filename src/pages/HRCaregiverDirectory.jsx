
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function HRCaregiverDirectory() {
  const navigate = useNavigate();

  const [caregivers, setCaregivers] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedCaregiver, setSelectedCaregiver] = useState(null);

  useEffect(() => {
    const hr = localStorage.getItem('carenestCurrentHR');

    if (!hr) {
      navigate('/hr-login', { replace: true });
      return;
    }

    const savedCaregivers = JSON.parse(
      localStorage.getItem('carenestCaregivers') || '[]'
    );

    setCaregivers(savedCaregivers);
  }, [navigate]);

  const filteredCaregivers = caregivers.filter(caregiver => {
    const searchText = search.toLowerCase();

    return (
      caregiver.name?.toLowerCase().includes(searchText) ||
      caregiver.email?.toLowerCase().includes(searchText) ||
      caregiver.specialization?.toLowerCase().includes(searchText) ||
      caregiver.skills?.some(skill =>
        String(skill).toLowerCase().includes(searchText)
      )
    );
  });

  if (!localStorage.getItem('carenestCurrentHR')) {
    return null;
  }

  return (
    <div className="hr-directory-page">
      <header className="hr-directory-header">
        <Link to="/dashboard" className="hr-directory-brand">
          ✦ Care<span>Nest</span>
        </Link>

        <Link to="/dashboard">
          ← Back to HR Dashboard
        </Link>
      </header>

      <main className="hr-directory-main">
        <section className="hr-directory-intro">
          <p>HR PERSONNEL PORTAL</p>
          <h1>Caregiver Directory</h1>
          <span>
            View caregiver profiles, qualifications, skills and availability
            to support client-caregiver coordination.
          </span>
        </section>

        <section className="hr-directory-summary">
          <div>
            <span>Total Caregivers</span>
            <h2>{caregivers.length}</h2>
          </div>

          <div>
            <span>Active Caregivers</span>
            <h2>
              {caregivers.filter(c => c.status === 'Active').length}
            </h2>
          </div>

          <div>
            <span>Inactive Caregivers</span>
            <h2>
              {caregivers.filter(c => c.status !== 'Active').length}
            </h2>
          </div>
        </section>

        <section className="hr-directory-content">
          <div className="hr-directory-toolbar">
            <h2>Caregiver Profiles</h2>

            <input
              type="text"
              placeholder="Search by name, skill or specialization..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          {filteredCaregivers.length > 0 ? (
            <div className="hr-caregiver-grid">
              {filteredCaregivers.map(caregiver => (
                <article className="hr-caregiver-card" key={caregiver.id}>
                  <div className="hr-caregiver-card-top">
                    <div className="hr-caregiver-avatar">
                      {caregiver.name?.charAt(0).toUpperCase()}
                    </div>

                    <span className={
                      caregiver.status === 'Active'
                        ? 'status-active'
                        : 'status-inactive'
                    }>
                      {caregiver.status || 'Inactive'}
                    </span>
                  </div>

                  <h3>{caregiver.name}</h3>
                  <p>{caregiver.specialization || 'Not specified'}</p>

                  <div className="hr-caregiver-details">
                    <span>
                      <strong>Experience:</strong>{' '}
                      {caregiver.experience || 'Not specified'}
                    </span>

                    <span>
                      <strong>Availability:</strong>{' '}
                      {caregiver.availability || 'Not specified'}
                    </span>
                  </div>

                  <button
                    onClick={() => setSelectedCaregiver(caregiver)}
                  >
                    View Profile
                  </button>
                </article>
              ))}
            </div>
          ) : (
            <p className="hr-directory-empty">
              {search
                ? 'No caregivers match your search.'
                : 'No caregiver profiles are available yet.'}
            </p>
          )}
        </section>

        {selectedCaregiver && (
          <div className="hr-profile-overlay">
            <div className="hr-profile-modal">
              <button
                className="hr-profile-close"
                onClick={() => setSelectedCaregiver(null)}
              >
                ×
              </button>

              <h2>{selectedCaregiver.name}</h2>
              <p>{selectedCaregiver.specialization || 'Caregiver'}</p>

              <div className="hr-profile-section">
                <h3>Personal Information</h3>
                <p>Email: {selectedCaregiver.email}</p>
                <p>Phone: {selectedCaregiver.phone || 'Not provided'}</p>
                <p>Gender: {selectedCaregiver.gender || 'Not specified'}</p>
                <p>Address: {selectedCaregiver.address || 'Not provided'}</p>
                <p>Experience: {selectedCaregiver.experience || 'Not specified'}</p>
                <p>Availability: {selectedCaregiver.availability || 'Not specified'}</p>
                <p>Status: {selectedCaregiver.status || 'Inactive'}</p>
              </div>

              <div className="hr-profile-section">
                <h3>Skills</h3>
                <p>
                  {selectedCaregiver.skills?.join(', ') || 'Not provided'}
                </p>
              </div>

              <div className="hr-profile-section">
                <h3>Languages</h3>
                <p>
                  {selectedCaregiver.languages?.join(', ') || 'Not provided'}
                </p>
              </div>

              <div className="hr-profile-section">
                <h3>Qualifications</h3>
                {selectedCaregiver.qualifications?.length > 0 ? (
                  selectedCaregiver.qualifications.map((item, index) => (
                    <p key={index}>
                      {item.title} — {item.institution} ({item.year})
                    </p>
                  ))
                ) : (
                  <p>No qualifications recorded.</p>
                )}
              </div>

              <div className="hr-profile-section">
                <h3>Certifications</h3>
                {selectedCaregiver.certifications?.length > 0 ? (
                  selectedCaregiver.certifications.map((item, index) => (
                    <p key={index}>
                      {item.name} — {item.issuer}
                      {item.expiryDate
                        ? ` (Expires: ${item.expiryDate})`
                        : ''}
                    </p>
                  ))
                ) : (
                  <p>No certifications recorded.</p>
                )}
              </div>

              <p className="hr-readonly-note">
                This profile is view-only. Contact the System Administrator
                for caregiver account changes.
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default HRCaregiverDirectory;
