
import { useState } from 'react';
import { Link } from 'react-router-dom';
import '../ClientHome.css';

function ClientHome() {
  const [submitted, setSubmitted] = useState(false);

  function handleRequest(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="client-home-page">

      {/* Client Navbar */}
      <header className="client-navbar">

        <Link to="/" className="logo">
          <span className="logo-icon">✦</span>
          Care<span>Nest</span>
        </Link>

        <nav>
          <a href="#overview">Overview</a>
          <a href="#care-request">Care Request</a>
          <a href="#how-it-works">How It Works</a>
        </nav>

        <div className="client-nav-right">
          <span className="client-user">Client</span>
          <Link to="/" className="client-logout">
            Logout
          </Link>
        </div>

      </header>


      <main className="client-container">

        {/* Welcome Section */}
        <section className="client-welcome" id="overview">

          <div>
            <p className="client-eyebrow">CLIENT PORTAL</p>

            <h1>Welcome to CareNest.</h1>

            <p>
              Find suitable caregivers and manage your care
              requirements from one place.
            </p>

            <a href="#care-request" className="client-primary-btn">
              Post a Care Request →
            </a>
          </div>

          <div className="welcome-side-card">
            <span>✦</span>
            <h3>Care made simpler.</h3>
            <p>
              Tell us what kind of care you need.
              Our HR team will help identify suitable caregivers.
            </p>
          </div>

        </section>


        {/* Overview Cards */}
        <section className="client-overview-grid">

          <div className="client-info-card">
            <small>Care Requests</small>
            <strong>0</strong>
            <p>Your submitted requests</p>
          </div>

          <div className="client-info-card">
            <small>Assigned Caregivers</small>
            <strong>0</strong>
            <p>Caregivers assigned to you</p>
          </div>

          <div className="client-info-card">
            <small>Request Status</small>
            <strong className="pending-text">Not Submitted</strong>
            <p>Your current request status</p>
          </div>

        </section>



        <section className="client-request-section" id="care-request">

          <div className="client-section-heading">
            <div>
              <p className="client-eyebrow">GET STARTED</p>
              <h2>Post a Care Request</h2>
              <p>
                Share your care requirements so our HR team
                can find suitable caregivers.
              </p>
            </div>
          </div>

          <div className="client-request-card">

            {submitted ? (

              <div className="request-success">
                <div className="success-symbol">✓</div>
                <h3>Request Submitted!</h3>
                <p>
                  Your care requirements have been recorded
                  for this demonstration. Our HR team will
                  review your request.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="client-secondary-btn"
                >
                  Submit Another Request
                </button>
              </div>

            ) : (

              <form onSubmit={handleRequest}>

                <div className="client-form-grid">

                  <div className="client-form-field">
                    <label>Type of Care Required</label>
                    <select required defaultValue="">
                      <option value="" disabled>Select care type</option>
                      <option>Elderly Care</option>
                      <option>Patient Care</option>
                      <option>Dementia Care</option>
                      <option>Post-Surgery Care</option>
                      <option>Personal Assistance</option>
                    </select>
                  </div>

                  <div className="client-form-field">
                    <label>Location</label>
                    <input
                      type="text"
                      placeholder="Enter your location"
                      required
                    />
                  </div>

                  <div className="client-form-field">
                    <label>Preferred Schedule</label>
                    <select required defaultValue="">
                      <option value="" disabled>Select schedule</option>
                      <option>Morning</option>
                      <option>Afternoon</option>
                      <option>Night</option>
                      <option>Full Day</option>
                    </select>
                  </div>

                  <div className="client-form-field">
                    <label>Duration</label>
                    <select required defaultValue="">
                      <option value="" disabled>Select duration</option>
                      <option>Short Term</option>
                      <option>Long Term</option>
                      <option>Temporary</option>
                    </select>
                  </div>

                </div>

                <div className="client-form-field">
                  <label>Special Requirements</label>
                  <textarea
                    placeholder="Describe the patient's needs, required skills or any other important information..."
                    rows="4"
                    required
                  />
                </div>

                <button type="submit" className="client-primary-btn">
                  Submit Care Request →
                </button>

              </form>

            )}

          </div>

        </section>


        {/* How It Works */}
        <section className="client-how-section" id="how-it-works">

          <div className="client-section-heading">
            <p className="client-eyebrow">SIMPLE PROCESS</p>
            <h2>How CareNest Works</h2>
            <p>
              Getting the right caregiving support starts with
              a few simple steps.
            </p>
          </div>

          <div className="client-steps-grid">

            <div className="client-step-card">
              <span>01</span>
              <h3>Submit Requirements</h3>
              <p>
                Tell us about the type of care and support you need.
              </p>
            </div>

            <div className="client-step-card">
              <span>02</span>
              <h3>HR Review</h3>
              <p>
                Our HR team reviews your requirements and identifies
                suitable caregivers.
              </p>
            </div>

            <div className="client-step-card">
              <span>03</span>
              <h3>Caregiver Assignment</h3>
              <p>
                The HR team finalizes a suitable caregiver for your needs.
              </p>
            </div>

          </div>

        </section>

      </main>


      {/* Footer */}
      <footer className="client-footer">
        <div>
          © 2026 CareNest · Client Portal
        </div>
        <Link to="/">Back to Home</Link>
      </footer>

    </div>
  );
}

export default ClientHome;
