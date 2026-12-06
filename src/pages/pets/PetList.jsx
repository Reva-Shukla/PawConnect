import { PawPrint } from "lucide-react";
import PetCard from "./PetCard";

function PetList({
  pets = [],
  onViewDetails,
  onDelete,
  favorites = [],
  onToggleFavorite = () => {},
  showEmptyState = true,
}) {
  if (pets.length === 0) {
    if (!showEmptyState) {
      return null;
    }

    return (
      <div className="pet-empty-state" role="status">
        <span className="pet-empty-icon" aria-hidden="true">
          <PawPrint size={28} strokeWidth={1.8} />
        </span>
        <h3>No pets found</h3>
        <p>Try another search or select a different animal category.</p>
      </div>
    );
  }

  return (
    <div className="pet-grid">
      {pets.map((pet) => (
        <PetCard
          key={pet.id}
          pet={pet}
          onViewDetails={onViewDetails}
          onDelete={onDelete}
          isFavorite={favorites.includes(pet.id)}
          onToggleFavorite={onToggleFavorite}
          isUserAdded={pet.isUserAdded}
        />
      ))}
    </div>
  );
}

export default PetList;
