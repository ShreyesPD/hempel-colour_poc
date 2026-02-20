# HP Project - Hempel Colour Visualizer

## Overview
The HP (Hempel Colour Visualizer) is an AI-powered paint colour visualization tool. This is the primary application with integrated testing pipeline and dashboard.

## Integration Summary

### 1. **Playwright Configuration** (`playwright.config.js`)
- Added new test project: `hp-frontend`
- Test directory: `./HP/apps/web/e2e`
- Base URL: `http://localhost:5173` (configurable via `HP_BASE_URL`)
- Maintains existing `frontend` and `backend` projects

### 2. **Package Scripts** (`package.json`)
New HP-specific scripts added:
```bash
npm run hp:install      # Install HP dependencies with pnpm
npm run hp:dev          # Start HP dev servers (API + Web)
npm run hp:build        # Build HP project
npm run hp:test         # Run HP unit tests
npm run hp:test:e2e     # Run HP E2E tests
npm run hp:db           # Start HP PostgreSQL database
```

### 3. **Environment Variables** (`.env`)
Added HP configuration:
```env
HP_BASE_URL=http://localhost:5173
HP_API_URL=http://localhost:3001
```

### 4. **Startup Script** (`start-project.ps1`)
Enhanced with HP integration:
- **Step 2.5**: Check and install HP dependencies (pnpm)
- **Step 3.5**: Start HP PostgreSQL database and dev servers
  - PostgreSQL via Docker Compose
  - API server on port 3001
  - Web server on port 5173
- **Cleanup**: Properly stops all HP servers on exit

### 5. **AI Agent Configuration** (`ai-agent.config.js`)
Added HP project configuration:
```javascript
hpProject: {
  enabled: true,
  path: './HP',
  testDir: './HP/apps/web/e2e',
  baseUrl: 'http://localhost:5173',
  apiUrl: 'http://localhost:3001'
}
```

## Pipeline Flow

The automated pipeline executes the following steps:

1. ✅ Check prerequisites (Node.js 22+, npm, pnpm, Docker)
2. ✅ Install dependencies (npm + pnpm for HP)
3. ✅ Start HP PostgreSQL database (Docker)
4. ✅ Start HP dev servers (API: 3001, Web: 5173)
5. ✅ Run Playwright tests (all test projects)
6. ✅ Build custom dashboard
7. ✅ Start dashboard server (port 3000)
8. ✅ Display summary with all running services

## Running the Integrated Pipeline

### Full Pipeline (Recommended)
```powershell
.\start-project.ps1
```
This will:
- Start HP PostgreSQL database
- Start HP servers (API: 3001, Web: 5173)
- Run all Playwright tests
- Generate dashboard with all results
- Open HP application and dashboard in browser

### Manual HP Project Startup
```bash
# Install dependencies
npm run hp:install

# Start database
npm run hp:db

# Start dev servers
npm run hp:dev

# Run tests
npm run hp:test:e2e
```

## Test Execution

### Run All Tests
```bash
npm test
# or
playwright test
```

### Run Specific Test Projects
```bash
# HP frontend tests
playwright test --project=hp-frontend

# Legacy frontend tests (if any)
playwright test --project=frontend

# Backend API tests (if any)
playwright test --project=backend
```

## Server Ports

| Service | Port | URL |
|---------|------|-----|
| HP Web (Vite) | 5173 | http://localhost:5173 |
| HP API (Fastify) | 3001 | http://localhost:3001 |
| HP PostgreSQL | 5432 | localhost:5432 |
| Dashboard Server | 3000 | http://localhost:3000 |

## Prerequisites

- **Node.js** 22+ (see HP/.nvmrc)
- **npm** (comes with Node.js)
- **pnpm** 10+ (`npm install -g pnpm` or `corepack enable`)
- **Docker** (for PostgreSQL database)
- **Playwright** (installed via npm)

## Key Features

### ✅ Modern Tech Stack
- React 19 with Vite for blazing fast development
- Fastify 5 + Payload CMS for robust backend
- PostgreSQL 16 for reliable data storage
- TypeScript for type safety
- Turborepo for monorepo management

### ✅ Comprehensive Testing
- Playwright E2E tests with multiple browsers
- Vitest for unit testing
- React Testing Library for component tests
- MSW for API mocking
- Automated test reporting and dashboard

### ✅ Integrated Pipeline
- One-command startup for all services
- Automated dependency management
- Dashboard with test results and analytics
- Jira integration for issue tracking
- AI-powered test failure analysis

## Troubleshooting

### HP Servers Not Starting
1. Check if pnpm is installed: `pnpm -v`
2. Check if Docker is running: `docker ps`
3. Check if ports are available: `netstat -ano | findstr "3001 5173"`

### HP Tests Not Running
1. Verify HP dependencies: `cd HP && pnpm install`
2. Check HP servers are running: `curl http://localhost:5173`
3. Run HP tests separately: `npm run hp:test:e2e`

### Database Connection Issues
1. Start database manually: `npm run hp:db`
2. Check database status: `docker ps | findstr postgres`
3. Verify connection string in `HP/.env`

## Architecture

```
hempel-colour_poc/
├── HP/                      # HP Project (Main Application)
│   ├── apps/
│   │   ├── api/            # Fastify 5 + Payload CMS (port 3001)
│   │   └── web/            # Vite + React 19 SPA (port 5173)
│   │       └── e2e/        # Playwright E2E tests
│   ├── packages/
│   │   ├── shared/         # Types, Zod schemas, constants
│   │   ├── tsconfig/       # Shared TypeScript configs
│   │   └── eslint-config/  # Shared ESLint configs
│   ├── docker-compose.yml  # PostgreSQL database
│   └── turbo.json          # Turborepo configuration
├── tests/                   # Legacy test structure
│   ├── frontend/           # Legacy frontend tests
│   └── backend/            # Legacy backend tests
├── custom-reporter/        # Custom dashboard
├── ai-agent/               # AI-powered test analysis
├── jira-integration/       # Jira issue tracking
├── playwright.config.js    # Playwright configuration
├── package.json            # Root package scripts
├── start-project.ps1       # Automated startup script
└── ai-agent.config.js      # AI agent configuration
```

## Next Steps

1. Run the integrated pipeline: `.\start-project.ps1`
2. Verify all servers start successfully
3. Check test results include HP tests
4. Review dashboard for combined results
5. Configure Jira integration for HP tests if needed

## Notes

- HP project uses **pnpm** (not npm) for dependency management
- HP requires **Node.js 22+** (check `.nvmrc` in HP folder)
- Original project continues to use npm
- Both projects can run simultaneously
- All servers are managed by the startup script
