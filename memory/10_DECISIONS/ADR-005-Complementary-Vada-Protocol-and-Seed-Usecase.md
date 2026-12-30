---
id: adr-005
title: ADR-005 Complementary Relationship with Purushartha Alignment and Shared Vada Protocol
type: adr
status: accepted
tags: [adr, governance, vada, seed-usecase, samvaada-bundle]
updated: 2026-12-30
---

# ADR-005: Complementary Relationship with `purushartha-alignment` & Shared *Vāda* Protocol

## Context
Both **SamvaadaSabha** and **Purushartha Alignment** (`d:\sanjay\purushartha-alignment`) apply classical *Nyaya*/*Mimamsa* *vāda* discipline (steel-manned *pūrvapakṣa*, *pramāṇa* grounding, no popularity voting, preserved dissent) to truth-seeking inquiry. However, they serve distinct scopes:
* **SamvaadaSabha** is a general-purpose, open-source deliberative software platform and learning commons across Governance, Forecasting, Science, and Ethics.
* **Purushartha Alignment** is a focused, currently private domain research project developing a *puruṣārtha*-ordered value architecture and system prompt for superintelligent agent swarms, reviewed in structured rounds by multi-model AI standpoints and human experts.

Merging them into one repo right now would create visibility conflicts (private pre-draft-2 research vs. open commons), cadence friction (software micro-sprints vs. multi-week academic/human *Sabhā* rounds), and perceptual risk (tying a neutral global platform too tightly to one philosophical hypothesis). Yet running them in isolation would waste their natural synergy.

## Decision (Approved by Product Owner / Sabhāpati, 2026-12-30)
1. **Keep Two Complementary Repositories ("Platform + Flagship Use Case #1"):**
   * `SamvaadaSabha` develops the reusable deterministic DAG engine, `Samvaada Bundle` ingestion/export compiler, scoped anonymity gates, and *Calm Deliberation* UI.
   * `purushartha-alignment` operates as **Reference Sabha #1**—taking one critical, contested research question through *vāda* rounds and feeding real-world UX, schema, and adversarial edge cases back to SamvaadaSabha.
2. **Bridge via the `Samvaada Bundle` Contract:**
   * Align `ST-201` (`Samvaada Bundle` schema) with `purushartha-alignment`'s *adhikaraṇa* structure (`Viṣaya`, `Saṃśaya`, `Pūrvapakṣa`, `Uttarapakṣa`, `Siddhānta/Nirṇaya`, `Anirṇīta`, `Pramāṇa` registry keys, and `RT-NN` adversarial scenarios) per [SAMVAADA_BUNDLE_BRIDGE.md](../../docs/spec/SAMVAADA_BUNDLE_BRIDGE.md).
   * Use `purushartha-alignment` Round 1 (`A-000`–`A-002`, Round 1 reviews, `RT-01`–`RT-08`) as **Sprint 01 Checkpoint B's real-world seed Sabha**.
3. **Adopt Proven Operational Best Practices from `purushartha-alignment`:**
   * Executable validation gates (`V0`–`V6`) and structured review checklists (`CL-*`).
   * First-class **Madhyastha** (process-only auditor) and **Source Verifier** (`V1` citation verifier) roles in agent review.
   * Explicit `Anirṇīta` (Unsettled) and `Siddhānta-with-Dissent` outcomes in `Synthesis` nodes and Deliberative Briefs, plus a `PARKING_LOT` mechanism for out-of-scope proposals.
   * Claim-before-branch task dispatch (`QUEUE` status + `CONTEXT.md` handoff) and empirical run metrics (`metrics` / Sprint logs).
4. **Export `SamvaadaSabha` Best Practices Back to `purushartha-alignment`:**
   * Three-divergence classification (`Evidence` | `Inference` | `Value`) on reviews, dispositions, and ledger entries.
   * Explicit `Steelman-Verified` (*Pūrvapakṣa* Endorsed) check before author rebuttal.
   * Dual-layer plain-language equivalents alongside Sanskrit *Nyaya* terms for broader accessibility.

## Consequences
* **Positive:** Clean separation of public platform code from private early research; real non-synthetic test data for Sprint 01; bidirectional hardening of both epistemic workflows.
* **Trade-off:** Requires keeping the `Samvaada Bundle` mapping and shared checklists synchronized across both repos until Phase 2 live dogfooding.
* **Related:** [[ADR-001-Canonical-DAG-and-Living-States]], [[ADR-002-BYO-AI-and-Human-Stewardship]], [[Sprint-01-Context]], [[Agent-Roster-and-Handoffs]].
