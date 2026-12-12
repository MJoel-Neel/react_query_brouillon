// App.tsx (fichier principal à ajouter pour l'intégration)
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import ArticleListPage from './pages/article';
import ArticleDetailPage from './pages/single';
import './App.css';

// 📌 Configuration de React Query
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes avant de considérer les données comme périmées
      refetchOnWindowFocus: false, // Ne pas refetch au focus de la fenêtre
      retry: 1, // Une seule tentative en cas d'erreur
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Routes>
          <Route path="/" element={<ArticleListPage />} />
          <Route path="/articles" element={<ArticleListPage />} />
          <Route path="/article/:id" element={<ArticleDetailPage />} />
        </Routes>
      </Router>
    </QueryClientProvider>
  );
}

export default App;