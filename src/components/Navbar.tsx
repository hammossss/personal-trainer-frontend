// Importerar Link för att navigera utan reload
import { Link } from "react-router-dom";

// Navigation-komponenten som syns högst upp
function Navbar() {
  return (
    // Yttre nav-element med bakgrundsfärg
    <nav className="bg-blue-600 text-white shadow-md">
      {/* Container för att centrera innehallet */}
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logotyp / titel */}
        <Link to="/" className="text-xl font-bold">
          PT Studio
        </Link>

        {/* Länkar till olika sidor */}
        <div className="flex gap-6">
          <Link to="/" className="hover:text-blue-200">
            Hem
          </Link>
          <Link to="/trainers" className="hover:text-blue-200">
            Tränare
          </Link>
          <Link to="/clients" className="hover:text-blue-200">
            Klienter
          </Link>
          <Link to="/workouts" className="hover:text-blue-200">
            Pass
          </Link>
        </div>
      </div>
    </nav>
  );
}

// Exporterar navbar
export default Navbar;
