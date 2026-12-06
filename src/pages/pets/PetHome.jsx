import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  FilterX,
  Heart,
  PawPrint,
  Plus,
  Search,
  SearchX,
  X,
} from "lucide-react";
import { fetchRandomDogImages } from "../../services/petApi";

import PetList from "./PetList";
import PetDetails from "./PetDetails";
import { useFavorites } from "../../context/useFavorites";

import {
  PETS,
  ANIMAL_TYPES,
  SHELTERS,
  buildPetImage,
} from "./petData";

import "./PetManagement.css";

const FILTERS = [
  { label: "All Pets", value: "All" },
  { label: "Dogs", value: "Dog" },
  { label: "Cats", value: "Cat" },
  { label: "Small Pets", value: "Rabbit" },
  { label: "Birds", value: "Bird" },
];

const createEmptyForm = () => ({
  name: "",
  type: "Dog",
  breed: "",
  age: "",
  gender: "Unknown",
  location: "",
  shelter: SHELTERS[0]?.name || "",
  health: "Healthy",
  vaccination: "Vaccination Unknown",
  lastCheckup: "",
  description: "",
  physicalCondition: "Not assessed",
  medicalHistory: "",
  behaviour: "Needs Assessment",
  socialization: "Not assessed",
  training: "Not started",
  specialNeeds: "",
  recoveryProgress: 0,
  recoveryNotes: "",
  adoptionReadiness: "Assessment in progress",
  milestones: [],
});

function PetHome() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [pets, setPets] = useState(() => PETS);
  const searchInputRef = useRef(null);
  const [dogApiState, setDogApiState] = useState(() => {
    const dogCount = PETS.filter((pet) => pet.type === "Dog").length;
    return dogCount === 0
      ? { status: "empty", message: "No dog records need API images." }
      : { status: "loading", message: "Loading dog images from the API." };
  });
  const [activeFilter, setActiveFilter] = useState("All");
  const [showAddForm, setShowAddForm] = useState(false);
  const [form, setForm] = useState(createEmptyForm);
  const [formError, setFormError] = useState("");

  const { favorites, toggleFavorite } = useFavorites();

  const searchTerm = searchParams.get("search") || "";
  const selectedPetId = searchParams.get("pet");

  const isFavoritesOnly =
    searchParams.get("favorites") === "true" ||
    searchParams.get("liked") === "true" ||
    searchParams.get("favorites") === "1";

  // API-backed enhancement: update only dog-card images.
  // Existing pet records and all non-dog mock data remain unchanged.
  useEffect(() => {
    const controller = new AbortController();
    const dogCount = PETS.filter((pet) => pet.type === "Dog").length;

    if (dogCount === 0) {
      return () => controller.abort();
    }

    const loadDogImages = async () => {
      setDogApiState({ status: "loading", message: "Loading dog images from the API." });

      try {
        const images = await fetchRandomDogImages(
          Math.min(dogCount, 50),
          controller.signal
        );

        if (controller.signal.aborted) return;

        if (!images.length) {
          setDogApiState({ status: "empty", message: "The API returned no dog images. Existing pet images are being used." });
          return;
        }

        setPets((currentPets) => {
          let imageIndex = 0;

          return currentPets.map((pet) => {
            if (pet.type !== "Dog" || imageIndex >= images.length) return pet;

            const image = images[imageIndex];
            imageIndex += 1;
            return { ...pet, image };
          });
        });

        setDogApiState({ status: "success", message: "Dog images loaded successfully from the REST API." });
      } catch (error) {
        if (error.name === "AbortError" || controller.signal.aborted) return;

        // Keep the original local/mock images if the API is unavailable.
        setDogApiState({
          status: "error",
          message: `${error.message} Existing pet images are still available.`,
        });
      }
    };

    loadDogImages();
    return () => controller.abort();
  }, []);

  const filteredPets = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();

    return pets.filter((pet) => {
      if (isFavoritesOnly && !favorites.includes(pet.id)) {
        return false;
      }

      const matchesType =
        activeFilter === "All" || pet.type === activeFilter;

      const searchableText = [
        pet.name,
        pet.type,
        pet.breed,
        pet.location,
        pet.shelter,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return (
        matchesType &&
        (!term || searchableText.includes(term))
      );
    });
  }, [
    pets,
    activeFilter,
    searchTerm,
    isFavoritesOnly,
    favorites,
  ]);

  const selectedPet = useMemo(
    () => pets.find((pet) => pet.id === selectedPetId) || null,
    [pets, selectedPetId]
  );

  const handleFormChange = (field, value) => {
    if (formError) setFormError("");
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSearchInputChange = (event) => {
    const value = event.target.value;
    const nextParams = new URLSearchParams(searchParams);

    if (value.trim()) {
      nextParams.set("search", value);
    } else {
      nextParams.delete("search");
    }

    setSearchParams(nextParams, { replace: true });
  };

  const handleViewDetails = (petId) => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set("pet", petId);
    setSearchParams(nextParams);
  };

  const handleClearSelectedPet = () => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete("pet");
    setSearchParams(nextParams);
  };

  const handleDelete = (id) => {
    if (!window.confirm("Remove this pet from the current list?")) {
      return;
    }

    setPets((previous) =>
      previous.filter((pet) => pet.id !== id)
    );

    if (selectedPetId === id) {
      handleClearSelectedPet();
    }

    if (favorites.includes(id)) {
      toggleFavorite(id);
    }
  };

  const handleAddPet = (event) => {
    event.preventDefault();

    if (
      !form.name.trim() ||
      !form.breed.trim() ||
      !form.location.trim()
    ) {
      setFormError("Please enter the pet's name, breed, and location.");
      return;
    }
    setFormError("");

    const newId = `PET-${Date.now()}`;

    const newPet = {
      id: newId,
      name: form.name.trim(),
      type: form.type,
      breed: form.breed.trim(),
      age: Math.max(0, Number(form.age) || 0),
      gender: form.gender,
      location: form.location.trim(),
      shelter: form.shelter || "Not assigned",
      health: form.health,
      vaccination: form.vaccination,
      lastCheckup: form.lastCheckup.trim() || "Not recorded",
      description:
        form.description.trim() ||
        `${form.name.trim()} is looking for a caring forever home.`,
      image: buildPetImage(form.type, newId),
      isUserAdded: true,
      rehabilitation: {
        physicalCondition: form.physicalCondition,
        medicalHistory:
          form.medicalHistory.trim() || "Not recorded",
        behaviour: form.behaviour,
        socialization: form.socialization,
        training: form.training,
        specialNeeds:
          form.specialNeeds.trim() || "None recorded",
        progress: Number(form.recoveryProgress) || 0,
        notes:
          form.recoveryNotes.trim() ||
          "No updates recorded yet.",
        adoptionReadiness: form.adoptionReadiness,
        milestones: form.milestones,
      },
    };

    setPets((previous) => [newPet, ...previous]);
    setForm(createEmptyForm());
    setShowAddForm(false);
    setActiveFilter("All");

    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete("pet");
    nextParams.delete("search");
    nextParams.delete("favorites");
    nextParams.delete("liked");
    setSearchParams(nextParams);
  };

  const handleShowAllPets = () => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete("pet");
    nextParams.delete("search");
    nextParams.delete("favorites");
    nextParams.delete("liked");

    setSearchParams(nextParams);
    setActiveFilter("All");
  };

  const handleCategoryFilterClick = (filterValue) => {
    if (isFavoritesOnly) {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.delete("favorites");
      nextParams.delete("liked");
      setSearchParams(nextParams);
    }

    setActiveFilter(filterValue);
  };

  if (selectedPet) {
    return (
      <main className="pet-home">
        <PetDetails
          pet={selectedPet}
          onBack={handleClearSelectedPet}
          isFavorite={favorites.includes(selectedPet.id)}
          onToggleFavorite={toggleFavorite}
        />
      </main>
    );
  }

  return (
    <main className="pet-home">
      <div className="paw-container pet-home-shell">
        <section className="pet-page-heading">
          <div className="pet-page-heading__copy">
            <span className="paw-kicker paw-kicker--coral">
              {isFavoritesOnly ? "Saved Favourites" : "Find Your New Best Friend"}
            </span>

            <h1>
              {isFavoritesOnly ? (
                <>
                  Your <span className="paw-accent">Liked Pets</span>
                </>
              ) : (
                <>
                  Pets looking for a <span className="paw-accent">home</span>
                </>
              )}
            </h1>

            <p className="paw-lead">
              {isFavoritesOnly
                ? "All your saved favorite pet profiles in one place."
                : "Meet adoptable pets, understand their needs and follow their rehabilitation journey before adoption."}
            </p>

            {isFavoritesOnly && (
              <button
                type="button"
                className="paw-btn paw-btn--ghost pet-back-all-btn"
                onClick={handleShowAllPets}
              >
                <ArrowLeft size={16} aria-hidden="true" />
                <span>Back to All Pets</span>
              </button>
            )}
          </div>

          <button
            type="button"
            className="paw-btn paw-btn--primary pet-add-button"
            onClick={() => {
              setFormError("");
              setShowAddForm(true);
            }}
          >
            <Plus size={16} strokeWidth={2.4} aria-hidden="true" />
            <span>Add a Pet</span>
          </button>
        </section>

        <section className="pet-search-section">
          <div className="pet-search-field">
            <Search size={18} strokeWidth={2.2} className="pet-search-icon" aria-hidden="true" />
            <input
              ref={searchInputRef}
              type="search"
              className="pet-search-input"
              placeholder="Search by name, breed, shelter or location..."
              value={searchTerm}
              onChange={handleSearchInputChange}
              aria-label="Search pets"
            />
          </div>
        </section>

        {/* Accessible API state announcements; no visible layout or styling changes. */}
        <p
          role="status"
          aria-live="polite"
          style={{
            position: "absolute",
            width: "1px",
            height: "1px",
            padding: 0,
            margin: "-1px",
            overflow: "hidden",
            clip: "rect(0, 0, 0, 0)",
            whiteSpace: "nowrap",
            border: 0,
          }}
        >
          {dogApiState.message}
        </p>

        <section className="pet-catalogue">
          <div className="pet-filter-row" role="tablist" aria-label="Pet categories">
            {FILTERS.map((filter) => {
              const isSelected = !isFavoritesOnly && activeFilter === filter.value;
              return (
                <button
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  key={filter.value}
                  className={`pet-filter-button ${isSelected ? "active" : ""}`}
                  onClick={() =>
                    handleCategoryFilterClick(filter.value)
                  }
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <div className="pet-results-heading">
            <h2>
              {filteredPets.length}{" "}
              {filteredPets.length === 1 ? "pet" : "pets"}{" "}
              {isFavoritesOnly
                ? "liked by you"
                : "looking for a home"}
            </h2>

            <p>
              {isFavoritesOnly
                ? "Showing all your saved favorite pet profiles."
                : "Open a profile for medical, behaviour and recovery details."}
            </p>
          </div>

          <PetList
            pets={filteredPets}
            onViewDetails={handleViewDetails}
            onDelete={handleDelete}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            showEmptyState={false}
          />

          {filteredPets.length === 0 && (
            <div className="pet-empty-state" role="status">
              <span className="pet-empty-icon" aria-hidden="true">
                {pets.length === 0 ? (
                  <PawPrint size={28} strokeWidth={1.8} />
                ) : isFavoritesOnly && favorites.length === 0 ? (
                  <Heart size={28} strokeWidth={1.8} />
                ) : searchTerm.trim() ? (
                  <SearchX size={28} strokeWidth={1.8} />
                ) : (
                  <FilterX size={28} strokeWidth={1.8} />
                )}
              </span>

              <h3>
                {pets.length === 0
                  ? "No pets available yet"
                  : isFavoritesOnly && favorites.length === 0
                    ? "No favourite pets saved yet"
                    : searchTerm.trim()
                      ? `No results for "${searchTerm.trim()}"`
                      : "No pets match the selected filter"}
              </h3>

              <p>
                {pets.length === 0
                  ? "There are currently no pet profiles listed. Add a pet profile to get started."
                  : isFavoritesOnly && favorites.length === 0
                    ? "Tap the heart button on any pet card while browsing to save them here."
                    : searchTerm.trim()
                      ? "Try another name, breed, shelter, or location, or clear your search."
                      : "Try another category or reset to view all available pets."}
              </p>

              <div className="pet-empty-actions">
                {pets.length === 0 ? (
                  <button
                    type="button"
                    className="paw-btn paw-btn--primary"
                    onClick={() => {
                      setFormError("");
                      setShowAddForm(true);
                    }}
                  >
                    <Plus size={16} aria-hidden="true" />
                    <span>Add a Pet</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    className="paw-btn paw-btn--primary"
                    onClick={() => {
                      handleShowAllPets();
                      searchInputRef.current?.focus();
                    }}
                  >
                    {isFavoritesOnly && favorites.length === 0
                      ? "Browse all pets"
                      : "Clear filters & search"}
                  </button>
                )}
              </div>
            </div>
          )}
        </section>
      </div>

      {showAddForm && (
        <div
          className="pet-modal-overlay"
          onClick={() => setShowAddForm(false)}
        >
          <section
            className="pet-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-pet-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="pet-modal-heading">
              <div>
                <span className="paw-kicker paw-kicker--lavender">Pet Management</span>
                <h2 id="add-pet-title">Add a Pet</h2>
              </div>

              <button
                type="button"
                className="pet-modal-close"
                onClick={() => setShowAddForm(false)}
                aria-label="Close form"
              >
                <X size={16} strokeWidth={2.4} aria-hidden="true" />
              </button>
            </div>

            {formError && (
              <p className="pet-form-error" role="alert">
                {formError}
              </p>
            )}

            <form onSubmit={handleAddPet}>
              <div className="pet-form-grid">
                <label>
                  Pet name *
                  <input
                    required
                    value={form.name}
                    onChange={(e) =>
                      handleFormChange("name", e.target.value)
                    }
                  />
                </label>

                <label>
                  Animal type *
                  <select
                    value={form.type}
                    onChange={(e) =>
                      handleFormChange("type", e.target.value)
                    }
                  >
                    {ANIMAL_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  Breed *
                  <input
                    required
                    value={form.breed}
                    onChange={(e) =>
                      handleFormChange("breed", e.target.value)
                    }
                  />
                </label>

                <label>
                  Age (years)
                  <input
                    type="number"
                    min="0"
                    value={form.age}
                    onChange={(e) =>
                      handleFormChange("age", e.target.value)
                    }
                  />
                </label>

                <label>
                  Gender
                  <select
                    value={form.gender}
                    onChange={(e) =>
                      handleFormChange("gender", e.target.value)
                    }
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Unknown">Unknown</option>
                  </select>
                </label>

                <label>
                  Location *
                  <input
                    required
                    value={form.location}
                    onChange={(e) =>
                      handleFormChange("location", e.target.value)
                    }
                  />
                </label>

                <label>
                  Shelter
                  <select
                    value={form.shelter}
                    onChange={(e) =>
                      handleFormChange("shelter", e.target.value)
                    }
                  >
                    {SHELTERS.map((shelter) => (
                      <option
                        key={shelter.name}
                        value={shelter.name}
                      >
                        {shelter.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  Health status
                  <select
                    value={form.health}
                    onChange={(e) =>
                      handleFormChange("health", e.target.value)
                    }
                  >
                    <option>Healthy</option>
                    <option>Recovering</option>
                    <option>Under Observation</option>
                    <option>Needs Attention</option>
                    <option>Not assessed</option>
                  </select>
                </label>

                <label>
                  Physical condition
                  <select
                    value={form.physicalCondition}
                    onChange={(e) =>
                      handleFormChange(
                        "physicalCondition",
                        e.target.value
                      )
                    }
                  >
                    <option>Not assessed</option>
                    <option>Good</option>
                    <option>Needs Attention</option>
                    <option>Recovering</option>
                    <option>Under Observation</option>
                  </select>
                </label>

                <label>
                  Vaccination status
                  <select
                    value={form.vaccination}
                    onChange={(e) =>
                      handleFormChange(
                        "vaccination",
                        e.target.value
                      )
                    }
                  >
                    <option>Vaccination Unknown</option>
                    <option>Fully Vaccinated</option>
                    <option>Partially Vaccinated</option>
                    <option>Not Vaccinated</option>
                    <option>Due for Booster</option>
                  </select>
                </label>

                <label>
                  Last check-up
                  <input
                    value={form.lastCheckup}
                    onChange={(e) =>
                      handleFormChange(
                        "lastCheckup",
                        e.target.value
                      )
                    }
                    placeholder="e.g. 15 Oct 2026"
                  />
                </label>

                <label>
                  Behaviour assessment
                  <select
                    value={form.behaviour}
                    onChange={(e) =>
                      handleFormChange("behaviour", e.target.value)
                    }
                  >
                    <option>Needs Assessment</option>
                    <option>Friendly</option>
                    <option>Shy</option>
                    <option>Anxious</option>
                    <option>Playful</option>
                  </select>
                </label>

                <label>
                  Socialization level
                  <select
                    value={form.socialization}
                    onChange={(e) =>
                      handleFormChange(
                        "socialization",
                        e.target.value
                      )
                    }
                  >
                    <option>Not assessed</option>
                    <option>In progress</option>
                    <option>Needs Support</option>
                    <option>Completed</option>
                  </select>
                </label>

                <label>
                  Training progress
                  <select
                    value={form.training}
                    onChange={(e) =>
                      handleFormChange("training", e.target.value)
                    }
                  >
                    <option>Not started</option>
                    <option>In progress</option>
                    <option>Basic training completed</option>
                    <option>Specialized training</option>
                    <option>Not applicable</option>
                  </select>
                </label>

                <label>
                  Adoption readiness
                  <select
                    value={form.adoptionReadiness}
                    onChange={(e) =>
                      handleFormChange(
                        "adoptionReadiness",
                        e.target.value
                      )
                    }
                  >
                    <option>Assessment in progress</option>
                    <option>Ready for adoption</option>
                    <option>Needs further rehabilitation</option>
                    <option>Medical clearance pending</option>
                  </select>
                </label>

                <label className="pet-form-full">
                  Recovery progress: {form.recoveryProgress}%
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={form.recoveryProgress}
                    onChange={(e) =>
                      handleFormChange(
                        "recoveryProgress",
                        Number(e.target.value)
                      )
                    }
                  />
                </label>

                <label className="pet-form-full">
                  Medical history
                  <textarea
                    rows="3"
                    value={form.medicalHistory}
                    onChange={(e) =>
                      handleFormChange(
                        "medicalHistory",
                        e.target.value
                      )
                    }
                    placeholder="Enter known medical history"
                  />
                </label>

                <label className="pet-form-full">
                  Special needs
                  <textarea
                    rows="2"
                    value={form.specialNeeds}
                    onChange={(e) =>
                      handleFormChange(
                        "specialNeeds",
                        e.target.value
                      )
                    }
                    placeholder="Any special care requirements"
                  />
                </label>

                <label className="pet-form-full">
                  Recovery notes
                  <textarea
                    rows="3"
                    value={form.recoveryNotes}
                    onChange={(e) =>
                      handleFormChange(
                        "recoveryNotes",
                        e.target.value
                      )
                    }
                    placeholder="Rehabilitation updates"
                  />
                </label>

                <label className="pet-form-full">
                  Description
                  <textarea
                    rows="3"
                    value={form.description}
                    onChange={(e) =>
                      handleFormChange(
                        "description",
                        e.target.value
                      )
                    }
                    placeholder="Write a short introduction"
                  />
                </label>
              </div>

              <div className="pet-form-actions">
                <button
                  type="button"
                  className="paw-btn paw-btn--ghost"
                  onClick={() => setShowAddForm(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="paw-btn paw-btn--primary"
                >
                  Save Pet
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </main>
  );
}

export default PetHome;