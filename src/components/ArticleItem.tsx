import { memo, useState } from "react";
import { Link } from "react-router-dom";
import type { Article } from "../api/mockData";
import { useUpdateArticle } from "../hooks/useUpdateArticle";
import { useDeleteArticle } from "../hooks/useDeleteArticle";

interface Props {
  article: Article;
}

function ArticleItemBase({ article }: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(article.title);
  const [status, setStatus] = useState<Article["status"]>(article.status);
  const [error, setError] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);

  const updateMutation = useUpdateArticle();
  const deleteMutation = useDeleteArticle();

  function handleSave() {
    const trimmed = title.trim();
    if (trimmed.length < 3) {
      setError("Le titre doit contenir au moins 3 caractères.");
      return;
    }
    setError("");
    
    // Pour déboguer, ouvre la console (F12) quand tu cliques sur Enregistrer
    console.log("Envoi de la modification :", { title: trimmed, status });

    updateMutation.mutate(
      { 
        id: article.id, 
        payload: { title: trimmed, body: article.body, status } 
      },
      { onSuccess: () => setIsEditing(false) }
    );
  }

  function handleCancel() {
    setTitle(article.title);
    setStatus(article.status);
    setError("");
    setIsEditing(false);
  }

  function handleDelete() {
    deleteMutation.mutate(article.id, {
      onSuccess: () => setConfirmDelete(false),
    });
  }

  return (
    <div className="card bg-base-100 shadow-sm border border-base-300 h-full">
      <div className="card-body flex flex-col justify-between p-5">
        <div>
          {isEditing ? (
            <div className="space-y-2">
              <input
                className="input input-bordered w-full input-sm"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                aria-label="Titre de l'article"
              />
              {error && <p className="text-error text-xs">{error}</p>}
            </div>
          ) : (
            <Link to={`/article/${article.id}`} className="link link-hover">
              <h2 className="card-title text-lg leading-tight line-clamp-2">
                {article.title}
              </h2>
            </Link>
          )}

          <p className="text-sm text-base-content/70 mt-3 line-clamp-3">
            {article.body}
          </p>
        </div>

        <div>
          <div className="mt-4 mb-2">
            {isEditing ? (
              <select
                className="select select-bordered select-sm w-full max-w-[150px]"
                value={status}
                // On s'assure que le cast se fait bien
                onChange={(e) => setStatus(e.target.value as Article["status"])}
                aria-label="Statut de l'article"
              >
                <option value="Brouillon">Brouillon</option>
                <option value="Publié">Publié</option>
                <option value="Archivé">Archivé</option>
              </select>
            ) : (
              <div className="badge badge-ghost badge-sm">
                {article.status}
              </div>
            )}
          </div>

          <div className="card-actions justify-end mt-2">
            {isEditing ? (
              <>
                <button
                  className="btn btn-sm btn-primary"
                  onClick={handleSave}
                  disabled={updateMutation.isPending}
                >
                  {updateMutation.isPending ? "..." : "Enregistrer"}
                </button>
                <button className="btn btn-sm btn-ghost" onClick={handleCancel}>
                  Annuler
                </button>
              </>
            ) : (
              <>
                <button
                  className="btn btn-sm btn-outline"
                  onClick={() => setIsEditing(true)}
                >
                  Modifier
                </button>
                {confirmDelete ? (
                  <>
                    <button
                      className="btn btn-sm btn-error"
                      onClick={handleDelete}
                      disabled={deleteMutation.isPending}
                    >
                      Confirmer
                    </button>
                    <button
                      className="btn btn-sm btn-ghost"
                      onClick={() => setConfirmDelete(false)}
                    >
                      Annuler
                    </button>
                  </>
                ) : (
                  <button
                    className="btn btn-sm btn-ghost text-error"
                    onClick={() => setConfirmDelete(true)}
                  >
                    Supprimer
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export const ArticleItem = memo(ArticleItemBase);