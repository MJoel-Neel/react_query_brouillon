//npm install axios
import axios from 'axios';

// Configuration de l'instance Axios
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "https://jsonplaceholder.typicode.com",
  timeout: 10_000,
  headers: { "Content-Type": "application/json" },
});

export default api;