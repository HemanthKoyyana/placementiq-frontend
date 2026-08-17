import React from "react";
import { useNavigate } from "react-router-dom";
import "./Results.css";

function Results() {
  const navigate = useNavigate();

  const selectedRole =
    localStorage.getItem("selectedRole") || "Selected Role";

  const storedResult = localStorage.getItem("analysisResult");

  let result = null;

  try {
    result = storedResult ? JSON.parse(storedResult) : null;
  } catch (error) {
    console.error("Could not read analysis result:", error);
  }

  if (!result) {
    return (
      <div className="results-page">
        <nav className="results-navbar">
          <div className="logo">
            <span className="logo-mark">P</span>
            <span>
              Placement <span className="logo-iq">IQ</span>
            </span>
          </div>

          <button
            className="results-back-button"
            onClick={() => navigate("/dashboard")}
          >
            ← Dashboard
          </button>
        </nav>

        <main className="results-empty">
          <h1>No analysis found</h1>

          <p>
            Please analyze your resume first to see your placement
            readiness results.
          </p>

          <button
            className="analyze-again-button"
            onClick={() => navigate("/analyze")}
          >
            Analyze My Resume →
          </button>
        </main>
      </div>
    );
  }

  const matchPercentage = Number(result.matchPercentage) || 0;

  const matchedSkills = Array.isArray(result.matchedSkills)
    ? result.matchedSkills
    : [];

  const partialSkills = Array.isArray(result.partialSkills)
    ? result.partialSkills
    : [];

  const missingSkills = Array.isArray(result.missingSkills)
    ? result.missingSkills
    : [];

  const strengths = Array.isArray(result.resumeStrengths)
    ? result.resumeStrengths
    : [];

  const weaknesses = Array.isArray(result.resumeWeaknesses)
    ? result.resumeWeaknesses
    : [];

  const improvements = Array.isArray(result.improvements)
    ? result.improvements
    : [];

  const roadmap = Array.isArray(result.learningRoadmap)
    ? result.learningRoadmap
    : [];

  const interviewQuestions = Array.isArray(result.interviewQuestions)
    ? result.interviewQuestions
    : [];

  return (
    <div className="results-page">

      {/* NAVBAR */}
      <nav className="results-navbar">

        <div className="logo">
          <span className="logo-mark">P</span>

          <span>
            Placement <span className="logo-iq">IQ</span>
          </span>
        </div>

        <button
          className="results-back-button"
          onClick={() => navigate("/dashboard")}
        >
          ← Dashboard
        </button>

      </nav>

      <main className="results-container">

        {/* HEADER */}
        <section className="results-header">

          <span>PLACEMENT IQ — AI ANALYSIS</span>

          <h1>
            Your Placement
            <strong> Readiness</strong>
          </h1>

          <p>
            AI analysis for your target role:
            <strong> {selectedRole}</strong>
          </p>

        </section>


        {/* SCORE */}
        <section className="result-score-card">

          <div className="score-information">

            <span className="result-label">
              ROLE MATCH
            </span>

            <h2>
              {matchPercentage}%
            </h2>

            <p className="match-level">
              {result.matchLevel || "Analysis Complete"}
            </p>

          </div>

          <div
            className="score-circle"
            style={{
              "--score": `${matchPercentage}%`,
            }}
          >
            <span>{matchPercentage}%</span>
          </div>

        </section>


        {/* SUMMARY */}
        <section className="result-card">

          <div className="card-heading">
            <span className="card-number">01</span>

            <div>
              <span className="card-label">
                AI ASSESSMENT
              </span>

              <h2>Resume Summary</h2>
            </div>
          </div>

          <p className="summary-text">
            {result.summary ||
              "No summary was returned by the AI analysis."}
          </p>

        </section>


        {/* SKILLS */}
        <div className="result-grid">

          {/* MATCHED */}
          <section className="result-card skill-card">

            <div className="skill-card-title">
              <span className="skill-dot matched"></span>

              <h2>Matched Skills</h2>
            </div>

            {matchedSkills.length > 0 ? (
              <div className="skill-list">
                {matchedSkills.map((skill, index) => (
                  <span key={index} className="skill matched-skill">
                    {skill}
                  </span>
                ))}
              </div>
            ) : (
              <p className="empty-text">
                No matched skills returned.
              </p>
            )}

          </section>


          {/* PARTIAL */}
          <section className="result-card skill-card">

            <div className="skill-card-title">
              <span className="skill-dot partial"></span>

              <h2>Partially Matched</h2>
            </div>

            {partialSkills.length > 0 ? (
              <div className="skill-list">
                {partialSkills.map((skill, index) => (
                  <span key={index} className="skill partial-skill">
                    {skill}
                  </span>
                ))}
              </div>
            ) : (
              <p className="empty-text">
                No partially matched skills.
              </p>
            )}

          </section>


          {/* MISSING */}
          <section className="result-card skill-card">

            <div className="skill-card-title">
              <span className="skill-dot missing"></span>

              <h2>Missing Skills</h2>
            </div>

            {missingSkills.length > 0 ? (
              <div className="skill-list">
                {missingSkills.map((skill, index) => (
                  <span key={index} className="skill missing-skill">
                    {skill}
                  </span>
                ))}
              </div>
            ) : (
              <p className="empty-text">
                No missing skills identified.
              </p>
            )}

          </section>

        </div>


        {/* STRENGTHS */}
        <section className="result-card">

          <div className="card-heading">
            <span className="card-number">02</span>

            <div>
              <span className="card-label">
                WHAT YOU DO WELL
              </span>

              <h2>Resume Strengths</h2>
            </div>
          </div>

          {strengths.length > 0 ? (
            <div className="bullet-list strengths-list">
              {strengths.map((strength, index) => (
                <div key={index} className="bullet-item">
                  <span>✓</span>
                  <p>{strength}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="empty-text">
              No strengths returned.
            </p>
          )}

        </section>


        {/* WEAKNESSES */}
        <section className="result-card">

          <div className="card-heading">
            <span className="card-number">03</span>

            <div>
              <span className="card-label">
                AREAS TO IMPROVE
              </span>

              <h2>Resume Weaknesses</h2>
            </div>
          </div>

          {weaknesses.length > 0 ? (
            <div className="bullet-list">
              {weaknesses.map((weakness, index) => (
                <div key={index} className="bullet-item">
                  <span>!</span>
                  <p>{weakness}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="empty-text">
              No weaknesses returned.
            </p>
          )}

        </section>


        {/* IMPROVEMENTS */}
        <section className="result-card">

          <div className="card-heading">
            <span className="card-number">04</span>

            <div>
              <span className="card-label">
                RESUME IMPROVEMENT
              </span>

              <h2>What You Should Improve</h2>
            </div>
          </div>

          {improvements.length > 0 ? (
            <div className="improvement-list">

              {improvements.map((item, index) => (
                <div
                  className="improvement-item"
                  key={index}
                >
                  <strong>
                    {String(index + 1).padStart(2, "0")}
                  </strong>

                  <p>{item}</p>
                </div>
              ))}

            </div>
          ) : (
            <p className="empty-text">
              No improvement suggestions returned.
            </p>
          )}

        </section>


        {/* ROADMAP */}
        <section className="result-card">

          <div className="card-heading">
            <span className="card-number">05</span>

            <div>
              <span className="card-label">
                YOUR NEXT STEPS
              </span>

              <h2>Learning Roadmap</h2>
            </div>
          </div>

          {roadmap.length > 0 ? (
            <div className="roadmap">

              {roadmap.map((item, index) => {

                const title =
                  typeof item === "string"
                    ? item
                    : item.title || item.skill || item.topic || "Learning Topic";

                const description =
                  typeof item === "string"
                    ? ""
                    : item.description || item.details || "";

                return (
                  <div
                    className="roadmap-item"
                    key={index}
                  >

                    <div className="roadmap-number">
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    <div className="roadmap-content">

                      <h3>{title}</h3>

                      {description && (
                        <p>{description}</p>
                      )}

                    </div>

                  </div>
                );
              })}

            </div>
          ) : (
            <p className="empty-text">
              No learning roadmap returned.
            </p>
          )}

        </section>


        {/* INTERVIEW */}
        <section className="result-card">

          <div className="card-heading">
            <span className="card-number">06</span>

            <div>
              <span className="card-label">
                PREPARE FOR INTERVIEWS
              </span>

              <h2>Interview Practice</h2>
            </div>
          </div>

          {interviewQuestions.length > 0 ? (
            <div className="questions-list">

              {interviewQuestions.map((question, index) => {

                const questionText =
                  typeof question === "string"
                    ? question
                    : question.question ||
                      question.text ||
                      question.title ||
                      "Interview question";

                return (
                  <div
                    className="question"
                    key={index}
                  >

                    <strong>
                      Q{index + 1}
                    </strong>

                    <p>
                      {questionText}
                    </p>

                  </div>
                );
              })}

            </div>
          ) : (
            <p className="empty-text">
              No interview questions returned.
            </p>
          )}

        </section>


        {/* ACTION */}
        <button
          className="analyze-again-button"
          onClick={() => navigate("/analyze")}
        >
          Analyze Another Resume →
        </button>

      </main>

    </div>
  );
}

export default Results;