<div align="center">

<img src="public/brand/favicon.svg" alt="Drivora" width="88" />

# Drivora 🚗

### Find, book, or rent a car — quickly and easily.

A modern car showroom built with TanStack Router, Rsbuild (Rspack), Tailwind CSS v4, coss UI and nanostores.

[![Bun](https://img.shields.io/badge/Bun-1.3-fbf0df?logo=bun&logoColor=black)](https://bun.sh)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![TanStack Router](https://img.shields.io/badge/TanStack_Router-1.170-FF4154)](https://tanstack.com/router)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Rsbuild](https://img.shields.io/badge/Rsbuild-2.3-00B3A4)](https://rsbuild.rs)

![Drivora preview](public/images/hero.png)

</div>

## Overview

Drivora is a single-page car showroom with:

- Search by manufacturer (autocomplete) and model
- Filters for fuel type and production year
- Paginated catalogue with a "Show More" action
- A details dialog with full specifications and multiple car angles
- Free, key-less car data from fueleconomy.gov and renders from imagin.studio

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
