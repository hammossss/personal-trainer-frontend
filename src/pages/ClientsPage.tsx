// Importerar hooks
import { useEffect, useState } from "react";

// Importerar API och typer
import api from "../lib/api";
import type { Client } from "../lib/types";

// Importerar kortet
import ClientCard from "../components/ClientCard";

// Sidan för klienter
function ClientsPage() {
  // State för listan
  const [clients, setClients] = useState<Client[]>([]);

  // State för formulärfält
  const [name, setName] = useState("");
  const [age, setAge] = useState(0);
  const [goal, setGoal] = useState("");
  const [trainerId, setTrainerId] = useState(0);

  // State för fel och laddning
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Hämtar alla klienter
  const loadClients = async () => {
    try {
      setLoading(true);
      const response = await api.get<Client[]>("/clients");
      setClients(response.data);
      setError(null);
    } catch (err) {
      console.error(err);
      setError("Kunde inte hämta klienter. Är backend igång?");
    } finally {
      setLoading(false);
    }
  };

  // Körs när sidan laddas
  useEffect(() => {
    loadClients();
  }, []);

  // Skapar en ny klient
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post("/clients", {
        name,
        age: Number(age),
        goal,
        trainerId: Number(trainerId),
      });

      // Rensar formuläret
      setName("");
      setAge(0);
      setGoal("");
      setTrainerId(0);

      // Laddar om listan
      await loadClients();
    } catch (err) {
      console.error(err);
      setError("Kunde inte spara klienten.");
    }
  };

  // Tar bort en klient
  const handleDelete = async (id: number) => {
    try {
      await api.delete(`/clients/${id}`);
      await loadClients();
    } catch (err) {
      console.error(err);
      setError("Kunde inte ta bort klienten.");
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Klienter</h1>

      {error && (
        <div className="bg-red-100 text-red-700 p-4 rounded mb-4">{error}</div>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow mb-6 space-y-3"
      >
        <h2 className="text-xl font-semibold">Lägg till ny klient</h2>

        <input
          type="text"
          placeholder="Namn"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full border border-gray-300 rounded px-3 py-2"
        />

        <input
          type="number"
          placeholder="Ålder"
          value={age}
          onChange={(e) => setAge(Number(e.target.value))}
          min={0}
          className="w-full border border-gray-300 rounded px-3 py-2"
        />

        <input
          type="text"
          placeholder="Mål"
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          required
          className="w-full border border-gray-300 rounded px-3 py-2"
        />

        <input
          type="number"
          placeholder="Tränare-Id"
          value={trainerId}
          onChange={(e) => setTrainerId(Number(e.target.value))}
          min={1}
          required
          className="w-full border border-gray-300 rounded px-3 py-2"
        />

        <button
          type="submit"
          className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded"
        >
          Spara klient
        </button>
      </form>

      {loading ? (
        <p>Laddar...</p>
      ) : clients.length === 0 ? (
        <p>Inga klienter än. Lägg till en ovan.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {clients.map((client) => (
            <ClientCard
              key={client.id}
              client={client}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default ClientsPage;
