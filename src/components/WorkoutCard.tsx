// Importerar typen för Workout
import type { Workout } from "../lib/types";

// Props
interface WorkoutCardProps {
  workout: Workout;
  onDelete: (id: number) => void;
}

// Kort som visar ett pass
function WorkoutCard({ workout, onDelete }: WorkoutCardProps) {
  // Formaterar datumet till lokal svenska
  const formattedDate = new Date(workout.date).toLocaleString("sv-SE");

  return (
    // Yttre kort
    <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow">
      {/* Datum */}
      <h3 className="text-xl font-bold text-gray-800">{formattedDate}</h3>

      {/* Beskrivning */}
      <p className="text-gray-600 mt-2">
        <span className="font-semibold">Beskrivning:</span> {workout.description}
      </p>

      {/* Langd */}
      <p className="text-gray-600">
        <span className="font-semibold">Langd:</span> {workout.durationMinutes} min
      </p>

      {/* Tranare-id */}
      <p className="text-gray-600">
        <span className="font-semibold">Tranare-Id:</span> {workout.trainerId}
      </p>

      {/* Klient-id */}
      <p className="text-gray-600">
        <span className="font-semibold">Klient-Id:</span> {workout.clientId}
      </p>

      {/* Delete-knapp */}
      <button
        onClick={() => onDelete(workout.id)}
        className="mt-4 bg-red-500 hover:bg-red-600 text-white text-sm py-1 px-3 rounded"
      >
        Ta bort
      </button>
    </div>
  );
}

// Exporterar kortet
export default WorkoutCard;
