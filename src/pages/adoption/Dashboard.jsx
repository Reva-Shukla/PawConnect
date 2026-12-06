import { Link } from "react-router-dom";
import {
  ArrowRight,
  ClipboardList,
  FileText,
  HandHeart,
  Heart,
  HeartHandshake,
  Home,
  PawPrint,
  Search,
} from "lucide-react";
import { useFavorites } from "../../context/FavoritesContext";
import { PETS } from "../pets/petData";
import PawPatternBackground from "../../components/PawPatternBackground";
import "./Adoption.css";
import "./Dashboard.css";

export default function Dashboard() {
  const { favorites } = useFavorites();
  const savedPets = PETS.filter((p) => favorites.includes(p.id)).slice(0, 4);

  const statTiles = [
    {
      label: "Saved Pets",
      value: favorites.length,
      icon: Heart,
      tone: "coral",
      emptyHint:
        favorites.length === 0
          ? "No pets hearted yet — save favourites while browsing."
          : "Saved locally in this browser.",
      ctaLabel: favorites.length === 0 ? "Browse pets" : "View saved",
      ctaTo: favorites.length === 0 ? "/pets" : "/pets?favorites=true",
    },
    {
      label: "Applications",
      value: 0,
      icon: ClipboardList,
      tone: "blue",
      emptyHint: "No adoption applications tracked in this demo yet.",
      ctaLabel: "Start application",
      ctaTo: "/adoption",
    },
    {
      label: "Fosters",
      value: 0,
      icon: Home,
      tone: "lavender",
      emptyHint: "No foster placements recorded yet.",
      ctaLabel: "Foster guide",
      ctaTo: "/shelters/foster",
    },
    {
      label: "Rescues Reported",
      value: 0,
      icon: PawPrint,
      tone: "coral",
      emptyHint: "No rescue requests logged from this session.",
      ctaLabel: "Report a rescue",
      ctaTo: "/shelters/rescue",
    },
  ];

  return (
    <PawPatternBackground intensity="adoption" className="paw-pattern--butter">
      <div className="dashboard-page">
        <div className="paw-container dashboard-shell">
          {/* Header */}
          <header className="dashboard-header">
            <span className="paw-kicker paw-kicker--coral">My PawConnect</span>
            <h1>
              Welcome back to your <span className="paw-accent">dashboard.</span>
            </h1>
            <p className="paw-lead">
              Keep track of your saved companions and jump quickly into adoption, fostering, or shelter support.
            </p>
            <p className="dashboard-demo-note">
              Frontend demo view — Saved Pets reflect your browser favourites; application, foster, and rescue counts start at 0 without backend persistence.
            </p>
          </header>

          {/* Stats Row */}
          <section className="dashboard-stats" aria-label="Activity summary">
            {statTiles.map((stat) => {
              const Icon = stat.icon;
              return (
                <article
                  key={stat.label}
                  className={`dashboard-stat-card dashboard-stat-card--${stat.tone}`}
                >
                  <div className="dashboard-stat-top">
                    <span className="dashboard-stat-label">{stat.label}</span>
                    <span className="dashboard-stat-icon" aria-hidden="true">
                      <Icon size={18} strokeWidth={2} />
                    </span>
                  </div>
                  <p className="dashboard-stat-number">{stat.value}</p>
                  <p className="dashboard-stat-hint">{stat.emptyHint}</p>
                  <Link to={stat.ctaTo} className="dashboard-stat-link">
                    <span>{stat.ctaLabel}</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </article>
              );
            })}
          </section>

          {/* Quick Actions */}
          <section className="dashboard-section" aria-labelledby="quick-actions-title">
            <div className="dashboard-section-header">
              <h2 id="quick-actions-title">Quick Actions</h2>
            </div>
            <div className="dashboard-actions">
              <Link to="/pets" className="dashboard-action-card">
                <span className="dashboard-action-icon" aria-hidden="true">
                  <Search size={20} strokeWidth={2} />
                </span>
                <div>
                  <strong>Browse Pets</strong>
                  <p>Find your companion</p>
                </div>
              </Link>
              <Link to="/adoption" className="dashboard-action-card">
                <span className="dashboard-action-icon" aria-hidden="true">
                  <FileText size={20} strokeWidth={2} />
                </span>
                <div>
                  <strong>Apply to Adopt</strong>
                  <p>Start an adoption inquiry</p>
                </div>
              </Link>
              <Link to="/shelters/foster" className="dashboard-action-card">
                <span className="dashboard-action-icon" aria-hidden="true">
                  <HandHeart size={20} strokeWidth={2} />
                </span>
                <div>
                  <strong>Become a Foster</strong>
                  <p>Offer a temporary home</p>
                </div>
              </Link>
              <Link to="/community/donations" className="dashboard-action-card">
                <span className="dashboard-action-icon" aria-hidden="true">
                  <HeartHandshake size={20} strokeWidth={2} />
                </span>
                <div>
                  <strong>Support Shelters</strong>
                  <p>Record a pledge or donate items</p>
                </div>
              </Link>
            </div>
          </section>

          {/* Saved Pets */}
          <section className="dashboard-section" aria-labelledby="saved-pets-title">
            <div className="dashboard-section-header">
              <h2 id="saved-pets-title">Saved Pets</h2>
              <Link to="/pets?favorites=true" className="dashboard-view-all">
                <span>View all</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>

            {savedPets.length === 0 ? (
              <div className="dashboard-empty-state">
                <span className="dashboard-empty-icon" aria-hidden="true">
                  <PawPrint size={28} strokeWidth={1.8} />
                </span>
                <h3>No saved pets yet</h3>
                <p>
                  Browse available pets and click the heart icon on any profile to keep your favourites handy here.
                </p>
                <Link to="/pets" className="paw-btn paw-btn--primary">
                  <span>Explore Pets</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            ) : (
              <div className="dashboard-pet-grid">
                {savedPets.map((pet) => (
                  <Link
                    key={pet.id}
                    to={`/pets?search=${encodeURIComponent(pet.name)}`}
                    className="dashboard-pet-card"
                  >
                    {pet.image && (
                      <img
                        src={pet.image}
                        alt={pet.name}
                        className="dashboard-pet-image"
                      />
                    )}
                    <div className="dashboard-pet-info">
                      <strong>{pet.name}</strong>
                      <p>
                        {pet.breed} · {pet.location}
                      </p>
                      <span
                        className={`dashboard-pet-badge ${
                          pet.health?.toLowerCase() === "healthy"
                            ? "badge--healthy"
                            : "badge--other"
                        }`}
                      >
                        {pet.health}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </section>

          {/* Community CTA */}
          <section className="dashboard-community-cta">
            <div className="dashboard-cta-content paw-band">
              <div className="dashboard-cta-copy">
                <span className="paw-kicker paw-kicker--light">Community Hub</span>
                <h2>
                  Stay connected with the <span className="paw-accent">community.</span>
                </h2>
                <p>
                  Read recovery stories, explore member reviews, check shelter supply wishlists, or support local rescues.
                </p>
              </div>
              <Link to="/community/gallery" className="paw-btn paw-btn--light">
                <span>Visit Community Hub</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </section>
        </div>
      </div>
    </PawPatternBackground>
  );
}
