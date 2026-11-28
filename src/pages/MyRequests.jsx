
import { Link, useNavigate } from 'react-router-dom';

function MyRequests() {
  const navigate = useNavigate();

  const client = JSON.parse(
    localStorage.getItem('carenestCurrentClient') || 'null'
  );

  const allRequests = JSON.parse(
    localStorage.getItem('carenestRequests') || '[]'
  );

  const clientRequests = allRequests
    .filter(request => request.clientEmail === client?.email)
    .sort(
      (a, b) =>
        new Date(b.submittedAt) - new Date(a.submittedAt)
    );

  function handleLogout() {
    localStorage.removeItem('carenestCurrentClient');
    navigate('/client-login');
  }

  function formatDate(date) {
    return new Date(date).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  }

  function getStatusClass(status) {
    if (status === 'Pending') return 'pending';
    if (status === 'Under Review') return 'review';
    if (status === 'Assigned') return 'assigned-status';
    return 'pending';
  }

  return (
    <div className="my-requests-page">

      <header className="my-requests-topbar">
        <Link to="/" className="client-brand">
          <span>✦</span> Care<span>Nest</span>
        </Link>

        <div className="my-requests-top-actions">
          <Link to="/client-home">← Back to Dashboard</Link>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <main className="my-requests-container">

        <div className="my-requests-heading">
          <div>
            <p className="small-heading">CLIENT PORTAL</p>
            <h1>My Care Requests</h1>
            <p>
              View and track the care requests you have submitted.
            </p>
          </div>

          <Link to="/client-request" className="client-primary-btn">
            + Post a Care Request
          </Link>
        </div>

        <div className="my-requests-summary">
          <div>
            <small>Total Requests</small>
            <strong>{clientRequests.length}</strong>
          </div>

          <div>
            <small>Pending</small>
            <strong>
              {clientRequests.filter(r => r.status === 'Pending').length}
            </strong>
          </div>

          <div>
            <small>Under Review</small>
            <strong>
              {clientRequests.filter(r => r.status === 'Under Review').length}
            </strong>
          </div>

          <div>
            <small>Assigned</small>
            <strong>
              {clientRequests.filter(r => r.status === 'Assigned').length}
            </strong>
          </div>
        </div>

        <section className="my-requests-list-section">
          <div className="my-requests-list-heading">
            <div>
              <h2>All Submitted Requests</h2>
              <p>
                {clientRequests.length} request(s) found
              </p>
            </div>
          </div>

          {clientRequests.length > 0 ? (
            <div className="my-requests-list">

              {clientRequests.map((request, index) => (
                <article className="my-request-card" key={request.id || index}>

                  <div className="my-request-card-top">
                    <div>
                      <span className="my-request-number">
                        REQUEST #{clientRequests.length - index}
                      </span>
                      <h3>{request.careType}</h3>
                    </div>

                    <span className={`request-status ${getStatusClass(request.status)}`}>
                      {request.status}
                    </span>
                  </div>

                  <div className="my-request-details">

                    <div>
                      <small>Patient Name</small>
                      <b>{request.patientName || 'Not specified'}</b>
                    </div>

                    <div>
                      <small>Location</small>
                      <b>{request.location || 'Not specified'}</b>
                    </div>

                    <div>
                      <small>Schedule</small>
                      <b>{request.schedule || 'Not specified'}</b>
                    </div>

                    <div>
                      <small>Start Date</small>
                      <b>{request.startDate || 'Not specified'}</b>
                    </div>

                    <div>
                      <small>Submitted On</small>
                      <b>{formatDate(request.submittedAt)}</b>
                    </div>

                    <div>
                      <small>Expected Duration</small>
                      <b>{request.duration || 'Not specified'}</b>
                    </div>

                  </div>

                  {request.description && (
                    <div className="my-request-description">
                      <small>Care Description</small>
                      <p>{request.description}</p>
                    </div>
                  )}

                </article>
              ))}

            </div>
          ) : (
            <div className="my-requests-empty">
              <span>📋</span>
              <h2>No requests submitted yet</h2>
              <p>
                Once you submit a care request, it will appear here.
              </p>
              <Link to="/client-request" className="client-primary-btn">
                Create Your First Request →
              </Link>
            </div>
          )}

        </section>

        <footer className="client-footer">
          © 2026 CareNest · Client Portal
          <span>Care made simpler. People made priority.</span>
        </footer>

      </main>
    </div>
  );
}

export default MyRequests;
