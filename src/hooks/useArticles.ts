// src/hooks/useArticles.ts
import { useQuery } from '@tanstack/react-query';
import { fetchArticles } from '../api/articles';
import type {ArticleStatus} from '../api/articles';

// Hook personnalisé pour gérer la liste des articles avec React Query
export const useArticles = (page: number, status?: ArticleStatus, search?: string) => {
  // 📌 React Query : useQuery est un hook qui gère le cache, le loading, les erreurs
  // Clé unique pour cette requête (permet le caching automatique)
  const queryKey = ['articles', page, status, search];
  
  const query = useQuery({
    queryKey: queryKey,
    queryFn: () => fetchArticles(page, 10, status, search),
    // Garder les données précédentes pendant le chargement des nouvelles
    placeholderData: (previousData) => previousData,
    // Ne pas refetch automatiquement au focus (pour éviter trop de requêtes)
    refetchOnWindowFocus: false,
  });
  
  return {
    ...query,
    // Ajout d'utilitaires pour faciliter l'utilisation
    articles: query.data?.articles || [],
    totalArticles: query.data?.total || 0,
    totalPages: query.data ? Math.ceil(query.data.total / 10) : 0,
  };
};