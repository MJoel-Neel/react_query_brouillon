
# Architecture

## Vue d'ensemble

Application React SPA organisée en couches :

```
src/
├── api/          # Accès aux données
├── components/   # Composants réutilisables
├── hooks/        # Hooks personnalisés
├── pages/        # Pages (vues)
├── test/         # Configuration des tests
├── App.tsx       # Routes et providers
└── main.tsx      # Point d'entrée
```

## Flux de données

1. **Pages** (`src/pages`) appellent des **hooks** (`src/hooks`).
2. Les **hooks** délèguent à l'**API** (`src/api`).
3. Les résultats sont mis en cache par **TanStack Query**.
4. Les **composants** affichent les données et déclenchent les mutations.

## Couches

### `src/api`
Logique d'accès aux données. Actuellement simulée (`articles.ts`, données dans `mockData.ts`). `axios.ts` est une configuration prête pour brancher une vraie API.

### `src/hooks`
Hooks encapsulant TanStack Query :

- `useArticles` : liste paginée / filtrée / triée
- `useArticle` : détail d'un article
- `useCreateArticle`, `useUpdateArticle`, `useDeleteArticle` : mutations
- `useDebounce` : utilitaire

### `src/components`
Composants présentationnels réutilisables. `Toast` fournit un contexte de notifications. `GlobalProgress` affiche une barre quand des requêtes sont actives.

### `src/pages`
Pages routées via React Router. Elles orchestrent hooks + composants.

## Routage

| Route | Page |
|---|---|
| `/` | Redirection vers `/articles` |
| `/articles` | Liste |
| `/articles/new` | Création |
| `/article/:id` | Détail |
| `*` | 404 |

## États

- **Chargement** : squelettes (`ArticleSkeleton`, blocs `skeleton`).
- **Erreur** : `ErrorMessage` avec bouton de réessai.
- **Vide** : alerte « Aucun article ne correspond ».
- **Succès** : notifications toast.

## Cache et performances

- `staleTime` : 5 minutes pour la liste et le détail.
- `placeholderData` : conserve les données précédentes lors du changement de page (pas de flash).
- `React.memo` sur `ArticleItem` pour éviter les re-rendus inutiles.
```

---

## 12. Fichiers à supprimer

Une fois les nouveaux fichiers en place, supprime :

- `src/components/Loader.tsx` (remplacé par `ArticleSkeleton` + `GlobalProgress`)
- Toute éventuelle page `ArticleDetail` / `ArticleEdit` dont le nom diffère de `articleDetail.tsx` (fusionne dans la nouvelle)

---

## 13. Vérification finale

```bash
npm install
npm run lint
npm run format
npm run test:run
npm run build
npm run dev
```

Checklist rapide dans le navigateur :

- [ ] Thème sobre (`corporate` / `business`)
- [ ] Navigation par `Link` (pas de rechargement)
- [ ] Recherche debouncée
- [ ] Tri fonctionnel
- [ ] Pagination complète avec ellipses
- [ ] Création / édition / suppression fonctionnelles
- [ ] Squelettes pendant les chargements
- [ ] Toasts visibles
- [ ] Barre de progression globale en haut
- [ ] Bouton de bascule de thème
- [ ] Page 404 sur route inconnue
- [ ] Favicon et métadonnées SEO présentes
- [ ] `README.md` + `docs/` en place