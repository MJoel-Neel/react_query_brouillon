interface Props {
  message?: string;
  onRetry?: () => void;
}

export function ErrorMessage({
  message = "Une erreur est survenue.",
  onRetry,
}: Props) {
  return (
    <div className="alert alert-error" role="alert">
      <span>{message}</span>
      {onRetry && (
        <button className="btn btn-sm" onClick={onRetry}>
          Réessayer
        </button>
      )}
    </div>
  );
}