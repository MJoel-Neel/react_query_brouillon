import { useQuery } from "@tanstack/react-query";
import { fetchArticles } from "../api/articles";

export function useArticles(page: number, search: string, sort: string) {
  return useQuery({
    queryKey: ["articles", { page, search, sort }],
    // On passe de 10 à 9 ici
    queryFn: () => fetchArticles(page, 9, search, sort),
    staleTime: 5 * 60 * 1000,
    placeholderData: (previous) => previous,
  });
}