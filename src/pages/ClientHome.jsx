
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function ClientHome() {
  const navigate = useNavigate();

  const client = JSON.parse(
    localStorage.getItem('carenestCurrentClient') || 'null'
  );

  const clientName = client?.name || 'Client';

  // GET REQUESTS BELONGING TO THE CURRENT CLIENT
const [clientRequests, setClientRequests] = useState(() => {
  const allRequests = JSON.parse(
    localStorage.getItem('carenestRequests') || '[]'
  );

  return allRequests.filter(
    request => request.clientEmail === client?.email
  );
});

const totalRequests = clientRequests.length;

const pendingRequests = clientRequests.filter(
  request => request.status === 'Pending'
).length;

// UNREAD HR NOTIFICATIONS
const unreadUnableRequests = clientRequests.filter(
  request =>
    request.status === 'Unable to Fulfil' &&
    !request.clientNotificationRead
);

  // DISPLAY THE MOST RECENT THREE REQUESTS
  const recentRequests = [...clientRequests]
    .sort(
      (a, b) =>
        new Date(b.submittedAt) - new Date(a.submittedAt)
    )
    .slice(0, 3);

  function formatDate(date) {
    return new Date(date).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  }

  function getCareIcon(careType) {
    const icons = {
      'Elderly Care': '🏥',
      'Patient Care': '🩺',
      'Post-Surgery Care': '❤️',
      'Disability Support': '🤝',
      'Child Care': '👶',
      'Other': '📋'
    };

    return icons[careType] || '📋';
  }

  function getStatusClass(status) {
    if (status === 'Pending') return 'pending';
    if (status === 'Under Review') return 'review';
    if (status === 'Assigned') return 'assigned-status';

    return 'pending';
  }

  function handleLogout() {
    localStorage.removeItem('carenestCurrentClient');
    navigate('/client-login');
  }
  function handleMarkNotificationRead(requestId) {
  const allRequests = JSON.parse(
    localStorage.getItem('carenestRequests') || '[]'
  );

  const updatedRequests = allRequests.map(request =>
    request.id === requestId
      ? { ...request, clientNotificationRead: true }
      : request
  );

  localStorage.setItem(
    'carenestRequests',
    JSON.stringify(updatedRequests)
  );

  setClientRequests(
    updatedRequests.filter(
      request => request.clientEmail === client?.email
    )
  );
}

  return (
    <div className="client-dashboard">

      {/* SIDEBAR */}
      <aside className="client-sidebar">

        <Link to="/" className="client-brand">
          <span>✦</span> Care<span>Nest</span>
        </Link>

        <div className="client-sidebar-label">CLIENT MENU</div>

        <nav className="client-side-nav">
          <a href="#overview" className="client-nav-link active">
            <span>▦</span> Overview
          </a>

          <Link to="/my-requests" className="client-nav-link">
            <span>📋</span> My Requests
          </Link>

          <a href="#caregivers" className="client-nav-link">
            <span>👥</span> Recommended Caregivers
          </a>

          <a href="#assigned" className="client-nav-link">
            <span>🤝</span> Assigned Caregiver
          </a>

          <a href="#profile" className="client-nav-link">
            <span>👤</span> My Profile
          </a>
        </nav>

        <div className="client-sidebar-bottom">
          <div className="client-help-card">
            <span>💬</span>
            <b>Need assistance?</b>
            <p>Our team is here to help you.</p>
            <a href="mailto:support@carenest.example">
              Contact Support →
            </a>
          </div>

          <button className="client-logout" onClick={handleLogout}>
            <span>↪</span> Logout
          </button>
        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="client-main">

        {/* TOPBAR */}
        <header className="client-topbar">
          <div>
            <span className="client-breadcrumb">
              Client Portal / Overview
            </span>
          </div>

          <div className="client-top-profile">
            <div className="client-notification">♧</div>

            <div className="client-top-avatar">
              {clientName.charAt(0).toUpperCase()}
            </div>

            <div>
              <b>{clientName}</b>
              <small>Client Account</small>
            </div>
          </div>
        </header>

        <div className="client-content" id="overview">

          {/* WELCOME */}
          <section className="client-welcome">
            <div>
              <p className="small-heading">YOUR CARE SPACE</p>
              <h1>Welcome back, {clientName}!</h1>
              <p>
                Manage your care requests and find the right
                caregiver for your needs.
              </p>
            </div>

            <Link to="/client-request" className="client-primary-btn">
              + Post a Care Request
            </Link>
          </section>

{/* HR DECISION NOTIFICATIONS */}
{unreadUnableRequests.length > 0 && (
  <section className="client-notifications-section">

    {unreadUnableRequests.map(request => (
      <div className="client-alert-card" key={request.id}>

        <div className="client-alert-icon">
          !
        </div>

        <div className="client-alert-content">
          <div className="client-alert-heading">
            <h3>Care Request Update</h3>
            <span>Unable to Fulfil</span>
          </div>

          <p>
            Your request for <b>{request.careType}</b> could not
            currently be accommodated.
          </p>

          <p className="client-alert-response">
            {request.hrResponse ||
              'We are currently unable to fulfil this request due to availability or scheduling constraints. We apologise for the inconvenience.'}
          </p>

          <small>
            HR decision: {formatDate(request.decisionAt)}
          </small>

          <div className="client-alert-actions">
            <Link to="/my-requests">
              View Request Details →
            </Link>

            <button
              onClick={() => handleMarkNotificationRead(request.id)}
            >
              Mark as Read
            </button>
          </div>
        </div>

      </div>
    ))}

  </section>
)}
          {/* STATISTICS */}
          <section className="client-stat-grid">

            <div className="client-stat-card">
              <div className="client-stat-icon blue">📋</div>
              <small>Total Requests</small>
              <strong>{totalRequests.toString().padStart(2, '0')}</strong>
              <span>All submitted requests</span>
            </div>

            <div className="client-stat-card">
              <div className="client-stat-icon orange">⌛</div>
              <small>Pending Requests</small>
              <strong>{pendingRequests.toString().padStart(2, '0')}</strong>
              <span>Awaiting HR review</span>
            </div>

            <div className="client-stat-card">
              <div className="client-stat-icon green">✓</div>
              <small>Active Assignments</small>
              <strong>01</strong>
              <span>Currently assigned</span>
            </div>

            <div className="client-stat-card">
              <div className="client-stat-icon purple">👥</div>
              <small>Recommended Caregivers</small>
              <strong>06</strong>
              <span>Based on care requirements</span>
            </div>

          </section>

          {/* REQUESTS AND QUICK ACTIONS */}
          <section className="client-main-grid">

            <div className="client-panel" id="requests">

              <div className="client-panel-heading">
                <div>
                  <h2>Recent Care Requests</h2>
                  <p>Overview of your submitted requests</p>
                </div>

                <Link to='/my-requests'>View All →</Link>
              </div>

              <div className="client-request-list">

                {recentRequests.length > 0 ? (
                  recentRequests.map(request => (
                    <div className="client-request-item" key={request.id}>

                      <div className="request-symbol">
                        {getCareIcon(request.careType)}
                      </div>

                      <div className="request-info">
                        <b>{request.careType}</b>
                        <small>
                          Requested on {formatDate(request.submittedAt)}
                        </small>
                      </div>

                      <span className={`request-status ${getStatusClass(request.status)}`}>
                        {request.status}
                      </span>

                    </div>
                  ))
                ) : (
                  <div className="client-empty-requests">
                    <span>📋</span>
                    <h3>No care requests yet</h3>
                    <p>
                      Submit your first care request to get started.
                    </p>
                    <Link to="/client-request" className="client-primary-btn">
                      + Create Request
                    </Link>
                  </div>
                )}

              </div>

            </div>

            <div className="client-panel client-quick-panel">

              <div className="client-panel-heading">
                <div>
                  <h2>Quick Actions</h2>
                  <p>Manage your care easily</p>
                </div>
              </div>

              <Link to="/client-request" className="client-action-item">
                <span>＋</span>
                <div>
                  <b>Post a Care Request</b>
                  <small>Tell us what care you need</small>
                </div>
                <strong>→</strong>
              </Link>

              <a href="#caregivers" className="client-action-item">
                <span>👥</span>
                <div>
                  <b>Explore Caregivers</b>
                  <small>View suitable caregiver profiles</small>
                </div>
                <strong>→</strong>
              </a>

              <a href="#profile" className="client-action-item">
                <span>👤</span>
                <div>
                  <b>Update Profile</b>
                  <small>Manage your personal details</small>
                </div>
                <strong>→</strong>
              </a>

            </div>

          </section>

          {/* RECOMMENDED CAREGIVERS */}
          <section className="client-panel client-caregiver-panel" id="caregivers">

            <div className="client-panel-heading">
              <div>
                <h2>Recommended Caregivers</h2>
                <p>Suggested based on your care requirements</p>
              </div>

              <span className="recommendation-label">
                DEMO RECOMMENDATIONS
              </span>
            </div>

            <div className="client-caregiver-grid">

              <div className="client-caregiver-card">
                <div className="caregiver-avatar">AS</div>
                <h3>Anita Sharma</h3>
                <p>Elderly Care Specialist</p>
                <div className="caregiver-details">
                  <span>5 Years Experience</span>
                  <span>Kolkata</span>
                </div>
                <div className="caregiver-match">
                  <span>Match Score</span>
                  <b>96%</b>
                </div>
              </div>

              <div className="client-caregiver-card">
                <div className="caregiver-avatar">MK</div>
                <h3>Meena Kumari</h3>
                <p>Patient Care Specialist</p>
                <div className="caregiver-details">
                  <span>4 Years Experience</span>
                  <span>Kolkata</span>
                </div>
                <div className="caregiver-match">
                  <span>Match Score</span>
                  <b>92%</b>
                </div>
              </div>

              <div className="client-caregiver-card">
                <div className="caregiver-avatar">PS</div>
                <h3>Priya Singh</h3>
                <p>Post-Surgery Care</p>
                <div className="caregiver-details">
                  <span>6 Years Experience</span>
                  <span>Howrah</span>
                </div>
                <div className="caregiver-match">
                  <span>Match Score</span>
                  <b>88%</b>
                </div>
              </div>

            </div>

          </section>

          {/* ASSIGNED CAREGIVER */}
          <section className="client-panel assigned-panel" id="assigned">

            <div className="client-panel-heading">
              <div>
                <h2>Assigned Caregiver</h2>
                <p>Your currently assigned care professional</p>
              </div>

              <span className="request-status assigned-status">
                Active
              </span>
            </div>

            <div className="assigned-caregiver-content">

              <div className="caregiver-avatar assigned-avatar">SD</div>

              <div className="assigned-caregiver-info">
                <h3>Sunita Das</h3>
                <p>Experienced Patient Caregiver</p>
                <span>3 Years Experience · Howrah</span>
              </div>

              <div className="assigned-caregiver-meta">
                <small>Care Type</small>
                <b>Regular Patient Care</b>
              </div>

              <div className="assigned-caregiver-meta">
                <small>Assignment Status</small>
                <b className="active-text">Currently Active</b>
              </div>

            </div>

          </section>

          {/* PROFILE */}
          <section className="client-panel client-profile-panel" id="profile">

            <div className="client-panel-heading">
              <div>
                <h2>My Profile</h2>
                <p>Your registered account information</p>
              </div>
            </div>

            <div className="client-profile-details">
              <div>
                <small>Full Name</small>
                <b>{client?.name || 'Not available'}</b>
              </div>

              <div>
                <small>Email Address</small>
                <b>{client?.email || 'Not available'}</b>
              </div>

              <div>
                <small>Phone Number</small>
                <b>{client?.phone || 'Not available'}</b>
              </div>
            </div>

          </section>

          <footer className="client-footer">
            © 2026 CareNest · Client Portal
            <span>Care made simpler. People made priority.</span>
          </footer>

        </div>
      </main>
    </div>
  );
}

export default ClientHome;
