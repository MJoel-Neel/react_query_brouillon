export interface Article {
  id: number;
  userId: number;
  title: string;
  body: string;
  status: "Publié" | "Brouillon" | "Archivé";
  createdAt: string;
}

const TITLES = [
  "Introduction à React Query",
  "Maîtriser TypeScript au quotidien",
  "Comprendre les hooks React",
  "Optimiser les performances front-end",
  "Les bases de Tailwind CSS",
  "Découvrir Vite et son écosystème",
  "Structurer une application React",
  "Les bonnes pratiques de tests",
  "Accessibilité web : par où commencer",
  "Comprendre les états de chargement",
];

const BODIES = [
  "Un article détaillé sur les bonnes pratiques à adopter au quotidien.",
  "Guide pas à pas pour mettre en place une solution robuste.",
  "Retour d'expérience sur un projet réel et ses enseignements.",
  "Tour d'horizon des outils et méthodes recommandés.",
  "Explications claires et exemples concrets à l'appui.",
];

const STATUSES: Article["status"][] = ["Publié", "Brouillon", "Archivé"];

export const MOCK_ARTICLES: Article[] = Array.from({ length: 50 }, (_, i) => {
  const date = new Date();
  date.setDate(date.getDate() - i);
  return {
    id: i + 1,
    userId: (i % 10) + 1,
    title: `${TITLES[i % TITLES.length]} #${i + 1}`,
    body: BODIES[i % BODIES.length],
    status: STATUSES[i % STATUSES.length],
    createdAt: date.toISOString(),
  };
});