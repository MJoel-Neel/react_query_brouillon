import { useIsFetching, useIsMutating } from "@tanstack/react-query";

export function GlobalProgress() {
  const isFetching = useIsFetching();
  const isMutating = useIsMutating();
  if (isFetching + isMutating === 0) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      <progress className="progress progress-primary w-full h-1" />
    </div>
  );
}