// Importerar typen för Client
import type { Client } from "../lib/types";

// Props
interface ClientCardProps {
  client: Client;
  onDelete: (id: number) => void;
}

// Kort som visar en klients info
function ClientCard({ client, onDelete }: ClientCardProps) {
  return (
    // Yttre kort
    <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow">
      {/* Klientens namn */}
      <h3 className="text-xl font-bold text-gray-800">{client.name}</h3>

      {/* Alder */}
      <p className="text-gray-600 mt-2">
        <span className="font-semibold">Alder:</span> {client.age} ar
      </p>

      {/* Mal */}
      <p className="text-gray-600">
        <span className="font-semibold">Mal:</span> {client.goal}
      </p>

      {/* Vilken tränare */}
      <p className="text-gray-600">
        <span className="font-semibold">Tranare-Id:</span> {client.trainerId}
      </p>

      {/* Delete-knapp */}
      <button
        onClick={() => onDelete(client.id)}
        className="mt-4 bg-red-500 hover:bg-red-600 text-white text-sm py-1 px-3 rounded"
      >
        Ta bort
      </button>
    </div>
  );
}

// Exporterar kortet
export default ClientCard;
