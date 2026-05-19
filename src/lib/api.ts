// Importerar axios för HTTP-anrop
import axios from "axios";

// Skapar en axios-instans med base-URL från .env
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "https://localhost:7136/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Exporterar instansen sa att hela appen kan anvanda samma
export default api;
