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

  ## Convention responsive

  Les présentations de la page d’accueil suivent ces plages :

  | Format | Largeur | Variantes à privilégier |
  | --- | --- | --- |
  | Mobile | `< 768px` | Styles de base ; `max-md:` pour une règle exclusivement mobile |
  | Tablette | `768–1279px` | `md:max-xl:` pour une règle exclusivement tablette |
  | Desktop | `≥ 1280px` | `xl:` pour une règle exclusivement desktop |

  Les styles de base ne sont communs aux trois formats que lorsque ce comportement est intentionnel. `md:` commence à 768px et s’applique aussi au desktop ; `lg:` commence à 1024px et reste donc dans la plage tablette. Ne pas traiter `lg:` comme un breakpoint desktop ni remplacer globalement ses usages par `xl:` : vérifier d’abord le comportement voulu et ses interactions avec `md:max-xl:`.

  Quand une section a des compositions distinctes, le parent peut afficher des présentations dédiées avec `md:hidden`, `hidden md:block xl:hidden` et `hidden xl:block`. Garder les contenus, médias et interactions communs dans un seul emplacement lorsqu’ils ne diffèrent pas selon le format.

  `sm:` (640px) peut servir à des ajustements intermédiaires, mais ne définit pas la tablette. Les seuils personnalisés, par exemple `min-[900px]` ou `max-[450px]`, sont à conserver lorsqu’ils répondent à une contrainte de composition ; vérifier leurs valeurs juste avant et après le seuil. Toute règle responsive personnalisée doit rester locale à son besoin et ne pas contredire les plages ci-dessus.

  Tester les changements aux limites 767/768px, 899/900px, 1023/1024px et 1279/1280px, ainsi qu’aux largeurs représentatives 390px, 640px et 1440px. Vérifier le rendu et la source d’un éventuel débordement ; `overflow-x: hidden` ne constitue pas une correction.
