import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 p-4">
      <h1 className="text-6xl font-bold">404</h1>
      <p className="text-base-content/70">Cette page n'existe pas.</p>
      <Link to="/articles" className="btn btn-primary">
        Retour à l'accueil
      </Link>
    </div>
  );
}