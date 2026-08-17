import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");

    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "https://placementiq-backend-production.up.railway.app/api/users/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email,
            password: password,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Login failed");
      }

      const user = await response.json();

      console.log("Logged in user:", user);

      localStorage.setItem("user", JSON.stringify(user));

      navigate("/dashboard");

    } catch (error) {
      console.error("Login error:", error);
      setError("Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">

      {/* LEFT VISUAL PANEL */}
      <section className="auth-visual">

        <div className="auth-visual-glow auth-glow-one"></div>
        <div className="auth-visual-glow auth-glow-two"></div>
        <div className="auth-grid"></div>

        <Link to="/" className="auth-brand">
          <span className="brand-icon">P</span>

          <span className="brand-name">
            Placement<span className="brand-accent">IQ</span>
          </span>
        </Link>


        <div className="auth-visual-content">

          <div className="auth-eyebrow">
            <span></span>
            YOUR PLACEMENT JOURNEY
          </div>

          <h2>
            Know where
            <br />
            you <span>stand.</span>
          </h2>

          <p>
            Analyze your resume, discover your skill gaps and
            prepare for your target role with intelligent,
            AI-powered guidance.
          </p>


          {/* VISUAL SCORE CARD */}
          <div className="auth-preview-card">

            <div className="auth-preview-top">

              <div>
                <span>ROLE MATCH</span>
                <strong>82%</strong>
              </div>

              <div className="auth-preview-circle">
                <div>82</div>
              </div>

            </div>

            <div className="auth-preview-bar">
              <span></span>
            </div>

            <div className="auth-preview-status">
              <span></span>
              Strong match for Software Engineer
            </div>

          </div>


          {/* MINI STATS */}
          <div className="auth-mini-stats">

            <div className="auth-stat">
              <strong>AI</strong>
              <span>Resume Analysis</span>
            </div>

            <div className="auth-stat">
              <strong>Smart</strong>
              <span>Skill Detection</span>
            </div>

            <div className="auth-stat">
              <strong>Personal</strong>
              <span>Roadmap</span>
            </div>

          </div>

        </div>


        <div className="auth-visual-footer">
          <span>PLACEMENT IQ</span>
          <span>AI-POWERED CAREER PREPARATION</span>
        </div>

      </section>


      {/* RIGHT FORM PANEL */}
      <section className="auth-form-side">

        <Link to="/" className="mobile-auth-brand">

          <span className="brand-icon">
            P
          </span>

          <span>
            Placement<span>IQ</span>
          </span>

        </Link>


        <div className="auth-form-container">

          <div className="auth-heading">

            <span className="auth-heading-label">
              WELCOME BACK
            </span>

            <h1>
              Login to your account
            </h1>

            <p>
              Continue your placement preparation.
            </p>

          </div>


          <form
            onSubmit={handleLogin}
            className="auth-form"
          >

            {/* EMAIL */}
            <div className="form-group">

              <label htmlFor="login-email">
                Email address
              </label>

              <div className="input-wrapper">

                <span className="input-icon">
                  @
                </span>

                <input
                  id="login-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />

              </div>

            </div>


            {/* PASSWORD */}
            <div className="form-group">

              <div className="label-row">
                <label htmlFor="login-password">
                  Password
                </label>
              </div>

              <div className="input-wrapper">

                <span className="input-icon">
                  •
                </span>

                <input
                  id="login-password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />

              </div>

            </div>


            {/* ERROR */}
            {error && (
              <div className="form-error">

                <span className="form-error-icon">
                  !
                </span>

                <span>
                  {error}
                </span>

              </div>
            )}


            {/* SUBMIT */}
            <button
              type="submit"
              className="auth-submit"
              disabled={loading}
            >

              <span>
                {loading ? "Signing in..." : "Sign In"}
              </span>

              {!loading && (
                <span className="submit-arrow">
                  →
                </span>
              )}

            </button>

          </form>


          <div className="auth-divider">
            <span></span>
            <small>OR</small>
            <span></span>
          </div>


          <p className="auth-bottom-text">
            Don't have an account?{" "}
            <Link to="/register">
              Create one
            </Link>
          </p>


          <Link
            to="/"
            className="auth-back"
          >
            <span>←</span>
            Back to homepage
          </Link>

        </div>

      </section>

    </div>
  );
}

export default Login;