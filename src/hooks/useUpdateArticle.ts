import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateArticle, type Article } from "../api/articles";
import { useToast } from "../components/ToastContext";

export function useUpdateArticle() {
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: number;
      payload: Partial<Omit<Article, "id" | "createdAt">>;
    }) => updateArticle(id, payload),

    onSuccess: (updated) => {
      queryClient.invalidateQueries({ queryKey: ["articles"] });
      queryClient.setQueryData(["article", updated.id], updated);
      showToast("Article mis à jour avec succès", "success");
    },
    onError: () => {
      showToast("Impossible de mettre à jour l'article", "error");
    },
  });
}