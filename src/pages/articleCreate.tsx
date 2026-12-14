import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCreateArticle } from "../hooks/useCreateArticle";
import type { Article } from "../api/mockData";

export function ArticleCreatePage() {
  const navigate = useNavigate();
  const mutation = useCreateArticle();

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [status, setStatus] = useState<Article["status"]>("Brouillon");
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmedTitle = title.trim();
    if (trimmedTitle.length < 3) {
      setError("Le titre doit contenir au moins 3 caractères.");
      return;
    }
    if (body.trim().length < 10) {
      setError("Le contenu doit contenir au moins 10 caractères.");
      return;
    }
    setError("");
    mutation.mutate(
      { title: trimmedTitle, body: body.trim(), status, userId: 1 },
      { onSuccess: () => navigate("/articles") }
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-6">
      <h1 className="text-2xl font-bold">Nouvel article</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="label" htmlFor="title">Titre</label>
          <input
            id="title"
            className="input input-bordered w-full"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Titre de l'article"
          />
        </div>

        <div>
          <label className="label" htmlFor="body">Contenu</label>
          <textarea
            id="body"
            className="textarea textarea-bordered w-full h-32"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Contenu de l'article"
          />
        </div>

        <div>
          <label className="label" htmlFor="status">Statut</label>
          <select
            id="status"
            className="select select-bordered w-full"
            value={status}
            onChange={(e) => setStatus(e.target.value as Article["status"])}
          >
            <option value="Brouillon">Brouillon</option>
            <option value="Publié">Publié</option>
            <option value="Archivé">Archivé</option>
          </select>
        </div>

        {error && <p className="text-error text-sm">{error}</p>}

        <div className="flex gap-2 justify-end">
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => navigate("/articles")}
          >
            Annuler
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={mutation.isPending}
          >
            {mutation.isPending ? "Création…" : "Créer"}
          </button>
        </div>
      </form>
    </div>
  );
}