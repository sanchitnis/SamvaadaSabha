---
id: adr-004
title: ADR-004 Zero-Token Proposed Tech Stack
type: adr
status: proposed
tags: [adr, tech-stack, architecture, zero-token]
updated: 2026-12-30
---

# ADR-004: Proposed Lean, Zero-AI-Token Tech Stack

## Context
In the initial build and pilot stages, SamvaadaSabha needs high engineering velocity across multiple AI coding agents and human contributors while keeping infrastructure costs minimal and **avoiding server-side LLM API calls** (which require token budgets and ongoing funding).

## Decision
Adopt a unified, deterministic, open-source TypeScript stack with zero embedded AI API dependencies:
1. **Language & Contracts:** TypeScript (Node.js 22 LTS + `pnpm`) + `Zod` shared schemas across `src/domain/`, `src/ingestion/`, `src/api/`, and `src/web/`.
2. **Database & Search:** **PostgreSQL 16+** + **Drizzle ORM**, using recursive CTEs for DAG queries and built-in **`tsvector` + `pg_trgm`** for zero-cost duplicate-claim similarity hints (deferring dedicated graph/vector databases until scale demands).
3. **API & Ingestion:** **Fastify** (or **Hono**) + deterministic `gray-matter` / `remark` / `rehype-sanitize` parser for `Samvaada Bundles`.
4. **Frontend:** **Next.js (App Router)** + **Tailwind CSS** + **Radix UI** + **React Flow / Cytoscape.js** (with accessible HTML outline fallback and RTL/multilingual support).
5. **AI Acceleration:** Client-side **"Copy Prompt for Your AI Chatbot"** templates so users run AI tasks on their personal AI subscriptions and paste/upload validated bundles back.
6. **Testing:** **Vitest** (domain & adversarial) + **Playwright** (`axe-core` WCAG 2.2 AA).

## Consequences
* **Positive:** $0 server-side AI token cost; simple single-language onboarding for multi-agent teams; runs on starter/free cloud tiers or one Docker VPS.
* **Trade-off:** Semantic duplicate detection relies on lexical/trigram matching initially rather than cloud vector embeddings (acceptable for early scale and human-curated merges).
* **Related:** [[ADR-001-Canonical-DAG-and-Living-States]], [[ADR-002-BYO-AI-and-Human-Stewardship]], [[Sprint-01-Context]].
