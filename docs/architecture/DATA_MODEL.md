# SamvaadaSabha Canonical Data Model (`DATA_MODEL.md`)

**Status:** Active Specification (Sprint 01)  
**Aligned With:** [SPEC.md](../spec/SPEC.md) | [ARCHITECTURE.md](./ARCHITECTURE.md) | [SAMVAADA_BUNDLE_BRIDGE.md](../spec/SAMVAADA_BUNDLE_BRIDGE.md) | [ADR-001](../../memory/10_DECISIONS/ADR-001-Canonical-DAG-and-Living-States.md) | [ADR-003](../../memory/10_DECISIONS/ADR-003-Hybrid-Identity-and-Scoped-Anonymity.md) | [ADR-004](../../memory/10_DECISIONS/ADR-004-Zero-Token-Tech-Stack.md)

---

## 1. Current State & Purpose

Prior to Sprint 01, [SPEC.md](../spec/SPEC.md) defined the **conceptual** argument graph (7 node types, 7 edge types, 5 living states) and [ARCHITECTURE.md](./ARCHITECTURE.md) chose PostgreSQL + Drizzle ORM + recursive CTEs. This document defines the **concrete relational & domain data model** for ongoing *Samvāda* debates, multi-round *vāda* dispositions, *Pramāṇa* citations, scoped-anonymous quarantine queues, and multilingual revisions.

---

## 2. Entity-Relationship Overview

```mermaid
erDiagram
    SABHAS ||--o{ NODES : contains
    SABHAS ||--o{ EDGES : contains
    SABHAS ||--o{ SABHA_ROUNDS : runs
    SABHAS ||--o{ STAGING_SUBMISSIONS : receives
    ACTORS ||--o{ SABHA_MEMBERSHIPS : holds
    SABHAS ||--o{ SABHA_MEMBERSHIPS : scopes

    NODES ||--o{ NODE_REVISIONS : versions
    NODES ||--o{ NODE_TRANSLATIONS : localizes
    NODES ||--o{ EDGES : "source / target"
    NODES ||--o{ NODE_CITATIONS : cites
    PRAMANA_SOURCES ||--o{ NODE_CITATIONS : backs
    NODES ||--o{ STEELMAN_ENDORSEMENTS : endorses
    NODES ||--o| FORECASTS : tracks

    SABHA_ROUNDS ||--o{ DISPOSITIONS : resolves
    NODES ||--o{ DISPOSITIONS : targets
```

---

## 3. Core Entities & Tables (PostgreSQL + Drizzle ORM)

### 3.1 `sabhas` (Topic Workspaces)
| Column | Type | Constraints / Notes |
| :--- | :--- | :--- |
| `id` | `uuid` | PK |
| `slug` | `text` | Unique URL slug (e.g., `purushartha-alignment-r1`) |
| `title` | `text` | Plain-language topic title |
| `domain_category` | `text` | One of the 4 canonical categories in `SPEC.md §2` |
| `subdomain` | `text` | Subdomain tag |
| `framing_question` | `text` | Neutral, non-leading *Saṃśaya* / framing question |
| `sensitivity_tier` | `enum` | `'Standard' \| 'Sensitive'` (`ADR-003`) |
| `primary_lang` | `text` | BCP-47 language tag (e.g., `'en'`, `'sa'`, `'hi'`) |
| `is_practice_enabled` | `boolean` | Enables mirrored Learner Practice Sandbox (`ST-501`) |
| `steward_actor_id` | `uuid` | FK → `actors.id` |
| `created_at` | `timestamptz` | Default `now()` |

### 3.2 `actors` & `sabha_memberships` (Hybrid Identity Boundary)
* **`actors`:** `id` (`uuid` PK), `identity_tier` (`'Verified' | 'ScopedAnonymous'`), `display_name` (`text`), `oidc_subject_hash` (`text`, nullable for anonymous), `global_steelman_rep` (`integer` default 0), `created_at`.
* **`sabha_memberships`:** `id` (`uuid` PK), `sabha_id` (FK), `actor_id` (FK), `role` (`'Learner' | 'Contributor' | 'Curator' | 'Synthesizer' | 'Reviewer'`), `scoped_token_epoch_hash` (`text`, nullable—enforces rate limits in `Sensitive` Sabhas without storing PII).

### 3.3 `nodes` (Canonical Argument Graph Vertices)
| Column | Type | Constraints / Notes |
| :--- | :--- | :--- |
| `id` | `uuid` | PK |
| `sabha_id` | `uuid` | FK → `sabhas.id` |
| `canonical_key` | `text` | Stable human-readable ID within Sabha (e.g., `A-000-claim`, `D1-nyaya-01`), unique `(sabha_id, canonical_key)` |
| `node_type` | `enum` | `'Claim' \| 'Evidence' \| 'Reasoning' \| 'Purvapaksha' \| 'AssumptionValue' \| 'Synthesis' \| 'Forecast'` |
| `living_state` | `enum` | `'Open' \| 'SteelmanVerified' \| 'Contested' \| 'ProvisionalSiddhanta' \| 'SupersededForked'` |
| `divergence_axis` | `enum` | `'Evidence' \| 'Inference' \| 'Value' \| null` |
| `visaya_ref` | `text` | Optional target section/goal pointer (e.g., `charter/v1#G19`) |
| `samsaya` | `text` | Genuine doubt / open question (`null` only if not applicable) |
| `statement` | `text` | Canonical statement in `primary_lang` |
| `nyaya_label` | `text` | Classical *Nyāya* term (`Pratijna`, `Pramana`, `Tarka`, `Purvapaksha`, `Siddhanta`) |
| `plain_label` | `text` | Plain-language equivalent (`Core Claim`, `Evidence & Sources`, `Reasoning`, `Best Opposing View`, `Provisional Synthesis`) |
| `steelman_verified` | `boolean` | Must be `true` (backed by `steelman_endorsements`) before `SteelmanVerified` / `ProvisionalSiddhanta` |
| `synthesis_outcome` | `enum` | `'SIDDHANTA' \| 'SIDDHANTA_WITH_DISSENT' \| 'ANIRNITA' \| 'WITHDRAWN' \| null` |
| `is_practice_sandbox` | `boolean` | `true` isolates learner sandbox nodes from public canonical graph |
| `superseded_by_node_id` | `uuid` | FK → `nodes.id` (nullable, preserves lineage) |
| `merged_into_node_id` | `uuid` | FK → `nodes.id` (nullable, for `DUPLICATE_OF`) |
| `created_by_actor_id` | `uuid` | FK → `actors.id` |
| `ai_assisted` | `boolean` | Mandatory attribution flag (`ADR-002`) |
| `search_tsv` | `tsvector` | Full-text + `pg_trgm` GIN index for `$0` duplicate claim hints |
| `created_at` / `updated_at` | `timestamptz` | Audit timestamps |

### 3.4 `node_revisions` & `node_translations`
* **`node_revisions`:** `id`, `node_id` (FK), `revision_num` (`int`), `content_hash` (`text`), `snapshot` (`jsonb`), `change_reason` (`text`), `actor_id` (FK), `created_at`. Append-only (`ADR-001`).
* **`node_translations`:** `id`, `node_id` (FK), `lang` (`text`), `statement` (`text`), `provenance` (`'Original' | 'ReviewedTranslation' | 'DraftTranslation'`), `translator_actor_id`, `verified_by_actor_id`, `updated_at`.

### 3.5 `edges` (Strictly Acyclic Directed Relationships)
| Column | Type | Constraints / Notes |
| :--- | :--- | :--- |
| `id` | `uuid` | PK |
| `sabha_id` | `uuid` | FK → `sabhas.id` |
| `source_node_id` | `uuid` | FK → `nodes.id` |
| `target_node_id` | `uuid` | FK → `nodes.id` (`CHECK (source_node_id <> target_node_id)`) |
| `edge_type` | `enum` | `'SUPPORTS' \| 'CONTESTS_EVIDENCE' \| 'CONTESTS_INFERENCE' \| 'CONTESTS_VALUE' \| 'REFINES' \| 'SUPERSEDES' \| 'DUPLICATE_OF'` |
| `rationale` | `text` | Explicit reason / *Tarka* link |
| `created_by_actor_id` | `uuid` | FK → `actors.id` |
| `created_at` | `timestamptz` | Default `now()` |

* **Domain & DB Invariant:** Every `edge` insert and `node_merge` runs synchronous cycle detection in `src/domain/dag.ts` (and recursive CTE guard in Postgres) — any cycle is rejected. Every `CONTESTS_*` edge enforces matching 3-divergence classification (`ST-103`).

### 3.6 `pramana_sources`, `node_citations` & `steelman_endorsements`
* **`pramana_sources`:** `id`, `sabha_id`, `citation_key` (`text`), `title_citation` (`text`), `uri_or_doi` (`text`), `source_tier` (`'Primary' | 'PeerReviewed' | 'Preprint' | 'EmpiricalDataset' | 'Record'`), `verification_status` (`'VERIFIED' | 'EXISTS' | 'MISMATCH' | 'UNVERIFIED'`), `locator` (`text`), `checked_by_actor_id`, `checked_at`.
* **`node_citations`:** `node_id` (FK), `source_id` (FK), `pramana_type` (`'Pratyaksha' | 'Anumana' | 'Upamana' | 'Shabda'`), `excerpt` (`text`), `locator` (`text`).
* **`steelman_endorsements`:** `id`, `purvapaksha_node_id` (FK), `target_claim_node_id` (FK), `endorser_actor_id` (FK), `endorser_stance` (`'Proponent' | 'CalibratedNeutral'`), `endorsed_at`. Enforces that only `Verified` contributors (not scoped-anonymous actors) can unlock `SteelmanVerified`.

### 3.7 `sabha_rounds`, `dispositions` & `staging_submissions` (Ongoing Deliberation Lifecycle)
* **`sabha_rounds`:** `id`, `sabha_id` (FK), `round_number` (`int`), `status` (`'Open' | 'CrossExam' | 'Dispositions' | 'SabhaReview' | 'Closed'`), `opened_at`, `closed_at`.
* **`dispositions`:** `id`, `round_id` (FK), `target_node_id` (FK), `status` (`'ACCEPTED' | 'ACCEPTED_MODIFIED' | 'REJECTED' | 'DEFERRED' | 'TO_SABHA' | 'EVAL' | 'PARKING_LOT'`), `divergence_axis` (`'Evidence' | 'Inference' | 'Value'`), `safety_relevant` (`boolean`), `uttarapaksha_reply` (`text`), `prayojana_impact` (`text`), `decided_by_actor_id` (FK), `decided_at`.
* **`staging_submissions` (Quarantine & BYO-AI Queue):** `id`, `sabha_id` (FK), `bundle_format` (`'MarkdownYAML' | 'JSONLD'`), `raw_payload` (`jsonb`), `submitted_by_actor_id` (FK), `is_anonymous` (`boolean`), `validation_report` (`jsonb` — duplicate hints, cycle check, missing *Pramāṇa* warnings), `review_status` (`'PendingReview' | 'Approved' | 'Rejected'`), `reviewed_by_actor_id` (FK), `created_at`.

### 3.8 `forecasts` & `audit_log`
* **`forecasts`:** `node_id` (PK/FK), `probability` (`numeric(4,3)`), `resolution_criteria` (`text`), `resolves_at` (`timestamptz`), `resolved_outcome` (`boolean | null`), `brier_score` (`numeric(6,4) | null`).
* **`audit_log`:** `id`, `sabha_id`, `actor_id`, `actor_tier`, `action`, `target_type`, `target_id`, `justification`, `metadata` (`jsonb`), `created_at`.

---

## 4. Mapping to Sprint 1 Code (`src/domain/` & `src/ingestion/`)

Sprint 1 implements the pure, database-agnostic TypeScript kernel (`src/domain/`) and deterministic `Samvaada Bundle` validator (`src/ingestion/`) matching this exact schema so that Sprint 2 can drop in Drizzle ORM tables and PostgreSQL recursive CTEs with zero contract drift.
