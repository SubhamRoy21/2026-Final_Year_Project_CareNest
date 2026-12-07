import { useState } from "react";
import { Link } from "react-router-dom";
import DashboardNavbar from "../components/DashboardNavbar";

function RequestReviewCard({ request, onSave, formatDate, caregivers }) {
  const [decision, setDecision] = useState(
    request.status === "Assigned"
      ? "Assigned"
      : request.status === "Unable to Fulfil"
      ? "Unable to Fulfil"
      : "Under Review"
  );

  const [assignedCaregiverEmail, setAssignedCaregiverEmail] = useState(
    request.assignedCaregiverEmail ||
      caregivers.find(
        (caregiver) =>
          caregiver.name === request.assignedCaregiver ||
          caregiver.email === request.assignedCaregiver
      )?.email ||
      ""
  );

  const [hrResponse, setHrResponse] = useState(request.hrResponse || "");

  function handleSave(e) {
    e.preventDefault();

    const selectedCaregiver = caregivers.find(
      (caregiver) => caregiver.email === assignedCaregiverEmail
    );

    if (decision === "Assigned" && !selectedCaregiver) {
      alert("Please select an active caregiver.");
      return;
    }

    if (decision === "Unable to Fulfil" && !hrResponse.trim()) {
      alert("Please provide a reason for being unable to fulfil this request.");
      return;
    }

    onSave(request.id, {
      status: decision,
      assignedCaregiver: decision === "Assigned" ? selectedCaregiver.name : "",
      assignedCaregiverEmail:
        decision === "Assigned" ? selectedCaregiver.email : "",
      assignedCaregiverId: decision === "Assigned" ? selectedCaregiver.id : "",
      hrResponse: hrResponse.trim(),
      decisionAt: new Date().toISOString(),
    });

    alert("Request decision saved successfully!");
  }

  return (
    <div className="hr-review-card">
      <div className="hr-review-card-header">
        <div>
          <h3>{request.patientName}</h3>
          <p>{request.clientEmail}</p>
        </div>

        <span
          className={`hr-review-badge ${(request.status || "Pending")
            .toLowerCase()
            .replace(/\s+/g, "-")}`}
        >
          {request.status || "Pending"}
        </span>
      </div>

      <div className="hr-review-details">
        <div>
          <small>Patient Gender</small>
          <strong>{request.patientGender || "Not provided"}</strong>
        </div>

        <div>
          <small>Relationship</small>
          <strong>{request.relationship || "Not provided"}</strong>
        </div>

        <div>
          <small>Care Type</small>
          <strong>{request.careType}</strong>
        </div>

        <div>
          <small>Location</small>
          <strong>{request.location}</strong>
        </div>

        <div>
          <small>Schedule</small>
          <strong>{request.schedule}</strong>
        </div>

        <div>
          <small>Start Date</small>
          <strong>{request.startDate || "Not specified"}</strong>
        </div>

        <div>
          <small>Care Duration</small>
          <strong>{request.duration || "Not specified"}</strong>
        </div>

        <div>
          <small>Hours Per Day</small>
          <strong>{request.hours || "Not specified"}</strong>
        </div>

        <div>
          <small>Caregiver Preference</small>
          <strong>{request.caregiverPreference || "No preference"}</strong>
        </div>

        <div>
          <small>Submitted</small>
          <strong>{formatDate(request.submittedAt)}</strong>
        </div>
      </div>

      <div className="hr-review-description">
        <small>Care Requirements</small>
        <p>{request.description || "No description provided."}</p>

        {request.skills && (
          <>
            <small>Required Skills</small>
            <p>{request.skills}</p>
          </>
        )}

        {request.instructions && (
          <>
            <small>Additional Instructions</small>
            <p>{request.instructions}</p>
          </>
        )}
      </div>

      {request.assignedCaregiver && (
        <p className="hr-existing-assignment">
          Assigned Caregiver: <strong>{request.assignedCaregiver}</strong>
        </p>
      )}

      {request.hrResponse && (
        <p className="hr-existing-response">
          Previous HR Response: {request.hrResponse}
        </p>
      )}

      <form className="hr-review-form" onSubmit={handleSave}>
        <h4>HR Decision</h4>

        <div className="request-field">
          <label>Update Request Status *</label>

          <select
            value={decision}
            onChange={(e) => setDecision(e.target.value)}
            required
          >
            <option value="Under Review">Under Review</option>
            <option value="Assigned">Accept & Assign Caregiver</option>
            <option value="Unable to Fulfil">Unable to Fulfil</option>
          </select>
        </div>

        {decision === "Assigned" && (
  <div className="request-field">
    <label>Assigned Caregiver *</label>

    <select
      value={assignedCaregiverEmail}
      onChange={(e) => setAssignedCaregiverEmail(e.target.value)}
      required
    >
      <option value="">Select an active caregiver</option>

      {caregivers.map((caregiver) => (
        <option key={caregiver.id} value={caregiver.email}>
          {caregiver.name} — {caregiver.specialization || "Caregiver"}
        </option>
      ))}
    </select>

    {caregivers.length === 0 && (
      <small>
        No active caregivers available. Add or activate a caregiver first.
      </small>
    )}
  </div>
)}

        {decision === "Assigned" && (
          <div className="request-field">
            <label>Assigned Caregiver *</label>

            <select
              value={assignedCaregiverEmail}
              onChange={(e) => setAssignedCaregiverEmail(e.target.value)}
              required
            >
              <option value="">Select an active caregiver</option>

              {caregivers.map((caregiver) => (
                <option key={caregiver.id} value={caregiver.email}>
                  {caregiver.name} — {caregiver.specialization || "Caregiver"}
                </option>
              ))}
            </select>

            {caregivers.length === 0 && (
              <small>
                No active caregivers available. Add or activate a caregiver
                first.
              </small>
            )}
          </div>
        )}

        <button type="submit" className="hr-save-decision-btn">
          Save HR Decision →
        </button>
      </form>
    </div>
  );
}
function Dashboard() {
  // LOAD CLIENT REQUESTS
  const [clientRequests, setClientRequests] = useState(() => {
    return JSON.parse(localStorage.getItem("carenestRequests") || "[]");
  });
  const [caregivers] = useState(() => {
    return JSON.parse(
      localStorage.getItem("carenestCaregivers") || "[]"
    ).filter(
      (caregiver) => (caregiver.status || "Active").toLowerCase() === "active"
    );
  });


  // UPDATE REQUEST STATUS
  // SAVE HR DECISION
  function handleRequestDecision(requestId, decisionData) {
    const updatedRequests = clientRequests.map((request) =>
      request.id === requestId
        ? {
            ...request,
            ...decisionData,
            clientNotificationRead: false,
          }
        : request
    );

    setClientRequests(updatedRequests);

    localStorage.setItem("carenestRequests", JSON.stringify(updatedRequests));
  }

  // FORMAT DATE
  function formatDate(date) {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }

  // REQUEST STATISTICS
  const pendingCount = clientRequests.filter(
    (request) => (request.status || "Pending") === "Pending"
  ).length;

  const reviewCount = clientRequests.filter(
    (request) => request.status === "Under Review"
  ).length;

  const assignedCount = clientRequests.filter(
    (request) => request.status === "Assigned"
  ).length;

  const unableCount = clientRequests.filter(
    (request) => request.status === "Unable to Fulfil"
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
            <p>Here is today's caregiver workforce overview.</p>
          </div>

          <Link to="/caregiver-management" className="primary-btn">
            + Add Caregiver
          </Link>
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
            <span className="warning">5 require attention</span>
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
              <p>Review requirements and make service decisions</p>
            </div>

            <strong className="blue-number">{clientRequests.length}</strong>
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

            <div>
              <span>Unable to Fulfil</span>
              <strong>{unableCount}</strong>
            </div>
          </div>

          {clientRequests.length > 0 ? (
            <div className="hr-review-list">
              {clientRequests
                .slice()
                .sort(
                  (a, b) => new Date(b.submittedAt) - new Date(a.submittedAt)
                )
                .map((request) => (
                  <RequestReviewCard
                    key={request.id}
                    request={request}
                    onSave={handleRequestDecision}
                    formatDate={formatDate}
                    caregivers={caregivers}
                  />
                ))}
            </div>
          ) : (
            <div className="hr-empty-requests">
              <span>📋</span>
              <h3>No client requests yet</h3>
              <p>Client care requests will appear here after submission.</p>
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
                <div style={{ height: "60%" }}></div>
                <small>Apr</small>
              </div>

              <div className="chart-column">
                <div style={{ height: "68%" }}></div>
                <small>May</small>
              </div>

              <div className="chart-column">
                <div style={{ height: "65%" }}></div>
                <small>Jun</small>
              </div>

              <div className="chart-column">
                <div style={{ height: "76%" }}></div>
                <small>Jul</small>
              </div>

              <div className="chart-column">
                <div style={{ height: "82%" }}></div>
                <small>Aug</small>
              </div>

              <div className="chart-column">
                <div style={{ height: "91%" }}></div>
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
              <p>Ranked according to current client requirements</p>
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
                  <td>
                    <b>Anita Sharma</b>
                  </td>
                  <td>Dementia Care</td>
                  <td>Kolkata</td>
                  <td>5 Years</td>
                  <td className="match-score">96%</td>
                  <td>
                    <span className="status">Available</span>
                  </td>
                </tr>

                <tr>
                  <td>
                    <b>Meena Kumari</b>
                  </td>
                  <td>Elderly Care</td>
                  <td>Kolkata</td>
                  <td>4 Years</td>
                  <td className="match-score">91%</td>
                  <td>
                    <span className="status">Available</span>
                  </td>
                </tr>

                <tr>
                  <td>
                    <b>Priya Singh</b>
                  </td>
                  <td>Post-Surgery Care</td>
                  <td>Kolkata</td>
                  <td>6 Years</td>
                  <td className="match-score">87%</td>
                  <td>
                    <span className="assigned">Assigned</span>
                  </td>
                </tr>

                <tr>
                  <td>
                    <b>Sunita Das</b>
                  </td>
                  <td>Patient Care</td>
                  <td>Howrah</td>
                  <td>3 Years</td>
                  <td className="match-score">82%</td>
                  <td>
                    <span className="status">Available</span>
                  </td>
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
              Manage caregiver profiles, skills, experience and certifications.
            </p>
          </div>

          <div className="module-card">
            <div>👥</div>
            <h3>Recruitment</h3>
            <p>Register applicants, verify profiles and manage recruitment.</p>
          </div>

          <div className="module-card">
            <div>📅</div>
            <h3>Scheduling</h3>
            <p>Manage caregiver availability and client shifts.</p>
          </div>

          <div className="module-card">
            <div>🎓</div>
            <h3>Training</h3>
            <p>Track caregiver training, skills and certifications.</p>
          </div>

          <div className="module-card">
            <div>🕒</div>
            <h3>Attendance</h3>
            <p>Monitor check-in, check-out and attendance.</p>
          </div>

          <div className="module-card">
            <div>📈</div>
            <h3>Performance</h3>
            <p>Analyze caregiver ratings, attendance and performance.</p>
          </div>
        </div>
      </main>

      <footer className="dashboard-footer">
        <div className="copyright">© 2026 CareNest · Final Year Project</div>
      </footer>
    </>
  );
}

export default Dashboard;
