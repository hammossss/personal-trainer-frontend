// Importerar Routes och Route från react-router
import { Routes, Route } from "react-router-dom";

// Importerar våra sidor
import HomePage from "./pages/HomePage";
import TrainersPage from "./pages/TrainersPage";
import ClientsPage from "./pages/ClientsPage";
import WorkoutsPage from "./pages/WorkoutsPage";

// Importerar Navbar-komponenten
import Navbar from "./components/Navbar";

// Huvudkomponenten för hela appen
function App() {
  return (
    // Yttre wrapper med Tailwind-bakgrund
    <div className="min-h-screen bg-gray-100">
      {/* Navbar visas pa alla sidor */}
      <Navbar />

      {/* Container för sidinnehallet */}
      <main className="container mx-auto px-4 py-8">
        <Routes>
          {/* Startsida */}
          <Route path="/" element={<HomePage />} />

          {/* Sida för tränare */}
          <Route path="/trainers" element={<TrainersPage />} />

          {/* Sida för klienter */}
          <Route path="/clients" element={<ClientsPage />} />

          {/* Sida för pass */}
          <Route path="/workouts" element={<WorkoutsPage />} />
        </Routes>
      </main>
    </div>
  );
}

// Exporterar appen som default
export default App;
