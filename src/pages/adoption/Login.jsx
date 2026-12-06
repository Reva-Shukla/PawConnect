import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import PawPatternBackground from "../../components/PawPatternBackground";
import miloImg from "../../assets/milo.jpeg";
import "./login.css";

function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState("");

  const handleChange = (e) => {
    if (formError) setFormError("");
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError("");
    // Frontend demo — navigate to user dashboard
    sessionStorage.setItem("pawconnect_demo_authenticated", "true");
    navigate("/adoption/dashboard");
  };

  return (
    <PawPatternBackground intensity="adoption" className="paw-pattern--butter">
      <div className="login-page">
        <div className="auth-split-shell">
          <aside className="auth-visual paw-band" aria-label="PawConnect adoption welcome">
            <div className="auth-visual__copy">
              <span className="paw-kicker paw-kicker--light">PawConnect Account</span>
              <h2 className="auth-visual__title">
                Welcome <span className="paw-accent">home.</span>
              </h2>
              <p className="auth-visual__lead">
                Every companion deserves patience, kindness, and a soft place to land. Sign in to
                revisit your saved pets and adoption progress.
              </p>
            </div>

            <figure className="auth-visual__figure">
              <img
                src={miloImg}
                alt="Milo, a rescued golden retriever resting happily in a car"
                className="auth-visual__img"
              />
              <figcaption className="auth-visual__caption">
                Milo · Rescued &amp; cared for in the PawConnect network
              </figcaption>
            </figure>
          </aside>

          <div className="auth-form-pane">
            <div className="login-card">
              <div className="login-header">
                <span className="paw-kicker paw-kicker--lavender">Member Sign In</span>
                <h1>Welcome Back</h1>
                <p>Sign in to continue to your PawConnect dashboard.</p>
              </div>

              {formError && (
                <p className="auth-inline-error" role="alert">
                  {formError}
                </p>
              )}

              <form className="login-form" onSubmit={handleSubmit}>
                <div className="input-group">
                  <label htmlFor="login-email">Email</label>
                  <input
                    id="login-email"
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="input-group">
                  <label htmlFor="login-password">Password</label>
                  <div className="password-input-wrap">
                    <input
                      id="login-password"
                      type={showPassword ? "text" : "password"}
                      name="password"
                      placeholder="Enter your password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                    />
                    <button
                      type="button"
                      className="password-toggle-btn"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      aria-pressed={showPassword}
                    >
                      {showPassword ? (
                        <EyeOff size={18} strokeWidth={2} aria-hidden="true" />
                      ) : (
                        <Eye size={18} strokeWidth={2} aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="login-options">
                  <label className="remember-me">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                    />
                    Remember me
                  </label>

                  <a href="#" className="forgot-password">
                    Forgot Password?
                  </a>
                </div>

                <button type="submit" className="paw-btn paw-btn--primary login-button">
                  <span>Login</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </form>

              <p className="auth-demo-note">
                Frontend demo sign-in — saves session locally in your browser.
              </p>

              <div className="login-divider">
                <span>OR</span>
              </div>

              <p className="signup-text">
                Don&apos;t have an account?{" "}
                <NavLink to="/adoption/register">Create Account</NavLink>
              </p>
            </div>
          </div>
        </div>
      </div>
    </PawPatternBackground>
  );
}

export default Login;
