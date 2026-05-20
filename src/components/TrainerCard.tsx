// Importerar typen för Trainer
import type { Trainer } from "../lib/types";

// Props som komponenten tar emot
interface TrainerCardProps {
  trainer: Trainer;
  onDelete: (id: number) => void;
}

// Kort-komponent som visar en tränares info
function TrainerCard({ trainer, onDelete }: TrainerCardProps) {
  return (
    // Yttre kort med skugga och padding
    <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow">
      {/* Tränarens namn som rubrik */}
      <h3 className="text-xl font-bold text-gray-800">{trainer.name}</h3>

      {/* Specialitet */}
      <p className="text-gray-600 mt-2">
        <span className="font-semibold">Specialitet:</span> {trainer.specialty}
      </p>

      {/* Erfarenhet */}
      <p className="text-gray-600">
        <span className="font-semibold">Erfarenhet:</span> {trainer.yearsOfExperience} år
      </p>

      {/* Delete-knapp */}
      <button
        onClick={() => onDelete(trainer.id)}
        className="mt-4 bg-red-500 hover:bg-red-600 text-white text-sm py-1 px-3 rounded"
      >
        Ta bort
      </button>
    </div>
  );
}

// Exporterar kortet
export default TrainerCard;
