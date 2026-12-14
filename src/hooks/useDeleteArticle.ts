import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteArticle } from "../api/articles";
import { useToast } from "../components/ToastContext";

export function useDeleteArticle() {
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  return useMutation({
    mutationFn: (id: number) => deleteArticle(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["articles"] });
      showToast("Article supprimé", "success");
    },
    onError: () => {
      showToast("Impossible de supprimer l'article", "error");
    },
  });
}