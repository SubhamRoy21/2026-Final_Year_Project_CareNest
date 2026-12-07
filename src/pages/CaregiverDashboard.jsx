
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function CaregiverDashboard() {
  const navigate = useNavigate();
  const [caregiver, setCaregiver] = useState(null);
  const [assignedRequests, setAssignedRequests] = useState([]);

  useEffect(() => {
    const currentCaregiver = JSON.parse(
      localStorage.getItem('carenestCurrentCaregiver') || 'null'
    );

    if (!currentCaregiver) {
      navigate('/caregiver-login');
      return;
    }

    // Get the latest caregiver information from stored records.
    const allCaregivers = JSON.parse(
      localStorage.getItem('carenestCaregivers') || '[]'
    );

    const latestProfile = allCaregivers.find(
      item =>
        (currentCaregiver.id && item.id === currentCaregiver.id) ||
        item.email?.toLowerCase() === currentCaregiver.email?.toLowerCase()
    );

    const profile = latestProfile || currentCaregiver;

    // Never keep the password in the dashboard state.
    const { password, ...safeProfile } = profile;
    setCaregiver(safeProfile);

    // Find requests assigned to this caregiver.
    const allRequests = JSON.parse(
      localStorage.getItem('carenestRequests') || '[]'
    );

    const assigned = allRequests.filter(request => {
      const assignedName = request.assignedCaregiver?.trim().toLowerCase();

      return (
        request.status === 'Assigned' &&
        assignedName &&
        (
          assignedName === safeProfile.name?.trim().toLowerCase() ||
          assignedName === safeProfile.email?.trim().toLowerCase()
        )
      );
    });

    setAssignedRequests(assigned);
  }, [navigate]);

  function handleLogout() {
    localStorage.removeItem('carenestCurrentCaregiver');
    navigate('/caregiver-login');
  }

  function downloadProfile() {
    window.print();
  }

  if (!caregiver) {
    return null;
  }

  const qualifications = Array.isArray(caregiver.qualifications)
    ? caregiver.qualifications
    : [];

  const certifications = Array.isArray(caregiver.certifications)
    ? caregiver.certifications
    : [];

  const skills = Array.isArray(caregiver.skills)
    ? caregiver.skills
    : [];

  const languages = Array.isArray(caregiver.languages)
    ? caregiver.languages
    : [];

  return (
    <div className="caregiver-dashboard">

      {/* HEADER */}
      <header className="caregiver-dashboard-header">
        <div className="caregiver-dashboard-brand">
          <span>✦</span> Care<span>Nest</span>
          <small>Caregiver Portal</small>
        </div>

        <div className="caregiver-header-actions">
          <span className="caregiver-account-name">
            {caregiver.name || 'Caregiver'}
          </span>
          <button onClick={handleLogout}>Logout →</button>
        </div>
      </header>

      <main className="caregiver-dashboard-main">

        {/* WELCOME SECTION */}
        <section className="caregiver-welcome">
          <div>
            <p className="small-heading">CAREGIVER PORTAL</p>
            <h1>Welcome, {caregiver.name || 'Caregiver'}!</h1>
            <p>
              View your professional information, qualifications,
              certifications and assigned care details.
            </p>
          </div>

          <div className="caregiver-welcome-icon">🤝</div>
        </section>

        {/* SUMMARY CARDS */}
        <section className="caregiver-summary-grid">

          <div className="caregiver-summary-card">
            <span className="caregiver-summary-icon">👤</span>
            <div>
              <h3>Profile Status</h3>
              <p>{caregiver.status || 'Active'}</p>
            </div>
          </div>

          <div className="caregiver-summary-card">
            <span className="caregiver-summary-icon">💼</span>
            <div>
              <h3>Experience</h3>
              <p>{caregiver.experience || 'Not specified'}</p>
            </div>
          </div>

          <div className="caregiver-summary-card">
            <span className="caregiver-summary-icon">📋</span>
            <div>
              <h3>Qualifications</h3>
              <p>{qualifications.length} Records</p>
            </div>
          </div>

          <div className="caregiver-summary-card">
            <span className="caregiver-summary-icon">🏥</span>
            <div>
              <h3>Assigned Requests</h3>
              <p>{assignedRequests.length}</p>
            </div>
          </div>

        </section>

        {/* PERSONAL INFORMATION */}
        <section className="caregiver-profile-section">
          <div className="caregiver-section-heading">
            <div>
              <p className="small-heading">PERSONAL DETAILS</p>
              <h2>Personal Information</h2>
            </div>
            <span className="read-only-label">🔒 Read Only</span>
          </div>

          <div className="caregiver-details-grid">
            <div className="caregiver-detail">
              <span>Full Name</span>
              <strong>{caregiver.name || 'Not provided'}</strong>
            </div>

            <div className="caregiver-detail">
              <span>Email Address</span>
              <strong>{caregiver.email || 'Not provided'}</strong>
            </div>

            <div className="caregiver-detail">
              <span>Phone Number</span>
              <strong>{caregiver.phone || 'Not provided'}</strong>
            </div>

            <div className="caregiver-detail">
              <span>Gender</span>
              <strong>{caregiver.gender || 'Not provided'}</strong>
            </div>

            <div className="caregiver-detail">
              <span>Date of Birth</span>
              <strong>{caregiver.dateOfBirth || 'Not provided'}</strong>
            </div>

            <div className="caregiver-detail">
              <span>Address</span>
              <strong>{caregiver.address || 'Not provided'}</strong>
            </div>
          </div>
        </section>

        {/* PROFESSIONAL INFORMATION */}
        <section className="caregiver-profile-section">
          <div className="caregiver-section-heading">
            <div>
              <p className="small-heading">WORK INFORMATION</p>
              <h2>Professional Profile</h2>
            </div>
            <span className="read-only-label">🔒 Read Only</span>
          </div>

          <div className="caregiver-details-grid">
            <div className="caregiver-detail">
              <span>Specialisation</span>
              <strong>{caregiver.specialization || 'Not specified'}</strong>
            </div>

            <div className="caregiver-detail">
              <span>Experience</span>
              <strong>{caregiver.experience || 'Not specified'}</strong>
            </div>

            <div className="caregiver-detail">
              <span>Availability</span>
              <strong>{caregiver.availability || 'Not specified'}</strong>
            </div>

            <div className="caregiver-detail">
              <span>Employment Status</span>
              <strong>{caregiver.status || 'Active'}</strong>
            </div>
          </div>

          <div className="caregiver-list-block">
            <h3>Professional Skills</h3>
            <div className="caregiver-tags">
              {skills.length > 0
                ? skills.map((skill, index) => (
                    <span key={index}>{skill}</span>
                  ))
                : <p>No skills recorded.</p>}
            </div>
          </div>

          <div className="caregiver-list-block">
            <h3>Languages</h3>
            <div className="caregiver-tags">
              {languages.length > 0
                ? languages.map((language, index) => (
                    <span key={index}>{language}</span>
                  ))
                : <p>No languages recorded.</p>}
            </div>
          </div>
        </section>

        {/* QUALIFICATIONS */}
        <section className="caregiver-profile-section">
          <div className="caregiver-section-heading">
            <div>
              <p className="small-heading">EDUCATION</p>
              <h2>Qualifications</h2>
            </div>
            <span className="read-only-label">🔒 Read Only</span>
          </div>

          {qualifications.length > 0 ? (
            <div className="caregiver-record-list">
              {qualifications.map((item, index) => (
                <div className="caregiver-record-card" key={index}>
                  <span className="caregiver-record-icon">🎓</span>
                  <div>
                    <h3>{item.title || 'Qualification'}</h3>
                    <p>{item.institution || 'Institution not specified'}</p>
                    <small>{item.year || ''}</small>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="caregiver-empty-message">
              No qualification records have been added yet.
            </p>
          )}
        </section>

        {/* CERTIFICATIONS */}
        <section className="caregiver-profile-section">
          <div className="caregiver-section-heading">
            <div>
              <p className="small-heading">PROFESSIONAL CREDENTIALS</p>
              <h2>Certifications</h2>
            </div>
            <span className="read-only-label">🔒 Read Only</span>
          </div>

          {certifications.length > 0 ? (
            <div className="caregiver-record-list">
              {certifications.map((item, index) => (
                <div className="caregiver-record-card" key={index}>
                  <span className="caregiver-record-icon">📜</span>
                  <div>
                    <h3>{item.title || 'Certification'}</h3>
                    <p>{item.issuer || 'Issuer not specified'}</p>
                    <small>
                      {item.issueDate
                        ? `Issued: ${item.issueDate}`
                        : ''}
                      {item.expiryDate
                        ? ` | Expires: ${item.expiryDate}`
                        : ''}
                    </small>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="caregiver-empty-message">
              No certification records have been added yet.
            </p>
          )}
        </section>

        {/* ASSIGNED CARE */}
        <section className="caregiver-profile-section">
          <div className="caregiver-section-heading">
            <div>
              <p className="small-heading">WORK ASSIGNMENTS</p>
              <h2>Assigned Care Details</h2>
            </div>
          </div>

          {assignedRequests.length > 0 ? (
            <div className="caregiver-record-list">
              {assignedRequests.map(request => {
  const details = {
    ...request,
    ...(request.formData || {})
  };

  return (
    <div className="caregiver-assignment-card" key={request.id}>
      <div>
        <h3>{details.careType || 'Care Assignment'}</h3>

        <p>
          Patient: {details.patientName || 'Not specified'}
        </p>

        <p>
          Patient Gender: {details.patientGender || 'Not specified'}
        </p>

        <p>
          Relationship: {details.relationship || 'Not specified'}
        </p>

        <p>
          Location: {details.location || 'Not specified'}
        </p>

        <p>
          Schedule: {details.schedule || 'Not specified'}
        </p>

        <p>
          Start Date: {details.startDate || 'Not specified'}
        </p>

        <p>
          Duration: {details.duration || 'Not specified'}
        </p>

        <p>
          Hours Per Day: {details.hours || 'Not specified'}
        </p>

        <small>
          Assigned on: {request.decisionAt
            ? new Date(request.decisionAt).toLocaleDateString('en-IN')
            : 'Date not available'}
        </small>
      </div>

      <span className="assignment-status">Assigned</span>
    </div>
  );
})}
            </div>
          ) : (
            <p className="caregiver-empty-message">
              You currently have no assigned care requests.
            </p>
          )}
        </section>

        {/* DOWNLOAD PROFILE */}
        <section className="caregiver-download-section">
          <div>
            <h2>Download Your Profile</h2>
            <p>
              Save a copy of your caregiver profile and professional records
              for your reference.
            </p>
          </div>

          <button onClick={downloadProfile}>
            ↓ Download Profile PDF
          </button>
        </section>

      </main>

      <footer className="caregiver-dashboard-footer">
        © 2026 CareNest. All rights reserved.
      </footer>

    </div>
  );
}

export default CaregiverDashboard;
