# CONTEXT.md — Resume Here

*Last updated: 2026-12-30, by Coordinator (Antigravity).*

**To start a fresh session:** Read `AGENTS.md`, `memory/00_HOME.md`, and `docs/planning/sprints/SPRINT_01.md`.

---

## What This Project Is
**SamvaadaSabha** (*संवाद सभा*) is an open, structured deliberative platform and learning commons grounded in *Nyaya* (*Vāda*, *Pramāṇa*, *Pūrvapakṣa*, *Tarka*, *Siddhānta*). Discourse is modeled as a strictly acyclic Canonical Argument Graph (DAG) with living epistemic statuses, 3-axis divergence separation (`Evidence` / `Inference` / `Value`), zero-token BYO-AI ingestion (`Samvaada Bundle`), and dual-layer terminology.

## Complementary Relationship with `purushartha-alignment` (`ADR-005`)
* `SamvaadaSabha` = general-purpose platform & deterministic graph engine.
* `purushartha-alignment` (`d:\sanjay\purushartha-alignment`) = **Flagship Reference Use Case #1** (testing *vāda* on *puruṣārtha* AI alignment) and **Sprint 01 Checkpoint B Seed Sabha** via `docs/spec/SAMVAADA_BUNDLE_BRIDGE.md`.

## Settled Decisions
* **ADR-001:** Canonical DAG + Living States (`Open` → `Steelman-Verified` → `Contested` ↔ `Provisional Siddhanta` → `Superseded/Forked`).
* **ADR-002:** BYO-AI & Human Stewardship (zero automated *Jalpa*).
* **ADR-003:** Verified identity primary + scoped, rate-limited, quarantined anonymity for `Sensitive` Sabhas only.
* **ADR-004:** Proposed zero-AI-token TypeScript + PostgreSQL (`pg_trgm`/`tsvector`) + Next.js stack.
* **ADR-005:** Complementary two-repo bridge with `purushartha-alignment`, `V0`–`V6` gates, `Madhyastha` + `Source Verifier` roles, and `Anirṇīta` / `Siddhānta-with-Dissent` outcomes.

## Current State
* **Release Target:** `R0.1 Prototype` (**Sprints 1, 2, and 3** implemented; Neon Postgres schema of 15 tables + `pg_trgm` pushed to `hidden-wave-02983497`).
* **Hosting Decision (`ADR-004`):** Accepted **Vercel** (`sanjay.chitnis@gmail.com`, project `samvaadasabha` / `prj_avoNLk5wtV8NKo9E0KLcEsWre4zr`) + **Neon Postgres** (`hidden-wave-02983497`, branch `production`).
* **Next:** Push to GitHub `main` (auto-deploys to Vercel), add `DATABASE_URL` in Vercel Env Vars (app runs in seed fallback until set, and auto-seeds Neon on first request once set), then start **Sprint 4**.

## After changing sample content
Seeding skips Sabhas that already exist, so run `npm run db:sync-seed` (dry run), then
`npm run db:sync-seed -- --apply` against the production `DATABASE_URL`.

## Next
1. Human PO confirmation on `ADR-004` stack to kick off `ST-101`–`ST-103`, `ST-201`, and `CI-01` in disjoint parallel lanes.
2. Package `purushartha-alignment` Round 1 (`A-000`–`A-002`, `RT-01`–`RT-08`, Round 1 reviews) as the `ST-201` seed `Samvaada Bundle` for Checkpoint B.
