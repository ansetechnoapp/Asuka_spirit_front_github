# ASUKA

Site vitrine ASUKA construit avec Next.js App Router, React, TypeScript et Tailwind CSS.

## Prérequis

- Node.js compatible avec la version de Next.js déclarée dans `package.json`
- npm

## Installation et commandes

```bash
npm install
npm run dev
```

Le serveur de développement est disponible sur [http://localhost:3000](http://localhost:3000).

```bash
npm run lint
npm run build
npm run start
```

`npm run start` lance le build de production ; exécuter `npm run build` avant.

## Organisation

```text
src/
  app/                 Routes, layout et styles globaux Next.js
  components/
    layout/            En-tête et pied de page
    sections/          Sections de la page d’accueil
    ui/                Composants d’interface réutilisables
  context/             État React partagé
public/
  fonts/               Polices locales et licences
  icons/               Icônes servies directement
  images/              Médias utilisés par l’application
docs/
  references/          Exports et visuels de conception non chargés
```

Les fichiers dans `public/` sont référencés avec un chemin depuis la racine, par exemple `/images/products/lunettes.png`. Garder les exports de référence et les sources de conception dans `docs/`, pas dans `public/`, afin qu’ils ne soient pas exposés comme médias de l’application.
