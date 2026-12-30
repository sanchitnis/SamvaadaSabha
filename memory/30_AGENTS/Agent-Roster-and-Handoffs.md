---
id: agent-roster
title: Agent Roster and Handoffs
type: process
status: active
tags: [agents, scrum, workflow]
updated: 2026-12-30
---

# Agent Roster & Cross-Platform Handoffs

Agents across **Antigravity**, **GitHub Copilot**, **Cursor**, **Claude Code**, and **Codex** collaborate through shared repo contracts rather than single-tool memory.

## Specialized Agent Roles
1. **Orchestrator / Agentic Scrum Master:** Splits epics into disjoint tasks, updates `SPRINT_XX.md` and [[Sprint-01-Context]], coordinates human checkpoints.
2. **Domain Graph Engineer:** Owns `src/domain/` DAG invariants, cycle checks, and living state transitions ([[ADR-001-Canonical-DAG-and-Living-States]]).
3. **Ingestion & Brief Engineer:** Owns `src/ingestion/` `Samvaada Bundle` schemas and Deliberative Brief exports ([[ADR-002-BYO-AI-and-Human-Stewardship]]).
4. **Identity & Security Engineer:** Owns `src/identity/`, scoped anonymous tokens, and quarantine queues ([[ADR-003-Hybrid-Identity-and-Scoped-Anonymity]]).
5. **Calm-UX Frontend Engineer:** Owns `src/web/`, WCAG 2.2 AA accessibility, and [[Nyaya-Epistemic-Mapping]] UI.
6. **Epistemic & Adversarial Reviewer (Tier 2):** Independent reviewer verifying PRs against `TEST_PLAN.md` and `REVIEW_MECHANISM.md`.
7. **Madhyastha (Process Auditor) & Source Verifier (`V1`/`V3`):** Audits *vāda* rule compliance, role separation, model-family diversity, and source/citation verification (`VALIDATION_GATES_AND_CHECKLISTS.md`).

## Coordination & Handoff Rules
* **Claim Before Branch:** Claim a disjoint task packet in the active `SPRINT_XX.md` (recording model + branch) before editing files.
* **Model/Platform Diversity:** Avoid using the same model family/session for both authoring and Tier 2 review whenever another model/platform is available.
* **Session Handoff:** Before ending a significant session, append a concise entry using [[Session-Log-Template]], update the active Sprint file, and refresh [CONTEXT.md](../../CONTEXT.md) if sprint state moved.
