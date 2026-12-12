//npm install axios
import axios from 'axios';

// Configuration de l'instance Axios
const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com', // API de test gratuite
  timeout: 10000,
});

// 📌 INTERCEPTEUR REQUEST - Se déclenche avant chaque requête
api.interceptors.request.use(
  (config) => {
    // Log pédagogique : affiche la méthode et l'URL de la requête
    console.log(`📤 Requête envoyée : ${config.method?.toUpperCase()} ${config.url}`);
    
    // Simuler un délai réseau pour voir le loading (optionnel)
    // config.params = { ...config.params, _delay: 1000 };
    
    return config;
  },
  (error) => {
    console.error('❌ Erreur dans la requête :', error);
    return Promise.reject(error);
  }
);

// 📌 INTERCEPTEUR RESPONSE - Se déclenche après chaque réponse
api.interceptors.response.use(
  (response) => {
    // Log pédagogique : affiche le statut et les données reçues
    console.log(`📥 Réponse reçue : ${response.status} ${response.config.url}`);
    console.log(`   Données reçues : ${Array.isArray(response.data) ? response.data.length + ' éléments' : 'objet unique'}`);
    return response;
  },
  (error) => {
    console.error('❌ Erreur dans la réponse :', error);
    return Promise.reject(error);
  }
);

export default api;