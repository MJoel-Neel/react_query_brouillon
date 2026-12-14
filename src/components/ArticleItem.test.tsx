import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ArticleItem } from "./ArticleItem";
import { ToastProvider } from "./Toast";
import type { ReactNode } from "react";

const article = {
  id: 1,
  userId: 1,
  title: "Mon article",
  body: "Un contenu de test.",
  status: "Publié" as const,
  createdAt: new Date().toISOString(),
};

function renderWithProviders(ui: ReactNode) {
  const qc = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <QueryClientProvider client={qc}>
      <ToastProvider>
        <MemoryRouter>{ui}</MemoryRouter>
      </ToastProvider>
    </QueryClientProvider>
  );
}

describe("ArticleItem", () => {
  it("affiche le titre et le corps", () => {
    renderWithProviders(<ArticleItem article={article} />);
    expect(screen.getByText("Mon article")).toBeInTheDocument();
    expect(screen.getByText("Un contenu de test.")).toBeInTheDocument();
  });

  it("propose un bouton Modifier", () => {
    renderWithProviders(<ArticleItem article={article} />);
    expect(
      screen.getByRole("button", { name: /modifier/i })
    ).toBeInTheDocument();
  });
});