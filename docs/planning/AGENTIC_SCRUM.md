# Agentic SCRUM Framework (`AGENTIC_SCRUM.md`)

**Status:** Active Delivery Methodology  
**Aligned With:** [PRODUCT_BACKLOG.md](./PRODUCT_BACKLOG.md) | [REVIEW_MECHANISM.md](../governance/REVIEW_MECHANISM.md) | [AGENTS.md](../../AGENTS.md)

---

## 1. Why Modified SCRUM for Multi-Agent, Multi-Platform Development?

Traditional SCRUM assumes human engineers whose coding throughput is the primary constraint. In an **AI-native, multi-agent workflow** (spanning Antigravity, GitHub Copilot Coding Agent, Cursor, Claude Code, Codex, and human contributors):

* **Code generation is fast and parallelizable** across isolated branches/worktrees.
* **Human review bandwidth, architectural coherence, and epistemic correctness** are the true bottlenecks.
* **Context loss across sessions and platforms** is the #1 productivity killer—solved by treating our Obsidian-compatible `memory/` vault as persistent shared state.

---

## 2. Agentic SCRUM Roles

| Role | Held By | Core Responsibilities |
| :--- | :--- | :--- |
| **Product Owner (PO)** | Human Lead | Owns `INTENT.md`, prioritizes `PRODUCT_BACKLOG.md`, resolves value trade-offs, accepts Sprint increments |
| **Domain & Epistemic Advisors** | Human Experts | Review *Nyaya* fidelity, *Purvapaksha* UX, security/anonymity boundaries, and pilot briefs |
| **Agentic Scrum Master / Orchestrator** | Primary Coordinator Agent + PO | Splits stories into non-overlapping work packets, tracks blockers, updates `memory/40_SPRINT_MEMORY/`, enforces DoR/DoD |
| **Builder Agents** | Multi-Platform Coding Agents | Implement scoped tasks in isolated branches/worktrees with tests and `memory/` updates |
| **Adversarial & Cross-Review Agents** | Separate Reviewer Agents | Execute Tier 2 review (`REVIEW_MECHANISM.md`)—never the same agent session that wrote the code |

---

## 3. Ceremonies & Cadence (1-Week Micro-Sprints or 2-Week Sprints)

1. **Sprint Planning (Human PO + Orchestrator):**
   * Select backlog items fitting the Sprint Goal.
   * Partition work into **disjoint file/module boundaries** so multiple agents can execute concurrently without merge conflicts.
   * Confirm **Definition of Ready (DoR)** for every packet.
2. **Continuous Async Sync (Replaces Daily Standup):**
   * Instead of synchronous meetings, every completed agent run logs a concise update in the active Sprint file (`docs/planning/sprints/SPRINT_XX.md`) and, when needed, a session handoff in `memory/30_AGENTS/`.
   * Blockers requiring human judgment are batched into a single clear decision prompt for the PO.
3. **Mid-Sprint Integration & Adversarial Check:**
   * Merge validated PRs, run full `TEST_PLAN.md` suite, and run an **Adversarial Red-Team Agent** against any graph, auth, or ingestion changes.
4. **Sprint Review & Pilot *Sabha* Demo:**
   * Live walkthrough for Human PO and Domain Experts using real sample debates and learner exercises.
   * Verify metrics: not just "code runs," but **epistemic clarity and calm UX**.
5. **Agentic Retrospective (Compounding Memory):**
   * Update `AGENTS.md`, `memory/10_DECISIONS/`, and prompt/test guardrails based on any friction, hallucinations, or merge conflicts observed during the sprint.

---

## 4. Definition of Ready (DoR) for Agent Execution

A backlog task is ready for an AI agent only when it specifies:
* Clear acceptance criteria and edge cases (`SPEC.md` reference).
* Explicit file/module scope (avoiding parallel collisions).
* Required test coverage (`TEST_PLAN.md` layer).
* Relevant ADRs in `memory/10_DECISIONS/` to respect.

## 5. Definition of Done (DoD)

A task is done only when:
* [ ] Implementation matches `SPEC.md` and `ARCHITECTURE.md` with no duplicated logic.
* [ ] Tier 1 deterministic tests pass (unit + integration + adversarial where applicable).
* [ ] Tier 2 Cross-Agent Review checklist is signed off in the PR.
* [ ] Tier 3 Human Expert sign-off is obtained (if touching ADRs, auth/anonymity, or core epistemic rules).
* [ ] Relevant `memory/` notes (ADRs, concepts, sprint context) and Sprint board status are updated.

---

## 6. Tracking Metrics

* **First-Pass Acceptance Rate:** % of agent PRs passing Tier 2 & Tier 3 review without major rework.
* **Human Review Latency & Batch Efficiency:** Minimizing interruptions to human experts.
* **Epistemic Invariant Coverage:** % of `SPEC.md` rules covered by automated unit & adversarial tests.
* **Sprint Goal Attainment & Pilot Usability Score:** Feedback from human testers and learners.
