# SamvaadaSabha Functional & Epistemic Specification (`SPEC.md`)

**Status:** Draft v0.1 (Foundation)  
**Aligned With:** [INTENT.md](../../INTENT.md) | [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) | [UI_UX_GUIDELINES.md](../design/UI_UX_GUIDELINES.md)

---

## 1. Purpose & Scope

This specification translates SamvaadaSabha's epistemic ethos into concrete domain models, state transitions, role permissions, participation workflows, and acceptance behaviors suitable for incremental implementation across human and AI engineering teams.

---

## 2. Domain Taxonomy & Topic Spaces (*Sabhas*)

Every debate lives inside a **Sabha** (topic workspace) mapped to one or more canonical domain categories and subdomains:

1. **Governance & Public Policy**
   * Public Policy & Legislation
   * Economic Models & Inequality
   * Digital Rights, Free Speech & Security
   * Geopolitics, Sovereignty & Global Integration
2. **Predictions & Forecasting**
   * Technology & AI Trajectories
   * Macroeconomic & Geopolitical Shifts
   * Climate & Public Health Risks
3. **Science, Technology & Society**
   * AI Governance, Work & Education
   * Bioethics & Frontier Science
   * Climate, Energy & Development Trade-offs
4. **Ethics, Culture & Values**
   * Value, Cultural & Lifestyle Debates
   * Traditionalism vs. Modernism
   * Bio-conservation vs. Land Use

Each Sabha specifies:
* **Scope & Framing Question:** Neutral, non-leading problem statement.
* **Sensitivity Tier:** `Standard` (verified identity primary) or `Sensitive` (scoped anonymity permitted under anti-hijacking gates).
* **Primary Languages & Canonical Bridges:** Enabled UI/content languages linked to shared canonical node IDs.
* **Practice / Learning Mirror Flag:** Whether the topic also offers guided learner sandboxes.

---

## 3. Canonical Argument Graph (DAG) Model

### 3.1 Node Types

| Node Type | *Nyaya* Equivalent | Purpose | Required Fields |
| :--- | :--- | :--- | :--- |
| **Claim** | *Pratijna* | A single atomic assertion or policy stance | Canonical statement, scope, divergence tag |
| **Evidence** | *Pramana* | Verifiable data, study, primary record, or observation | Source URI/citation, source tier, retrieval date, excerpt |
| **Reasoning** | *Tarka* | Explicit causal chain or logical link connecting evidence to claim | Premises, inference rule, falsification condition |
| **Counter-View (Steelman)** | *Purvapaksha* | Strongest faithful formulation of an opposing stance | Target node ID, steelman text, proponent endorsement count |
| **Assumption / Value** | *Axiom* | Explicit empirical assumption or normative priority | Type (`Empirical` \| `Value`), explicit trade-off description |
| **Synthesis** | *Siddhanta* | Provisional or settled integration capturing agreed ground & exact divergence | Included node IDs, divergence map, outcome (`Siddhanta`, `Siddhanta-with-Dissent`, `Anirnita`), confidence/status |
| **Forecast** | *Anuvada / Prediction* | Time-bound testable prediction | Probability/range, resolution date, resolution criteria |

### 3.2 Edge Types (Acyclic Constraint)

All edges are directed (`source -> target`) and **strictly acyclic**—any write that introduces a cycle MUST be rejected at validation time:

* `SUPPORTS`: Provides *Pramana* or *Tarka* backing a Claim or Synthesis.
* `CONTESTS_EVIDENCE`: Challenges validity, methodology, or relevance of a *Pramana* node.
* `CONTESTS_INFERENCE`: Challenges causal logic or assumptions (*Tarka*) without disputing raw facts.
* `CONTESTS_VALUE`: Marks an axiomatic/normative priority difference rather than factual error.
* `REFINES`: Offers a clearer or narrower restatement of a node.
* `SUPERSEDES`: Replaces an outdated formulation while preserving historical lineage.
* `DUPLICATE_OF`: Merges a redundant submission into an existing canonical node.

---

## 4. Living Epistemic State Machine

Nodes transition through auditable states rather than arbitrary moderator locks:

```text
  [Open] ──(Proponent confirms fairness)──▶ [Steelman-Verified]
     │                                             │
     │ (Active Evidentiary/Inferential/Value       ▼
     │  rebuttal attached)                    [Contested]
     ├─────────────────────────────────────────────┤
     │                                             │
     │ (Convergence across active reviews &        ▼
     │  unrebutted Pramana/Tarka)        [Provisional Siddhanta]
     │                                             │
     └──(New evidence or sharper framing)──▶ [Superseded / Forked]
```

**State Transition Rules:**
1. A node MUST NOT become `Steelman-Verified` unless at least one verified proponent of the opposing position (or calibrated neutral reviewer when none exists) endorses the *Purvapaksha* representation.
2. `Provisional Siddhanta` is automatically downgraded to `Contested` if a validated new *Pramana* or unaddressed *Tarka* rebuttal passes review.
3. No node is permanently deleted from history; `Superseded` nodes remain readable with a prominent link to their successor.

---

## 5. Roles & Progressive Formalization

| Role | Entry Requirement | Capabilities |
| :--- | :--- | :--- |
| **Learner / Observer** | Open registration | Browse graphs, participate in guided *Purvapaksha* practice sandboxes, submit draft observations |
| **Contributor** | Basic onboarding / verified or scoped-anonymous | Submit raw claims, sources (*Pramana*), and duplicate flags; propose *Purvapaksha* drafts |
| **Curator / Steelmanner** | Proven *Purvapaksha* accuracy & *Vada* adherence | Merge duplicates into canonical nodes, refine drafts, tag divergence types |
| **Synthesizer** | Domain + multi-perspective endorsement | Draft *Siddhanta* syntheses and compile Deliberative Briefs |
| **Domain / Epistemic Reviewer** | Verified expertise + peer trust | Audit high-impact *Pramana*, adjudicate contested merges, approve sensitive-topic anonymous queue |

### Progressive Formalization Pipeline
1. **Low-Friction Draft:** Contributor submits a concise claim, source, or external AI-assisted markdown brief.
2. **Deduplication Check:** Human curators (optionally aided by external/assistive tools) check whether the point already exists as a canonical node.
3. **Steelman Gate:** Before a rebuttal attaches to an opposing claim, the author selects or drafts a *Purvapaksha* summary of the target claim.
4. **Canonical Integration:** Once validated, the node enters the DAG with an explicit divergence tag (`Evidence`, `Inference`, or `Value`).

---

## 6. Hybrid Identity & Scoped Anonymity Rules

* **Verified Tier (Default Encouraged):** Real-world or cryptographically attested persistent identity. Eligible for full epistemic reputation, curation, synthesis, and forecast calibration.
* **Scoped Anonymous Tier (Sensitive Topics Only):**
  * Permitted **only** inside Sabhas marked `Sensitive`.
  * Protected by privacy-preserving rate-limit tokens (preventing Sybil floods without storing PII).
  * Submissions enter a **quarantine/epistemic review queue** (`Pending Review`) before modifying the canonical graph.
  * Cannot unilaterally merge nodes, change node statuses, or cast Steelman endorsements.

---

## 7. External AI & Document Ingestion Workflow

Consistent with [INTENT.md](../../INTENT.md) and [ADR-004](../../memory/10_DECISIONS/ADR-004-Zero-Token-Tech-Stack.md), the platform makes **no server-side API calls to AI agents** in early stages—avoiding token budgets and API lock-in:
* **Personal Chatbot Subscription Workflow:** Contributors can click **"Copy Structured Prompt"** inside any Sabha or Node Inspector to copy a ready-made prompt (e.g., *Draft Purvapaksha*, *Extract Pramana Citations*, *Translate Node*), run it in their own personal AI chatbot (ChatGPT, Claude, Gemini, etc.), and paste or upload the structured output back.
* **Document Ecosystem Workflow:** Contributors can also prepare structured argument bundles (`Samvaada Bundle`: Markdown/YAML or JSON-LD) via GitHub PRs or Google Drive documents.
* A deterministic import validator parses bundles into draft nodes/edges, flagging:
  * Missing *Pramana* citations,
  * Potential cycles,
  * Similar existing canonical nodes (via deterministic text/trigram matching),
  * Unverified claims requiring human sign-off.
* **Mandatory Human Attribution:** Every imported node records the accountable human submitter alongside an optional `ai_assisted: true` metadata tag.

---

## 8. Deliberative Brief Export

Any Sabha or subgraph can be compiled into a **Deliberative Brief** containing:
1. Framing Question & Domain Context
2. Points of Convergence (*Provisional Siddhanta*)
3. Explicit Divergence Map (separated into Evidence, Inference, and Value axes)
4. Top Verified *Purvapaksha* Summaries
5. Open Questions & Falsification Triggers
6. Full Citation & Version Manifest
