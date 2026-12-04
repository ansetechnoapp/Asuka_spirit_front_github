<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Package manager

Always use **pnpm** with this project. Never run `npm`, `npx`, or `yarn`; do not create a `package-lock.json`.

## Règle incontournable — Fidélité à la maquette

Fais **exactement** l'interface de la maquette. Avant toute modification UI/interface, consulte systématiquement les fiches de la maquette et les images de référence dans `design/` (notamment `design/README.md`, `design/01-analyse-page.md` à `design/04-composants.md`, et les visuels dans `design/references/`).
