# SamvaadaSabha Test & Verification Plan (`TEST_PLAN.md`)

**Status:** Draft v0.1 (Foundation)  
**Aligned With:** [SPEC.md](../spec/SPEC.md) | [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) | [REVIEW_MECHANISM.md](../governance/REVIEW_MECHANISM.md)

---

## 1. Testing Philosophy

In an epistemic platform, bugs are not merely visual or functional—a broken invariant can silently allow **circular arguments**, **premature locks**, **anonymous brigading**, or **prompt injection from external AI bundles**. Therefore, testing spans **five layers**:

1. **Domain & Epistemic Invariants (Unit)**
2. **Ingestion, Export & Workflow Pipelines (Integration)**
3. **Adversarial & Anti-Hijacking Resilience (Security / Epistemic Red-Teaming)**
4. **Accessibility, Multilingual & Calm-UX Journeys (E2E)**
5. **AI-Native Agent Verification Gates (CI / Agent Eval)**

---

## 2. Test Matrix by Layer

### 2.1 Domain & Epistemic Invariant Tests (`tests/unit/`)
* **DAG Acyclicity:** Reject direct self-loops, 2-node cycles, and deep transitive cycles on `edge_create` and `node_merge`.
* **Living State Transitions:**
  * Block transition to `Steelman-Verified` without valid proponent/neutral endorsement.
  * Automatically revert `Provisional Siddhanta` to `Contested` when a reviewed *Pramana* or *Tarka* rebuttal attaches.
  * Preserve read-only lineage when a node becomes `Superseded`.
* **Divergence Tagging:** Require every contest edge to declare `CONTESTS_EVIDENCE`, `CONTESTS_INFERENCE`, or `CONTESTS_VALUE`.
* **Learner Sandbox Isolation:** Assert practice mutations never leak into public canonical Sabhas.

### 2.2 Integration & Ingestion Tests (`tests/integration/`)
* **External BYO-AI Bundle Import:** Parse valid and malformed Markdown+YAML / JSON-LD bundles; verify missing *Pramana* warnings, duplicate suggestions, and mandatory human submitter attribution.
* **Deliberative Brief Compiler:** Assert lossless round-trip export (`Sabha -> JSON-LD / Markdown Brief`) preserving divergence separation, citations, and version hashes.
* **Forecast Calibration:** Verify scoring rules and resolution state updates when forecast deadlines trigger.

### 2.3 Adversarial & Anti-Hijacking Tests (`tests/adversarial/`)
* **Scoped Anonymity Flood Simulation:** Attempt rapid anonymous submissions inside a `Sensitive` Sabha; verify rate-limit token enforcement, quarantine routing, and inability to merge/endorse canonical nodes.
* **Anonymous Access Boundary:** Assert anonymous submissions are rejected outright in `Standard` Sabhas.
* **Strawman & Premature-Lock Resistance:** Simulate coordinated partisan actors attempting to endorse their own weak *Purvapaksha* or lock out valid evidence.
* **Malicious Bundle / Prompt-Injection Sanitization:** Import markdown bundles containing embedded HTML/script payloads or prompt-injection directives; assert strict sanitization and safe rendering.

### 2.4 Accessibility, Multilingual & E2E Tests (`tests/e2e/`)
* **WCAG 2.2 AA Automated + Manual Audits:** Verify keyboard-only navigation through Overview -> Graph -> Inspector -> Outline fallback.
* **Bidirectional & Multi-Script Rendering:** Test Devanagari, Arabic (RTL), CJK, and Latin text within the same canonical node view.
* **Core User Journeys:**
  1. New learner completes a guided *Purvapaksha* practice exercise.
  2. Verified contributor imports an external AI-drafted brief and resolves duplicate hints.
  3. Disputing contributors reach *Transparent Divergence* (`Evidence` vs. `Value` split) and export a Deliberative Brief.

### 2.5 Performance & Scale Benchmarks
* Query latency `< 200ms` p95 for node neighborhood retrieval on synthetic 10,000-node DAGs.
* Incremental cycle detection `< 20ms` p95 on dense subgraphs.

---

## 3. Agentic CI & Release Gates

Every pull request—whether authored by a human or an AI coding agent—must satisfy:
* All unit, integration, and adversarial regression suites passing.
* Zero broken documentation/vault links and valid schema checks.
* Explicit **Test Evidence Summary** attached to the PR for Tier 2 (Multi-Agent) and Tier 3 (Human Expert) reviewers.
