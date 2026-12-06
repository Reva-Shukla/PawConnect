import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import PawPatternBackground from "../../components/PawPatternBackground";
import persianImg from "../../assets/persian.jpg";
import "./Register.css";

function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    terms: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (errorMessage) setErrorMessage("");
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }
    setErrorMessage("");
    // Frontend demo — navigate to user dashboard
    sessionStorage.setItem("pawconnect_demo_authenticated", "true");
    navigate("/adoption/dashboard");
  };

  const hasLiveMismatch =
    Boolean(formData.confirmPassword) &&
    formData.password !== formData.confirmPassword;

  return (
    <PawPatternBackground intensity="adoption" className="paw-pattern--butter">
      <div className="register-page">
        <div className="auth-split-shell auth-split-shell--register">
          <aside className="auth-visual paw-band" aria-label="Join PawConnect">
            <div className="auth-visual__copy">
              <span className="paw-kicker paw-kicker--light">Join PawConnect</span>
              <h2 className="auth-visual__title">
                Welcome <span className="paw-accent">home.</span>
              </h2>
              <p className="auth-visual__lead">
                Create an account to save pets, submit adoption or foster inquiries, and stay
                connected with local animal shelters.
              </p>
            </div>

            <figure className="auth-visual__figure">
              <img
                src={persianImg}
                alt="A blue-eyed Siamese cat looking calmly toward the camera"
                className="auth-visual__img"
              />
              <figcaption className="auth-visual__caption">
                Companions waiting for patient, loving homes
              </figcaption>
            </figure>
          </aside>

          <div className="auth-form-pane">
            <div className="register-card">
              <div className="register-header">
                <span className="paw-kicker paw-kicker--coral">New Member</span>
                <h1>Create Account</h1>
                <p>Join PawConnect and help pets find a loving home.</p>
              </div>

              {errorMessage && (
                <p className="auth-inline-error" role="alert">
                  {errorMessage}
                </p>
              )}

              <form className="register-form" onSubmit={handleSubmit}>
                <div className="register-row">
                  <div className="input-group">
                    <label htmlFor="reg-first-name">First Name</label>
                    <input
                      id="reg-first-name"
                      type="text"
                      name="firstName"
                      placeholder="First name"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="input-group">
                    <label htmlFor="reg-last-name">Last Name</label>
                    <input
                      id="reg-last-name"
                      type="text"
                      name="lastName"
                      placeholder="Last name"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="input-group">
                  <label htmlFor="reg-email">Email</label>
                  <input
                    id="reg-email"
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="input-group">
                  <label htmlFor="reg-phone">Phone Number</label>
                  <input
                    id="reg-phone"
                    type="tel"
                    name="phone"
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="input-group">
                  <label htmlFor="reg-password">Password</label>
                  <div className="password-input-wrap">
                    <input
                      id="reg-password"
                      type={showPassword ? "text" : "password"}
                      name="password"
                      placeholder="Create a password"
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

                <div className="input-group">
                  <label htmlFor="reg-confirm-password">Confirm Password</label>
                  <div className="password-input-wrap">
                    <input
                      id="reg-confirm-password"
                      type={showConfirmPassword ? "text" : "password"}
                      name="confirmPassword"
                      placeholder="Confirm your password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      aria-invalid={hasLiveMismatch || Boolean(errorMessage)}
                      required
                    />
                    <button
                      type="button"
                      className="password-toggle-btn"
                      onClick={() => setShowConfirmPassword((prev) => !prev)}
                      aria-label={
                        showConfirmPassword
                          ? "Hide confirm password"
                          : "Show confirm password"
                      }
                      aria-pressed={showConfirmPassword}
                    >
                      {showConfirmPassword ? (
                        <EyeOff size={18} strokeWidth={2} aria-hidden="true" />
                      ) : (
                        <Eye size={18} strokeWidth={2} aria-hidden="true" />
                      )}
                    </button>
                  </div>
                  {hasLiveMismatch && !errorMessage && (
                    <span className="auth-field-error" role="status">
                      Passwords do not match yet.
                    </span>
                  )}
                </div>

                <label className="terms-checkbox">
                  <input
                    type="checkbox"
                    name="terms"
                    checked={formData.terms}
                    onChange={handleChange}
                    required
                  />
                  <span>
                    I agree to the <a href="#">Terms &amp; Conditions</a>
                  </span>
                </label>

                <button type="submit" className="paw-btn paw-btn--primary register-button">
                  <span>Create Account</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </form>

              <p className="auth-demo-note">
                Frontend demo registration — stores session locally in your browser.
              </p>

              <div className="register-divider">
                <span>OR</span>
              </div>

              <p className="login-text">
                Already have an account?{" "}
                <NavLink to="/adoption/login">Log in</NavLink>
              </p>
            </div>
          </div>
        </div>
      </div>
    </PawPatternBackground>
  );
}

export default Register;
