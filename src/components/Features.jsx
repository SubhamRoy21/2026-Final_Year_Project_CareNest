
function Features() {
  return (
    <section className="features" id="features">
      <div className="section-heading">
        <p className="small-heading">ONE CONNECTED SYSTEM</p>

        <h2>Everything your care team needs.</h2>

        <p>
          Our system connects caregivers, clients and HR
          managers through one centralized platform.
        </p>
      </div>

      <div className="feature-grid">
        <div className="feature-card">
          <div className="feature-icon">👤</div>
          <h3>Caregiver Management</h3>
          <p>
            Create structured caregiver profiles containing
            skills, experience, availability, languages
            and certifications.
          </p>
          <a href="#">Explore Module →</a>
        </div>

        <div className="feature-card">
          <div className="feature-icon">🔎</div>
          <h3>Caregiver–Client Matching</h3>
          <p>
            Match caregivers with clients according to
            skills, experience, availability, location
            and shift requirements.
          </p>
          <a href="#">Explore Module →</a>
        </div>

        <div className="feature-card">
          <div className="feature-icon">📅</div>
          <h3>Scheduling & Attendance</h3>
          <p>
            Manage caregiver shifts, assignments,
            availability, check-in, check-out and
            attendance records.
          </p>
          <a href="#">Explore Module →</a>
        </div>

        <div className="feature-card">
          <div className="feature-icon">📊</div>
          <h3>Performance Dashboard</h3>
          <p>
            Monitor caregiver performance using
            attendance, ratings, completed tasks,
            complaints and other indicators.
          </p>
          <a href="/dashboard">View Dashboard →</a>
        </div>
      </div>
    </section>
  );
}

export default Features;
