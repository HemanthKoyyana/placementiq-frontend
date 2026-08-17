import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Analyze() {
  const navigate = useNavigate();

  const [selectedRole, setSelectedRole] = useState("");
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const jobRoles = [
    {
      id: "software-engineer",
      title: "Software Engineer",
      description: "Build scalable applications and software systems.",
    },
    {
      id: "java-developer",
      title: "Java Developer",
      description: "Build Java, Spring Boot and backend applications.",
    },
    {
      id: "frontend-developer",
      title: "Frontend Developer",
      description: "Create modern and responsive web experiences.",
    },
    {
      id: "backend-developer",
      title: "Backend Developer",
      description: "Design APIs, databases and server-side systems.",
    },
    {
      id: "ai-ml-engineer",
      title: "AI / ML Engineer",
      description:
        "Build intelligent systems using AI and machine learning.",
    },
    {
      id: "data-analyst",
      title: "Data Analyst",
      description: "Turn data into insights that support decisions.",
    },
  ];

  const handleFileChange = (event) => {
    const file = event.target.files[0];

    if (!file) {
      return;
    }

    setError("");

    if (file.type !== "application/pdf") {
      setError("Please upload a PDF resume.");
      setResume(null);
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Resume must be less than 5 MB.");
      setResume(null);
      return;
    }

    setResume(file);
  };

  const handleAnalyze = async () => {
    if (!selectedRole) {
      setError("Please select a job role.");
      return;
    }

    if (!resume) {
      setError("Please upload your resume.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const formData = new FormData();

      formData.append("file", resume);
      formData.append("role", selectedRole);

      console.log("Sending resume to backend...");
      console.log("Role:", selectedRole);
      console.log("Resume:", resume.name);

      const response = await fetch(
        "https://placementiq-backend-production.up.railway.app/api/resume/analyze",
        {
          method: "POST",
          body: formData,
        }
      );

      const responseText = await response.text();

      console.log("Backend response:", responseText);

      if (!response.ok) {
        throw new Error(
          responseText || `Server returned ${response.status}`
        );
      }

      let result;

      try {
        result = JSON.parse(responseText);
      } catch {
        result = responseText;
      }

      console.log("Gemini analysis result:", result);

      localStorage.setItem(
        "analysisResult",
        JSON.stringify(result)
      );

      localStorage.setItem(
        "selectedRole",
        selectedRole
      );

      navigate("/results");
    } catch (err) {
      console.error("Resume analysis failed:", err);

      setError(
        err.message ||
          "Something went wrong while analyzing your resume."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="analyze-page">

      {/* ================= NAVBAR ================= */}

      <nav className="analyze-navbar">

        <Link to="/dashboard" className="analyze-brand">
          <span className="analyze-brand-icon">P</span>

          <span className="analyze-brand-name">
            Placement<span>IQ</span>
          </span>
        </Link>

        <div className="analyze-nav-right">

          <div className="analyze-nav-status">
            <span></span>
            AI Resume Analyzer
          </div>

          <Link
            to="/dashboard"
            className="analyze-dashboard-link"
          >
            ← Dashboard
          </Link>

        </div>

      </nav>


      {/* ================= MAIN ================= */}

      <main className="analyze-container">

        {/* ================= HERO ================= */}

        <section className="analyze-hero">

          <div className="analyze-eyebrow">
            PLACEMENT IQ / RESUME ANALYSIS
          </div>

          <h1>
            Turn your resume into
            <br />
            <span>a placement strategy.</span>
          </h1>

          <p>
            Select your target role and upload your resume.
            Placement IQ will analyze your profile, identify
            skill gaps and show you exactly what to improve.
          </p>

        </section>


        {/* ================= PROGRESS ================= */}

        <div className="analyze-progress">

          <div className="analyze-progress-item active">
            <div className="progress-dot"></div>

            <div className="progress-content">
              <strong>Target role</strong>
              <span>Choose your goal</span>
            </div>
          </div>

          <div className="progress-line"></div>

          <div
            className={
              resume
                ? "analyze-progress-item active"
                : "analyze-progress-item"
            }
          >
            <div className="progress-dot"></div>

            <div className="progress-content">
              <strong>Resume</strong>
              <span>Upload your PDF</span>
            </div>
          </div>

          <div className="progress-line"></div>

          <div className="analyze-progress-item">
            <div className="progress-dot"></div>

            <div className="progress-content">
              <strong>Analysis</strong>
              <span>Get your results</span>
            </div>
          </div>

        </div>


        {/* ================= ROLE SECTION ================= */}

        <section className="analyze-section">

          <div className="analyze-section-header">

            <div className="section-header-text">

              <span className="section-label">
                TARGET ROLE
              </span>

              <h2>
                What role are you targeting?
              </h2>

              <p>
                Choose the position you want Placement IQ
                to evaluate your resume against.
              </p>

            </div>

          </div>


          <div className="role-grid">

            {jobRoles.map((role) => {

              const isSelected =
                selectedRole === role.title;

              return (
                <button
                  key={role.id}
                  type="button"
                  className={
                    isSelected
                      ? "role-card selected"
                      : "role-card"
                  }
                  onClick={() => {
                    setSelectedRole(role.title);
                    setError("");
                  }}
                >

                  <div className="role-card-header">

                    <div className="role-indicator">
                      {isSelected ? "✓" : ""}
                    </div>

                    {isSelected && (
                      <div className="role-check">
                        ✓
                      </div>
                    )}

                  </div>


                  <div className="role-card-content">

                    <h3>
                      {role.title}
                    </h3>

                    <p>
                      {role.description}
                    </p>

                  </div>


                  <div className="role-card-footer">

                    <span>
                      {isSelected
                        ? "Selected"
                        : "Select role"}
                    </span>

                    <span className="role-arrow">
                      {isSelected ? "✓" : "↗"}
                    </span>

                  </div>

                </button>
              );
            })}

          </div>

        </section>


        {/* ================= RESUME SECTION ================= */}

        <section className="analyze-section resume-section">

          <div className="analyze-section-header">

            <div className="section-header-text">

              <span className="section-label">
                RESUME
              </span>

              <h2>
                Upload your resume
              </h2>

              <p>
                Upload the PDF you currently use when
                applying for internships or jobs.
              </p>

            </div>

          </div>


          <label
            className={
              resume
                ? "resume-upload resume-selected"
                : "resume-upload"
            }
          >

            <input
              type="file"
              accept=".pdf,application/pdf"
              onChange={handleFileChange}
            />

            {resume ? (

              <div className="resume-file">

                <div className="resume-file-icon">
                  PDF
                </div>

                <div className="resume-file-info">

                  <strong>
                    {resume.name}
                  </strong>

                  <span>
                    {(resume.size / 1024 / 1024).toFixed(2)}
                    {" MB • PDF selected"}
                  </span>

                </div>

                <div className="resume-file-check">
                  ✓
                </div>

              </div>

            ) : (

              <div className="resume-empty">

                <div className="upload-icon">
                  ↑
                </div>

                <div>

                  <h3>
                    Drop your resume here
                  </h3>

                  <p>
                    or <strong>browse files</strong>
                  </p>

                  <span>
                    PDF only • Maximum 5 MB
                  </span>

                </div>

              </div>

            )}

          </label>

        </section>


        {/* ================= SUMMARY ================= */}

        {selectedRole && (

          <div className="analysis-summary">

            <div className="summary-icon">
              ✓
            </div>

            <div className="summary-item">

              <span>
                TARGET ROLE
              </span>

              <strong>
                {selectedRole}
              </strong>

            </div>

            {resume && (
              <div className="summary-divider"></div>
            )}

            {resume && (

              <div className="summary-resume">

                <span>
                  RESUME
                </span>

                <strong>
                  {resume.name}
                </strong>

              </div>

            )}

          </div>

        )}


        {/* ================= ERROR ================= */}

        {error && (

          <div className="analysis-error">

            <div className="error-icon">
              !
            </div>

            <div>

              <strong>
                Something needs your attention
              </strong>

              <span>
                {error}
              </span>

            </div>

          </div>

        )}


        {/* ================= ACTION ================= */}

        <section className="analyze-action">

          <div className="action-copy">

            <span>
              READY WHEN YOU ARE
            </span>

            <h2>
              See where you stand.
            </h2>

            <p>
              Your personalized placement analysis
              will be generated from your resume and
              target role.
            </p>

          </div>


          <button
            type="button"
            className="analyze-submit"
            onClick={handleAnalyze}
            disabled={loading}
          >

            {loading ? (

              <>
                <span className="loading-spinner"></span>
                Analyzing Resume...
              </>

            ) : (

              <>
                Analyze My Resume
                <span>→</span>
              </>

            )}

          </button>

        </section>


        {/* ================= LOADING ================= */}

        {loading && (

          <div className="analysis-loading">

            <span className="loading-pulse"></span>

            <p>
              AI is analyzing your resume.
              This may take a few moments...
            </p>

          </div>

        )}

      </main>

    </div>
  );
}

export default Analyze;