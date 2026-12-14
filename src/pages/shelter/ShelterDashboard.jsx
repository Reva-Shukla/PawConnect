import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Bell,
  Building2,
  Car,
  Check,
  Dog,
  Footprints,
  HandHeart,
  HeartHandshake,
  Home,
  LifeBuoy,
  Package,
  PawPrint,
  Sparkles,
  Stethoscope,
  Syringe,
  X,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

import PawPatternBackground from "../../components/PawPatternBackground";
import { PETS } from "../pets/petData";
import "./ShelterDashboard.css";

// Pull featured animals from shared dataset to keep data consistent
function getPetByName(name) {
  return PETS.find((p) => p.name === name) || null;
}

// Rehabilitation data derived from shared pet records where available
const buildAnimalEntry = (name, fallback) => {
  const pet = getPetByName(name);
  if (pet && pet.rehabilitation) {
    const r = pet.rehabilitation;
    return {
      name,
      petId: pet.id,
      condition: pet.health,
      health: r.progress,
      vaccination: r.physicalCondition !== "Not assessed" ? pet.vaccination : "Not recorded",
      medicalHistory: r.medicalHistory,
      behaviour: Math.round(r.progress * 0.8),
      socialization: Math.round(r.progress * 0.75),
      training: Math.round(r.progress * 0.7),
      specialNeeds: r.specialNeeds,
      milestones: r.milestones?.length ? r.milestones.map((m) => m.title).join("; ") : "None recorded",
      adoptionReadiness: r.adoptionReadiness,
    };
  }
  return fallback;
};

const animals = [
  buildAnimalEntry("Bruno", {
    name: "Bruno",
    condition: "Recovering",
    health: 88,
    vaccination: "Fully Vaccinated",
    medicalHistory: "Road accident shoulder wound. Antibiotics completed.",
    behaviour: 75,
    socialization: 70,
    training: 65,
    specialNeeds: "Low activity for 2 more weeks",
    milestones: "Admitted → Wound treated → Antibiotics completed → Stitches removed",
    adoptionReadiness: "Medical clearance pending",
  }),
  buildAnimalEntry("Luna", {
    name: "Luna",
    condition: "Recovering",
    health: 65,
    vaccination: "Partially Vaccinated",
    medicalHistory: "Road accident leg surgery. Physiotherapy in progress.",
    behaviour: 52,
    socialization: 48,
    training: 45,
    specialNeeds: "Restricted exercise. Follow-up vet check required.",
    milestones: "Rescued → Surgery → First vaccine → Physiotherapy started",
    adoptionReadiness: "Needs further rehabilitation",
  }),
  buildAnimalEntry("Milo", {
    name: "Milo",
    condition: "Medical Care",
    health: 70,
    vaccination: "Partially Vaccinated",
    medicalHistory: "Road accident. Hind leg fracture treated. Vaccination in progress.",
    behaviour: 60,
    socialization: 50,
    training: 40,
    specialNeeds: "Low-impact exercise only. Ongoing physiotherapy.",
    milestones: "Rescued → Surgery → Stabilisation → Foster prep → First vaccine → Behavioural breakthrough",
    adoptionReadiness: "Medical clearance pending",
  }),
];

const rehabilitationData = animals.map((a) => ({
  animal: a.name,
  health: a.health,
  behaviour: a.behaviour,
  training: a.training,
}));

const volunteerActivities = [
  {
    icon: Footprints,
    title: "Dog Walking",
    description: "Help shelter dogs exercise and enjoy outdoor walks.",
  },
  {
    icon: HeartHandshake,
    title: "Socialization Sessions",
    description:
      "Spend time with animals and help them feel comfortable around people.",
  },
  {
    icon: Home,
    title: "Foster Care",
    description:
      "Offer a temporary home while an animal waits for adoption.",
  },
  {
    icon: Sparkles,
    title: "Grooming",
    description:
      "Support basic grooming and cleanliness for shelter animals.",
  },
  {
    icon: Car,
    title: "Transportation",
    description:
      "Help transport animals to appointments or safe locations.",
  },
  {
    icon: Package,
    title: "Food & Supply Support",
    description:
      "Help shelters with food, supplies, and essential care items.",
  },
];

function ShelterDashboard() {
  const [activeReminder, setActiveReminder] = useState(null);

  return (
    <PawPatternBackground intensity="adoption" className="paw-pattern--butter">
      <div className="shelter-page">
        {/* HERO */}
        <section className="hero">
          <div className="paw-container hero-content">
            <span className="paw-kicker paw-kicker--coral">PawConnect Shelters</span>

            <h1>
              Give Every Animal{" "}
              <span className="paw-accent">a Safe Place</span>
            </h1>

            <p className="paw-lead hero-text">
              Connect with animal shelters, coordinate urgent rescues, and follow rehabilitation
              care across our community network.
            </p>

            <div className="buttons">
              <Link to="/shelters/list" className="paw-btn paw-btn--primary">
                <span>Find a Shelter</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>

              <Link to="/shelters/rescue" className="paw-btn paw-btn--ghost">
                Request Rescue
              </Link>
            </div>
          </div>
        </section>

        {/* STATS */}
        <section className="stats-band" aria-label="Shelter network overview">
          <div className="paw-container stats">
            <article className="stat-card">
              <span className="stat-label">Registered Shelters</span>
              <p className="stat-number">12</p>
            </article>

            <article className="stat-card">
              <span className="stat-label">Animals Rescued</span>
              <p className="stat-number">300+</p>
            </article>

            <article className="stat-card">
              <span className="stat-label">Animals Adopted</span>
              <p className="stat-number">180+</p>
            </article>

            <article className="stat-card">
              <span className="stat-label">Active Volunteers</span>
              <p className="stat-number">75+</p>
            </article>
          </div>
        </section>

        {/* SHELTER / FOSTER / RESCUE CARDS */}
        <section className="services">
          <div className="paw-container">
            <div className="section-heading">
              <span className="paw-kicker">How We Help</span>
              <h2>
                Making Animal Rescue <span className="paw-accent">Easier</span>
              </h2>
              <p className="paw-lead">
                Our shelter network connects people with animals that need care, rescue, and a loving home.
              </p>
            </div>

            <div className="service-container">
              <article className="service-card">
                <span className="service-card-icon" aria-hidden="true">
                  <Building2 size={22} strokeWidth={2} />
                </span>
                <h3>Find Shelters</h3>
                <p>
                  Explore partner animal shelters near you and learn more about the animals they care for.
                </p>
                <Link to="/shelters/list" className="service-card-link">
                  <span>Explore Shelters</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </article>

              <article className="service-card">
                <span className="service-card-icon service-card-icon--lavender" aria-hidden="true">
                  <Dog size={22} strokeWidth={2} />
                </span>
                <h3>Foster Animals</h3>
                <p>
                  Give an animal a temporary home and help them feel safe while they wait for adoption.
                </p>
                <Link to="/shelters/foster" className="service-card-link">
                  <span>Become a Foster</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </article>

              <article className="service-card">
                <span className="service-card-icon service-card-icon--coral" aria-hidden="true">
                  <LifeBuoy size={22} strokeWidth={2} />
                </span>
                <h3>Request Rescue</h3>
                <p>
                  Found an animal that needs urgent help? Send a rescue request with location details.
                </p>
                <Link to="/shelters/rescue" className="service-card-link">
                  <span>Request Rescue</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </article>
            </div>
          </div>
        </section>

        {/* REHABILITATION HUB */}
        <section className="services rehab-section">
          <div className="paw-container">
            <div className="section-heading">
              <span className="paw-kicker paw-kicker--lavender">Rehabilitation Hub</span>
              <h2>
                Recovery &amp; Care <span className="paw-accent">Overview</span>
              </h2>
              <p className="paw-lead">
                Monitor each animal&apos;s health, behaviour, training, and progress toward adoption.
              </p>
            </div>

            {/* Individual animal profiles */}
            {animals.length === 0 ? (
              <div className="shelter-empty-panel" role="status">
                <span className="shelter-empty-icon" aria-hidden="true">
                  <PawPrint size={26} />
                </span>
                <h3>No rehabilitation profiles listed</h3>
                <p>Animal recovery records will appear here once added to care tracking.</p>
              </div>
            ) : (
              <div className="rehab-profile-grid">
                {animals.map((animal) => (
                  <article
                    className="service-card rehab-profile-card"
                    key={animal.name}
                  >
                    <div className="rehab-profile-header">
                      <div>
                        <h3>{animal.name}</h3>
                      </div>
                      <span className="rehab-status-tag">{animal.condition}</span>
                    </div>

                    <p className="rehab-metric-label">
                      Physical condition — {animal.health}%
                    </p>
                    <progress value={animal.health} max="100" />

                    <p className="rehab-metric-label">
                      Behaviour — {animal.behaviour}%
                    </p>
                    <progress value={animal.behaviour} max="100" />

                    <p className="rehab-metric-label">
                      Training — {animal.training}%
                    </p>
                    <progress value={animal.training} max="100" />

                    <div className="rehab-details">
                      <p>
                        <strong>Vaccination:</strong> {animal.vaccination}
                      </p>
                      <p>
                        <strong>Medical history:</strong> {animal.medicalHistory}
                      </p>
                      <p>
                        <strong>Socialization:</strong> {animal.socialization}%
                      </p>
                      <p>
                        <strong>Special needs:</strong> {animal.specialNeeds}
                      </p>
                      <p>
                        <strong>Milestones:</strong> {animal.milestones}
                      </p>
                      <p>
                        <strong>Adoption readiness:</strong>{" "}
                        {animal.adoptionReadiness}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* Visual analysis chart */}
            <div className="service-card rehab-chart-card">
              <h3 id="rehab-chart-title">Rehabilitation progress by animal</h3>
              <p className="rehab-chart-description" id="rehab-chart-description">
                Health, behaviour, and training scores (%) for each animal.
              </p>

              <div
                className="rehab-chart"
                role="group"
                aria-labelledby="rehab-chart-title"
                aria-describedby="rehab-chart-description"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={rehabilitationData}
                    accessibilityLayer
                    margin={{ top: 8, right: 12, left: 2, bottom: 0 }}
                    barGap={4}
                    barCategoryGap="24%"
                  >
                    <CartesianGrid
                      vertical={false}
                      stroke="var(--border-color)"
                      strokeDasharray="2 4"
                    />
                    <XAxis
                      dataKey="animal"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "var(--text-secondary)", fontSize: 12 }}
                      tickMargin={10}
                    />
                    <YAxis
                      domain={[0, 100]}
                      ticks={[0, 25, 50, 75, 100]}
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "var(--text-secondary)", fontSize: 11 }}
                      width={38}
                      tickFormatter={(value) => `${value}%`}
                    />
                    <Tooltip
                      cursor={{ fill: "rgba(50, 103, 168, 0.08)" }}
                      contentStyle={{
                        border: "1px solid var(--border-color)",
                        borderRadius: "12px",
                        backgroundColor: "var(--bg-surface)",
                        boxShadow: "var(--shadow-md)",
                        color: "var(--text-primary)",
                        fontSize: "12px",
                      }}
                      labelStyle={{ color: "var(--text-primary)", fontWeight: 700 }}
                      formatter={(value, name) => [`${value}%`, name]}
                    />
                    <Legend
                      verticalAlign="bottom"
                      align="center"
                      iconType="circle"
                      iconSize={8}
                      itemSorter={(item) =>
                        ["Health", "Behaviour", "Training"].indexOf(item.value)
                      }
                      wrapperStyle={{
                        paddingTop: "12px",
                        fontSize: "12px",
                        color: "var(--text-secondary)",
                      }}
                    />
                    <Bar
                      dataKey="health"
                      name="Health"
                      fill="#ff7188"
                      radius={[4, 4, 0, 0]}
                      maxBarSize={24}
                    />
                    <Bar
                      dataKey="behaviour"
                      name="Behaviour"
                      fill="#3267a8"
                      radius={[4, 4, 0, 0]}
                      maxBarSize={24}
                    />
                    <Bar
                      dataKey="training"
                      name="Training"
                      fill="#7656a6"
                      radius={[4, 4, 0, 0]}
                      maxBarSize={24}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Recovery milestones */}
            <div className="service-card rehab-milestones-card">
              <h3>Recovery Milestones</h3>

              <div className="rehab-timeline">
                <div className="rehab-timeline-item completed">
                  <span className="rehab-timeline-dot" aria-hidden="true">
                    <Check size={15} strokeWidth={2.5} />
                  </span>
                  <div>
                    <h4>Initial assessment</h4>
                    <p>Animal condition reviewed by shelter staff.</p>
                    <span className="rehab-timeline-status">Completed</span>
                  </div>
                </div>

                <div className="rehab-timeline-item completed">
                  <span className="rehab-timeline-dot" aria-hidden="true">
                    <Check size={15} strokeWidth={2.5} />
                  </span>
                  <div>
                    <h4>Care plan started</h4>
                    <p>Recovery support and daily monitoring initiated.</p>
                    <span className="rehab-timeline-status">Completed</span>
                  </div>
                </div>

                <div className="rehab-timeline-item">
                  <span className="rehab-timeline-dot" aria-hidden="true">3</span>
                  <div>
                    <h4>Follow-up review</h4>
                    <p>Staff review progress and next care steps.</p>
                    <span className="rehab-timeline-status">Upcoming</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Medical reminders */}
            <div className="section-heading rehab-subheading">
              <span className="paw-kicker paw-kicker--coral">Medical Attention</span>
              <h2>Follow-up Reminders</h2>
              <p className="paw-lead">Example reminders for shelter staff to review.</p>
            </div>

            <div className="rehab-reminder-grid">
              <article className="service-card">
                <span className="service-card-icon service-card-icon--coral" aria-hidden="true">
                  <Stethoscope size={20} strokeWidth={2} />
                </span>
                <h3>Bruno — Follow-up</h3>
                <p>Check Bruno&apos;s recovery and arrange a staff review.</p>
                <button
                  type="button"
                  className="service-card-link"
                  onClick={() => setActiveReminder("bruno")}
                >
                  <span>Open reminder</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </article>

              <article className="service-card">
                <span className="service-card-icon service-card-icon--lavender" aria-hidden="true">
                  <Syringe size={20} strokeWidth={2} />
                </span>
                <h3>Vaccination Review</h3>
                <p>Review vaccination records and upcoming care needs.</p>
                <button
                  type="button"
                  className="service-card-link"
                  onClick={() => setActiveReminder("vaccination")}
                >
                  <span>Open reminder</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </article>
            </div>

            {/* Reminder details or helpful empty prompt */}
            {activeReminder ? (
              <div className="rehab-reminder-details" role="region" aria-label="Reminder details">
                <button
                  type="button"
                  className="rehab-reminder-close"
                  onClick={() => setActiveReminder(null)}
                  aria-label="Close reminder details"
                >
                  <X size={16} strokeWidth={2.4} aria-hidden="true" />
                </button>

                {activeReminder === "bruno" ? (
                  <>
                    <h3>Bruno — Follow-up Details</h3>
                    <p>
                      <strong>Status:</strong> Recovering
                    </p>
                    <p>
                      <strong>Health:</strong> 90%
                    </p>
                    <p>
                      <strong>Next step:</strong> Review Bruno&apos;s recovery
                      progress and arrange a staff check-up.
                    </p>
                    <p>
                      <strong>Care note:</strong> Continue recovery monitoring.
                    </p>
                  </>
                ) : (
                  <>
                    <h3>Vaccination Review</h3>
                    <p>
                      <strong>Animal:</strong> Milo
                    </p>
                    <p>
                      <strong>Vaccination status:</strong> Review required
                    </p>
                    <p>
                      <strong>Next step:</strong> Check vaccination records
                      and confirm upcoming care needs with shelter staff.
                    </p>
                    <p>
                      <strong>Care note:</strong> Milo is under medical
                      observation.
                    </p>
                  </>
                )}
              </div>
            ) : (
              <div className="rehab-reminder-empty">
                <Bell size={18} strokeWidth={2} aria-hidden="true" />
                <span>Select a reminder card above to inspect follow-up care details.</span>
              </div>
            )}
          </div>
        </section>

        {/* VOLUNTEER PARTICIPATION */}
        <section className="services volunteer-section">
          <div className="paw-container">
            <div className="section-heading">
              <span className="paw-kicker">Foster &amp; Volunteer</span>
              <h2>
                Help Animals <span className="paw-accent">Without Adopting</span>
              </h2>
              <p className="paw-lead">
                Community members can support shelters through practical activities and care.
              </p>
            </div>

            {volunteerActivities.length === 0 ? (
              <div className="shelter-empty-panel" role="status">
                <span className="shelter-empty-icon" aria-hidden="true">
                  <HandHeart size={26} />
                </span>
                <h3>No volunteer roles listed</h3>
                <p>Check back soon for new ways to help local shelters.</p>
              </div>
            ) : (
              <div className="service-container volunteer-container">
                {volunteerActivities.map((activity) => {
                  const Icon = activity.icon;
                  return (
                    <article className="service-card" key={activity.title}>
                      <span className="service-card-icon" aria-hidden="true">
                        <Icon size={20} strokeWidth={2} />
                      </span>
                      <h3>{activity.title}</h3>
                      <p>{activity.description}</p>
<Link to={activity.title === "Food & Supply Support" ? "/community/supplies" : "/shelters/foster"} className="service-card-link">
                        <span>Get Involved</span>
                        <ArrowRight size={15} aria-hidden="true" />
                      </Link>
                    </article>
                  );
                })}
              </div>
            )}

            <div className="volunteer-connect">
              <p>
                <strong>Community ↔ Shelters ↔ Donations ↔ Pets</strong>
              </p>
              <p>
                Volunteer care, shelter support, donations, and pet adoption work together to help animals.
              </p>
              <Link to="/shelters/list" className="paw-btn paw-btn--ghost">
                <span>Explore Shelter Network</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="cta-section">
          <div className="paw-container">
            <div className="cta paw-band">
              <div className="cta-copy">
                <span className="paw-kicker paw-kicker--light">Get Started</span>
                <h2>
                  Every Animal Deserves{" "}
                  <span className="paw-accent">a Safe Home</span>
                </h2>
                <p className="paw-lead">Your small action can make a lasting difference.</p>
              </div>

              <Link to="/adoption/login" className="paw-btn paw-btn--primary">
                <span>Help an Animal Today</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </PawPatternBackground>
  );
}

export default ShelterDashboard;
