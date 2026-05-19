// Importerar hooks
import { useEffect, useState } from "react";

// Importerar API och typer
import api from "../lib/api";
import type { Workout } from "../lib/types";

// Importerar kortet
import WorkoutCard from "../components/WorkoutCard";

// Sidan för pass
function WorkoutsPage() {
  // State för listan
  const [workouts, setWorkouts] = useState<Workout[]>([]);

  // Formulärfält
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [duration, setDuration] = useState(60);
  const [trainerId, setTrainerId] = useState(0);
  const [clientId, setClientId] = useState(0);

  // Fel och laddning
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Hämtar alla pass frán backend
  const loadWorkouts = async () => {
    try {
      setLoading(true);
      const response = await api.get<Workout[]>("/workouts");
      setWorkouts(response.data);
      setError(null);
    } catch (err) {
      console.error(err);
      setError("Kunde inte hamta pass. Ar backend igang?");
    } finally {
      setLoading(false);
    }
  };

  // Körs när sidan laddas
  useEffect(() => {
    loadWorkouts();
  }, []);

  // Skapar ett nytt pass
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post("/workouts", {
        date,
        description,
        durationMinutes: Number(duration),
        trainerId: Number(trainerId),
        clientId: Number(clientId),
      });

      // Rensar formuläret
      setDate("");
      setDescription("");
      setDuration(60);
      setTrainerId(0);
      setClientId(0);

      // Laddar om listan
      await loadWorkouts();
    } catch (err) {
      console.error(err);
      setError("Kunde inte spara passet.");
    }
  };

  // Tar bort ett pass
  const handleDelete = async (id: number) => {
    try {
      await api.delete(`/workouts/${id}`);
      await loadWorkouts();
    } catch (err) {
      console.error(err);
      setError("Kunde inte ta bort passet.");
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Pass</h1>

      {error && (
        <div className="bg-red-100 text-red-700 p-4 rounded mb-4">{error}</div>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow mb-6 space-y-3"
      >
        <h2 className="text-xl font-semibold">Lagg till nytt pass</h2>

        <input
          type="datetime-local"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
          className="w-full border border-gray-300 rounded px-3 py-2"
        />

        <input
          type="text"
          placeholder="Beskrivning"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          className="w-full border border-gray-300 rounded px-3 py-2"
        />

        <input
          type="number"
          placeholder="Langd i minuter"
          value={duration}
          onChange={(e) => setDuration(Number(e.target.value))}
          min={1}
          className="w-full border border-gray-300 rounded px-3 py-2"
        />

        <input
          type="number"
          placeholder="Tranare-Id"
          value={trainerId}
          onChange={(e) => setTrainerId(Number(e.target.value))}
          min={1}
          required
          className="w-full border border-gray-300 rounded px-3 py-2"
        />

        <input
          type="number"
          placeholder="Klient-Id"
          value={clientId}
          onChange={(e) => setClientId(Number(e.target.value))}
          min={1}
          required
          className="w-full border border-gray-300 rounded px-3 py-2"
        />

        <button
          type="submit"
          className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-4 rounded"
        >
          Spara pass
        </button>
      </form>

      {loading ? (
        <p>Laddar...</p>
      ) : workouts.length === 0 ? (
        <p>Inga pass an. Lagg till ett ovan.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {workouts.map((workout) => (
            <WorkoutCard
              key={workout.id}
              workout={workout}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default WorkoutsPage;
