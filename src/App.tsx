import { BrowserRouter, Routes, Route, Navigate, Link } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ToastProvider } from "./components/Toast";
import { GlobalProgress } from "./components/GlobalProgress";
import { ThemeToggle } from "./components/ThemeToggle";
import { ArticleListPage } from "./pages/article";
import { ArticleDetailPage } from "./pages/articleDetail";
import { ArticleCreatePage } from "./pages/articleCreate";
import { NotFoundPage } from "./pages/NotFound";
import "./App.css";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ToastProvider>
        <BrowserRouter>
          <GlobalProgress />
          <div className="min-h-screen bg-base-200">
            <header className="navbar bg-base-100 border-b border-base-300">
              <div className="flex-1">
                <Link to="/articles" className="btn btn-ghost text-xl">
                  Articles Manager
                </Link>
              </div>
              <div className="flex-none">
                <ThemeToggle />
              </div>
            </header>

            <main className="py-6">
              <Routes>
                <Route path="/" element={<Navigate to="/articles" replace />} />
                <Route path="/articles" element={<ArticleListPage />} />
                <Route path="/articles/new" element={<ArticleCreatePage />} />
                <Route path="/article/:id" element={<ArticleDetailPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </main>
          </div>
        </BrowserRouter>
      </ToastProvider>
    </QueryClientProvider>
  );
}