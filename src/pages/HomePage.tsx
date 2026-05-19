// Importerar Link för att navigera mellan sidor
import { Link } from "react-router-dom";

// Startsidan som visas pa rotvägen
function HomePage() {
  return (
    // Yttre container med padding
    <div className="text-center py-12">
      {/* Stor rubrik */}
      <h1 className="text-4xl font-bold text-gray-800 mb-4">
        Valkommen till PT Studio
      </h1>

      {/* Beskrivande text */}
      <p className="text-lg text-gray-600 mb-8">
        Hantera tranare, klienter och tranings-pass pa ett enkelt satt.
      </p>

      {/* Knapprad till de olika sidorna */}
      <div className="flex justify-center gap-4 flex-wrap">
        <Link
          to="/trainers"
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg shadow"
        >
          Se tranare
        </Link>
        <Link
          to="/clients"
          className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg shadow"
        >
          Se klienter
        </Link>
        <Link
          to="/workouts"
          className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-lg shadow"
        >
          Se pass
        </Link>
      </div>
    </div>
  );
}

// Exporterar startsidan
export default HomePage;
