# TraceAI Architecture

## Overview

TraceAI is structured as an npm workspaces monorepo designed to scale incrementally across 9 phases:

- `packages/shared` (`@traceai/shared`): Shared Zod schemas, constants, and TypeScript contracts used by both backend and frontend.
- `apps/api` (`@traceai/api`): Express + TypeScript REST API, Prisma ORM for PostgreSQL, Redis client, and Socket.IO real-time stream.
- `apps/dashboard` (`@traceai/dashboard`): React + Vite + Tailwind CSS + TanStack Query dark-first observability console.
- `infrastructure/docker`: Multi-stage Dockerfiles for the API and Dashboard services.

## Phase 1 Data Flow

1. `apps/dashboard` loads the workspace shell (`Sidebar`, `TopNavbar`, `OverviewPage`) and connects to Socket.IO (`WS_URL`).
2. `OverviewPage` queries `GET /api/health` and `GET /api/v1/system/info` through TanStack Query.
3. `apps/api` validates configuration with Zod (`src/config/env.ts`), logs structured JSON with request IDs (`x-request-id`), and checks live PostgreSQL (`SELECT 1`) and Redis (`PING`) health.
4. `docker-compose.yml` provisions `pgvector/pgvector:pg16` (ready for Phase 7 vector embeddings) and `redis:7-alpine` (ready for Phase 3 BullMQ workers).

