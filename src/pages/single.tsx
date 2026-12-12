// src/pages/single.tsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { fetchArticleById } from '../api/articles';
import type { ArticleStatus } from '../api/articles';
import { useUpdateArticle } from '../hooks/useUpdateArticle';
import Loader from '../components/Loader';

const ArticleDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const articleId = parseInt(id || '0');
  
  // État local du formulaire
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [status, setStatus] = useState<ArticleStatus>('draft');
  
  // 📌 Récupération de l'article avec React Query
  const { data: article, isLoading, isError } = useQuery({
    queryKey: ['article', articleId],
    queryFn: () => fetchArticleById(articleId),
    enabled: !!articleId,
  });
  
  // Mutation pour la mise à jour
  const updateMutation = useUpdateArticle();
  
  // Mettre à jour le formulaire quand l'article est chargé
  useEffect(() => {
    if (article) {
      setTitle(article.title);
      setContent(article.content);
      setStatus(article.status);
    }
  }, [article]);
  
  // Gestionnaire de sauvegarde
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // 📌 La mutation va automatiquement gérer le loading, l'erreur, et la redirection
    updateMutation.mutate({
      id: articleId,
      article: {
        title,
        content,
        status,
        date_de_creation: new Date().toISOString(), // Mettre à jour la date
      }
    });
  };
  
  // Affichage du loader pendant le chargement initial
  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Loader />
      </div>
    );
  }
  
  // Affichage d'erreur si l'article n'existe pas
  if (isError || !article) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <div className="alert alert-error">
          <span>❌ Article non trouvé ou erreur de chargement</span>
        </div>
        <button 
          className="btn btn-primary mt-4"
          onClick={() => navigate('/articles')}
        >
          Retour à la liste
        </button>
      </div>
    );
  }
  
  // 📌 DÉTERMINER SI LE FORMULAIRE EST EN COURS DE SAUVEGARDE
  const isSaving = updateMutation.isPending;
  
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* En-tête */}
      <div className="mb-8">
        <button 
          className="btn btn-ghost mb-4"
          onClick={() => navigate('/articles')}
        >
          ← Retour à la liste
        </button>
        <h1 className="text-3xl font-bold">✏️ Modifier l'article</h1>
        <p className="text-gray-600 mt-2">
          ID: {article.id} - Créé le {new Date(article.date_de_creation).toLocaleDateString('fr-FR')}
        </p>
      </div>
      
      {/* 📌 FORMULAIRE D'ÉDITION COMPLET */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Champ Titre */}
        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">Titre</span>
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="input input-bordered w-full"
            required
            disabled={isSaving}
          />
        </div>
        
        {/* Champ Contenu */}
        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">Contenu</span>
          </label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="textarea textarea-bordered h-32"
            required
            disabled={isSaving}
          />
        </div>
        
        {/* Champ Statut avec radios DaisyUI */}
        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">Statut</span>
          </label>
          <div className="flex gap-4">
            <label className="label cursor-pointer gap-2">
              <input
                type="radio"
                name="status"
                value="published"
                checked={status === 'published'}
                onChange={() => setStatus('published')}
                className="radio radio-primary"
                disabled={isSaving}
              />
              <span className="label-text">✓ Publié</span>
            </label>
            
            <label className="label cursor-pointer gap-2">
              <input
                type="radio"
                name="status"
                value="draft"
                checked={status === 'draft'}
                onChange={() => setStatus('draft')}
                className="radio radio-primary"
                disabled={isSaving}
              />
              <span className="label-text">📝 Brouillon</span>
            </label>
          </div>
        </div>
        
        {/* 📌 BOUTON DE SAUVEGARDE AVEC LOADER */}
        <div className="flex gap-4 justify-end">
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => navigate('/articles')}
            disabled={isSaving}
          >
            Annuler
          </button>
          
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isSaving}
          >
            {isSaving ? (
              <>
                <span className="loading loading-spinner"></span>
                Sauvegarde en cours...
              </>
            ) : (
              '💾 Sauvegarder'
            )}
          </button>
        </div>
        
        {/* Message de confirmation (optionnel) */}
        {updateMutation.isSuccess && (
          <div className="alert alert-success mt-4">
            <span>✅ Article mis à jour avec succès ! Redirection en cours...</span>
          </div>
        )}
        
        {/* Message d'erreur */}
        {updateMutation.isError && (
          <div className="alert alert-error mt-4">
            <span>❌ Erreur lors de la sauvegarde. Veuillez réessayer.</span>
          </div>
        )}
      </form>
    </div>
  );
};

export default ArticleDetailPage;