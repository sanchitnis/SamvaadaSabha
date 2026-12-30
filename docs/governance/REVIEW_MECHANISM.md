# Continuous Review Mechanism: Human Experts & Multi-Agent Gates (`REVIEW_MECHANISM.md`)

**Status:** Active Governance Protocol  
**Aligned With:** [AGENTIC_SCRUM.md](../planning/AGENTIC_SCRUM.md) | [TEST_PLAN.md](../testing/TEST_PLAN.md) | [VALIDATION_GATES_AND_CHECKLISTS.md](./VALIDATION_GATES_AND_CHECKLISTS.md) | [AGENTS.md](../../AGENTS.md)

---

## 1. Purpose

When building an epistemic platform in an **AI-native, multi-agent, multi-platform** environment (e.g., Antigravity, GitHub Copilot, Claude/Codex/Cursor agents), velocity is high—but so is the risk of subtle architectural drift, epistemic loopholes, or unreviewed AI hallucinations.

SamvaadaSabha enforces a **Three-Tier Continuous Review Mechanism** ensuring that **no agent self-approves its own work** and **human experts retain final stewardship** over ethos, architecture, and sensitive boundaries.

---

## 2. The Three Review Tiers

### Tier 1: Automated Deterministic Gate (Every Commit / PR)
* Unit, integration, and adversarial regression tests (`TEST_PLAN.md`).
* Schema validation for node/edge models and Obsidian `memory/` link integrity.
* Linting, static type checks, and security/sanitization scans.

### Tier 2: Cross-Agent & Cross-Platform Adversarial Review (Every PR / Milestone)
**Rule of Separation & Diversity:** The AI agent or platform that *authored* a change MUST NOT be the sole reviewer. A distinct reviewer agent (ideally from a different role or model family/platform) inspects the diff using [VALIDATION_GATES_AND_CHECKLISTS.md](./VALIDATION_GATES_AND_CHECKLISTS.md) (`V0`–`V6` & `CL-PR`) against five lenses:

1. **Epistemic Integrity Agent:** Does the change preserve DAG acyclicity, *Purvapaksha* fairness, and the 3-divergence distinction without introducing popularity-contest loopholes?
2. **Security & Anti-Hijacking Agent:** Could scoped anonymity, external AI bundle ingestion, or state transitions be gamed by Sybil actors or prompt injection?
3. **Architecture & Maintainability Agent:** Does the implementation respect clean module boundaries, zero duplication, and `ADR` decisions in `memory/`?
4. **UX & Accessibility Agent:** Does the UI uphold *Calm Deliberation*, dual-layer terminology, WCAG 2.2 AA, and multilingual readiness?
5. **Madhyastha (Process Auditor) & Source Verifier (`V1`/`V3`):** Verifies that *vāda* process rules, citation existence checks, role separation, and Sprint claim/handoff logs were followed without judging domain taste.

### Tier 3: Human Expert Review Panel (Sprint Boundaries, ADRs & High-Risk Changes)
Human experts act as the **Constitutional & Epistemic Council**, reviewing:
* **Domain & Philosophy Advisors (*Nyaya* / Deliberative Democracy Experts):** Verify that technical mechanisms faithfully embody *Vada*, *Pramana*, and *Purvapaksha* without jargon barriers or cultural bias.
* **Security & Trust Experts:** Sign off on identity, cryptographic anonymity tokens, and anti-brigading gates.
* **Product Owner & Lead Architect:** Approve Architecture Decision Records (`ADR-*`), sprint increments, and release readiness.
* **Pilot Learners & Educators:** Validate real-world usability in practice sandboxes during Sprint Reviews.

---

## 3. Ongoing Review Triggers & Cadence

| Trigger | Required Reviewers | Artifact / Output |
| :--- | :--- | :--- |
| **Standard Feature / Bugfix PR** | Tier 1 CI + Tier 2 Cross-Agent Review | PR Review Checklist + `memory/` update if pattern changed |
| **New ADR / Spec / Schema Change** | Tier 1 + Tier 2 + **Tier 3 Human Architect & Epistemic Advisor** | Signed ADR in `memory/10_DECISIONS/` |
| **Auth / Anonymity / Ingestion Change** | Tier 1 + Security Agent + **Tier 3 Security Human Expert** | Adversarial test pass + security sign-off |
| **End of Sprint (Every 1–2 Weeks)** | Full Multi-Agent Team + **Tier 3 Human Expert Panel** | Sprint Demo, Epistemic Audit, and Retrospective |

---

## 4. Resolving Disagreements (Applying *Vada* to Our Own Engineering)

When two AI agents—or an agent and a contributor—disagree on a design choice:
1. State the opposing option's strongest case (*Purvapaksha*) in the PR or ADR.
2. Classify the disagreement: **Fact/Benchmark (`Evidence`)**, **System Trade-off (`Inference` / *Tarka*)**, or **Product Value (`Value`)**.
3. Never resolve by majority agent head-count; record one of four explicit *Nirṇaya* outcomes (`SIDDHANTA` / Adopted, `SIDDHANTA-WITH-DISSENT` / Adopted with minority position preserved, `ANIRNITA` / Unsettled & deferred for evidence, or `PARKING_LOT` / Out-of-scope).
4. Log the decision and rationale in `memory/10_DECISIONS/ADR-XXX-*.md` with human expert resolution so future agents never re-litigate settled choices.
