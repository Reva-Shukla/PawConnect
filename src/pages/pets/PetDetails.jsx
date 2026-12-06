import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Heart, PawPrint } from "lucide-react";
import { useFavorites } from "../../context/useFavorites";
import { PETS } from "./petData";
import "./PetManagement.css";

function ProfileInfoItem({ label, value }) {
  return (
    <div className="profile-info-item">
      <span>{label}</span>
      <strong>{value || "Not recorded"}</strong>
    </div>
  );
}

function PetDetailsView({ pet, onBack, isFavorite, onToggleFavorite }) {
  const original = pet.rehabilitation || {};
  const navigate = useNavigate();

  const [rehab, setRehab] = useState({
    physicalCondition: original.physicalCondition || "Not assessed",
    medicalHistory: original.medicalHistory || "Not recorded",
    behaviour: original.behaviour || "Needs Assessment",
    socialization: original.socialization || "Not assessed",
    training: original.training || "Not started",
    specialNeeds: original.specialNeeds || "None recorded",
    progress: Number(original.progress ?? pet.recoveryProgress ?? 0),
    notes: original.notes || "No updates recorded yet.",
    adoptionReadiness: original.adoptionReadiness || "Assessment in progress",
    milestones: original.milestones || [],
  });

  const [milestoneText, setMilestoneText] = useState("");

  const updateRehab = (field, value) => {
    setRehab((previous) => ({ ...previous, [field]: value }));
  };

  const addMilestone = (event) => {
    event.preventDefault();
    const text = milestoneText.trim();
    if (!text) return;

    setRehab((previous) => ({
      ...previous,
      milestones: [
        ...previous.milestones,
        { id: `${Date.now()}`, title: text, date: new Date().toLocaleDateString() },
      ],
    }));

    setMilestoneText("");
  };

  return (
    <div className="paw-container pet-profile-page">
      <button
        type="button"
        className="paw-btn paw-btn--ghost profile-back-button"
        onClick={onBack}
      >
        <ArrowLeft size={16} aria-hidden="true" />
        <span>Back to Pets</span>
      </button>

      <section className="profile-hero">
        <img src={pet.image} alt={pet.name} className="profile-pet-image" />

        <div className="profile-hero-content">
          <span className="paw-kicker paw-kicker--coral">
            Meet Your Potential Best Friend
          </span>
          <h1>{pet.name}</h1>
          <p className="profile-meta-line">
            {pet.breed} · {pet.type} · {pet.gender}
          </p>
          <p className="profile-meta-line">
            {pet.age} {pet.age === 1 ? "year" : "years"} old · {pet.location}
          </p>
          <p className="profile-shelter">{pet.shelter}</p>

          <span className="pet-status-tag adoption-status-badge">
            {rehab.adoptionReadiness}
          </span>

          <div className="profile-hero-actions">
            {/* Adoption CTA — leads to the adoption form with this pet pre-selected */}
            <button
              type="button"
              className="paw-btn paw-btn--primary"
              onClick={() => navigate(`/adoption?pet=${encodeURIComponent(pet.name)}`)}
            >
              <span>Apply to Adopt {pet.name}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>

            {onToggleFavorite && (
              <button
                type="button"
                className={`paw-btn paw-btn--ghost profile-fav-btn ${
                  isFavorite ? "profile-fav-btn--active" : ""
                }`}
                onClick={() => onToggleFavorite(pet.id)}
                aria-pressed={isFavorite}
              >
                <Heart
                  size={16}
                  strokeWidth={2.2}
                  fill={isFavorite ? "currentColor" : "none"}
                  aria-hidden="true"
                />
                <span>{isFavorite ? "Saved to favourites" : "Add to favourites"}</span>
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="profile-section">
        <h2>About {pet.name}</h2>
        <p>{pet.description || "No description available yet."}</p>
      </section>

      <section className="profile-section">
        <h2>Medical Information</h2>
        <div className="profile-info-grid">
          <ProfileInfoItem label="Overall health" value={pet.health} />
          <ProfileInfoItem label="Physical condition" value={rehab.physicalCondition} />
          <ProfileInfoItem label="Vaccination status" value={pet.vaccination} />
          <ProfileInfoItem label="Last check-up" value={pet.lastCheckup} />
          <ProfileInfoItem label="Medical history" value={rehab.medicalHistory} />
          <ProfileInfoItem label="Special needs" value={rehab.specialNeeds} />
        </div>
      </section>

      <section className="profile-section">
        <h2>Behaviour and Development</h2>
        <div className="profile-info-grid">
          <ProfileInfoItem label="Behaviour assessment" value={rehab.behaviour} />
          <ProfileInfoItem label="Socialization level" value={rehab.socialization} />
          <ProfileInfoItem label="Training progress" value={rehab.training} />
        </div>
      </section>

      <section className="profile-section recovery-profile">
        <div className="recovery-summary-heading">
          <h2>{pet.name}&apos;s Recovery Journey</h2>
          <strong>{rehab.progress}%</strong>
        </div>

        <div
          className="recovery-progress-track"
          role="progressbar"
          aria-label={`${pet.name} recovery progress`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={rehab.progress}
        >
          <div
            className="recovery-progress-fill"
            style={{ width: `${Math.max(0, Math.min(100, rehab.progress))}%` }}
          />
        </div>

        <label className="profile-field">
          Recovery progress: {rehab.progress}%
          <input
            type="range"
            min="0"
            max="100"
            value={rehab.progress}
            onChange={(event) => updateRehab("progress", Number(event.target.value))}
          />
        </label>

        <label className="profile-field">
          Recovery notes
          <textarea
            rows="3"
            value={rehab.notes}
            onChange={(event) => updateRehab("notes", event.target.value)}
          />
        </label>

        <label className="profile-field">
          Adoption readiness
          <select
            value={rehab.adoptionReadiness}
            onChange={(event) => updateRehab("adoptionReadiness", event.target.value)}
          >
            <option>Assessment in progress</option>
            <option>Ready for adoption</option>
            <option>Needs further rehabilitation</option>
            <option>Medical clearance pending</option>
          </select>
        </label>

        <h3>Rehabilitation Milestones</h3>

        {rehab.milestones.length ? (
          <ul className="milestone-list">
            {rehab.milestones.map((milestone, index) => (
              <li key={milestone.id || `${milestone.title}-${index}`}>
                <strong>{milestone.title || milestone}</strong>
                {milestone.date && <span>{milestone.date}</span>}
              </li>
            ))}
          </ul>
        ) : (
          <p>No rehabilitation milestones recorded yet.</p>
        )}

        <form className="milestone-form" onSubmit={addMilestone}>
          <label className="profile-field">
            Add a milestone
            <input
              value={milestoneText}
              onChange={(event) => setMilestoneText(event.target.value)}
              placeholder="e.g. Completed basic socialization"
            />
          </label>
          <button type="submit" className="paw-btn paw-btn--primary milestone-submit-btn">
            Add Milestone
          </button>
        </form>
      </section>

      <section className="profile-section">
        <h2>Adoption Information</h2>
        <div className="profile-info-grid">
          <ProfileInfoItem label="Shelter" value={pet.shelter} />
          <ProfileInfoItem label="Location" value={pet.location} />
          <ProfileInfoItem label="Adoption status" value={rehab.adoptionReadiness} />
        </div>
      </section>
    </div>
  );
}

function PetDetails({ pet: petProp, onBack, isFavorite, onToggleFavorite }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { favorites, toggleFavorite } = useFavorites();

  const resolvedPet = useMemo(() => {
    if (petProp) {
      return petProp;
    }

    if (!id) {
      return null;
    }

    const normalizedId = String(id).trim().toLowerCase();
    return (
      PETS.find((item) => String(item.id).toLowerCase() === normalizedId) || null
    );
  }, [petProp, id]);

  const handleBack = onBack || (() => navigate("/pets"));
  const resolvedIsFavorite =
    typeof isFavorite === "boolean"
      ? isFavorite
      : Boolean(resolvedPet && favorites.includes(resolvedPet.id));
  const handleToggleFavorite = onToggleFavorite || toggleFavorite;

  const isStandaloneRoute = !petProp;

  if (!resolvedPet) {
    return (
      <div className="pet-home">
        <div className="paw-container pet-profile-page">
          <button
            type="button"
            className="paw-btn paw-btn--ghost profile-back-button"
            onClick={handleBack}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Pets</span>
          </button>

          <div className="pet-empty-state" role="status">
            <span className="pet-empty-icon" aria-hidden="true">
              <PawPrint size={28} strokeWidth={1.8} />
            </span>
            <h3>Pet profile not found</h3>
            <p>
              {id
                ? `No pet profile matching "${id}" was found.`
                : "No pet profile was specified."}
            </p>
            <div className="pet-empty-actions">
              <button
                type="button"
                className="paw-btn paw-btn--primary"
                onClick={handleBack}
              >
                <span>Browse Pets</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const content = (
    <PetDetailsView
      key={resolvedPet.id}
      pet={resolvedPet}
      onBack={handleBack}
      isFavorite={resolvedIsFavorite}
      onToggleFavorite={handleToggleFavorite}
    />
  );

  if (isStandaloneRoute) {
    return <div className="pet-home">{content}</div>;
  }

  return content;
}

export default PetDetails;
