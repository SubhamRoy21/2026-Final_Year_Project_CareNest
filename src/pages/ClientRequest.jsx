
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function ClientRequest() {
  const navigate = useNavigate();

  const client = JSON.parse(
    localStorage.getItem('carenestCurrentClient') || 'null'
  );

const [formData, setFormData] = useState({
  patientName: '',
  patientGender: '',
  relationship: '',
  careType: '',
  description: '',
  location: '',
  schedule: '',
  startDate: '',
  duration: '',
  hours: '',
  caregiverPreference: 'No preference',
  skills: '',
  minimumExperience: '',
  requiredDays: '',
  preferredLanguages: '',
  requiredCertifications: '',
  instructions: ''
});

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!client) {
      alert('Please login to submit a care request.');
      navigate('/client-login');
      return;
    }

    const requests = JSON.parse(
      localStorage.getItem('carenestRequests') || '[]'
    );

    const newRequest = {
      id: Date.now(),
      clientEmail: client.email,
      ...formData,
      status: 'Pending',
      submittedAt: new Date().toISOString()
    };

    requests.push(newRequest);

    localStorage.setItem(
      'carenestRequests',
      JSON.stringify(requests)
    );

    alert('Your care request has been submitted successfully!');

    navigate('/client-home');
  }

  return (
    <div className="request-page">

      <header className="request-topbar">
        <Link to="/client-home" className="client-brand">
          <span>✦</span> Care<span>Nest</span>
        </Link>

        <Link to="/client-home" className="request-back">
          ← Back to Dashboard
        </Link>
      </header>

      <main className="request-container">

        <div className="request-heading">
          <p className="small-heading">CLIENT SERVICES</p>
          <h1>Post a Care Request</h1>
          <p>
            Tell us about your caregiving requirements.
            Our HR team will review your request and identify
            suitable caregivers.
          </p>
        </div>

        <form className="request-form" onSubmit={handleSubmit}>

          {/* PATIENT INFORMATION */}
          <section className="request-section">

            <div className="request-section-heading">
              <span>01</span>
              <div>
                <h2>Patient Information</h2>
                <p>Basic details about the person requiring care</p>
              </div>
            </div>

            <div className="request-form-grid">

              <div className="request-field">
                <label>Patient Full Name *</label>
                <input
                  type="text"
                  name="patientName"
                  placeholder="Enter patient name"
                  value={formData.patientName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="request-field">
                <label>Patient Gender *</label>
                <select
                  name="patientGender"
                  value={formData.patientGender}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select gender</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                  <option>Prefer not to say</option>
                </select>
              </div>

              <div className="request-field">
                <label>Your Relationship with Patient *</label>
                <select
                  name="relationship"
                  value={formData.relationship}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select relationship</option>
                  <option>Self</option>
                  <option>Parent</option>
                  <option>Spouse</option>
                  <option>Child</option>
                  <option>Sibling</option>
                  <option>Other</option>
                </select>
              </div>

            </div>

          </section>

          {/* CARE REQUIREMENTS */}
          <section className="request-section">

            <div className="request-section-heading">
              <span>02</span>
              <div>
                <h2>Care Requirements</h2>
                <p>Describe the type of assistance needed</p>
              </div>
            </div>

            <div className="request-field">
              <label>Type of Care Required *</label>
              <select
                name="careType"
                value={formData.careType}
                onChange={handleChange}
                required
              >
                <option value="">Select care type</option>
                <option>Elderly Care</option>
                <option>Patient Care</option>
                <option>Post-Surgery Care</option>
                <option>Dementia Care</option>
                <option>Disability Support</option>
                <option>General Home Assistance</option>
                <option>Other</option>
              </select>
            </div>

            <div className="request-field">
              <label>Detailed Care Description *</label>
              <textarea
                name="description"
                placeholder="Describe the patient's care needs, daily assistance requirements and any relevant information..."
                value={formData.description}
                onChange={handleChange}
                rows="5"
                required
              />
            </div>

            <div className="request-field">
              <label>Preferred Caregiver Skills</label>
              <input
                type="text"
                name="skills"
                placeholder="Example: Patient handling, mobility support, elderly care"
                value={formData.skills}
                onChange={handleChange}
              />
            </div>

          </section>

          {/* SCHEDULE */}
          <section className="request-section">

            <div className="request-section-heading">
              <span>03</span>
              <div>
                <h2>Schedule and Duration</h2>
                <p>When and for how long is care required?</p>
              </div>
            </div>

            <div className="request-form-grid">

              <div className="request-field">
                <label>Preferred Schedule *</label>
                <select
                  name="schedule"
                  value={formData.schedule}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select schedule</option>
                  <option>Full Time</option>
                  <option>Part Time</option>
                  <option>Day Shift</option>
                  <option>Night Shift</option>
                  <option>24 Hour Care</option>
                  <option>Flexible</option>
                </select>
              </div>

              <div className="request-field">
                <label>Expected Start Date *</label>
                <input
                  type="date"
                  name="startDate"
                  min={new Date().toISOString().split('T')[0]}
                  value={formData.startDate}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="request-field">
                <label>Expected Duration *</label>
                <select
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select duration</option>
                  <option>Less than 1 week</option>
                  <option>1–4 weeks</option>
                  <option>1–3 months</option>
                  <option>3–6 months</option>
                  <option>More than 6 months</option>
                  <option>Long Term</option>
                </select>
              </div>

              <div className="request-field">
                <label>Hours Required Per Day</label>
                <select
                  name="hours"
                  value={formData.hours}
                  onChange={handleChange}
                >
                  <option value="">Select hours</option>
                  <option>4 Hours</option>
                  <option>6 Hours</option>
                  <option>8 Hours</option>
                  <option>12 Hours</option>
                  <option>24 Hours</option>
                  <option>Flexible</option>
                </select>
              </div>
<div className="request-field">
  <label>Minimum Caregiver Experience (Years)</label>
  <input
    type="number"
    name="minimumExperience"
    min="0"
    placeholder="Example: 3"
    value={formData.minimumExperience}
    onChange={handleChange}
  />
</div>

<div className="request-field">
  <label>Required Days</label>
  <input
    type="text"
    name="requiredDays"
    placeholder="Example: Monday, Tuesday, Wednesday"
    value={formData.requiredDays}
    onChange={handleChange}
  />
</div>
            </div>

          </section>

          {/* LOCATION AND PREFERENCE */}
          <section className="request-section">

            <div className="request-section-heading">
              <span>04</span>
              <div>
                <h2>Location and Preferences</h2>
                <p>Help us identify caregivers in your area</p>
              </div>
            </div>

            <div className="request-form-grid">

              <div className="request-field">
                <label>Care Location *</label>
                <input
                  type="text"
                  name="location"
                  placeholder="Enter city, area or locality"
                  value={formData.location}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="request-field">
                <label>Caregiver Gender Preference</label>
                <select
                  name="caregiverPreference"
                  value={formData.caregiverPreference}
                  onChange={handleChange}
                >
                  <option>No preference</option>
                  <option>Male</option>
                  <option>Female</option>
                </select>
              </div>
<div className="request-field">
  <label>Preferred Languages</label>
  <input
    type="text"
    name="preferredLanguages"
    placeholder="Example: Bengali, Hindi, English"
    value={formData.preferredLanguages}
    onChange={handleChange}
  />
</div>

<div className="request-field">
  <label>Required Certifications</label>
  <input
    type="text"
    name="requiredCertifications"
    placeholder="Example: First Aid, Basic Nursing"
    value={formData.requiredCertifications}
    onChange={handleChange}
  />
</div>
            </div>

            <div className="request-field">
              <label>Additional Instructions</label>
              <textarea
                name="instructions"
                placeholder="Any other preferences or information you want our HR team to know..."
                value={formData.instructions}
                onChange={handleChange}
                rows="3"
              />
            </div>

          </section>

          {/* SUBMIT */}
          <div className="request-submit-area">

            <p>
              By submitting, you confirm that the information
              provided is accurate to the best of your knowledge.
              Our HR personnel will review your request.
            </p>

            <div className="request-submit-buttons">
              <Link to="/client-home" className="request-cancel-btn">
                Cancel
              </Link>

              <button type="submit" className="request-submit-btn">
                Submit Care Request →
              </button>
            </div>

          </div>

        </form>

      </main>

    </div>
  );
}

export default ClientRequest;
