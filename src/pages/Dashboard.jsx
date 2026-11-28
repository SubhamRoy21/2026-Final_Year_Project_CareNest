
import { useState } from 'react';
import { Link } from 'react-router-dom';
import DashboardNavbar from '../components/DashboardNavbar';

function Dashboard() {
  // LOAD CLIENT REQUESTS
  const [clientRequests, setClientRequests] = useState(() => {
    return JSON.parse(
      localStorage.getItem('carenestRequests') || '[]'
    );
  });

  // UPDATE REQUEST STATUS
  function handleStatusChange(requestId, newStatus) {
    const updatedRequests = clientRequests.map(request =>
      request.id === requestId
        ? { ...request, status: newStatus }
        : request
    );

    setClientRequests(updatedRequests);

    localStorage.setItem(
      'carenestRequests',
      JSON.stringify(updatedRequests)
    );
  }

  function formatDate(date) {
    return new Date(date).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  }

  const pendingCount = clientRequests.filter(
    request => request.status === 'Pending'
  ).length;

  const reviewCount = clientRequests.filter(
    request => request.status === 'Under Review'
  ).length;

  const assignedCount = clientRequests.filter(
    request => request.status === 'Assigned'
  ).length;

  return (
    <>
      <DashboardNavbar />

      <main className="dashboard-container">

        {/* DASHBOARD HEADING */}
        <div className="dashboard-title">
          <div>
            <p className="small-heading">HR MANAGEMENT</p>
            <h1>Good morning, Admin.</h1>
            <p>
              Here is today's caregiver workforce overview.
            </p>
          </div>

          <button className="primary-btn">
            + Add Caregiver
          </button>
        </div>

        {/* STATISTICS */}
        <div className="stat-grid">

          <div className="stat-card">
            <small>Total Caregivers</small>
            <strong>248</strong>
            <span>↑ 12% this month</span>
          </div>

          <div className="stat-card">
            <small>Available Today</small>
            <strong>184</strong>
            <span>↑ 8% this week</span>
          </div>

          <div className="stat-card">
            <small>Open Shifts</small>
            <strong>18</strong>
            <span className="warning">
              5 require attention
            </span>
          </div>

          <div className="stat-card">
            <small>Average Performance</small>
            <strong>91%</strong>
            <span>↑ 3.2%</span>
          </div>

        </div>

        {/* CLIENT CARE REQUESTS */}
        <div className="panel hr-requests-panel">

          <div className="panel-header">
            <div>
              <h3>Client Care Requests</h3>
              <p>Review and manage submitted client requirements</p>
            </div>

            <strong className="blue-number">
              {clientRequests.length}
            </strong>
          </div>

          <div className="hr-request-summary">
            <div>
              <span>Pending</span>
              <strong>{pendingCount}</strong>
            </div>

            <div>
              <span>Under Review</span>
              <strong>{reviewCount}</strong>
            </div>

            <div>
              <span>Assigned</span>
              <strong>{assignedCount}</strong>
            </div>
          </div>

          {clientRequests.length > 0 ? (

            <div className="table-wrapper">
              <table className="hr-requests-table">
                <thead>
                  <tr>
                    <th>Patient</th>
                    <th>Client Email</th>
                    <th>Care Type</th>
                    <th>Location</th>
                    <th>Schedule</th>
                    <th>Submitted</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {clientRequests
                    .slice()
                    .sort(
                      (a, b) =>
                        new Date(b.submittedAt) -
                        new Date(a.submittedAt)
                    )
                    .map(request => (
                      <tr key={request.id}>
                        <td>
                          <b>{request.patientName}</b>
                        </td>

                        <td>{request.clientEmail}</td>

                        <td>{request.careType}</td>

                        <td>{request.location}</td>

                        <td>{request.schedule}</td>

                        <td>{formatDate(request.submittedAt)}</td>

                        <td>
                          <select
                            className={`hr-request-status ${request.status
                              .toLowerCase()
                              .replace(' ', '-')}`}
                            value={request.status}
                            onChange={e =>
                              handleStatusChange(
                                request.id,
                                e.target.value
                              )
                            }
                          >
                            <option value="Pending">Pending</option>
                            <option value="Under Review">Under Review</option>
                            <option value="Assigned">Assigned</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>

          ) : (

            <div className="hr-empty-requests">
              <span>📋</span>
              <h3>No client requests yet</h3>
              <p>
                Client care requests will appear here after submission.
              </p>
            </div>

          )}

        </div>

        {/* PERFORMANCE AND OPEN SHIFTS */}
        <div className="dashboard-grid">

          <div className="panel performance-panel">

            <div className="panel-header">
              <div>
                <h3>Caregiver Performance</h3>
                <p>Average performance score</p>
              </div>

              <select defaultValue="Last 6 months">
                <option>Last 6 months</option>
              </select>
            </div>

            <div className="large-chart">

              <div className="chart-column">
                <div style={{ height: '60%' }}></div>
                <small>Apr</small>
              </div>

              <div className="chart-column">
                <div style={{ height: '68%' }}></div>
                <small>May</small>
              </div>

              <div className="chart-column">
                <div style={{ height: '65%' }}></div>
                <small>Jun</small>
              </div>

              <div className="chart-column">
                <div style={{ height: '76%' }}></div>
                <small>Jul</small>
              </div>

              <div className="chart-column">
                <div style={{ height: '82%' }}></div>
                <small>Aug</small>
              </div>

              <div className="chart-column">
                <div style={{ height: '91%' }}></div>
                <small>Sep</small>
              </div>

            </div>
          </div>

          {/* OPEN SHIFTS */}
          <div className="panel">

            <div className="panel-header">
              <div>
                <h3>Open Shifts</h3>
                <p>Shifts requiring caregivers</p>
              </div>

              <strong className="blue-number">18</strong>
            </div>

            <div className="shift">
              <b>Night · Elderly Care</b>
              <small>Today · Kolkata</small>
              <span className="urgent">Urgent</span>
            </div>

            <div className="shift">
              <b>Morning · Post Surgery</b>
              <small>Tomorrow · Kolkata</small>
              <span>Open</span>
            </div>

            <div className="shift">
              <b>Night · Dementia Care</b>
              <small>Tomorrow · Howrah</small>
              <span>Open</span>
            </div>

          </div>
        </div>

        {/* RECOMMENDED CAREGIVERS */}
        <div className="panel recommendation-panel">

          <div className="panel-header">
            <div>
              <h3>Recommended Caregivers</h3>
              <p>
                Ranked according to current client requirements
              </p>
            </div>

            <a href="#">View all →</a>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Caregiver</th>
                  <th>Specialization</th>
                  <th>Location</th>
                  <th>Experience</th>
                  <th>Match Score</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td><b>Anita Sharma</b></td>
                  <td>Dementia Care</td>
                  <td>Kolkata</td>
                  <td>5 Years</td>
                  <td className="match-score">96%</td>
                  <td><span className="status">Available</span></td>
                </tr>

                <tr>
                  <td><b>Meena Kumari</b></td>
                  <td>Elderly Care</td>
                  <td>Kolkata</td>
                  <td>4 Years</td>
                  <td className="match-score">91%</td>
                  <td><span className="status">Available</span></td>
                </tr>

                <tr>
                  <td><b>Priya Singh</b></td>
                  <td>Post-Surgery Care</td>
                  <td>Kolkata</td>
                  <td>6 Years</td>
                  <td className="match-score">87%</td>
                  <td><span className="assigned">Assigned</span></td>
                </tr>

                <tr>
                  <td><b>Sunita Das</b></td>
                  <td>Patient Care</td>
                  <td>Howrah</td>
                  <td>3 Years</td>
                  <td className="match-score">82%</td>
                  <td><span className="status">Available</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* HR MODULES */}
        <h2 className="modules-title">HR Modules</h2>

        <div className="module-grid">

          <div className="module-card">
            <div>👤</div>
            <h3>Caregiver Management</h3>
            <p>
              Manage caregiver profiles, skills,
              experience and certifications.
            </p>
          </div>

          <div className="module-card">
            <div>👥</div>
            <h3>Recruitment</h3>
            <p>
              Register applicants, verify profiles
              and manage recruitment.
            </p>
          </div>

          <div className="module-card">
            <div>📅</div>
            <h3>Scheduling</h3>
            <p>
              Manage caregiver availability
              and client shifts.
            </p>
          </div>

          <div className="module-card">
            <div>🎓</div>
            <h3>Training</h3>
            <p>
              Track caregiver training,
              skills and certifications.
            </p>
          </div>

          <div className="module-card">
            <div>🕒</div>
            <h3>Attendance</h3>
            <p>
              Monitor check-in, check-out
              and attendance.
            </p>
          </div>

          <div className="module-card">
            <div>📈</div>
            <h3>Performance</h3>
            <p>
              Analyze caregiver ratings,
              attendance and performance.
            </p>
          </div>

        </div>

      </main>

      <footer className="dashboard-footer">
        <div className="copyright">
          © 2026 CareNest HR · Final Year Project
        </div>
      </footer>
    </>
  );
}

export default Dashboard;
