import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!name || !email || !password || !confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
       "https://placementiq-backend-production.up.railway.app/api/users/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: name,
            email: email,
            password: password,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Registration failed");
      }

      const user = await response.json();

      console.log("Registered user:", user);

      setSuccess("Account created successfully!");

      setTimeout(() => {
        navigate("/login");
      }, 1000);
    } catch (error) {
      console.error("Registration error:", error);
      setError("Could not create account. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">

      {/* LEFT SIDE */}
      <div className="auth-visual register-visual">

        <Link to="/" className="auth-brand">
          <span className="brand-icon">P</span>

          <span>
            Placement<span>IQ</span>
          </span>
        </Link>

        <div className="auth-visual-content">

          <span className="auth-eyebrow">
            START YOUR JOURNEY
          </span>

          <h2>
            Build your path.
            <br />
            <span>Prepare with purpose.</span>
          </h2>

          <p>
            Create your Placement IQ account and turn your resume
            into a personalized preparation strategy for your target role.
          </p>

          <div className="auth-mini-stats">

            <div>
              <strong>01</strong>
              <span>Select your role</span>
            </div>

            <div>
              <strong>02</strong>
              <span>Analyze your resume</span>
            </div>

            <div>
              <strong>03</strong>
              <span>Prepare smarter</span>
            </div>

          </div>

        </div>

        <div className="auth-visual-footer">
          <span>PLACEMENT IQ</span>
          <span>AI-POWERED CAREER PREPARATION</span>
        </div>

      </div>


      {/* RIGHT SIDE */}
      <div className="auth-form-side">

        <Link to="/" className="mobile-auth-brand">
          <span className="brand-icon">P</span>
          Placement<span>IQ</span>
        </Link>

        <div className="auth-form-container">

          <div className="auth-heading">

            <span>GET STARTED</span>

            <h1>Create your account</h1>

            <p>
              Start building your personalized placement strategy.
            </p>

          </div>


          <form
            onSubmit={handleRegister}
            className="auth-form"
          >

            {/* NAME */}
            <div className="form-group">

              <label>Full name</label>

              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

            </div>


            {/* EMAIL */}
            <div className="form-group">

              <label>Email address</label>

              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

            </div>


            {/* PASSWORDS */}
            <div className="form-row">

              <div className="form-group">

                <label>Password</label>

                <input
                  type="password"
                  placeholder="Create password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />

              </div>


              <div className="form-group">

                <label>Confirm password</label>

                <input
                  type="password"
                  placeholder="Confirm password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />

              </div>

            </div>


            {/* ERROR */}
            {error && (
              <div className="form-error">
                <span>!</span>
                {error}
              </div>
            )}


            {/* SUCCESS */}
            {success && (
              <div className="form-success">
                <span>✓</span>
                {success}
              </div>
            )}


            {/* BUTTON */}
            <button
              type="submit"
              className="auth-submit"
              disabled={loading}
            >
              {loading
                ? "Creating account..."
                : "Create Account"}

              {!loading && <span>→</span>}
            </button>

          </form>


          <div className="auth-divider">
            <span>ALREADY A MEMBER?</span>
          </div>


          <p className="auth-bottom-text">
            Already have an account?{" "}
            <Link to="/login">
              Login
            </Link>
          </p>


          <Link to="/" className="auth-back">
            ← Back to homepage
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Register;