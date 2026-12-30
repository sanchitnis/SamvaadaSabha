# SamvaadaSabha (*संवाद सभा*)

> *Exploring the truth together—not winning individual arguments.*

**SamvaadaSabha** is an open, structured deliberative platform and learning commons grounded in classical Indian *Nyaya* epistemology (*Vada*, *Pramana*, *Purvapaksha*, *Tarka*, *Siddhanta*) and modeled as a non-recursive canonical argument graph (DAG). It is built to help communities, researchers, policymakers, learners, and nations move from polarized repetition toward **transparent divergence**.

---

## Navigation & Project Structure

| Document | Purpose |
| :--- | :--- |
| [CONTEXT.md](./CONTEXT.md) | One-page handoff to resume fresh agent or human sessions immediately |
| [INTENT.md](./INTENT.md) | Global vision, *Nyaya* ethos, 3-divergence model, hybrid trust, and north-star metrics |
| [AGENTS.md](./AGENTS.md) | Universal operating contract for AI agents and human engineers across platforms |
| [docs/spec/SPEC.md](./docs/spec/SPEC.md) | Canonical DAG node/edge model, living epistemic states, roles, and ingestion workflows |
| [docs/spec/SAMVAADA_BUNDLE_BRIDGE.md](./docs/spec/SAMVAADA_BUNDLE_BRIDGE.md) | Mapping between `Samvaada Bundle` (`ST-201`) and Use Case #1 (`purushartha-alignment`) |
| [docs/architecture/ARCHITECTURE.md](./docs/architecture/ARCHITECTURE.md) | System subsystems, BYO-AI boundary, scoped anonymity, and planned `src/`/`tests/` layout |
| [docs/architecture/DATA_MODEL.md](./docs/architecture/DATA_MODEL.md) | Canonical relational & domain data model for ongoing *Samvāda* debates and rounds |
| [docs/design/UI_UX_GUIDELINES.md](./docs/design/UI_UX_GUIDELINES.md) | *Calm Deliberation* UI system, dual-layer terminology, accessibility, and learner UX |
| [docs/testing/TEST_PLAN.md](./docs/testing/TEST_PLAN.md) | Unit, integration, adversarial anti-hijacking, accessibility, and agent CI verification gates |
| [docs/references/PRIOR_WORK.md](./docs/references/PRIOR_WORK.md) | Philosophical foundations, argumentation models, and comparison with prior platforms |
| [docs/governance/REVIEW_MECHANISM.md](./docs/governance/REVIEW_MECHANISM.md) | Continuous 3-tier review protocol: Automated CI + Cross-Agent Review + Human Experts |
| [docs/governance/VALIDATION_GATES_AND_CHECKLISTS.md](./docs/governance/VALIDATION_GATES_AND_CHECKLISTS.md) | Executable `V0`–`V6` validation gates and `CL-PR` / `CL-Madhyastha` / `CL-Scenario` checklists |
| [docs/planning/RELEASE_PLAN.md](./docs/planning/RELEASE_PLAN.md) | Prototype-first release roadmap (`R0.1` → `R0.2` → `R1.0`) broken into Sprints 1–7 |
| [docs/planning/AGENTIC_SCRUM.md](./docs/planning/AGENTIC_SCRUM.md) | SCRUM adapted for multi-agent, multi-platform AI-native development |
| [docs/planning/PRODUCT_BACKLOG.md](./docs/planning/PRODUCT_BACKLOG.md) | Prioritized epics and stories (`EP-01` through `EP-06`) |
| [docs/planning/sprints/SPRINT_01.md](./docs/planning/sprints/SPRINT_01.md) | Active Sprint 01 parallel lanes, human checkpoints, and async agent log |
| [memory/00_HOME.md](./memory/00_HOME.md) | **Obsidian-compatible Project Memory Vault** (ADRs, concepts, agent handoffs, sprint context) |

---

## Quickstart for Contributors & AI Agents

1. **Read the North Star:** Start with [INTENT.md](./INTENT.md) and [AGENTS.md](./AGENTS.md).
2. **Load Project Memory:** Open `memory/` in **Obsidian** (or browse [memory/00_HOME.md](./memory/00_HOME.md)) to review settled ADRs (`ADR-001`–`ADR-003`) and `Sprint-01-Context`.
3. **Pick a Disjoint Task:** Check [docs/planning/sprints/SPRINT_01.md](./docs/planning/sprints/SPRINT_01.md) and follow [docs/planning/AGENTIC_SCRUM.md](./docs/planning/AGENTIC_SCRUM.md).
4. **Submit via Dual Review:** Use [.github/PULL_REQUEST_TEMPLATE.md](./.github/PULL_REQUEST_TEMPLATE.md) so every change passes Tier 1 CI, Tier 2 Cross-Agent Review, and Tier 3 Human Expert sign-off where required.
