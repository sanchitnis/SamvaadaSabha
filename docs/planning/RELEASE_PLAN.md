# SamvaadaSabha Overall Release Plan & Sprint Roadmap (`RELEASE_PLAN.md`)

**Status:** Active Roadmap  
**Aligned With:** [PRODUCT_BACKLOG.md](./PRODUCT_BACKLOG.md) | [AGENTIC_SCRUM.md](./AGENTIC_SCRUM.md) | [DATA_MODEL.md](../architecture/DATA_MODEL.md) | [ADR-005](../../memory/10_DECISIONS/ADR-005-Complementary-Vada-Protocol-and-Seed-Usecase.md)

---

## 1. Release Strategy (Capability-Gated, AI-Accelerated)

Because AI-native parallel development moves rapidly across disjoint branches, sprints are scoped by **verifiable capability milestones and exit gates** rather than fixed calendar weeks. Every release preserves all six non-negotiable invariants (`AGENTS.md §2`) and passes `V0`–`V6` gates (`VALIDATION_GATES_AND_CHECKLISTS.md`).

---

## 2. Release Milestones

| Release | Goal | Included Sprints | Exit Criterion |
| :--- | :--- | :--- | :--- |
| **R0.1 — Working Prototype** | End-to-end local/single-node deliberative prototype running on real seed data (`purushartha-alignment` Round 1) | **Sprints 1–3** | Import `purushartha-alignment` bundle, reject cycles, enforce *Purvapaksha* gate, inspect 3-axis divergences in Calm UI, and compile a Deliberative Brief |
| **R0.2 — Public Pilot** | Multi-user hybrid identity, scoped anonymity quarantine, Learner Practice Sandbox, and full accessibility/security verification | **Sprints 4–5** | Scoped anonymous flood/Sybil adversarial suite passes; WCAG 2.2 AA (`axe-core`) passes; `<200ms` p95 on 10,000-node synthetic DAG; 4 starter domains seeded |
| **R1.0 — Global Commons & Live Dogfooding** | Forecasting calibration, multi-round *Sabha* deliberation UI, multilingual canonical bridges, and live `purushartha-alignment` dogfooding | **Sprints 6–7** | Brier calibration ledger live; RTL/Devanagari/CJK canonical translation provenance active; `purushartha-alignment` hosted as live Reference Sabha #1 |

---

## 3. Sprint Breakdown

### Release 0.1 — Prototype (`Sprints 1–3`)

#### **Sprint 1: Epistemic Domain Kernel & `Samvaada Bundle` Bridge** *(Active Now)*
* **Scope:** `ST-101`, `ST-102`, `ST-103`, `ST-201`, `CI-01`, plus [DATA_MODEL.md](../architecture/DATA_MODEL.md).
* **Deliverables:**
  * Pure TypeScript DAG engine with strict cycle detection (`src/domain/dag.ts`).
  * Living Epistemic State Machine with `Steelman-Verified` & `Provisional Siddhanta` auto-downgrade guards (`src/domain/stateMachine.ts`).
  * 3-Divergence edge rules (`Evidence`, `Inference`, `Value`) & *Adhikaraṇa* outcome types (`src/domain/types.ts`).
  * `Samvaada Bundle` (`Markdown+YAML` / `JSON-LD`) Zod schema & deterministic validator (`src/ingestion/`), including missing-*Pramāṇa* warnings and lexical duplicate hints.
  * Seed `Samvaada Bundle` extracted from `purushartha-alignment` Round 1 (`A-000`–`A-002`, `RT-01`–`RT-08`) + Vitest unit & adversarial regression suite.

#### **Sprint 2: PostgreSQL Persistence, API & Deliberative Brief Compiler**
* **Scope:** `ST-104`, `ST-202`, `ST-203`, `ST-301`, `ST-302`.
* **Deliverables:**
  * Drizzle ORM schema implementing `DATA_MODEL.md` (adjacency tables, recursive CTE cycle/traversal queries, `tsvector` + `pg_trgm` duplicate hints, `node_revisions` append-only log).
  * Deterministic **Deliberative Brief Compiler** (`ST-203`) outputting converged *Siddhānta*, `Anirṇīta` (Open Debates), 3-axis Divergence Map, and full *Pramāṇa* manifest to Markdown / JSON-LD.
  * Fastify/Hono API + role permissions + `Standard` vs. `Sensitive` staging quarantine (`staging_submissions`) + `DUPLICATE_OF` canonical merge flow (`ST-104`).

#### **Sprint 3: Calm Deliberation Prototype UI & BYO-AI Prompt Bridge**
* **Scope:** `ST-401`, `ST-402`, `ST-403`.
* **Deliverables:**
  * Next.js (App Router) + Tailwind + Radix UI + React Flow / Cytoscape prototype with HTML outline fallback.
  * Three-Zoom Navigation: **Zoom 1** (3-column Divergence Overview), **Zoom 2** (DAG + Keyboard Outline), **Zoom 3** (Node/*Pramāṇa* Inspector).
  * Dual-Layer Terminology Switcher (`Dual View` | `Plain Language` | `Classic Nyaya`) + inline glossary popovers.
  * *Purvapaksha* (Steelman) First gate in "Contest This Claim" + "Copy Structured Prompt for Your AI Chatbot" & Import Bundle drawer.

---

### Release 0.2 — Public Pilot (`Sprints 4–5`)

#### **Sprint 4: Scoped Anonymity, Anti-Hijacking & Practice Sandboxes**
* **Scope:** `ST-303`, `ST-501`, `ST-502`.
* **Deliverables:**
  * Auth.js / Better Auth OIDC verified identity + epoch-bound HMAC rate-limit tokens for `Sensitive` Sabhas (`ADR-003`).
  * Full adversarial test suite (`tests/adversarial/`): Sybil flood, `Standard`-Sabha anonymous rejection, XSS/prompt-injection sanitization, premature-lock resistance.
  * Isolated **Learner Practice Sandbox** (`is_practice_sandbox: true`) with self-check rubrics and Curator progression tracking.

#### **Sprint 5: Domain Seeding, Accessibility & Scale Verification**
* **Scope:** `ST-601`, E2E & performance verification (`TEST_PLAN.md §2.4–§2.5`).
* **Deliverables:**
  * Seed neutral Sabhas across all 4 canonical categories and 13 starter subdomains (`SPEC.md §2`).
  * Playwright + `axe-core` WCAG 2.2 AA E2E suite across all core journeys.
  * Synthetic 10,000-node DAG benchmark (`<200ms` p95 neighborhood query, `<20ms` p95 cycle check) + Docker/cloud deployment config.

---

### Release 1.0 — Global Commons & Live Dogfooding (`Sprints 6–7`)

#### **Sprint 6: Forecasting Calibration & Multi-Round *Sabha* Workflows**
* **Scope:** `ST-602`, `sabha_rounds` & `dispositions` UI.
* **Deliverables:**
  * Forecast resolution workflow and Brier calibration ledger.
  * Interactive Round/Disposition UI supporting `SIDDHANTA`, `SIDDHANTA-WITH-DISSENT`, `ANIRNITA`, and `PARKING_LOT` compilation.

#### **Sprint 7: Multilingual Canonical Bridges & Reference Sabha #1 Launch**
* **Scope:** `ST-603`, Phase 2 `purushartha-alignment` convergence (`ADR-005`).
* **Deliverables:**
  * Multilingual `node_translations` with `Original` / `Reviewed Translation` / `Draft` provenance badges and RTL/Devanagari/CJK layout verification.
  * Host **Purushartha Alignment** live as Reference Sabha #1 synced losslessly via `Samvaada Bundles`.
