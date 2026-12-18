import "../style/home.scss";
import { useInterview } from "../hook/useinterview";
import { useRef, useState } from "react";
import { useNavigate } from "react-router";

const HomePage = () => {
  const { loading, generateReport, reports } = useInterview();

  const [jobDescription, setJobDescription] = useState("");
  const [selfDescription, setSelfDescription] = useState("");
  const resumeInputRef = useRef();

  const navigate = useNavigate();

  const handleSubmit = async () => {
    const resumeFile = resumeInputRef.current.files[0];
    const data = await generateReport({
      jobDescription,
      selfDescription,
      resumeFile,
    });
    navigate(`/interview/${data._id}`);
  };

  return (
    <main className="home">
      <div className="home-shell">
        <header className="page-heading">
          <span className="eyebrow">AI-POWERED CAREER PREP</span>
          <h1>
            Create your custom <span>Interview Plan</span>
          </h1>
          <p>
            Share the role and a little about yourself. We’ll build a focused
            plan to help you walk into your next interview with confidence.
          </p>
        </header>

        <section className="interview-card" aria-label="Interview plan details">
          <div className="interview-input-group">
            <section className="job-panel" aria-labelledby="job-title">
              <div className="section-heading">
                <span className="section-icon job-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M4 7.5h16v12H4zM9 7.5V5h6v2.5M4 11h16m-10 0v2h4v-2" />
                  </svg>
                </span>
                <div>
                  <h2 id="job-title">Target job description</h2>
                  <span className="required-tag">Required</span>
                </div>
              </div>
              <label className="visually-hidden" htmlFor="jobDescription">
                Target job description
              </label>
              <textarea
                onChange={(e) => {
                  setJobDescription(e.target.value);
                }}
                name="jobDescription"
                id="jobDescription"
                maxLength={5000}
                required
                placeholder="Paste the full job description here...\n\ne.g. Senior Frontend Engineer at a growing product team. Include responsibilities, qualifications, and the skills they’re looking for."
              />
              <div className="field-note">
                <span>
                  Include responsibilities and qualifications for the best
                  results.
                </span>
                <span className="character-count">Up to 5,000 characters</span>
              </div>
            </section>

            <section className="profile-panel" aria-labelledby="profile-title">
              <div className="section-heading profile-heading">
                <span className="section-icon profile-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0" />
                  </svg>
                </span>
                <h2 id="profile-title">Your profile</h2>
              </div>

              <div className="input-group resume-group">
                <div className="field-label-row">
                  <label htmlFor="resume">Upload resume</label>
                  <span className="optional-tag">Optional</span>
                </div>
                <label htmlFor="resume" className="file-label">
                  <span className="upload-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none">
                      <path d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M5 15v4h14v-4" />
                    </svg>
                  </span>
                  <strong>Click to choose a file</strong>
                  <span>PDF or DOCX (max. 5MB)</span>
                </label>
                <input
                  ref={resumeInputRef}
                  className="visually-hidden file-input"
                  type="file"
                  name="resume"
                  id="resume"
                  accept=".pdf,.doc,.docx"
                />
              </div>

              <div className="or-divider">
                <span>OR</span>
              </div>

              <div className="input-group description-group">
                <div className="field-label-row">
                  <label htmlFor="selfDescription">
                    Quick self-description
                  </label>
                  <span className="optional-tag">Optional</span>
                </div>
                <textarea
                  onChange={(e) => setSelfDescription(e.target.value)}
                  name="selfDescription"
                  id="selfDescription"
                  placeholder="Briefly describe your experience, key skills, and years of experience. Tell us what makes you stand out..."
                />
              </div>

              <p className="profile-hint">
                <span aria-hidden="true">i</span>
                Add a resume or self-description to personalize your plan.
              </p>
            </section>
          </div>

          <footer className="card-footer">
            <p className="privacy-note">
              <span aria-hidden="true">✦</span> Your information stays private
            </p>
            <button
              onClick={handleSubmit}
              className="button primary-button"
              type="button"
              disabled={loading}
              aria-busy={loading}
            >
              {loading ? (
                "Generating your plan..."
              ) : (
                <>
                  <span aria-hidden="true">✦</span>
                  Generate My Interview Plan
                  <span className="button-arrow" aria-hidden="true">
                    →
                  </span>
                </>
              )}
            </button>
          </footer>
        </section>

        {/* Recent Reports */}
        {reports.length > 0 && (
          <section
            className="recent-reports"
            aria-labelledby="recent-reports-title"
          >
            <div className="recent-reports-heading">
              <span className="eyebrow">YOUR PREVIOUS PREPARATION</span>
              <h2 id="recent-reports-title">Recent Reports</h2>
            </div>
            <ul className="report-list">
              {reports.map((report) => (
                <li key={report._id} className="report-item">
                  <a href={`/interview/${report._id}`}>
                    <span>{report.title}</span>
                    <span className="report-open" aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
        <nav className="page-footer" aria-label="Footer">
          <a href="#privacy">Privacy</a>
          <a href="#terms">Terms</a>
          <a href="#help">Help center</a>
        </nav>
      </div>
    </main>
  );
};

export default HomePage;
