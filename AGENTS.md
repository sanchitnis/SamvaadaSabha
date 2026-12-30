# AGENTS.md — Multi-Agent & Multi-Platform Engineering Contract

Welcome, AI agent or human contributor! **SamvaadaSabha** is built in an **AI-native, multi-agent, multi-platform** workflow (Antigravity, GitHub Copilot Coding Agent, Cursor, Claude Code, Codex, and human experts). Read this file first before modifying any code, spec, or documentation.

---

## 1. Mandatory Context Loading Order

1. **North Star & Ethos:** [INTENT.md](./INTENT.md)
2. **Project Memory Vault (Obsidian):** Start at [memory/00_HOME.md](./memory/00_HOME.md) and read active ADRs in `memory/10_DECISIONS/` and Sprint context in `memory/40_SPRINT_MEMORY/`.
3. **Specs & Architecture:** [docs/spec/SPEC.md](./docs/spec/SPEC.md), [docs/architecture/ARCHITECTURE.md](./docs/architecture/ARCHITECTURE.md), [docs/design/UI_UX_GUIDELINES.md](./docs/design/UI_UX_GUIDELINES.md).
4. **Delivery & Review Rules:** [docs/planning/AGENTIC_SCRUM.md](./docs/planning/AGENTIC_SCRUM.md) and [docs/governance/REVIEW_MECHANISM.md](./docs/governance/REVIEW_MECHANISM.md).

---

## 2. Non-Negotiable Engineering & Epistemic Invariants

* **Never violate DAG acyclicity:** All graph mutations must reject cycles at the domain layer.
* **Never allow popularity-vote overrides:** Vote counts cannot bypass missing *Pramana*, *Purvapaksha* fairness gates, or divergence tags.
* **Preserve dual-layer terminology:** UI labels must support accessible plain-language equivalents alongside *Nyaya* concepts.
* **Protect scoped anonymity boundaries:** Anonymous inputs are allowed *only* in `Sensitive` Sabhas, rate-limited, and routed to review queues.
* **Keep core AI-optional:** External BYO-AI workflows (Markdown/JSON-LD bundles) must work cleanly without forcing closed LLM dependencies in core logic.
* **No silent architecture drift:** Any structural change requires an ADR in `memory/10_DECISIONS/` and Tier 3 human approval.

---

## 3. Multi-Agent Roles & Collaboration Protocol

When working in parallel across agents or platforms:
* **Claim disjoint scope:** Check the active sprint file in `docs/planning/sprints/` before starting so two agents do not edit the same modules simultaneously.
* **Author != Sole Reviewer:** Every PR must undergo **Tier 2 Cross-Agent Review** by a different agent/role using `.github/PULL_REQUEST_TEMPLATE.md`.
* **Test first or test with code:** Follow [docs/testing/TEST_PLAN.md](./docs/testing/TEST_PLAN.md), including adversarial edge cases for graph, auth, or ingestion code.
* **Leave the memory better than you found it:** If you resolve an ambiguity, hit a subtle bug, or make a design choice, update the Obsidian vault (`memory/`) and log your session in the active Sprint file.
