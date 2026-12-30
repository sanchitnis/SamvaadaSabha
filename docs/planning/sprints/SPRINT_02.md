# Sprint 02 Plan & Tracking (`SPRINT_02.md`)

**Sprint Goal:** Implement PostgreSQL + Drizzle persistence (`DATA_MODEL.md`), the deterministic **Deliberative Brief Compiler** (`ST-203`), bundle ingestion & duplicate-hint service (`ST-202`), canonical merge (`ST-104`), and role/quarantine APIs (`ST-301`, `ST-302`) targeting Neon Postgres + Vercel.

**Target:** Release 0.1 Prototype — Sprint 2 (capability-gated)  
**Backlog Scope:** `ST-104`, `ST-202`, `ST-203`, `ST-301`, `ST-302`

---

## 1. Work Allocation

| Story | Task Packet | Assigned Agent Role | Status |
| :--- | :--- | :--- | :--- |
| **DB-01** | Drizzle ORM schema (`src/db/schema.ts`), Neon serverless client (`src/db/client.ts`), and Postgres migration/SQL (`pg_trgm` + recursive CTEs) | Ingestion & DB Engineer | `Implemented (Tier 2 Pending)` |
| **ST-203** | Deterministic **Deliberative Brief Compiler** (`src/services/briefCompiler.ts`) exporting Markdown + JSON-LD briefs | Ingestion & Brief Engineer | `Implemented (Tier 2 Pending)` |
| **ST-104 / ST-202 / ST-301 / ST-302** | `SabhaService` supporting both Neon Postgres and local seed fallback, duplicate hints, `DUPLICATE_OF` merges, and `Sensitive` quarantine queue | Domain & Service Engineer | `Implemented (Tier 2 Pending)` |
| **API-01** | Next.js App Router API endpoints (`src/app/api/`) for Sabhas, bundle validation/import, contest flow, and brief export | API Engineer | `Implemented (Tier 2 Pending)` |
