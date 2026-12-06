import { useState } from "react";
import { ArrowRight, CheckCircle2, ClipboardCheck, LifeBuoy } from "lucide-react";
import PawPatternBackground from "../../components/PawPatternBackground";
import "./RescueRequest.css";

const INITIAL_FORM_DATA = {
  name: "",
  phone: "",
  area: "",
  location: "",
  animalType: "",
  breed: "",
  vaccination: "",
  description: "",
};

function RescueRequest() {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [formError, setFormError] = useState("");
  const [submittedRequest, setSubmittedRequest] = useState(null);

  const handleChange = (e) => {
    if (formError) setFormError("");
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.phone.trim() ||
      !formData.area.trim() ||
      !formData.location.trim() ||
      !formData.animalType ||
      !formData.breed.trim() ||
      !formData.vaccination ||
      !formData.description.trim()
    ) {
      setFormError("Please complete all required rescue details before submitting.");
      return;
    }

    setFormError("");
    console.log(formData);
    setSubmittedRequest({
      name: formData.name.trim(),
      animalType: formData.animalType,
      area: formData.area.trim(),
      location: formData.location.trim(),
    });
    setFormData(INITIAL_FORM_DATA);
  };

  return (
    <PawPatternBackground
      intensity="adoption"
      className="paw-pattern--butter"
    >
      <div className="rescue-page">
        <div className="paw-container">
          <header className="rescue-header">
            <span className="paw-kicker paw-kicker--coral">PawConnect Rescue</span>
            <h1>
              Request Animal <span className="paw-accent">Rescue</span>
            </h1>
            <p className="paw-lead">
              Help us reach an animal that needs immediate care.
            </p>
          </header>

          <div className="rescue-container">
            <form
              className="rescue-form"
              onSubmit={handleSubmit}
            >
              <h2>Rescue Request Form</h2>

              {formError && (
                <p className="rescue-error" role="alert">
                  {formError}
                </p>
              )}

              {submittedRequest && (
                <div className="rescue-success" role="status">
                  <CheckCircle2 size={20} strokeWidth={2.2} aria-hidden="true" />
                  <div>
                    <strong>Rescue request recorded (frontend demo)</strong>
                    <p>
                      Thank you, {submittedRequest.name}. Details for the {submittedRequest.animalType.toLowerCase()} in {submittedRequest.area} ({submittedRequest.location}) were logged in this demo session — no live shelter dispatch was sent.
                    </p>
                  </div>
                </div>
              )}

              <div className="rescue-form-row">
                <div className="rescue-field">
                  <label htmlFor="rescue-name">Your Name</label>
                  <input
                    id="rescue-name"
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="rescue-field">
                  <label htmlFor="rescue-phone">Phone Number</label>
                  <input
                    id="rescue-phone"
                    type="tel"
                    name="phone"
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="rescue-form-row">
                <div className="rescue-field">
                  <label htmlFor="rescue-area">Area</label>
                  <input
                    id="rescue-area"
                    type="text"
                    name="area"
                    placeholder="Enter your area"
                    value={formData.area}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="rescue-field">
                  <label htmlFor="rescue-location">Location</label>
                  <input
                    id="rescue-location"
                    type="text"
                    name="location"
                    placeholder="Where is the animal?"
                    value={formData.location}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="rescue-form-row">
                <div className="rescue-field">
                  <label htmlFor="rescue-animal-type">Animal Type</label>
                  <select
                    id="rescue-animal-type"
                    name="animalType"
                    value={formData.animalType}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select animal</option>
                    <option value="Dog">Dog</option>
                    <option value="Cat">Cat</option>
                    <option value="Bird">Bird</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="rescue-field">
                  <label htmlFor="rescue-breed">Breed</label>
                  <input
                    id="rescue-breed"
                    type="text"
                    name="breed"
                    placeholder="Enter breed"
                    value={formData.breed}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="rescue-field">
                <label htmlFor="rescue-vaccination">Vaccination Status</label>
                <select
                  id="rescue-vaccination"
                  name="vaccination"
                  value={formData.vaccination}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select vaccination status</option>
                  <option value="Vaccinated">Vaccinated</option>
                  <option value="Partially Vaccinated">
                    Partially Vaccinated
                  </option>
                  <option value="Not Vaccinated">
                    Not Vaccinated
                  </option>
                  <option value="Unknown">Unknown</option>
                </select>
              </div>

              <div className="rescue-field">
                <label htmlFor="rescue-description">Describe the Situation</label>
                <textarea
                  id="rescue-description"
                  name="description"
                  placeholder="Tell us what happened..."
                  rows="5"
                  value={formData.description}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="paw-btn paw-btn--primary rescue-submit-btn">
                <span>Submit Rescue Request</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>

              <p className="rescue-demo-note">
                Frontend demo form — submissions are not dispatched to a live emergency line.
              </p>
            </form>

            <aside className="rescue-info">
              <span className="rescue-icon" aria-hidden="true">
                <LifeBuoy size={24} strokeWidth={2} />
              </span>

              <h2>Need Immediate Help?</h2>

              <p>
                If you find an injured, abandoned, or endangered animal, submit the form with clear
                location details so nearby shelters can review the request.
              </p>

              <div className="info-box">
                <strong>What happens next?</strong>
                <p>1. Your request is received.</p>
                <p>2. Nearby shelters are contacted.</p>
                <p>3. A rescue team assesses the situation.</p>
                <p>4. The animal receives appropriate care.</p>
              </div>

              {!submittedRequest && (
                <div className="rescue-empty-status">
                  <ClipboardCheck size={18} strokeWidth={2} aria-hidden="true" />
                  <span>No rescue request submitted in this session yet.</span>
                </div>
              )}
            </aside>
          </div>
        </div>
      </div>
    </PawPatternBackground>
  );
}

export default RescueRequest;
