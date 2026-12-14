export function ArticleSkeleton() {
  return (
    <>
      {Array.from({ length: 9 }).map((_, i) => (
        <div key={i} className="card bg-base-100 shadow-sm border border-base-300 h-full">
          <div className="card-body space-y-3">
            <div className="skeleton h-5 w-2/3" />
            <div className="skeleton h-3 w-full" />
            <div className="skeleton h-3 w-5/6" />
            <div className="flex gap-2 pt-2">
              <div className="skeleton h-8 w-24" />
              <div className="skeleton h-8 w-24" />
            </div>
          </div>
        </div>
      ))}
    </>
  );
}