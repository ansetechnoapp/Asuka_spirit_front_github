# Asuka Spirit Website v5 — Frontoffice

Site vitrine, boutique, tunnel d'achat et espace client **ASUKA SPIRIT** construits avec Next.js App Router, React, TypeScript et Tailwind CSS.

## Prérequis

- Node.js compatible avec la version de Next.js déclarée dans `package.json`
- **pnpm** (`pnpm@10.25.0`) — utiliser exclusivement `pnpm` (ne pas utiliser `npm` ni `yarn`).

## Installation et commandes

```bash
pnpm install
pnpm dev
```

Le serveur de développement est disponible sur [http://localhost:3000](http://localhost:3000).

```bash
pnpm lint
pnpm build
pnpm start
```

`pnpm start` lance le build de production ; exécuter `pnpm build` avant.

## Organisation

```text
app/                   Routes App Router (accueil, boutique, tunnel, auth, espace client, pages vitrine)
components/
  sections/            Sections de la page d'accueil (Hero, Technologie, Produits, Dr. Asuka, FAQ, CTA, Garantie)
  ui/                  Composants d'interface partagés de l'accueil (AsukaUI, Product3DViewer)
  ec/                  Composants de l'espace client
  Header.tsx           Header sticky Liquid Glass Figma + méga-menus, recherche et mini-panier
  Footer.tsx           Footer unifié Figma (desktop, tablette et mobile)
  CartProvider.tsx     État panier persistant partagé sur tout le site
data/                  Catalogue produits, actualités, données espace client et manifestes d'assets
design/                Spécifications et maquettes de référence Figma (source de vérité UI)
public/                Médias statiques (assets Figma/produits, images accueil, polices, icônes)
```

## Convention responsive (page d'accueil)

Les présentations de la page d'accueil suivent ces plages :

| Format | Largeur | Variantes à privilégier |
| --- | --- | --- |
| Mobile | `< 768px` | Styles de base ; `max-md:` pour une règle exclusivement mobile |
| Tablette | `768–1279px` | `md:max-xl:` pour une règle exclusivement tablette |
| Desktop | `≥ 1280px` | `xl:` pour une règle exclusivement desktop |

Le header et les pages boutique/tunnel/espace client utilisent également le breakpoint `desktop:` (`1200px` / `75rem`).

## Branches

- `main` : branche de production
- `staging` : branche de pré-production
- `integration` : branche d'intégration réunissant les branches fonctionnelles (`page/boutique-tunnel-espace-client` + `feat/homepage`)
