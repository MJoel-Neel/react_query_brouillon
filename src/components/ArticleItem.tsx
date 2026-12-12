// src/components/ArticleItem.tsx
import React, { useState } from 'react';
import type { Article } from '../api/articles';
import { useUpdateArticle } from '../hooks/useUpdateArticle';
import { useQueryClient } from '@tanstack/react-query';

interface ArticleItemProps {
  article: Article;
}

const ArticleItem: React.FC<ArticleItemProps> = ({ article }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(article.title);
  
  const queryClient = useQueryClient();
  const updateMutation = useUpdateArticle();
  
  // 📌 MUTATION INLINE : modification du titre par double-clic
  const handleTitleUpdate = async () => {
    if (editedTitle !== article.title) {
      // Déclencher la mutation React Query
      updateMutation.mutate({
        id: article.id,
        article: { title: editedTitle }
      });
    }
    setIsEditing(false);
  };
  
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleTitleUpdate();
    } else if (e.key === 'Escape') {
      setEditedTitle(article.title);
      setIsEditing(false);
    }
  };
  
  // Formater la date pour l'affichage
  const formattedDate = new Date(article.date_de_creation).toLocaleDateString('fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  
  // Badge de statut avec DaisyUI
  const statusBadge = article.status === 'published' 
    ? <span className="badge badge-success gap-2">✓ Publié</span>
    : <span className="badge badge-warning gap-2">📝 Brouillon</span>;
  
  // Si le titre est en cours de sauvegarde, afficher un loader
  const isSaving = updateMutation.isPending && updateMutation.variables?.id === article.id;
  
  return (
    <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow duration-300">
      <div className="card-body">
        {/* Titre avec édition inline */}
        <div className="flex justify-between items-start">
          <div className="flex-1">
            {isEditing ? (
              <input
                type="text"
                value={editedTitle}
                onChange={(e) => setEditedTitle(e.target.value)}
                onBlur={handleTitleUpdate}
                onKeyDown={handleKeyPress}
                className="input input-bordered input-primary w-full"
                autoFocus
                disabled={isSaving}
              />
            ) : (
              <h2 
                className="card-title text-xl cursor-pointer hover:text-primary transition-colors"
                onDoubleClick={() => !isSaving && setIsEditing(true)}
              >
                {article.title}
                {isSaving && <span className="loading loading-spinner loading-xs ml-2"></span>}
              </h2>
            )}
          </div>
          {statusBadge}
        </div>
        
        {/* Métadonnées */}
        <p className="text-sm text-gray-500 mt-2">
          📅 Créé le : {formattedDate}
        </p>
        
        {/* Actions */}
        <div className="card-actions justify-end mt-4">
          <button 
            className="btn btn-primary btn-sm"
            onClick={() => window.location.href = `/article/${article.id}`}
          >
            ✏️ Modifier
          </button>
        </div>
      </div>
    </div>
  );
};

export default ArticleItem;