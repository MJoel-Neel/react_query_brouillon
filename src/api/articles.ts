// src/api/articles.ts
import api from './axios';

// Types TypeScript pour nos articles
export type ArticleStatus = 'published' | 'draft';

export interface Article {
  id: number;
  title: string;
  content: string;
  date_de_creation: string; // ISO string
  status: ArticleStatus;
}

// Interface pour la réponse paginée
export interface PaginatedResponse {
  articles: Article[];
  total: number;
  page: number;
  limit: number;
}

// 📌 API SIMULÉE - Utilise JSONPlaceholder mais transforme les données
// pour correspondre à notre structure d'article

// Helper pour générer une date aléatoire
const generateRandomDate = () => {
  const start = new Date(2023, 0, 1);
  const end = new Date();
  const date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
  return date.toISOString();
};

// Helper pour générer un contenu aléatoire
const generateContent = (id: number) => {
  return `Ceci est le contenu de l'article ${id}. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.`;
};

// Récupérer tous les articles avec pagination
export const fetchArticles = async (
  page: number = 1,
  limit: number = 10,
  status?: ArticleStatus,
  search?: string
): Promise<PaginatedResponse> => {
  // On récupère d'abord tous les posts depuis JSONPlaceholder
  const response = await api.get('/posts');
  let posts = response.data;
  
  // Transformer les posts en articles avec notre structure
  let articles: Article[] = posts.map((post: any, index: number) => ({
    id: post.id,
    title: post.title,
    content: generateContent(post.id),
    date_de_creation: generateRandomDate(),
    status: index % 3 === 0 ? 'draft' : 'published', // 1/3 des articles en brouillon
  }));
  
  // 📌 FILTRAGE PAR STATUS
  if (status) {
    articles = articles.filter(article => article.status === status);
  }
  
  // 📌 FILTRAGE PAR MOT-CLÉ DANS LE TITRE
  if (search && search.trim() !== '') {
    const searchLower = search.toLowerCase();
    articles = articles.filter(article => 
      article.title.toLowerCase().includes(searchLower)
    );
  }
  
  // Calculer la pagination
  const total = articles.length;
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedArticles = articles.slice(startIndex, endIndex);
  
  // Simuler un délai réseau pour voir les loaders
  await new Promise(resolve => setTimeout(resolve, 500));
  
  return {
    articles: paginatedArticles,
    total,
    page,
    limit,
  };
};

// Récupérer un article par son ID
export const fetchArticleById = async (id: number): Promise<Article> => {
  const response = await api.get(`/posts/${id}`);
  const post = response.data;
  
  // Transformer le post en article avec des données simulées
  const article: Article = {
    id: post.id,
    title: post.title,
    content: generateContent(post.id),
    date_de_creation: generateRandomDate(),
    status: post.id % 3 === 0 ? 'draft' : 'published',
  };
  
  await new Promise(resolve => setTimeout(resolve, 300));
  return article;
};

// Mettre à jour un article
export const updateArticle = async (id: number, article: Partial<Article>): Promise<Article> => {
  // On met à jour le titre sur l'API réelle
  const response = await api.patch(`/posts/${id}`, {
    title: article.title,
  });
  
  // Simuler la mise à jour des autres champs
  const updatedArticle: Article = {
    id: response.data.id,
    title: response.data.title,
    content: article.content || generateContent(id),
    date_de_creation: article.date_de_creation || new Date().toISOString(),
    status: article.status || 'published',
  };
  
  await new Promise(resolve => setTimeout(resolve, 500));
  return updatedArticle;
};