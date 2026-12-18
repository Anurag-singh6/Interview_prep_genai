import { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router";
import "../style/interview.scss";
import { useInterview } from "../hook/useinterview";
import { useAuth } from "../../auth/hooks/useAuth";

const sections = [
  {
    id: "technical",
    label: "Technical questions",
    field: "technicalQuestions",
  },
  {
    id: "behavioral",
    label: "Behavioral questions",
    field: "behavioralQuestions",
  },
  { id: "roadmap", label: "Road map", field: "preparationPlan" },
];

const Interview = ({ report: reportProp }) => {
   const { handleLogout } = useAuth();
  const location = useLocation();
  const { interviewId } = useParams();
  const [activeSection, setActiveSection] = useState("technical");
  const { interviewReports, getReportById, loading, getResumePdf } =
    useInterview();
  const navigationReport =
    reportProp ??
    location.state?.interviewReport ??
    location.state?.report ??
    location.state?.data;


  useEffect(() => {
    if (
      !navigationReport &&
      interviewId &&
      String(interviewReports?._id) !== interviewId
    ) {
      getReportById(interviewId);
    }
  }, [getReportById, interviewId, interviewReports?._id, navigationReport]);

  const report = navigationReport ?? interviewReports;
  const activeSectionInfo = sections.find(({ id }) => id === activeSection);
  const questions = report?.[activeSectionInfo.field] ?? [];
  const skillGaps = report?.skillGaps ?? [];

  const handleLogoutClick = async () => {
    await handleLogout();
  }

  return (
    <main className="interview-page">
      <aside
        className="interview-sidebar interview-navigation"
        aria-label="Interview sections"
      >
        <a className="interview-brand" href="/" aria-label="Prepwise home">
          <span className="brand-mark" aria-hidden="true">
            ✦
          </span>
          <span>prepwise</span>
        </a>

        <div className="sidebar-label">YOUR INTERVIEW KIT</div>
        <nav className="section-nav">
          {sections.map((section, index) => (
            <button
              className={`section-nav-button${
                activeSection === section.id ? " is-active" : ""
              }`}
              key={section.id}
              type="button"
              aria-current={activeSection === section.id ? "page" : undefined}
              onClick={() => setActiveSection(section.id)}
            >
              <span className="nav-number">0{index + 1}</span>
              <span>{section.label}</span>
              {activeSection === section.id && (
                <span className="nav-indicator" aria-hidden="true">
                  ↗
                </span>
              )}
            </button>
          ))}
          <button
            onClick={() => {
              getResumePdf(interviewId);
            }}
            className="button primary-button"
          >
            <svg
              height={"0.8rem"}
              style={{ marginRight: "0.8rem" }}
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M10.6144 17.7956 11.492 15.7854C12.2731 13.9966 13.6789 12.5726 15.4325 11.7942L17.8482 10.7219C18.6162 10.381 18.6162 9.26368 17.8482 8.92277L15.5079 7.88394C13.7092 7.08552 12.2782 5.60881 11.5105 3.75894L10.6215 1.61673C10.2916.821765 9.19319.821767 8.8633 1.61673L7.97427 3.75892C7.20657 5.60881 5.77553 7.08552 3.97685 7.88394L1.63658 8.92277C.868537 9.26368.868536 10.381 1.63658 10.7219L4.0523 11.7942C5.80589 12.5726 7.21171 13.9966 7.99275 15.7854L8.8704 17.7956C9.20776 18.5682 10.277 18.5682 10.6144 17.7956ZM19.4014 22.6899 19.6482 22.1242C20.0882 21.1156 20.8807 20.3125 21.8695 19.8732L22.6299 19.5353C23.0412 19.3526 23.0412 18.7549 22.6299 18.5722L21.9121 18.2532C20.8978 17.8026 20.0911 16.9698 19.6586 15.9269L19.4052 15.3156C19.2285 14.8896 18.6395 14.8896 18.4628 15.3156L18.2094 15.9269C17.777 16.9698 16.9703 17.8026 15.956 18.2532L15.2381 18.5722C14.8269 18.7549 14.8269 19.3526 15.2381 19.5353L15.9985 19.8732C16.9874 20.3125 17.7798 21.1156 18.2198 22.1242L18.4667 22.6899C18.6473 23.104 19.2207 23.104 19.4014 22.6899Z"></path>
            </svg>
            Download Resume
          </button>
          <button onClick={handleLogoutClick} className="button" id="logout-btn">
            <svg
            height={"0.8rem"}
              style={{ marginRight: "0.8rem" }}
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M5 2H19C19.5523 2 20 2.44772 20 3V21C20 21.5523 19.5523 22 19 22H5C4.44772 22 4 21.5523 4 21V3C4 2.44772 4.44772 2 5 2ZM9 11V8L4 12L9 16V13H15V11H9Z"></path>
            </svg>
            Logout
          </button>
        </nav>

        <div className="sidebar-tip">
          <span className="tip-sparkle" aria-hidden="true">
            ✦
          </span>
          <p>Small steps every day lead to confident interviews.</p>
        </div>
      </aside>

      <section className="interview-content" aria-live="polite">
        <header className="content-header">
          <div>
            <span className="content-eyebrow">YOUR PERSONALIZED PREP</span>
            <h1>{activeSectionInfo.label}</h1>
            <p>
              {activeSection === "technical" &&
                "Practice the questions designed around your next role."}
              {activeSection === "behavioral" &&
                "Shape clear, memorable stories from your experience."}
              {activeSection === "roadmap" &&
                "A focused plan to help you prepare, one day at a time."}
            </p>
          </div>
          {Number.isFinite(report?.matchScore) && (
            <div
              className="match-score"
              aria-label={`Profile match score ${report.matchScore}%`}
            >
              <span
                className="score-ring"
                style={{ "--score": `${report.matchScore}%` }}
              >
                <span>
                  {report.matchScore}
                  <small>%</small>
                </span>
              </span>
              <span className="score-caption">role match</span>
            </div>
          )}
        </header>

        {activeSection === "roadmap" ? (
          <div className="roadmap-list">
            {questions.length ? (
              questions.map((day) => (
                <article className="roadmap-card" key={day._id ?? day.day}>
                  <div className="day-marker">
                    DAY <strong>{day.day}</strong>
                  </div>
                  <div className="roadmap-details">
                    <h2>{day.focus}</h2>
                    <ul>
                      {(day.tasks ?? []).map((task, index) => (
                        <li key={`${day.day}-${index}`}>
                          <span aria-hidden="true">✓</span>
                          {task}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))
            ) : (
              <EmptyState
                section={
                  loading ? "preparation plan loading" : "preparation plan"
                }
              />
            )}
          </div>
        ) : (
          <div className="question-list">
            {questions.length ? (
              questions.map((item, index) => (
                <article
                  className="question-card"
                  key={item._id ?? `${activeSection}-${index}`}
                >
                  <div className="question-card-top">
                    <span className="question-index">
                      QUESTION {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="question-type">
                      {activeSection === "technical"
                        ? "TECHNICAL"
                        : "BEHAVIORAL"}
                    </span>
                  </div>
                  <h2>{item.question}</h2>
                  {item.intention && (
                    <div className="question-insight">
                      <span className="insight-icon" aria-hidden="true">
                        ✦
                      </span>
                      <p>
                        <strong>What they’re looking for</strong>
                        {item.intention}
                      </p>
                    </div>
                  )}
                  {item.answer && (
                    <details className="answer-details">
                      <summary>
                        <span>Suggested answer points</span>
                        <span className="details-chevron" aria-hidden="true">
                          ⌄
                        </span>
                      </summary>
                      <p>{item.answer}</p>
                    </details>
                  )}
                </article>
              ))
            ) : (
              <EmptyState
                section={
                  loading
                    ? `${activeSectionInfo.label.toLowerCase()} loading`
                    : activeSectionInfo.label.toLowerCase()
                }
              />
            )}
          </div>
        )}
      </section>

      <aside
        className="interview-sidebar skill-sidebar"
        aria-labelledby="skill-gaps-title"
      >
        <div className="skill-heading">
          <span className="skill-icon" aria-hidden="true">
            ✧
          </span>
          <div>
            <span className="sidebar-label">PERSONALIZED INSIGHTS</span>
            <h2 id="skill-gaps-title">Skill gaps</h2>
          </div>
        </div>
        <p className="skill-intro">
          Topics worth strengthening before your interview.
        </p>

        {skillGaps.length ? (
          <ul className="skill-list">
            {skillGaps.map((gap, index) => (
              <li className="skill-item" key={`${gap.skill}-${index}`}>
                <span className="skill-name">{gap.skill}</span>
                <span
                  className={`severity severity-${(
                    gap.severity ?? "medium"
                  ).toLowerCase()}`}
                >
                  {gap.severity ?? "medium"}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="skill-empty">
            Your skill gap analysis will appear here.
          </p>
        )}

        <div className="skill-note">
          <span aria-hidden="true">↗</span>
          <p>
            Use your road map to turn these topics into a practical study plan.
          </p>
          <button type="button" onClick={() => setActiveSection("roadmap")}>
            View road map <span aria-hidden="true">→</span>
          </button>
        </div>
      </aside>
    </main>
  );
};

const EmptyState = ({ section }) => (
  <div className="empty-state">
    <span aria-hidden="true">✦</span>
    <h2>Your {section} will show up here</h2>
    <p>
      Open this page with an interview report to see your personalized
      preparation.
    </p>
  </div>
);

export default Interview;
