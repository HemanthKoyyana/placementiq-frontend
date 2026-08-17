import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="dashboard-page">

      {/* ================= NAVBAR ================= */}

      <nav className="dashboard-navbar">

        <Link to="/" className="dashboard-brand">

          <span className="dashboard-brand-icon">
            P
          </span>

          <span className="dashboard-brand-name">
            Placement<span>IQ</span>
          </span>

        </Link>

        <div className="dashboard-nav-right">

          <div className="dashboard-user">

            <div className="dashboard-avatar">
              {(user?.name || "S").charAt(0).toUpperCase()}
            </div>

            <div className="dashboard-user-info">
              <span>Welcome</span>
              <strong>
                {user?.name || "Student"}
              </strong>
            </div>

          </div>

          <button
            className="dashboard-logout"
            onClick={handleLogout}
          >
            Logout
          </button>

        </div>

      </nav>


      {/* ================= MAIN ================= */}

      <main className="dashboard-content">


        {/* ================= HEADER ================= */}

        <section className="dashboard-heading">

          <div className="dashboard-heading-left">

            <span className="dashboard-eyebrow">
              YOUR PLACEMENT COMMAND CENTER
            </span>

            <h1>
              Welcome back,
              <br />
              <span>{user?.name || "Student"}.</span>
            </h1>

            <p>
              Your next opportunity starts with knowing where
              you stand and what to improve.
            </p>

          </div>

          <Link
            to="/analyze"
            className="dashboard-analyze-button"
          >
            Analyze My Resume
            <span>→</span>
          </Link>

        </section>


        {/* ================= HERO ================= */}

        <section className="dashboard-hero">

          <div className="dashboard-hero-background"></div>

          <div className="dashboard-hero-content">

            <div className="dashboard-hero-label">
              <span></span>
              PLACEMENT IQ ANALYSIS
            </div>

            <h2>
              Know your position.
              <br />
              <span>Own your next move.</span>
            </h2>

            <p>
              Upload your resume and select a target role.
              Placement IQ will analyze your profile and
              turn the results into a practical preparation plan.
            </p>

            <Link
              to="/analyze"
              className="dashboard-primary-button"
            >
              Start Resume Analysis
              <span>→</span>
            </Link>

          </div>


          {/* ================= SCORE PREVIEW ================= */}

          <div className="dashboard-score-card">

            <div className="score-card-top">

              <span>
                ROLE MATCH
              </span>

              <div className="score-status">
                NOT ANALYZED
              </div>

            </div>

            <div className="dashboard-score">
              ?
              <span>/100</span>
            </div>

            <p>
              Complete your first analysis
              to unlock your placement score.
            </p>

            <div className="score-placeholder">

              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>

            </div>

          </div>

        </section>


        {/* ================= QUICK STATS ================= */}

        <section className="dashboard-stats">

          <div className="dashboard-stat">

            <div className="stat-icon">
              ✓
            </div>

            <div className="dashboard-stat-content">
              <strong>Resume</strong>
              <span>Ready to analyze</span>
            </div>

          </div>


          <div className="dashboard-stat">

            <div className="stat-icon">
              ◇
            </div>

            <div className="dashboard-stat-content">
              <strong>Skill Gaps</strong>
              <span>Unlocked after analysis</span>
            </div>

          </div>


          <div className="dashboard-stat">

            <div className="stat-icon">
              ◎
            </div>

            <div className="dashboard-stat-content">
              <strong>Roadmap</strong>
              <span>Personalized for you</span>
            </div>

          </div>


          <div className="dashboard-stat">

            <div className="stat-icon">
              Q
            </div>

            <div className="dashboard-stat-content">
              <strong>Interview</strong>
              <span>Role-specific practice</span>
            </div>

          </div>

        </section>


        {/* ================= TOOLS ================= */}

        <section className="dashboard-tools">

          <div className="dashboard-section-heading">

            <div>

              <span>
                YOUR PLACEMENT TOOLKIT
              </span>

              <h2>
                Everything starts here.
              </h2>

            </div>

            <p>
              Complete the analysis to unlock
              your personalized preparation tools.
            </p>

          </div>


          <div className="dashboard-cards">


            {/* ================= RESUME ================= */}

            <div className="dashboard-card dashboard-card-active">

              <div className="dashboard-card-header">

                <div className="dashboard-card-title">
                  RESUME
                </div>

                <span className="dashboard-card-badge available">
                  AVAILABLE
                </span>

              </div>


              <div className="dashboard-card-icon">
                ↑
              </div>


              <h3>
                Resume Analysis
              </h3>

              <p>
                Find out how closely your resume matches
                your target role and discover your strongest
                and weakest areas.
              </p>


              <Link to="/analyze">
                Start Analysis
                <span>→</span>
              </Link>

            </div>


            {/* ================= SKILL GAP ================= */}

            <div className="dashboard-card">

              <div className="dashboard-card-header">

                <div className="dashboard-card-title">
                  SKILL GAP
                </div>

                <span className="dashboard-card-badge">
                  UNLOCKS NEXT
                </span>

              </div>


              <div className="dashboard-card-icon locked">
                ◇
              </div>


              <h3>
                Skill Gap
              </h3>

              <p>
                See which technical and professional skills
                you already have and which ones your target
                role requires.
              </p>


              <span className="dashboard-card-locked">
                Available after analysis
              </span>

            </div>


            {/* ================= ROADMAP ================= */}

            <div className="dashboard-card">

              <div className="dashboard-card-header">

                <div className="dashboard-card-title">
                  ROADMAP
                </div>

                <span className="dashboard-card-badge">
                  UNLOCKS NEXT
                </span>

              </div>


              <div className="dashboard-card-icon locked">
                ◎
              </div>


              <h3>
                Learning Roadmap
              </h3>

              <p>
                Follow a personalized sequence of topics
                designed around your missing skills and
                target job.
              </p>


              <span className="dashboard-card-locked">
                Available after analysis
              </span>

            </div>


            {/* ================= INTERVIEW ================= */}

            <div className="dashboard-card">

              <div className="dashboard-card-header">

                <div className="dashboard-card-title">
                  INTERVIEW
                </div>

                <span className="dashboard-card-badge">
                  UNLOCKS NEXT
                </span>

              </div>


              <div className="dashboard-card-icon locked">
                Q
              </div>


              <h3>
                Interview Practice
              </h3>

              <p>
                Practice questions based on your resume,
                projects and the requirements of your
                selected role.
              </p>


              <span className="dashboard-card-locked">
                Available after analysis
              </span>

            </div>

          </div>

        </section>


        {/* ================= HOW IT WORKS ================= */}

        <section className="dashboard-info">

          <div className="dashboard-info-content">

            <span>
              YOUR PREPARATION PATH
            </span>

            <h2>
              One resume.
              <br />
              <span>A clearer direction.</span>
            </h2>

            <p>
              Placement IQ takes your existing profile and
              compares it against the role you want. Instead
              of guessing what to learn next, you get a
              structured path based on your actual gaps.
            </p>

          </div>


          <div className="dashboard-journey">

            <div className="journey-item active">

              <div className="journey-icon">
                ✓
              </div>

              <div className="journey-content">
                <strong>
                  Select your role
                </strong>

                <span>
                  Choose your target position
                </span>
              </div>

            </div>


            <div className="journey-line"></div>


            <div className="journey-item">

              <div className="journey-icon">
                ↑
              </div>

              <div className="journey-content">
                <strong>
                  Upload resume
                </strong>

                <span>
                  Let AI understand your profile
                </span>
              </div>

            </div>


            <div className="journey-line"></div>


            <div className="journey-item">

              <div className="journey-icon">
                ◇
              </div>

              <div className="journey-content">
                <strong>
                  Discover your gaps
                </strong>

                <span>
                  Understand what to improve
                </span>
              </div>

            </div>


            <div className="journey-line"></div>


            <div className="journey-item">

              <div className="journey-icon">
                →
              </div>

              <div className="journey-content">
                <strong>
                  Prepare smarter
                </strong>

                <span>
                  Follow your personalized roadmap
                </span>
              </div>

            </div>

          </div>

        </section>


        {/* ================= FINAL CTA ================= */}

        <section className="dashboard-final-cta">

          <div>

            <span>
              READY TO BEGIN?
            </span>

            <h2>
              Your placement preparation
              <br />
              starts with one analysis.
            </h2>

          </div>

          <Link
            to="/analyze"
            className="dashboard-final-button"
          >
            Analyze My Resume
            <span>→</span>
          </Link>

        </section>

      </main>

    </div>
  );
}

export default Dashboard;