import { Link, useParams } from "react-router-dom";
import { useArticle } from "../hooks/useArticle";
import { ErrorMessage } from "../components/ErrorMessage";

export function ArticleDetailPage() {
  const { id } = useParams();
  const articleId = Number(id);
  const { data, isLoading, isError, error, refetch } = useArticle(articleId);

  return (
    <div className="max-w-3xl mx-auto p-4 space-y-6">
      <Link to="/articles" className="link link-hover text-sm">
        ← Retour à la liste
      </Link>

      {isLoading && (
        <div className="space-y-3">
          <div className="skeleton h-8 w-2/3" />
          <div className="skeleton h-4 w-full" />
          <div className="skeleton h-4 w-full" />
          <div className="skeleton h-4 w-3/4" />
        </div>
      )}

      {isError && (
        <ErrorMessage message={(error as Error)?.message} onRetry={() => refetch()} />
      )}

      {data && (
        <article className="space-y-4">
          <h1 className="text-3xl font-bold">{data.title}</h1>
          <div className="badge badge-ghost">{data.status}</div>
          <p className="text-base-content/80 leading-relaxed">{data.body}</p>
        </article>
      )}
    </div>
  );
}