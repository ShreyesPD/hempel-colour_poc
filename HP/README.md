# Hempel Colour Visualizer

AI-powered paint colour visualization tool. Upload a photo, segment walls with AI, and preview Hempel colours in real time.

## Prerequisites

- **Node.js** 22+ (see `.nvmrc`)
- **pnpm** 10+ (`corepack enable`)
- **Docker** (for PostgreSQL)

## Quick Start

```bash
# Install dependencies
pnpm install

# Start PostgreSQL
docker compose up db -d

# Copy env template
cp .env.example .env

# Start dev servers (API on :3001, Web on :5173)
pnpm dev
```

## Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start all dev servers |
| `pnpm build` | Build all packages |
| `pnpm test` | Run unit tests |
| `pnpm test:e2e` | Run Playwright E2E tests |
| `pnpm lint` | Lint all packages |
| `pnpm typecheck` | TypeScript type checking |
| `pnpm format` | Format with Biome |

## Project Structure

```
├── apps/
│   ├── api/          # Fastify 5 + Payload CMS (port 3001)
│   └── web/          # Vite + React 19 SPA (port 5173)
├── packages/
│   ├── shared/       # Types, Zod schemas, constants
│   ├── tsconfig/     # Shared TypeScript configs
│   └── eslint-config/# Shared ESLint 10 flat configs
├── docker-compose.yml
└── turbo.json
```

## Tech Stack

- **Frontend**: React 19, Vite, TypeScript, Tailwind CSS 4, React Router 7, Zustand, TanStack Query
- **Backend**: Fastify 5, Payload CMS 3, PostgreSQL 16
- **Testing**: Vitest, React Testing Library, Playwright, MSW, Storybook
- **Tooling**: Turborepo, pnpm workspaces, Biome, ESLint 10
# HP
