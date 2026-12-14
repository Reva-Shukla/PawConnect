import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ArrowLeft, ArrowRight, Building2, LoaderCircle, MapPin, Phone } from "lucide-react";

import PawPatternBackground from "../../components/PawPatternBackground";

import {
  selectShelters,
  selectShelterLoading,
  selectShelterError,
  fetchShelters,
} from "../../redux/slices/shelterSlice";

import "./ShelterList.css";

function getShelterImage(shelter) {
  const candidate =
    shelter?.image || shelter?.imageUrl || shelter?.img || shelter?.photo;
  if (typeof candidate !== "string") {
    return null;
  }
  const trimmed = candidate.trim();
  return trimmed || null;
}

function ShelterImage({ shelter, className, failed, onError, loading }) {
  const image = getShelterImage(shelter);

  if (image && !failed) {
    return (
      <img
        className={className}
        src={image}
        alt={shelter.name}
        loading={loading}
        onError={onError}
      />
    );
  }

  return (
    <div
      className="shelter-image-placeholder"
      role="img"
      aria-label={`${shelter.name} photo unavailable`}
    >
      <span className="shelter-placeholder-icon" aria-hidden="true">
        <Building2 size={24} strokeWidth={1.8} />
      </span>
      <span className="shelter-placeholder-label">Shelter photo unavailable</span>
    </div>
  );
}

function ShelterList() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const loading = useSelector(selectShelterLoading);
  const error = useSelector(selectShelterError);
  const shelters = useSelector(selectShelters);
  const [selectedShelter, setSelectedShelter] = useState(null);
  const [failedImageIds, setFailedImageIds] = useState({});

  useEffect(() => {
    dispatch(fetchShelters());
  }, [dispatch]);

  const markImageFailed = (key) => {
    setFailedImageIds((current) =>
      current[key] ? current : { ...current, [key]: true }
    );
  };

  if (selectedShelter) {
    const selectedKey = selectedShelter.id ?? selectedShelter.name;

    return (
      <PawPatternBackground intensity="shelter">
        <div className="shelter-list-page">
          <div className="paw-container">
            <button
              type="button"
              className="paw-btn paw-btn--ghost back-button"
              onClick={() => setSelectedShelter(null)}
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Back to shelters</span>
            </button>

            <article className="shelter-detail">
              <div className="shelter-detail-image-wrap">
                <ShelterImage
                  shelter={selectedShelter}
                  className="shelter-detail-image"
                  failed={Boolean(failedImageIds[selectedKey])}
                  onError={() => markImageFailed(selectedKey)}
                />
              </div>

              <div className="shelter-detail-content">
                <span className="paw-kicker paw-kicker--lavender">
                  PawConnect Shelter Network
                </span>
                <h1>{selectedShelter.name}</h1>
                <p className="shelter-detail-location">
                  <MapPin size={15} aria-hidden="true" />
                  <span>{selectedShelter.location}</span>
                </p>

                {selectedShelter.description && (
                  <p className="shelter-detail-description">
                    {selectedShelter.description}
                  </p>
                )}

                <dl className="shelter-detail-facts">
                  <div>
                    <dt>Animals</dt>
                    <dd>{selectedShelter.animals}</dd>
                  </div>
                  <div>
                    <dt>Contact</dt>
                    <dd>
                      <a href={`tel:${selectedShelter.contact}`}>
                        {selectedShelter.contact}
                      </a>
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  className="paw-btn paw-btn--primary shelter-browse-button"
                  onClick={() => setSelectedShelter(null)}
                >
                  <span>Browse other shelters</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            </article>
          </div>
        </div>
      </PawPatternBackground>
    );
  }

  return (
    <PawPatternBackground intensity="shelter">
      <div className="shelter-list-page">
        <div className="paw-container">
          <button
            type="button"
            className="paw-btn paw-btn--ghost back-button"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back</span>
          </button>

          <header className="shelter-list-header">
            <span className="paw-kicker paw-kicker--lavender">
              PawConnect Shelter Network
            </span>
            <h1>
              Find a <span className="paw-accent">shelter</span>
            </h1>
            <p className="paw-lead">
              Explore animal shelters, care capacity, and support teams in your area.
            </p>
          </header>

          {loading && (
            <div className="shelter-list-empty" role="status">
              <span className="shelter-empty-icon" aria-hidden="true">
                <LoaderCircle size={26} className="shelter-spinner" />
              </span>
              <h2>Loading shelters...</h2>
              <p>Fetching shelter listings in the PawConnect network.</p>
            </div>
          )}

          {error && (
            <div className="shelter-list-empty shelter-list-empty--error" role="alert">
              <span className="shelter-empty-icon" aria-hidden="true">
                <Building2 size={26} />
              </span>
              <h2>Unable to load shelters</h2>
              <p>{error}</p>
            </div>
          )}

          {!loading && !error && shelters.length > 0 && (
            <div className="shelter-grid">
              {shelters.map((shelter) => {
                const shelterKey = shelter.id ?? shelter.name;

                return (
                  <article className="shelter-card" key={shelterKey}>
                    <div className="shelter-card-image-wrap">
                      <ShelterImage
                        shelter={shelter}
                        className="shelter-card-image"
                        loading="lazy"
                        failed={Boolean(failedImageIds[shelterKey])}
                        onError={() => markImageFailed(shelterKey)}
                      />
                      <span className="shelter-status-tag">
                        {shelter.animals}
                      </span>
                    </div>

                    <div className="shelter-card-content">
                      <h2>{shelter.name}</h2>
                      <p className="shelter-card-location">
                        <span>Location</span>
                        <strong>{shelter.location}</strong>
                      </p>
                      <p className="shelter-card-animals">
                        <span>Animals</span>
                        <strong>{shelter.animals}</strong>
                      </p>
                      <p className="shelter-card-contact">
                        <span>Contact</span>
                        <a href={`tel:${shelter.contact}`}>
                          <Phone size={13} aria-hidden="true" />
                          <span>{shelter.contact}</span>
                        </a>
                      </p>
                      <button
                        type="button"
                        className="paw-btn paw-btn--primary shelter-view-button"
                        onClick={() => {
                          setSelectedShelter(shelter);
                          window.scrollTo(0, 0);
                        }}
                      >
                        <span>View shelter</span>
                        <ArrowRight size={15} aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {!loading && shelters.length === 0 && !error && (
            <div className="shelter-list-empty" role="status">
              <span className="shelter-empty-icon" aria-hidden="true">
                <Building2 size={28} strokeWidth={1.8} />
              </span>
              <h2>No shelters available yet</h2>
              <p>Partner shelter listings will appear here once added.</p>
              <button
                type="button"
                className="paw-btn paw-btn--primary"
                onClick={() => navigate("/shelters")}
              >
                Back to Shelter Hub
              </button>
            </div>
          )}
        </div>
      </div>
    </PawPatternBackground>
  );
}

export default ShelterList;
