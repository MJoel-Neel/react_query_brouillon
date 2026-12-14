import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createArticle, type Article } from "../api/articles";
import { useToast } from "../components/ToastContext";

export function useCreateArticle() {
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  return useMutation({
    mutationFn: (payload: Omit<Article, "id" | "createdAt">) =>
      createArticle(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["articles"] });
      showToast("Article créé avec succès", "success");
    },
    onError: () => {
      showToast("Impossible de créer l'article", "error");
    },
  });
}