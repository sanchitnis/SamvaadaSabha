# SamvaadaSabha System Architecture (`ARCHITECTURE.md`)

**Status:** Draft v0.1 (Foundation)  
**Aligned With:** [INTENT.md](../../INTENT.md) | [SPEC.md](../spec/SPEC.md) | [ADR-001](../../memory/10_DECISIONS/ADR-001-Canonical-DAG-and-Living-States.md)

---

## 1. Architectural Principles

1. **Epistemology-First Data Model:** The canonical DAG, divergence typing, and *Purvapaksha* invariants are enforced at the domain/storage boundary—not merely in UI prompts.
2. **AI-Optional Core, Zero-Token BYO-AI Friendly:** Core platform services remain 100% deterministic and make **zero outbound paid API calls to AI agents/LLMs**—eliminating token burn and heavy budget requirements in early stages. Users leverage chatbots from their own personal AI subscriptions (ChatGPT, Claude, Gemini, Perplexity, local models) or GitHub/Drive workflows and import structured Markdown/JSON-LD outputs.
3. **Calm, Auditable & Portable:** Every node state change, merge, and brief export is versioned and cryptographically/logically traceable.
4. **Privacy-Preserving Hybrid Trust:** Verified identity credentials and scoped-anonymous anti-Sybil tokens are cleanly separated at the auth boundary.

---

## 2. High-Level System Context

```mermaid
flowchart LR
    U["Human Contributors, Learners & Reviewers"] --> UI["Web Client (Calm Deliberation UI)"]
    EXT["Personal AI Chatbots (User Subscriptions), GitHub, Google Drive"] --> ING["Deterministic Bundle Validator & Prompt Bridge"]
    UI --> API["API Gateway & Auth Boundary"]
    ING --> API
    API --> AUTH["Hybrid Identity & Scoped Anonymity Service"]
    API --> CORE["Epistemic Graph Engine (DAG + State Machine)"]
    CORE --> DB["Graph + Versioned Document Store"]
    CORE --> BRIEF["Deliberative Brief Compiler"]
    CORE --> CAL["Forecast Calibration & Reputation Ledger"]
    BRIEF --> EXP["Markdown / PDF / JSON-LD Exports"]
```

---

## 3. Core Subsystems

### 3.1 Epistemic Graph Engine
* **Canonical DAG Enforcement:** Topological cycle detection runs synchronously on every `edge_create` or `node_merge` mutation.
* **Immutable Revision Log:** Edits create content-addressed revisions so `Superseded` and `Contested` histories remain auditable.
* **Multilingual Canonical Layer:** Each canonical node holds a language-neutral `canonical_id` with localized `translations[lang]` linked to provenance and human-verified translation status.

### 3.2 Artifact Ingestion, Personal Chatbot Bridge & Schema Validator
* **Zero Server-Side LLM Calls:** The platform never calls paid LLM APIs for drafting, summarizing, translating, or deduplicating. Instead, it exports **1-click structured prompt templates** (*"Copy Prompt for Your AI Chatbot"*) pre-loaded with the current claim/context so users can run reasoning inside their personal AI subscriptions and paste or upload the structured result back.
* Accepts structured **Samvaada Bundle** files (Markdown with YAML frontmatter or JSON-LD) authored via personal chatbots, GitHub PRs, or Google Drive docs.
* Performs deterministic checks before creating draft proposals:
  * Valid node/edge schemas and *Pramana* citation format
  * Acyclic verification against target Sabha DAG
  * Zero-cost duplicate similarity hints via PostgreSQL trigram (`pg_trgm`) + full-text (`tsvector`) matching, surfacing candidate canonical nodes to human curators

### 3.3 Hybrid Identity & Anti-Hijacking Boundary
* **Verified Path:** Standard OIDC / cryptographic identity providers with verifiable domain or institutional attestations (stored minimally, decoupled from public display options where desired).
* **Scoped Anonymous Path:** Uses blind/unlinkable rate-limit tokens (e.g., Privacy Pass / epoch-bound anonymous tokens) per `Sensitive` Sabha so a single actor cannot mint unlimited anonymous accounts while preserving contributor anonymity.
* **Quarantine Queue:** Anonymous edits land in a staging queue requiring Curator/Reviewer approval before mutating canonical graph edges.

### 3.4 Learner Sandbox & Practice Engine
* Mirrors selected Sabhas or curated historical debates into isolated **Practice Graphs** where learners can test creating *Purvapaksha* nodes, classifying divergences, and receiving rubric feedback from mentors or AI tutors without polluting canonical public Sabhas.

### 3.5 Deliberative Brief Compiler
* Deterministic graph-traversal pipeline that extracts:
  * Agreed *Siddhanta* subgraphs,
  * Highest-endorsed *Purvapaksha* branches,
  * Unresolved crux nodes categorized by `Evidence` / `Inference` / `Value`.
* Outputs clean Markdown, HTML, JSON-LD, and print-ready briefs.

---

## 4. Proposed Tech Stack (Lean, Open & Zero AI-Token Budget)

Designed for **low initial hosting cost (~$0–$20/month)**, **zero platform AI API token spend**, and high velocity across multi-agent and human contributors (see [ADR-004](../../memory/10_DECISIONS/ADR-004-Zero-Token-Tech-Stack.md)):

| Layer | Proposed Choice | Why It Fits SamvaadaSabha |
| :--- | :--- | :--- |
| **Unified Language** | **TypeScript (Node.js 22 LTS + `pnpm`)** | Single strongly typed codebase sharing `Zod` schemas between domain logic, API, ingestion parser, and UI—zero contract drift across agents. |
| **Domain Kernel (`src/domain/`)** | Pure TypeScript (zero runtime deps) | Deterministic DAG cycle checks, living state machine, and divergence validation testable in milliseconds. |
| **API & Validation (`src/api/`, `src/ingestion/`)** | **Fastify** (or **Hono**) + **Zod** + `gray-matter` / `remark` / `rehype-sanitize` | Lightweight, high-throughput JSON endpoints; strict sanitization against XSS/prompt injection in user-imported bundles. |
| **Database & Search** | **PostgreSQL 16+** + **Drizzle ORM** | Adjacency tables + recursive CTEs (`WITH RECURSIVE`) handle DAG traversal without extra graph-DB ops; **`tsvector` + `pg_trgm`** provide duplicate claim hints at **$0 LLM cost**; `JSONB` stores immutable revisions & translations. |
| **Frontend (`src/web/`)** | **Next.js (App Router, React)** + **Tailwind CSS** + **Radix UI** + **React Flow / Cytoscape.js** | Fast SSR for public Sabhas & Deliberative Briefs; accessible WCAG 2.2 AA primitives + HTML outline fallback; logical CSS properties for RTL/multilingual support (`next-intl`). |
| **Personal AI Bridge** | **In-Browser Prompt Templates + Clipboard/File Import** | Users copy context-aware prompts to their personal AI chatbot subscriptions (ChatGPT, Claude, Gemini, local Ollama) and paste/upload valid `Samvaada Bundles`—**zero server-side AI API keys or token billing**. |
| **Auth & Scoped Anonymity** | **Auth.js / Better Auth (OIDC)** + epoch-bound HMAC rate-limit tokens + **Turnstile / PoW** | Encourages verified OIDC identity while enforcing Sybil-resistant rate limits and quarantine queues for `Sensitive` Sabhas without storing PII. |
| **Testing & CI** | **Vitest** + **Playwright** (`axe-core`) + **GitHub Actions** | Fast unit, adversarial, and accessibility regression gates on every PR. |
| **Initial Hosting** | **Vercel / Cloudflare Pages** + **Neon / Supabase Postgres** (or single Docker Compose VPS) | Runs cleanly on starter/free tiers with portable SQL + Markdown/JSON-LD exports (zero vendor lock-in). |

---

## 5. Planned Repository Code Layout (To Be Built in Sprints)

```text
src/
├── domain/          # Pure DAG invariants, Nyaya state machine, divergence rules
├── ingestion/       # Markdown/JSON-LD Samvaada Bundle parser & validator
├── identity/        # Verified auth adapters + scoped anonymous token gate
├── services/        # Sabha workflows, Steelman endorsement, Brief compiler
├── api/             # HTTP/JSON API handlers & schema contracts
└── web/             # Accessible multilingual UI (Dual-layer terminology)
tests/
├── unit/            # Domain invariants, cycle detection, state transitions
├── integration/     # Ingestion pipelines, auth boundaries, brief export
├── adversarial/     # Brigading, cycle injection, premature-lock resistance
└── e2e/             # Learner & contributor deliberation journeys
```

---

## 6. Non-Functional Requirements

* **Auditability:** 100% of canonical mutations logged with actor tier, timestamp, and justification.
* **Portability:** Zero lock-in—entire Sabhas export losslessly to Markdown + JSON-LD.
* **Performance:** Sub-200ms p95 for node/neighborhood retrieval on graphs up to 10,000 nodes; cycle validation bounded locally via incremental topological indexing.
* **Accessibility & i18n:** Full UTF-8, bidirectional (LTR/RTL) text support, and WCAG 2.2 AA compliance from day one.
