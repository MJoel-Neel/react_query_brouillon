# Guide d'utilisation

## Prérequis

- Node.js ≥ 20
- npm ≥ 10

## Installation

```bash
git clone <url-du-depot>
cd react_query_brouillon
npm install
```

## Lancement

```bash
npm run dev
```

L'application est disponible sur `http://localhost:5173`.

## Utilisation

- **Liste des articles** : `/articles`
- **Recherche** : champ en haut de liste (debounce de 400 ms)
- **Tri** : menu déroulant à droite de la recherche
- **Détail** : clic sur le titre
- **Création** : bouton « Nouvel article »
- **Édition** : bouton « Modifier » sur la carte
- **Suppression** : bouton « Supprimer » avec confirmation
- **Thème** : bouton en haut à droite (clair / sombre)

## Personnalisation

- **Favicon** : remplacer `public/favicon.svg`.
- **Thème** : modifier les thèmes dans `src/App.css` (`corporate` par défaut, `business` en sombre).
- **API** : adapter `src/api/articles.ts`.