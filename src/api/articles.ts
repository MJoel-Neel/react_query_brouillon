import { MOCK_ARTICLES, type Article } from "./mockData";

export type { Article };

export interface ArticlesResponse {
  data: Article[];
  total: number;
  page: number;
  limit: number;
}

const simulateLatency = (ms = 300) => new Promise((r) => setTimeout(r, ms));

export async function fetchArticles(
  page: number,
  limit = 10,
  search = "",
  sort = ""
): Promise<ArticlesResponse> {
  let data = [...MOCK_ARTICLES];

  if (search.trim()) {
    const q = search.toLowerCase();
    data = data.filter(
      (a) => a.title.toLowerCase().includes(q) || a.body.toLowerCase().includes(q)
    );
  }

  if (sort === "title-asc") data.sort((a, b) => a.title.localeCompare(b.title));
  if (sort === "title-desc") data.sort((a, b) => b.title.localeCompare(a.title));
  if (sort === "date-asc") data.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  if (sort === "date-desc") data.sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  const total = data.length;
  const start = (page - 1) * limit;
  const paginated = data.slice(start, start + limit);

  await simulateLatency();
  return { data: paginated, total, page, limit };
}

export async function fetchArticleById(id: number): Promise<Article> {
  await simulateLatency(200);
  const found = MOCK_ARTICLES.find((a) => a.id === id);
  if (!found) throw new Error("Article introuvable");
  return found;
}

export async function updateArticle(
  id: number,
  payload: Partial<Omit<Article, "id" | "createdAt">>
): Promise<Article> {
  const idx = MOCK_ARTICLES.findIndex((a) => a.id === id);
  if (idx === -1) throw new Error("Article introuvable");
  MOCK_ARTICLES[idx] = { ...MOCK_ARTICLES[idx], ...payload };
  await simulateLatency(200);
  return MOCK_ARTICLES[idx];
}

export async function createArticle(
  payload: Omit<Article, "id" | "createdAt">
): Promise<Article> {
  const nextId = MOCK_ARTICLES.reduce((max, a) => Math.max(max, a.id), 0) + 1;
  const newArticle: Article = {
    ...payload,
    id: nextId,
    createdAt: new Date().toISOString(),
  };
  MOCK_ARTICLES.unshift(newArticle);
  await simulateLatency(200);
  return newArticle;
}

export async function deleteArticle(id: number): Promise<void> {
  const idx = MOCK_ARTICLES.findIndex((a) => a.id === id);
  if (idx === -1) throw new Error("Article introuvable");
  MOCK_ARTICLES.splice(idx, 1);
  await simulateLatency(200);
}