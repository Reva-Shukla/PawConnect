import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, HandHeart, PawPrint } from "lucide-react";
import PawPatternBackground from "../../components/PawPatternBackground";
import "./Foster.css";

const INITIAL_FOSTER_FORM = {
  name: "",
  phone: "",
  email: "",
  animalType: "",
  activity: "",
  experience: "",
  message: "",
};

function Foster() {
  const [formData, setFormData] = useState(INITIAL_FOSTER_FORM);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    console.log("Foster/Volunteer application (frontend demo):", formData);
  };

  if (submitted) {
    return (
      <PawPatternBackground
        intensity="adoption"
        className="paw-pattern--butter"
      >
        <div className="foster-page">
          <div className="paw-container">
            <header className="foster-header">
              <span className="paw-kicker paw-kicker--lavender">PawConnect Foster</span>
              <h1>
                Application <span className="paw-accent">Received</span>
              </h1>
              <p className="paw-lead">
                Thank you for your interest in helping shelter animals.
              </p>
            </header>

            <div className="foster-success-wrap">
              <div className="foster-info foster-success-state" role="status">
                <span className="foster-icon foster-icon--success" aria-hidden="true">
                  <CheckCircle2 size={26} strokeWidth={2} />
                </span>
                <h2>We&apos;ve noted your interest, {formData.name || "friend"}!</h2>
                <p className="foster-success-message">
                  A shelter volunteer coordinator can use details for{" "}
                  <strong>{formData.email || "you"}</strong> once live submission is connected.
                </p>
                <p className="foster-demo-note">
                  This is a frontend demonstration. No real application or email has been sent.
                </p>
                <div className="foster-success-actions">
                  <Link to="/shelters" className="paw-btn paw-btn--primary">
                    <span>Back to Shelters</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    className="paw-btn paw-btn--ghost"
                    onClick={() => {
                      setFormData(INITIAL_FOSTER_FORM);
                      setSubmitted(false);
                    }}
                  >
                    Submit another response
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </PawPatternBackground>
    );
  }

  return (
    <PawPatternBackground
      intensity="adoption"
      className="paw-pattern--butter"
    >
      <div className="foster-page">
        <div className="paw-container">
          <header className="foster-header">
            <span className="paw-kicker paw-kicker--lavender">
              PawConnect Foster &amp; Volunteer
            </span>

            <h1>
              Become a <span className="paw-accent">Foster</span>
            </h1>

            <p className="paw-lead">
              Give an animal a safe and loving temporary home while they recover and wait for adoption.
            </p>
          </header>

          <div className="foster-container">
            <form
              className="foster-form"
              onSubmit={handleSubmit}
            >
              <h2>Foster Application</h2>

              <div className="foster-form-row">
                <div className="foster-field">
                  <label htmlFor="foster-name">Your Name</label>
                  <input
                    id="foster-name"
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="foster-field">
                  <label htmlFor="foster-phone">Phone Number</label>
                  <input
                    id="foster-phone"
                    type="tel"
                    name="phone"
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="foster-field">
                <label htmlFor="foster-email">Email</label>
                <input
                  id="foster-email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="foster-form-row">
                <div className="foster-field">
                  <label htmlFor="foster-animal-type">Animal Type</label>
                  <select
                    id="foster-animal-type"
                    name="animalType"
                    value={formData.animalType}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select animal</option>
                    <option value="Dog">Dog</option>
                    <option value="Cat">Cat</option>
                    <option value="Rabbit">Small pet / Rabbit</option>
                    <option value="Bird">Bird</option>
                    <option value="Any">Any animal</option>
                  </select>
                </div>

                <div className="foster-field">
                  <label htmlFor="foster-activity">Preferred Activity</label>
                  <select
                    id="foster-activity"
                    name="activity"
                    value={formData.activity}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select an activity</option>
                    <option value="fostering">Foster care (temporary home)</option>
                    <option value="dog-walking">Dog walking</option>
                    <option value="socialisation">Socialisation sessions</option>
                    <option value="grooming">Grooming support</option>
                    <option value="transport">Animal transportation</option>
                    <option value="supplies">Food &amp; supply support</option>
                  </select>
                </div>
              </div>

              <div className="foster-field">
                <label htmlFor="foster-experience">Previous Experience (Optional)</label>
                <textarea
                  id="foster-experience"
                  name="experience"
                  placeholder="Tell us about your experience with animals..."
                  rows="4"
                  value={formData.experience}
                  onChange={handleChange}
                />
              </div>

              <div className="foster-field">
                <label htmlFor="foster-message">Why do you want to foster?</label>
                <textarea
                  id="foster-message"
                  name="message"
                  placeholder="Tell us why you want to foster..."
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="paw-btn paw-btn--primary foster-submit-btn">
                <span>Submit Application</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>

              <p className="foster-demo-inline">
                This is a frontend demonstration. No real application is submitted.
              </p>
            </form>

            <aside className="foster-info">
              <span className="foster-icon" aria-hidden="true">
                <HandHeart size={24} strokeWidth={2} />
              </span>

              <h2>Why Foster?</h2>

              <p>
                Fostering gives animals a calm temporary home while they recover and wait for their
                forever family.
              </p>

              <div className="foster-box">
                <strong>How it works</strong>
                <p>1. Submit your foster application.</p>
                <p>2. Our team reviews your application.</p>
                <p>3. We match you with an animal.</p>
                <p>4. Give the animal love and care.</p>
              </div>

              <div className="foster-empty-note">
                <PawPrint size={18} strokeWidth={2} aria-hidden="true" />
                <span>
                  No prior foster history required — shelters share care notes before placement.
                </span>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </PawPatternBackground>
  );
}

export default Foster;
