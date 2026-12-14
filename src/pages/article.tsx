import { useState } from "react";
import { Link } from "react-router-dom";
import { ArticleItem } from "../components/ArticleItem";
import { ArticleSkeleton } from "../components/ArticleSkeleton";
import { ErrorMessage } from "../components/ErrorMessage";
import { Pagination } from "../components/Pagination";
import { useArticles } from "../hooks/useArticles";
import { useDebounce } from "../hooks/useDebounce";

export function ArticleListPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");
  const debouncedSearch = useDebounce(search, 400);

  const { data, isLoading, isError, error, refetch } = useArticles(
    page,
    debouncedSearch,
    sort
  );

  const totalPages = data ? Math.ceil(data.total / data.limit) : 0;

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6 w-full overflow-hidden">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <h1 className="text-2xl font-bold">Articles</h1>
        <Link to="/articles/new" className="btn btn-primary btn-sm">
          Nouvel article
        </Link>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 w-full">
        <input
          type="search"
          className="input input-bordered flex-1 w-full min-w-0 min-h-[48px] h-12 text-base px-4"
          placeholder="Rechercher un article…"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          aria-label="Rechercher un article"
        />
        <select
          className="select select-bordered w-full sm:w-auto min-h-[48px] h-12 text-base px-4"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          aria-label="Trier les articles"
        >
          <option value="">Tri par défaut</option>
          <option value="title-asc">Titre (A→Z)</option>
          <option value="title-desc">Titre (Z→A)</option>
          <option value="date-desc">Date (récent)</option>
          <option value="date-asc">Date (ancien)</option>
        </select>
      </div>

      {isLoading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <ArticleSkeleton />
        </div>
      )}

      {isError && (
        <ErrorMessage message={(error as Error)?.message} onRetry={() => refetch()} />
      )}

      {data && data.data.length === 0 && (
        <div className="alert alert-info">
          Aucun article ne correspond à votre recherche.
        </div>
      )}

      {data && data.data.length > 0 && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.data.map((article) => (
              <ArticleItem key={article.id} article={article} />
            ))}
          </div>
          
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onChange={setPage}
          />
        </>
      )}
    </div>
  );
}