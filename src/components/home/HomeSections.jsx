import { Link } from "react-router-dom";
import {
  ArrowRight,
  Building2,
  HandHeart,
  HeartHandshake,
  Images,
  LayoutDashboard,
  LifeBuoy,
  PawPrint,
  Search,
} from "lucide-react";
import miloImg from "../../assets/milo.jpeg";
import miloBeforeImg from "../../assets/miloBefore.jpg";
import Reveal from "./Reveal";
import "./HomeSections.css";

const HOW_IT_WORKS_STEPS = [
  {
    number: "01",
    tag: "Browse",
    title: "Discover",
    description:
      "Filter dogs, cats, and small companions by temperament, care needs, and shelter location.",
    cta: "Explore pets",
    to: "/pets",
    icon: Search,
    tone: "blue",
  },
  {
    number: "02",
    tag: "Apply",
    title: "Match",
    description:
      "Share your home setup, daily routine, and pet preferences in one guided adoption application.",
    cta: "Start adoption",
    to: "/adoption",
    icon: HeartHandshake,
    tone: "coral",
  },
  {
    number: "03",
    tag: "Track",
    title: "Adopt",
    description:
      "Follow your application progress, saved favourites, and upcoming care notes in one place.",
    cta: "Open dashboard",
    to: "/adoption/dashboard",
    icon: LayoutDashboard,
    tone: "lavender",
  },
];

const BEYOND_ADOPTION_CARDS = [
  {
    title: "Shelters",
    description:
      "Browse local partner shelters, current capacity, and contact details across your region.",
    cta: "View shelters",
    to: "/shelters/list",
    icon: Building2,
  },
  {
    title: "Rescue",
    description:
      "Submit an urgent rescue request with location and condition details for an animal in need.",
    cta: "Request rescue",
    to: "/rescue",
    icon: LifeBuoy,
  },
  {
    title: "Foster",
    description:
      "Offer a calm temporary home while recovering pets socialize and prepare for adoption.",
    cta: "Become a foster",
    to: "/shelters/foster",
    icon: HandHeart,
  },
  {
    title: "Community",
    description:
      "Read recovery journeys, adoption updates, and care insights shared across PawConnect.",
    cta: "Visit gallery",
    to: "/community/gallery",
    icon: Images,
  },
];

export default function HomeSections() {
  return (
    <div className="paw-home-sections">
      {/* Section A — How it works */}
      <section className="paw-section paw-how" aria-labelledby="home-how-title">
        <div className="paw-container">
          <Reveal>
            <header className="paw-section__head">
              <span className="paw-kicker">How it works</span>
              <h2 id="home-how-title" className="paw-section__title">
                From first hello to <span className="paw-accent">forever home.</span>
              </h2>
              <p className="paw-lead">
                Three clear steps to discover pets looking for care, submit an application, and stay updated.
              </p>
            </header>
          </Reveal>

          <div className="paw-how__grid">
            {HOW_IT_WORKS_STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.title} delay={index * 75} className="paw-how__reveal">
                  <Link
                    to={step.to}
                    className={`paw-how-card paw-how-card--${step.tone}`}
                  >
                    <div className="paw-how-card__top">
                      <span className="paw-how-card__icon" aria-hidden="true">
                        <Icon size={20} strokeWidth={2} />
                      </span>
                      <span className="paw-how-card__tag">{step.tag}</span>
                    </div>

                    <span className="paw-how-card__num" aria-hidden="true">
                      {step.number}
                    </span>

                    <h3 className="paw-how-card__title">{step.title}</h3>
                    <p className="paw-how-card__desc">{step.description}</p>

                    <span className="paw-how-card__cta">
                      <span>{step.cta}</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section B — Beyond adoption */}
      <section
        className="paw-section paw-band paw-beyond"
        aria-labelledby="home-beyond-title"
      >
        <div className="paw-container">
          <Reveal>
            <header className="paw-section__head">
              <span className="paw-kicker paw-kicker--light">Beyond adoption</span>
              <h2 id="home-beyond-title" className="paw-section__title">
                Every animal deserves <span className="paw-accent">a second chance.</span>
              </h2>
              <p className="paw-lead">
                Explore nearby shelters, coordinate a rescue, volunteer as a foster, or connect with the community.
              </p>
            </header>
          </Reveal>

          <div className="paw-beyond__grid">
            {BEYOND_ADOPTION_CARDS.map((card, index) => {
              const Icon = card.icon;
              return (
                <Reveal key={card.title} delay={index * 70} className="paw-beyond__reveal">
                  <Link to={card.to} className="paw-beyond-card">
                    <span className="paw-beyond-card__icon" aria-hidden="true">
                      <Icon size={20} strokeWidth={2} />
                    </span>
                    <h3 className="paw-beyond-card__title">{card.title}</h3>
                    <p className="paw-beyond-card__desc">{card.description}</p>
                    <span className="paw-beyond-card__cta">
                      <span>{card.cta}</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section C — Rescue stories */}
      <section
        className="paw-section paw-stories"
        aria-labelledby="home-stories-title"
      >
        <div className="paw-container">
          <div className="paw-stories__grid">
            <Reveal className="paw-stories__content">
              <span className="paw-kicker paw-kicker--coral">Rescue stories</span>
              <h2 id="home-stories-title" className="paw-section__title">
                Every rescue has a <span className="paw-accent">happy ending</span> in sight.
              </h2>
              <p className="paw-lead">
                See how shelter care, rehabilitation, and foster homes help injured and nervous animals recover their confidence.
              </p>
              <div className="paw-stories__actions">
                <Link to="/community/gallery" className="paw-btn paw-btn--primary">
                  <span>Explore gallery</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link to="/community/reviews" className="paw-btn paw-btn--ghost">
                  Read reviews
                </Link>
              </div>
            </Reveal>

            <Reveal delay={100} className="paw-stories__media">
              <div className="paw-stories__visual">
                <figure className="paw-stories__figure paw-stories__figure--main">
                  <img
                    src={miloImg}
                    alt="Milo, a golden retriever rescued and rehabilitated with PawConnect, resting happily inside a car"
                    className="paw-stories__img"
                  />
                  <figcaption className="paw-stories__caption">
                    <span className="paw-stories__caption-tag">Milo · Rescue &amp; rehab</span>
                    <span className="paw-stories__caption-text">
                      From roadside rescue intake to recovery in foster care.
                    </span>
                  </figcaption>
                </figure>

                <figure className="paw-stories__figure paw-stories__figure--inset">
                  <img
                    src={miloBeforeImg}
                    alt="Milo on intake day, muddy and needing veterinary care prior to rehabilitation"
                    className="paw-stories__inset-img"
                  />
                  <figcaption className="paw-stories__inset-label">Intake day</figcaption>
                </figure>

                <div className="paw-stories__stamp" aria-hidden="true">
                  <svg
                    className="paw-stories__stamp-ring"
                    viewBox="0 0 120 120"
                    width="116"
                    height="116"
                  >
                    <defs>
                      <path
                        id="paw-stories-stamp-path"
                        d="M 60, 60 m -43, 0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0"
                      />
                    </defs>
                    <text className="paw-stories__stamp-text">
                      <textPath href="#paw-stories-stamp-path" startOffset="0%">
                        EVERY PET DESERVES A HOME ·{" "}
                      </textPath>
                    </text>
                  </svg>
                  <span className="paw-stories__stamp-icon">
                    <PawPrint size={20} strokeWidth={2} />
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section D — CTA */}
      <section className="paw-section paw-cta" aria-labelledby="home-cta-title">
        <div className="paw-container">
          <Reveal>
            <div className="paw-cta-card paw-band">
              <div className="paw-cta-card__copy">
                <h2 id="home-cta-title" className="paw-cta-card__title">
                  Small actions. <span className="paw-accent">Lasting impact.</span>
                </h2>
                <p className="paw-lead">
                  Adopt a companion, share a foster home, or contribute supplies and medical support for local shelters.
                </p>
              </div>
              <div className="paw-cta-card__actions">
                <Link to="/pets" className="paw-btn paw-btn--light">
                  <span>Browse pets</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link to="/community/donations" className="paw-btn paw-btn--outline-light">
                  Support a donation
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
