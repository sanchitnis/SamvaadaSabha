---
id: adr-004
title: ADR-004 Zero-Token Proposed Tech Stack
type: adr
status: accepted
tags: [adr, tech-stack, architecture, zero-token, vercel, neon]
updated: 2026-12-30
---

# ADR-004: Zero-AI-Token Tech Stack (Vercel + Neon Postgres)

## Context
In the initial build and pilot stages, SamvaadaSabha needs high engineering velocity across multiple AI coding agents and human contributors while keeping infrastructure costs minimal and **avoiding server-side LLM API calls** (which require token budgets and ongoing funding).

## Decision (Confirmed by Product Owner, 2026-12-30)
Adopt a unified, deterministic, open-source TypeScript stack with zero embedded AI API dependencies, hosted on **Vercel** (`sanjay.chitnis@gmail.com`) + **Neon Postgres**:
1. **Language & Contracts:** TypeScript (Node.js 22+ LTS) + `Zod` shared schemas across `src/domain/`, `src/ingestion/`, `src/services/`, and `src/app/`.
2. **Database & Search:** **Neon Serverless PostgreSQL 16+** (`@neondatabase/serverless`) + **Drizzle ORM**, using recursive CTEs for DAG queries and **`tsvector` + `pg_trgm`** for zero-cost duplicate-claim similarity hints.
3. **API & Ingestion:** Next.js Route Handlers + deterministic `yaml` / `zod` validator for `Samvaada Bundles` and `Deliberative Brief` compilation.
4. **Frontend:** **Next.js (App Router)** + **Tailwind CSS** + accessible interactive DAG & keyboard outline fallback (RTL/multilingual & dual-layer terminology ready).
5. **AI Acceleration:** Client-side **"Copy Prompt for Your AI Chatbot"** templates so users run AI tasks on their personal AI subscriptions and paste/upload validated bundles back.
6. **Testing:** **Vitest** (domain, ingestion, brief compiler & adversarial) + `tsc --noEmit` + Next.js production build checks.

## Consequences
* **Positive:** $0 server-side AI token cost; simple single-language onboarding for multi-agent teams; runs on starter/free cloud tiers or one Docker VPS.
* **Trade-off:** Semantic duplicate detection relies on lexical/trigram matching initially rather than cloud vector embeddings (acceptable for early scale and human-curated merges).
* **Related:** [[ADR-001-Canonical-DAG-and-Living-States]], [[ADR-002-BYO-AI-and-Human-Stewardship]], [[Sprint-01-Context]].
