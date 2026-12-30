---
id: adr-001
title: ADR-001 Canonical DAG and Living Epistemic States
type: adr
status: accepted
tags: [adr, graph, nyaya, architecture]
updated: 2026-12-30
---

# ADR-001: Canonical DAG & Living Epistemic States

## Context
Linear discussion threads cause cyclical repetition and bury rebuttals. Conversely, rigidly "locking" claims once addressed risks premature closure and partisan capture.

## Decision
1. Represent every Sabha as a **Directed Acyclic Graph (DAG)** of canonical nodes (`Claim`, `Evidence`, `Reasoning`, `Purvapaksha`, `Assumption/Value`, `Synthesis`, `Forecast`).
2. Enforce strict cycle rejection at the domain/storage boundary.
3. Replace hard locks with **Living Epistemic States**: `Open` -> `Steelman-Verified` -> `Contested` <-> `Provisional Siddhanta` -> `Superseded/Forked`.
4. Route duplicate arguments to `DUPLICATE_OF` endorsements on existing canonical nodes.

## Consequences
* **Positive:** Eliminates re-litigation; newcomers see current divergence state immediately; preserves historical lineage.
* **Trade-off:** Higher curation/deduplication effort, mitigated via progressive formalization and [[ADR-002-BYO-AI-and-Human-Stewardship]].
* **Related:** [[Nyaya-Epistemic-Mapping]], [[Three-Divergence-Model]].
