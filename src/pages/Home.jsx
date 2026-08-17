import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-page">

      {/* ================= NAVBAR ================= */}
      <nav className="main-navbar">

        <Link to="/" className="brand">
          <span className="brand-icon">P</span>

          <span className="brand-name">
            Placement<span className="brand-accent">IQ</span>
          </span>
        </Link>

        <div className="navbar-links">
          <a href="#how-it-works">How it works</a>
          <a href="#features">Features</a>
          <a href="#about">About</a>
        </div>

        <div className="navbar-actions">
          <Link to="/login" className="text-button">
            Login
          </Link>

          <Link to="/register" className="primary-button nav-cta">
            Get Started
            <span>↗</span>
          </Link>
        </div>

      </nav>


      {/* ================= HERO ================= */}
      <main>

        <section className="home-hero">

          <div className="hero-background-grid" />
          <div className="hero-orb hero-orb-one" />
          <div className="hero-orb hero-orb-two" />

          <div className="hero-left">

            <div className="hero-pill">
              <span className="live-dot" />
              AI-POWERED CAREER INTELLIGENCE
            </div>

            <h1>
              Your resume.
              <br />
              Your <span>strategy.</span>
              <br />
              Your placement.
            </h1>

            <p className="hero-text">
              Placement IQ analyzes your resume against your target role,
              reveals your skill gaps, builds your learning roadmap, and
              helps you prepare for the interview.
            </p>

            <div className="hero-buttons">

              <Link
                to="/register"
                className="primary-button hero-main-button"
              >
                <span>Analyze My Resume</span>
                <span className="button-arrow">→</span>
              </Link>

              <a
                href="#how-it-works"
                className="secondary-button"
              >
                <span className="play-icon">▶</span>
                <span>See how it works</span>
              </a>

            </div>


            {/* PROCESS INDICATOR */}
            <div className="hero-trust">

              <div className="trust-item">
                <div className="trust-number">01</div>

                <div>
                  <strong>Choose</strong>
                  <span>your target role</span>
                </div>
              </div>

              <div className="trust-line" />

              <div className="trust-item">
                <div className="trust-number">02</div>

                <div>
                  <strong>Upload</strong>
                  <span>your resume</span>
                </div>
              </div>

              <div className="trust-line" />

              <div className="trust-item">
                <div className="trust-number">03</div>

                <div>
                  <strong>Discover</strong>
                  <span>your roadmap</span>
                </div>
              </div>

            </div>

          </div>


          {/* ================= PRODUCT PREVIEW ================= */}
          <div className="hero-visual">

            <div className="visual-glow" />

            <div className="floating-card floating-card-top">

              <span className="floating-check">✓</span>

              <div>
                <strong>Resume analyzed</strong>
                <span>Just now</span>
              </div>

            </div>


            <div className="analysis-window">

              <div className="window-top">

                <div className="window-brand">
                  <span className="mini-brand-icon">P</span>
                  <span>Placement IQ</span>
                </div>

                <div className="window-status">
                  <span />
                  AI Analysis
                </div>

              </div>


              <div className="window-content">

                {/* TARGET ROLE */}
                <div className="preview-heading">

                  <div>
                    <span className="mini-label">
                      TARGET ROLE
                    </span>

                    <strong>
                      Software Engineer
                    </strong>
                  </div>

                  <span className="preview-menu">
                    •••
                  </span>

                </div>


                {/* MATCH SCORE */}
                <div className="match-panel">

                  <div className="match-information">

                    <span className="mini-label">
                      ROLE MATCH
                    </span>

                    <div className="match-score">
                      82<span>%</span>
                    </div>

                    <div className="match-status">
                      <span className="green-dot" />
                      Strong match
                    </div>

                  </div>

                  <div className="mini-circle">
                    <div className="mini-circle-inner">
                      82%
                    </div>
                  </div>

                </div>


                <div className="progress-background">
                  <div className="progress-fill" />
                </div>


                {/* SKILL ANALYSIS */}
                <div className="preview-section">

                  <div className="preview-section-header">
                    <span>SKILL ANALYSIS</span>
                    <span>5 skills</span>
                  </div>

                  <div className="mini-skills">

                    <span className="skill-good">
                      ✓ Java
                    </span>

                    <span className="skill-good">
                      ✓ Spring Boot
                    </span>

                    <span className="skill-good">
                      ✓ SQL
                    </span>

                    <span className="skill-warning">
                      ! Docker
                    </span>

                    <span className="skill-missing">
                      + AWS
                    </span>

                  </div>

                </div>


                {/* ROADMAP */}
                <div className="roadmap-preview">

                  <div className="roadmap-preview-header">
                    <span>LEARNING ROADMAP</span>
                    <span>View all →</span>
                  </div>


                  <div className="roadmap-step">

                    <div className="roadmap-step-number active">
                      01
                    </div>

                    <div className="roadmap-step-info">
                      <strong>
                        Strengthen REST APIs
                      </strong>

                      <span>
                        Backend fundamentals
                      </span>
                    </div>

                    <span className="step-check">
                      ✓
                    </span>

                  </div>


                  <div className="roadmap-step">

                    <div className="roadmap-step-number">
                      02
                    </div>

                    <div className="roadmap-step-info">
                      <strong>
                        Learn Docker
                      </strong>

                      <span>
                        Deployment fundamentals
                      </span>
                    </div>

                  </div>


                  <div className="roadmap-step">

                    <div className="roadmap-step-number">
                      03
                    </div>

                    <div className="roadmap-step-info">
                      <strong>
                        Prepare interviews
                      </strong>

                      <span>
                        Role-specific questions
                      </span>
                    </div>

                  </div>

                </div>

              </div>

            </div>


            <div className="floating-card floating-card-bottom">

              <div className="floating-icon">
                ↑
              </div>

              <div>
                <strong>Skill gap detected</strong>
                <span>3 areas to improve</span>
              </div>

            </div>

          </div>

        </section>


        {/* ================= HOW IT WORKS ================= */}
        <section
          id="how-it-works"
          className="home-section process-section"
        >

          <div className="section-heading">

            <span className="section-eyebrow">
              01 / HOW IT WORKS
            </span>

            <h2>
              Know exactly
              <br />
              <span>what comes next.</span>
            </h2>

            <p>
              Placement IQ turns your resume into a clear,
              actionable preparation plan.
            </p>

          </div>


          <div className="process-grid">

            <div className="process-card">

              <div className="process-card-top">
                <span className="process-number">01</span>
                <span className="process-arrow">↗</span>
              </div>

              <div className="process-icon role-icon">
                🎯
              </div>

              <h3>Select your role</h3>

              <p>
                Choose the job role you are preparing for,
                such as Software Engineer, Java Developer,
                or AI/ML Engineer.
              </p>

            </div>


            <div className="process-card">

              <div className="process-card-top">
                <span className="process-number">02</span>
                <span className="process-arrow">↗</span>
              </div>

              <div className="process-icon resume-icon">
                📄
              </div>

              <h3>Upload your resume</h3>

              <p>
                Upload your PDF resume and let the AI
                understand your skills, projects,
                education and experience.
              </p>

            </div>


            <div className="process-card">

              <div className="process-card-top">
                <span className="process-number">03</span>
                <span className="process-arrow">↗</span>
              </div>

              <div className="process-icon analysis-icon">
                🧠
              </div>

              <h3>Get your analysis</h3>

              <p>
                See your role match, matched skills,
                missing skills, weaknesses and
                improvement suggestions.
              </p>

            </div>


            <div className="process-card">

              <div className="process-card-top">
                <span className="process-number">04</span>
                <span className="process-arrow">↗</span>
              </div>

              <div className="process-icon roadmap-icon">
                🚀
              </div>

              <h3>Prepare smarter</h3>

              <p>
                Follow your personalized roadmap and
                practice interview questions based
                on your target role.
              </p>

            </div>

          </div>

        </section>


        {/* ================= FEATURES ================= */}
        <section
          id="features"
          className="home-section features-section"
        >

          <div className="section-heading">

            <span className="section-eyebrow">
              02 / FEATURES
            </span>

            <h2>
              One platform.
              <br />
              <span>Your complete preparation.</span>
            </h2>

            <p>
              Everything you need to understand your
              current position and move closer to your
              target role.
            </p>

          </div>


          <div className="feature-grid">

            {/* FEATURE 01 */}
            <div className="feature-card feature-main">

              <div className="feature-card-header">

                <div className="feature-icon blue">
                  AI
                </div>

                <span>01</span>

              </div>

              <div className="feature-content">

                <h3>AI Resume Analysis</h3>

                <p>
                  Understand how closely your resume matches
                  the skills expected for your selected role.
                  Get a clear picture of where you currently stand.
                </p>

              </div>

              <div className="feature-preview resume-preview">

                <div className="preview-line wide" />
                <div className="preview-line" />
                <div className="preview-line short" />

                <div className="preview-tags">
                  <span>Java</span>
                  <span>Spring</span>
                  <span>SQL</span>
                  <span>REST</span>
                </div>

              </div>

            </div>


            {/* FEATURE 02 */}
            <div className="feature-card">

              <div className="feature-card-header">

                <div className="feature-icon cyan">
                  ↗
                </div>

                <span>02</span>

              </div>

              <h3>Skill Gap Detection</h3>

              <p>
                Quickly identify the skills you already have
                and the ones you need to improve.
              </p>

              <div className="gap-preview">

                <span className="gap-good">
                  Java
                </span>

                <span className="gap-good">
                  SQL
                </span>

                <span className="gap-warning">
                  Docker
                </span>

                <span className="gap-missing">
                  AWS
                </span>

              </div>

            </div>


            {/* FEATURE 03 */}
            <div className="feature-card">

              <div className="feature-card-header">

                <div className="feature-icon purple">
                  ◎
                </div>

                <span>03</span>

              </div>

              <h3>Learning Roadmap</h3>

              <p>
                Get an ordered learning path based on
                your missing skills and target role.
              </p>

              <div className="timeline-preview">

                <div>
                  <span>01</span>
                  REST APIs
                </div>

                <div>
                  <span>02</span>
                  Docker
                </div>

                <div>
                  <span>03</span>
                  System Design
                </div>

              </div>

            </div>


            {/* FEATURE 04 */}
            <div className="feature-card feature-main">

              <div className="feature-card-header">

                <div className="feature-icon green">
                  Q
                </div>

                <span>04</span>

              </div>

              <div className="feature-content">

                <h3>Interview Practice</h3>

                <p>
                  Practice questions generated around your
                  resume, projects and selected job role,
                  so you prepare for what you may actually face.
                </p>

              </div>

              <div className="question-preview">

                <span>Q1</span>

                <p>
                  Explain the architecture of your project.
                </p>

              </div>

            </div>

          </div>

        </section>


        {/* ================= ABOUT ================= */}
        <section
          id="about"
          className="about-section"
        >

          <div className="about-box">

            <div className="about-left">

              <span className="about-label">
                03 / ABOUT PLACEMENT IQ
              </span>

              <h2>
                Stop wondering
                <br />
                <span>what to prepare next.</span>
              </h2>

            </div>


            <div className="about-right">

              <p>
                Placement IQ is built to give students
                a clear picture of their current placement
                readiness and a practical path toward
                their target job.
              </p>

              <Link
                to="/register"
                className="primary-button"
              >
                Start Your Journey
                <span>→</span>
              </Link>

            </div>

          </div>

        </section>

      </main>


      {/* ================= FOOTER ================= */}
      <footer className="home-footer">

        <div className="footer-brand">

          <span className="brand-icon">
            P
          </span>

          <span className="brand-name">
            Placement<span className="brand-accent">IQ</span>
          </span>

        </div>

        <p>
          AI-powered career preparation for the next generation.
        </p>

        <span className="footer-copy">
          © 2026 Placement IQ
        </span>

      </footer>

    </div>
  );
}

export default Home;