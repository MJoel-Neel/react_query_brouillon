import { useQuery } from "@tanstack/react-query";
import { fetchArticleById } from "../api/articles";

export function useArticle(id: number) {
  return useQuery({
    queryKey: ["article", id],
    queryFn: () => fetchArticleById(id),
    enabled: !Number.isNaN(id),
    staleTime: 5 * 60 * 1000,
  });
}