# TraceAI — AI-Powered Application Observability & Root Cause Analysis

TraceAI is a developer-focused observability platform combining OpenTelemetry distributed tracing, structured log correlation, statistical + ML anomaly detection, and evidence-based AI root cause analysis.

> **Current Progress:** Phase 1 (Monorepo foundation, React Dashboard shell, Express API, Prisma + PostgreSQL + Redis, Docker setup).

---

## Monorepo Structure

```text
TraceAI/
├── apps/
│   ├── api/                 # Express + TypeScript + Prisma + Socket.IO backend
│   └── dashboard/           # React + TypeScript + Vite + Tailwind CSS frontend
├── packages/
│   └── shared/              # Shared Zod schemas, constants, and TypeScript types
├── infrastructure/
│   └── docker/              # Dockerfiles and Nginx config
├── docs/                    # Architecture documentation
├── docker-compose.yml       # PostgreSQL (pgvector), Redis, API, Dashboard
├── package.json             # npm workspaces root
└── .env.example             # Environment variable template
```

---

## Prerequisites

- **Node.js** `>= 20` (tested on `v24.15.0`)
- **npm** `>= 10`
- **Docker Desktop** (for PostgreSQL & Redis containers)

---

## Local Setup

1. **Copy environment configuration:**
   ```bash
   cp .env.example .env
   ```

2. **Install dependencies across all workspaces:**
   ```bash
   npm install
   ```

3. **Build the shared package & generate Prisma Client:**
   ```bash
   npm run build -w @traceai/shared
   npm run db:generate
   ```

4. **Start PostgreSQL and Redis via Docker:**
   ```bash
   npm run docker:up
   ```

5. **Push or migrate the database schema:**
   ```bash
   npm run db:push
   ```

6. **Run the API and Dashboard in development mode:**
   ```bash
   npm run dev
   ```
   - Dashboard: `http://localhost:5173`
   - API Health Check: `http://localhost:4000/api/health`

---

## Useful Commands

| Command | Description |
| :--- | :--- |
| `npm run dev` | Run Express API and Vite Dashboard concurrently |
| `npm run build` | Build `@traceai/shared`, `@traceai/api`, and `@traceai/dashboard` |
| `npm run typecheck` | Run TypeScript type checks across all workspaces |
| `npm test` | Run automated unit and API endpoint tests |
| `npm run docker:up` | Start PostgreSQL (`pgvector:pg16`) and Redis (`7-alpine`) |
| `npm run docker:down` | Stop Docker Compose services |

---

## Full Docker Compose Stack

To build and run PostgreSQL, Redis, API, and Dashboard together inside containers:

```bash
docker compose up --build
```

