# Drivora 🚗

Car showroom with search, filters, pagination and a details dialog for every car.

## Tech stack

- **TanStack Router** — file-based, type-safe routing with route context
- **Rsbuild / Rspack** — bundling and dev server
- **React 19 + TypeScript** — UI layer
- **Tailwind CSS v4** — styles split into `theme`, `base` and `utilities`
- **coss UI primitives** (`@base-ui/react`) — cross-origin, copy-in UI components
- **nanostores** — view-model state
- **fueleconomy.gov API** — free, key-less car data (replaces the discontinued RapidAPI endpoint)
- **imagin.studio** — car renders

## Architecture (MVVM + SOLID)

```text
src/
├── app.ts              composition root (dependency injection)
├── main.tsx            entry point + router
├── models/             domain types, data and implementations, grouped by domain
│   ├── car/            model, data, repository, image service
│   └── footer/         model and link data
├── viewmodels/         nanostores state + commands (presentation logic)
├── views/              components and sections (rendering only)
├── styles/             theme, base and utility layers
└── pages/              TanStack Router file routes
```

- **Models** own the data and define `ICarRepository` / `ICarImageService` (dependency inversion).
- **View models** depend only on those interfaces and expose atoms plus commands.
- **Views** render view models and dispatch commands; they contain no fetching logic.
- Each layer can be swapped without touching the others (single responsibility, open/closed).

## Getting started

```bash
bun install
cp .env.example .env   # optional: use your own imagin.studio customer key
bun run dev
```

## Scripts

| Script              | Description                   |
| ------------------- | ----------------------------- |
| `bun run dev`       | Start Rsbuild dev server      |
| `bun run build`     | Production build into `dist/` |
| `bun run preview`   | Preview the production build  |
| `bun run typecheck` | Type-check without emitting   |
