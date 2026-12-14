interface Props {
  currentPage: number;
  totalPages: number;
  onChange: (page: number) => void;
}

function getPages(current: number, total: number): (number | "...")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages: (number | "...")[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  if (start > 2) pages.push("...");
  for (let i = start; i <= end; i++) pages.push(i);
  if (end < total - 1) pages.push("...");
  pages.push(total);
  return pages;
}

export function Pagination({ currentPage, totalPages, onChange }: Props) {
  if (totalPages <= 1) return null;

  return (
    <div className="flex justify-center mt-6">
      <div className="join">
        <button
          className="join-item btn"
          disabled={currentPage === 1}
          onClick={() => onChange(currentPage - 1)}
          aria-label="Page précédente"
        >
          «
        </button>
        {getPages(currentPage, totalPages).map((p, idx) =>
          p === "..." ? (
            <button key={`e-${idx}`} className="join-item btn btn-disabled">
              …
            </button>
          ) : (
            <button
              key={p}
              className={`join-item btn ${p === currentPage ? "btn-active" : ""}`}
              onClick={() => onChange(p)}
            >
              {p}
            </button>
          )
        )}
        <button
          className="join-item btn"
          disabled={currentPage === totalPages}
          onClick={() => onChange(currentPage + 1)}
          aria-label="Page suivante"
        >
          »
        </button>
      </div>
    </div>
  );
}