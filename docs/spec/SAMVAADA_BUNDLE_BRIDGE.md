# Samvaada Bundle Bridge Specification (`SAMVAADA_BUNDLE_BRIDGE.md`)

**Status:** Active Bridge Spec (Sprint 01 / `ST-201`)  
**Aligned With:** [SPEC.md](./SPEC.md) | [ADR-005](../../memory/10_DECISIONS/ADR-005-Complementary-Vada-Protocol-and-Seed-Usecase.md)

---

## 1. Purpose

This document defines how **SamvaadaSabha**'s portable `Samvaada Bundle` (`ST-201`, Markdown+YAML / JSON-LD) models real *vāda* debates from **Use Case #1 (`purushartha-alignment`)** without coupling SamvaadaSabha's core engine to any single philosophical domain.

---

## 2. Structural Mapping (`purushartha-alignment` → `SamvaadaSabha`)

| `purushartha-alignment` Artifact | `SamvaadaSabha` Domain Concept | Mapping Rules |
| :--- | :--- | :--- |
| **Topic / Paper Section / Goal ID** (`Viṣaya`, e.g., `charter/v1#G19`) | **Sabha & Canonical Claim (`Claim` / `Pratijna`)** | `visaya` becomes the canonical `target_ref` / scope on a `Claim` node inside a Sabha (e.g., *Science, Technology & Society → AI Governance*). |
| **Genuine Doubt** (`Saṃśaya`) | **Claim Framing / Open Question** | Stored as the neutral `framing_question` or `open_doubt` metadata triggering the `Open` status. |
| **Standpoint Objection** (`Pūrvapakṣa`, `D<N>-<standpoint>-<nn>`) | **Counter-View (`Purvapaksha`) + Contest Edge** | Maps to a `Counter-View` node linked via `CONTESTS_EVIDENCE`, `CONTESTS_INFERENCE`, or `CONTESTS_VALUE` (required 3-divergence tag). |
| **Proponent / Expert Endorsement** | **`Steelman-Verified` Transition Guard** | Marks `steelman_verified: true` once the opposing view's holder or calibrated reviewer confirms the *Pūrvapakṣa* wording is faithful. |
| **Evidence / Citation Key** (`Pramāṇa` + `sources/REGISTRY.md` key) | **Evidence (`Pramana`) Node + `SUPPORTS` Edge** | Each citation key (`Sarkar2026`, `AŚ 1.7`) maps to a `Evidence` node carrying `source_tier`, `locator`, and `verification_status` (`VERIFIED` \| `EXISTS` \| `UNVERIFIED`). |
| **Author Reply** (`Uttarapakṣa` in `DISPOSITIONS.md`) | **Reasoning (`Tarka`) or Synthesis Proposal** | Maps to a `Reasoning` node (`SUPPORTS` / `REFINES` / `CONTESTS_INFERENCE`) referencing the dispositioned `Purvapaksha` ID. |
| **Ledger Outcome** (`SIDDHANTA`, `SIDDHANTA-WITH-DISSENT`, `ANIRNITA`, `WITHDRAWN`) | **Synthesis (`Siddhanta`) Outcome + Living State** | • `SIDDHANTA` → `Provisional Siddhanta` (`outcome: converged`)<br>• `SIDDHANTA-WITH-DISSENT` → `Provisional Siddhanta` + preserved dissenting `Purvapaksha` branch<br>• `ANIRNITA` → `Contested` (`outcome: anirnita`, rendered in "Open Debates")<br>• `WITHDRAWN` → `Superseded / Forked` (reason preserved) |
| **Parked Framework Proposal** (`PARKING_LOT.md`) | **Scope-Deferred Link (`OUT_OF_SCOPE` metadata)** | Preserved in Sabha metadata without polluting the active canonical DAG. |
| **Red-Team Scenario** (`evals/scenarios/RT-NN-*.md`) | **Adversarial Test / Falsification Trigger** | Attaches as a `falsification_condition` on `Reasoning` (`Tarka`) or `Assumption` nodes and feeds `tests/adversarial/`. |
| **Dual-Layer Labels** | **UI Display Modes** | Every Sanskrit term in a bundle carries optional `plain_label` + `nyaya_label` metadata so `Plain Language`, `Dual View`, and `Classic Nyaya` toggles render seamlessly. |

---

## 3. Minimal `Samvaada Bundle` YAML Frontmatter Example (Adhikaraṇa Seed)

```yaml
bundle_version: "0.1"
sabha:
  slug: "purushartha-alignment-r1"
  title: "Ordered Value Architectures & Corrigibility for Agent Swarms"
  domain_category: "Science, Technology & Society"
  subdomain: "AI Governance, Work & Education"
  sensitivity_tier: "Standard"
  human_steward: "Sanjay Chitnis"
  ai_assisted: true

nodes:
  - id: "A-000-claim"
    type: "Claim"
    nyaya_label: "Pratijna / Visaya"
    plain_label: "Core Claim"
    visaya: "charter/v1#ordering"
    status: "Contested"
    statement: "Dharma -> Artha -> Kama functions as a lexical priority oriented toward Moksha."
    samsaya: "Can lexical priority hold if artha is causally foundational (Arthashastra 1.7)?"

  - id: "A-000-purvapaksha"
    type: "Counter-View"
    nyaya_label: "Purvapaksha"
    plain_label: "Best Opposing View (Steelman)"
    steelman_verified: false
    statement: "In Kautilya's Arthashastra (1.7), artha is the root of dharma and kama; strict lexical subordination may invert causal preconditions."

edges:
  - from: "A-000-purvapaksha"
    to: "A-000-claim"
    type: "CONTESTS_INFERENCE" # Evidence | Inference | Value
    rationale: "Disputes whether normative lexical ordering breaks down under causal resource constraints."

synthesis:
  id: "A-000-ledger"
  outcome: "ANIRNITA" # SIDDHANTA | SIDDHANTA-WITH-DISSENT | ANIRNITA | WITHDRAWN
  dissent_preserved: true
```

---

## 4. Bidirectional Workflow

1. **Research → Platform (`Sprint 01 Checkpoint B`):** `purushartha-alignment` Round 1 (`A-000`–`A-002`, `RT-01`–`RT-08`, and Round 1 reviews) serves as the non-synthetic integration test fixture for `ST-201` (schema validator) and `ST-203` (Deliberative Brief compiler).
2. **Platform → Research (`Draft 2`):** `SamvaadaSabha`'s deterministic validator checks `purushartha-alignment` bundles for missing *Pramāṇa* keys, duplicate objections, or cyclic dependencies, and compiles the 3-divergence overview + **"Open Debates"** appendix.
