
function CaregiverSection() {
  return (
    <section className="caregiver-section" id="how">
      <div className="caregiver-text">
        <p className="small-heading">BUILT FOR REAL CAREGIVERS</p>

        <h2>
          No professional resume?
          No problem.
        </h2>

        <p>
          Caregivers can create their profile using
          simple selections instead of writing a
          traditional resume.
        </p>

        <p>
          Skills, experience, languages, certifications
          and availability are converted into structured
          HR information.
        </p>

        <a href="/dashboard" className="primary-btn">
          See HR Dashboard →
        </a>
      </div>

      <div className="caregiver-form">
        <div className="form-header">
          <b>Caregiver Profile</b>
          <span>Step 2 of 3</span>
        </div>

        <label>What type of care can you provide?</label>

        <div className="chips">
          <span className="selected">✓ Elderly Care</span>
          <span>Dementia Care</span>
          <span className="selected">✓ Feeding</span>
          <span>Mobility Assistance</span>
        </div>

        <label>Years of Experience</label>

        <div className="input-box">5 Years</div>

        <label>Preferred Shift</label>

        <div className="chips">
          <span className="selected">✓ Night</span>
          <span>Morning</span>
          <span>Afternoon</span>
        </div>

        <button className="primary-btn full-btn">
          Continue →
        </button>
      </div>
    </section>
  );
}

export default CaregiverSection;
