// src/pages/article.tsx
import React, { useState } from 'react';
import { useArticles } from '../hooks/useArticles';
import ArticleItem from '../components/ArticleItem';
import Loader from '../components/Loader';
import type { ArticleStatus } from '../api/articles';
import { FileX } from 'lucide-react';

const ArticleListPage: React.FC = () => {
  // État pour la pagination
  const [currentPage, setCurrentPage] = useState(1);
  
  // État pour les filtres
  const [statusFilter, setStatusFilter] = useState<ArticleStatus | undefined>(undefined);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  
  // 📌 Utilisation du hook useArticles qui gère le cache React Query
  const { data, isLoading, isFetching, articles, totalPages, totalArticles } = useArticles(
    currentPage,
    statusFilter,
    debouncedSearch
  ); 
  
  // Debounce pour la recherche : attendre que l'utilisateur arrête de taper
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    
    // Reset à la page 1 quand on change la recherche
    setCurrentPage(1);
    
    // Debounce avec setTimeout
    const timeoutId = setTimeout(() => {
      setDebouncedSearch(value);
    }, 500);
    
    return () => clearTimeout(timeoutId);
  };
  
  // Gestionnaire de changement de page
  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    // Scroll en haut de la page
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  // Calculer les pages à afficher (pagination simple)
  const getPageNumbers = () => {
    const pages = [];
    for (let i = 1; i <= Math.min(totalPages, 5); i++) {
      pages.push(i);
    }
    return pages;
  };
  
  // 📌 AFFICHAGE DU LOADER - visible pendant le chargement initial ou le changement de page
  const showLoader = isLoading || isFetching;
  
  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      {/* En-tête */}
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold mb-2">📚 Articles</h1>
        <p className="text-gray-600">Double-cliquez sur un titre pour le modifier</p>
      </div>
      
      {/* 📌 FILTRES */}
      <div className="mb-8 space-y-4">
        {/* Barre de recherche */}
        <div className="form-control">
          <div className="relative">
            <input
              type="text"
              placeholder="🔍 Rechercher par titre..."
              value={searchTerm}
              onChange={handleSearchChange}
              className="input input-bordered w-full pl-10"
            />
          </div>
        </div>
        
        {/* Filtre par statut - DaisyUI tabs */}
        <div className="tabs tabs-boxed justify-center">
          <button
            className={`tab ${!statusFilter ? 'tab-active' : ''}`}
            onClick={() => {
              setStatusFilter(undefined);
              setCurrentPage(1);
            }}
          >
            Tous
          </button>
          <button
            className={`tab ${statusFilter === 'published' ? 'tab-active' : ''}`}
            onClick={() => {
              setStatusFilter('published');
              setCurrentPage(1);
            }}
          >
            ✓ Publiés
          </button>
          <button
            className={`tab ${statusFilter === 'draft' ? 'tab-active' : ''}`}
            onClick={() => {
              setStatusFilter('draft');
              setCurrentPage(1);
            }}
          >
            📝 Brouillons
          </button>
        </div>
      </div>
      
      {/* 📌 STATISTIQUES */}
      <div className="mb-4 text-sm text-gray-500">
        {!showLoader && totalArticles > 0 && (
          <p>📊 {totalArticles} article(s) trouvé(s) - Page {currentPage} / {totalPages}</p>
        )}
      </div>
      
      {/* 📌 LISTE DES ARTICLES */}
      {showLoader ? (
        <Loader />
      ) : articles.length === 0 ? (
        // 📌 ÉTAT "AUCUN RÉSULTAT"
        <div className="text-center py-12">
          <FileX className="mx-auto h-16 w-16 text-gray-400 mb-4" />
          <h3 className="text-xl font-semibold text-gray-600">Aucun article trouvé</h3>
          <p className="text-gray-500 mt-2">
            Essayez de modifier vos filtres ou votre recherche
          </p>
        </div>
      ) : (
        <>
          {/* Grille des articles - responsive avec Tailwind */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {articles.map((article) => (
              <ArticleItem key={article.id} article={article} />
            ))}
          </div>
          
          {/* 📌 PAGINATION - DaisyUI */}
          <div className="flex justify-center items-center gap-2">
            <button
              className="btn btn-outline"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1 || isFetching}
            >
              ← Précédent
            </button>
            
            {getPageNumbers().map(page => (
              <button
                key={page}
                className={`btn ${currentPage === page ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => handlePageChange(page)}
                disabled={isFetching}
              >
                {page}
              </button>
            ))}
            
            {totalPages > 5 && <span className="mx-2">...</span>}
            
            <button
              className="btn btn-outline"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages || isFetching}
            >
              Suivant →
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default ArticleListPage;