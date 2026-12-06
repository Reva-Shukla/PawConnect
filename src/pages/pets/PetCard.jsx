import { ArrowRight, Heart, X } from "lucide-react";
import dogImage from "../../assets/dog.png";
import catImage from "../../assets/cat.png";

function getHealthTone(health) {
  const h = (health || "").toLowerCase();
  if (h === "healthy") return "ready";
  if (h === "recovering") return "recovering";
  if (h === "under observation") return "lavender";
  if (h === "critical" || h === "medical care") return "medical";
  return "lavender";
}

function getAdoptionTone(readiness) {
  const r = (readiness || "").toLowerCase();
  if (r === "ready for adoption") return "ready";
  if (r === "medical clearance pending") return "recovering";
  if (r === "needs further rehabilitation") return "lavender";
  if (r === "not ready yet") return "medical";
  return "lavender";
}

function getRehabilitation(pet) {
  if (pet.rehabilitation) {
    return {
      progress: Math.max(0, Math.min(100, Number(pet.rehabilitation.progress) || 0)),
      adoptionReadiness: pet.rehabilitation.adoptionReadiness || "Assessment in progress",
      hasData: true,
    };
  }
  return {
    progress: null,
    adoptionReadiness: "Assessment in progress",
    hasData: false,
  };
}

function PetCard({
  pet,
  onViewDetails,
  onDelete,
  isFavorite = false,
  onToggleFavorite,
  isUserAdded = false,
}) {
  const rehab = getRehabilitation(pet);
  const hasSpecialNeeds =
    rehab.hasData &&
    pet.rehabilitation?.specialNeeds &&
    !pet.rehabilitation.specialNeeds.toLowerCase().startsWith("none");

  const handleDeleteClick = (event) => {
    event.stopPropagation();
    onDelete?.(pet.id);
  };

  const handleFavoriteClick = (event) => {
    event.stopPropagation();
    onToggleFavorite?.(pet.id);
  };

  const healthTone = getHealthTone(pet.health);
  const adoptionTone = getAdoptionTone(rehab.adoptionReadiness);
  const vaccinationTone =
    pet.vaccination === "Fully Vaccinated"
      ? "ready"
      : pet.vaccination === "Due for Booster"
        ? "warn"
        : "neutral";

  return (
    <article className="pet-card-item">
      <div className="pet-card-media">
        <img
          src={pet.image}
          alt={pet.name || "Pet"}
          className="pet-card-img"
          loading="lazy"
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src =
              (pet.type || "").toLowerCase() === "cat" ? catImage : dogImage;
          }}
        />

        <span
          className={`pet-status-tag pet-card-gender ${
            pet.gender === "Male" ? "pet-card-gender--male" : "pet-card-gender--female"
          }`}
        >
          {pet.gender || "Unknown"}
        </span>

        {pet.health && (
          <span
            className={`pet-status-tag pet-status-tag--${healthTone} pet-card-health`}
          >
            {pet.health}
          </span>
        )}

        <div className="pet-card-actions-overlay">
          <button
            type="button"
            className={`pet-card-icon-btn ${
              isFavorite ? "pet-card-icon-btn--favorited" : ""
            }`}
            onClick={handleFavoriteClick}
            aria-pressed={isFavorite}
            title={
              isFavorite
                ? `Remove ${pet.name} from favorites`
                : `Add ${pet.name} to favorites`
            }
            aria-label={
              isFavorite
                ? `Remove ${pet.name} from favorites`
                : `Add ${pet.name} to favorites`
            }
          >
            <Heart
              size={17}
              strokeWidth={2.2}
              fill={isFavorite ? "currentColor" : "none"}
              aria-hidden="true"
            />
          </button>

          {isUserAdded && onDelete && (
            <button
              type="button"
              className="pet-card-icon-btn pet-card-icon-btn--delete"
              onClick={handleDeleteClick}
              title={`Delete ${pet.name}`}
              aria-label={`Delete ${pet.name}`}
            >
              <X size={16} strokeWidth={2.4} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <div className="pet-card-body">
        <div className="pet-card-title-row">
          <h3 className="pet-card-name">{pet.name}</h3>
          <span className="pet-status-tag pet-type-badge">{pet.type}</span>
        </div>

        <p className="pet-card-breed">{pet.breed || "Breed unknown"}</p>

        <div className="pet-card-meta">
          <span>
            Age: {pet.age ?? 0}{" "}
            {Number(pet.age) === 1 ? "year" : "years"}
          </span>
          <span>{pet.location || "Location unavailable"}</span>
        </div>

        <p className="pet-card-description">
          {pet.description ||
            `${pet.name || "This pet"} is looking for a loving home.`}
        </p>

        {pet.vaccination && (
          <div className="pet-card-vaccination">
            <span className={`pet-vaccination-text pet-vaccination-text--${vaccinationTone}`}>
              Vaccination: {pet.vaccination}
            </span>
          </div>
        )}

        <div className="pet-card-badges">
          <span className={`pet-status-tag pet-status-tag--${adoptionTone}`}>
            {rehab.adoptionReadiness}
          </span>
          {hasSpecialNeeds && (
            <span
              className="pet-status-tag pet-status-tag--coral"
              title={pet.rehabilitation?.specialNeeds}
            >
              Special needs
            </span>
          )}
        </div>

        {rehab.hasData && (
          <section
            className="recovery-summary"
            aria-label={`${pet.name || "Pet"} recovery progress`}
          >
            <div className="recovery-summary-heading">
              <strong>Recovery Progress</strong>
              <span>{rehab.progress}%</span>
            </div>
            <div
              className="recovery-progress-track"
              role="progressbar"
              aria-label={`${pet.name} recovery: ${rehab.progress}%`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={rehab.progress}
            >
              <div
                className="recovery-progress-fill"
                style={{ width: `${rehab.progress}%` }}
              />
            </div>
          </section>
        )}

        <button
          type="button"
          className="paw-btn paw-btn--primary pet-card-view-btn"
          onClick={() => onViewDetails?.(pet.id)}
        >
          <span>View profile</span>
          <ArrowRight size={15} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

export default PetCard;
