// src/hooks/useUpdateArticle.ts
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateArticle } from '../api/articles';
import type { Article } from '../api/articles';
import { useNavigate } from 'react-router-dom';

// Hook personnalisé pour la mise à jour des articles
export const useUpdateArticle = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  
  // 📌 React Query : useMutation pour les opérations qui modifient des données (POST, PUT, DELETE)
  return useMutation({
    // Fonction qui exécute la mutation
    mutationFn: ({ id, article }: { id: number; article: Partial<Article> }) =>
      updateArticle(id, article),
    
    // Fonction appelée AVANT la mutation - utile pour l'optimistic update
    onMutate: async (variables) => {
      // Annuler les requêtes en cours pour éviter des conflits
      await queryClient.cancelQueries({ queryKey: ['articles'] });
      await queryClient.cancelQueries({ queryKey: ['article', variables.id] });
      
      // Sauvegarder l'état précédent pour pouvoir le restaurer en cas d'erreur
      const previousArticle = queryClient.getQueryData<Article>(['article', variables.id]);
      
      // Optimistic update : mettre à jour l'UI immédiatement
      if (previousArticle) {
        queryClient.setQueryData(['article', variables.id], {
          ...previousArticle,
          ...variables.article,
        });
      }
      
      return { previousArticle };
    },
    
    // Fonction appelée en cas de succès
    onSuccess: (data, variables) => {
      console.log('✅ Article mis à jour avec succès', data);
      
      // Invalider les caches pour forcer un refetch
      // Cela garantit que toutes les listes afficheront les données à jour
      queryClient.invalidateQueries({ queryKey: ['articles'] });
      queryClient.invalidateQueries({ queryKey: ['article', variables.id] });
      
      // Rediriger vers la liste après 1 seconde (pour voir le loader)
      setTimeout(() => {
        navigate('/articles');
      }, 1000);
    },
    
    // Fonction appelée en cas d'erreur
    onError: (error, variables, context) => {
      console.error('❌ Erreur lors de la mise à jour :', error);
      
      // Restaurer l'état précédent en cas d'erreur
      if (context?.previousArticle) {
        queryClient.setQueryData(['article', variables.id], context.previousArticle);
      }
    },
  });
};