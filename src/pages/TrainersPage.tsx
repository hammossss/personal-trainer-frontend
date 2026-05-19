// Importerar React hooks
import { useEffect, useState } from "react";

// Importerar api-instansen och typen
import api from "../lib/api";
import type { Trainer } from "../lib/types";

// Importerar kortet
import TrainerCard from "../components/TrainerCard";

// Sidan som visar alla tränare och formuläret för att skapa nya
function TrainersPage() {
  // State for listan av tränare
  const [trainers, setTrainers] = useState<Trainer[]>([]);

  // State för formulärfält
  const [name, setName] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [years, setYears] = useState(0);

  // State för fel- och laddmeddelanden
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Hämtar alla tränare frán backend
  const loadTrainers = async () => {
    try {
      // Försöker hämta listan
      setLoading(true);
      const response = await api.get<Trainer[]>("/trainers");
      setTrainers(response.data);
      setError(null);
    } catch (err) {
      // Vid fel - visa meddelande
      console.error(err);
      setError("Kunde inte hamta tranare. Ar backend igang?");
    } finally {
      setLoading(false);
    }
  };

  // Körs en gang när sidan laddas
  useEffect(() => {
    loadTrainers();
  }, []);

  // Hanterar submit av formuläret
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // Skickar POST till backend
      await api.post("/trainers", {
        name,
        specialty,
        yearsOfExperience: Number(years),
      });

      // Rensar formuläret
      setName("");
      setSpecialty("");
      setYears(0);

      // Laddar om listan
      await loadTrainers();
    } catch (err) {
      console.error(err);
      setError("Kunde inte spara tranaren.");
    }
  };

  // Tar bort en tränare via delete-anrop
  const handleDelete = async (id: number) => {
    try {
      await api.delete(`/trainers/${id}`);
      await loadTrainers();
    } catch (err) {
      console.error(err);
      setError("Kunde inte ta bort tranaren.");
    }
  };

  return (
    <div>
      {/* Rubrik */}
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Tranare</h1>

      {/* Felmeddelande om något gick fel */}
      {error && (
        <div className="bg-red-100 text-red-700 p-4 rounded mb-4">{error}</div>
      )}

      {/* Formulär för att skapa en ny tränare */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow mb-6 space-y-3"
      >
        <h2 className="text-xl font-semibold">Lagg till ny tranare</h2>

        {/* Namn-fält */}
        <input
          type="text"
          placeholder="Namn"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full border border-gray-300 rounded px-3 py-2"
        />

        {/* Specialitet-fält */}
        <input
          type="text"
          placeholder="Specialitet"
          value={specialty}
          onChange={(e) => setSpecialty(e.target.value)}
          required
          className="w-full border border-gray-300 rounded px-3 py-2"
        />

        {/* Ars erfarenhet */}
        <input
          type="number"
          placeholder="Ars erfarenhet"
          value={years}
          onChange={(e) => setYears(Number(e.target.value))}
          min={0}
          className="w-full border border-gray-300 rounded px-3 py-2"
        />

        {/* Submit-knapp */}
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded"
        >
          Spara tranare
        </button>
      </form>

      {/* Visar laddning eller listan */}
      {loading ? (
        <p>Laddar...</p>
      ) : trainers.length === 0 ? (
        <p>Inga tranare an. Lagg till en ovan.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {trainers.map((trainer) => (
            <TrainerCard
              key={trainer.id}
              trainer={trainer}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// Exporterar sidan
export default TrainersPage;
