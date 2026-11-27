
function Hero() {
  return (
    <section className="hero">
      <div className="hero-left">
        <p className="small-heading">
          ● SMARTER CAREGIVER MANAGEMENT
        </p>

        <h1>
          Better care starts with
          <span> better people management.</span>
        </h1>

        <p className="hero-text">
          A simple and connected HR management system for
          caregivers, clients and care organizations.
          Manage caregivers, recruitment, scheduling,
          attendance and performance from one place.
        </p>

        <div className="hero-buttons">
          <a href="/dashboard" className="primary-btn">
            Explore Dashboard →
          </a>

          <a href="#features" className="secondary-btn">
            Learn More
          </a>
        </div>

        <div className="trust">
          <div>✓ Caregiver Management</div>
          <div>✓ Smart Matching</div>
          <div>✓ Performance Tracking</div>
        </div>
      </div>

      <div className="hero-right">
        <div className="floating-card top-card">
          <div className="check">✓</div>
          <div>
            <b>Shift Assigned</b>
            <small>Anita Sharma · Tonight</small>
          </div>
        </div>

        <div className="dashboard-preview">
          <div className="preview-header">
            <b>CareNest HR</b>
            <span>Admin ●</span>
          </div>

          <h3>Workforce Overview</h3>

          <div className="preview-stats">
            <div>
              <small>Caregivers</small>
              <strong>248</strong>
              <span>+12 this month</span>
            </div>

            <div>
              <small>Open Shifts</small>
              <strong>18</strong>
              <span>5 urgent</span>
            </div>
          </div>

          <div className="chart">
            <div className="bar" style={{ height: '45%' }}></div>
            <div className="bar" style={{ height: '65%' }}></div>
            <div className="bar" style={{ height: '52%' }}></div>
            <div className="bar" style={{ height: '75%' }}></div>
            <div className="bar" style={{ height: '60%' }}></div>
            <div className="bar" style={{ height: '90%' }}></div>
            <div className="bar" style={{ height: '70%' }}></div>
          </div>

          <div className="preview-list">
            <div>
              <span className="avatar">AS</span>
              <b>Anita Sharma</b>
              <span className="match">96%</span>
            </div>

            <div>
              <span className="avatar">MK</span>
              <b>Meena Kumari</b>
              <span className="match">91%</span>
            </div>

            <div>
              <span className="avatar">PS</span>
              <b>Priya Singh</b>
              <span className="match">87%</span>
            </div>
          </div>
        </div>

        <div className="floating-card bottom-card">
          <div className="score">96%</div>
          <div>
            <b>Top Caregiver Match</b>
            <small>Based on client requirements</small>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
