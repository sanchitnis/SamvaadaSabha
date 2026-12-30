# SamvaadaSabha Product Backlog (`PRODUCT_BACKLOG.md`)

**Status:** Living Backlog  
**Aligned With:** [INTENT.md](../../INTENT.md) | [SPEC.md](../spec/SPEC.md) | [AGENTIC_SCRUM.md](./AGENTIC_SCRUM.md)

---

## Priority Legend
* **P0 (Critical Foundation):** Required for core epistemic integrity and MVP.
* **P1 (High Value):** Essential for multi-user deliberation, learners, and BYO-AI workflows.
* **P2 (Scale & Ecosystem):** Multilingual federation, advanced calibration, and institutional tools.

---

## Epics & User / Epistemic Stories

### EP-01: Canonical Argument Graph & *Nyaya* Engine (`P0`)
* **ST-101:** Implement core DAG node/edge domain models with strict cycle rejection (`src/domain/`).
* **ST-102:** Implement Living Epistemic State Machine (`Open`, `Steelman-Verified`, `Contested`, `Provisional Siddhanta`, `Superseded`) with transition guards.
* **ST-103:** Enforce 3-layer divergence tagging (`Evidence`, `Inference`, `Value`) on contest edges.
* **ST-104:** Implement canonical merge & `DUPLICATE_OF` endorsement flow preserving revision history.

### EP-02: BYO-AI Artifact Ingestion & Portable Briefs (`P0` / `P1`)
* **ST-201:** Define and validate `Samvaada Bundle` schema (Markdown + YAML frontmatter / JSON-LD) (`P0`), including `Adhikarana` / `Anirnita` / `Pramana` mapping ([SAMVAADA_BUNDLE_BRIDGE.md](../spec/SAMVAADA_BUNDLE_BRIDGE.md)) and seed export from `purushartha-alignment` Round 1.
* **ST-202:** Build ingestion parser with duplicate hints, missing-*Pramana* warnings, and mandatory human attribution (`P1`).
* **ST-203:** Build **Deliberative Brief Compiler** exporting converged *Siddhanta*, `Anirnita` (Open Debates), & 3-axis Divergence Map to Markdown/JSON-LD (`P1`).

### EP-03: Hybrid Identity, Scoped Anonymity & Anti-Hijacking (`P0` / `P1`)
* **ST-301:** Implement role-based permissions (`Learner`, `Contributor`, `Curator`, `Synthesizer`, `Reviewer`) (`P0`).
* **ST-302:** Implement `Standard` vs. `Sensitive` Sabha rules with quarantine queue for anonymous submissions (`P1`).
* **ST-303:** Integrate privacy-preserving rate-limit tokens and adversarial flood tests (`P1`).

### EP-04: Calm Deliberation UI & Dual-Layer Terminology (`P1`)
* **ST-401:** Build Zoom 1 (Sabha Divergence Overview) + Zoom 2 (Accessible Graph + Outline Fallback) + Zoom 3 (Node/*Pramana* Inspector).
* **ST-402:** Implement Dual-Layer Terminology switcher (`Dual View`, `Plain Language`, `Classic Nyaya`) + inline glossary popovers.
* **ST-403:** Implement *Purvapaksha* (Steelman) First gate in the "Contest Claim" flow.

### EP-05: Open Learning Commons & Practice Sandboxes (`P1`)
* **ST-501:** Build isolated Practice Sandbox mirror where learners draft *Purvapaksha* and classify divergences safely.
* **ST-502:** Add learner self-check rubrics and progression badges toward Curator eligibility.

### EP-06: Universal Domain Taxonomy, Forecasting & Multilingual Bridges (`P1` / `P2`)
* **ST-601:** Seed all 4 canonical domain categories (and 13 starter subdomains) with neutral Sabhas and cross-domain tags (`P1`).
* **ST-602:** Implement Forecast node resolution and Brier-style calibration ledger (`P2`).
* **ST-603:** Add multilingual canonical node linking with `Original` vs. `Reviewed Translation` vs. `Draft` provenance (`P2`).
