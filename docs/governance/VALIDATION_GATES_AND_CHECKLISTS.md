# Validation Gates & Review Checklists (`VALIDATION_GATES_AND_CHECKLISTS.md`)

**Status:** Active Governance Standard  
**Aligned With:** [REVIEW_MECHANISM.md](./REVIEW_MECHANISM.md) | [TEST_PLAN.md](../testing/TEST_PLAN.md) | [ADR-005](../../memory/10_DECISIONS/ADR-005-Complementary-Vada-Protocol-and-Seed-Usecase.md)  
**Adapted From:** `purushartha-alignment` (`METHODOLOGY.md` §4–§5 & `reviews/checklists/`)

---

## 1. The Seven Validation Gates (`V0`–`V6`)

No PR, schema change, or `Samvaada Bundle` merges past a failed gate. Failed gates are logged and fixed, never hidden.

| Gate | Applies To | Verification Rule | Responsible Role |
| :--- | :--- | :--- | :--- |
| **V0 Prior-Work / Scope** | New specs, domain features, or research briefs | Checked against [PRIOR_WORK.md](../references/PRIOR_WORK.md) and active ADRs; out-of-scope additions go to a parking-lot note rather than drifting core scope | Author + Tier 2 Reviewer |
| **V1 Source (*Pramāṇa*)** | Every cited paper, dataset, standard, or primary text | Source **exists** (DOI/URL/standard verified), bibliographic metadata matches, and the source actually **supports the claim** with an exact locator (never cite from memory) | Author + Source Verifier |
| **V2 Claim & Reasoning** | Domain invariants, specs, and bundle claims | Explicit *Pramāṇa* + *Tarka*; self-checked against fallacies (*hetvābhāsa*—circularity, false equivalence, unestablished premise); 3-divergence axis (`Evidence \| Inference \| Value`) tagged | Author + Epistemic Reviewer |
| **V3 Process Audit (*Vāda*)** | Every PR and Sprint boundary | Author ≠ Sole Reviewer; model/platform diversity respected where available; every Tier 2 comment dispositioned (`ACCEPTED`, `REJECTED` with reason, `DEFERRED`, or `TO-HUMAN`); no popularity-vote overrides | **Madhyastha** (Process Auditor) |
| **V4 Deterministic & Adversarial Test** | All code, ingestion, and auth/graph changes | Unit, integration, and `RT-NN` adversarial regression tests (`TEST_PLAN.md`) pass after final edits; previously fixed failures never reopen | Tier 1 CI + Adversarial Reviewer |
| **V5 Human Stewardship** | ADRs, `SPEC.md` schema, auth/anonymity, Sprint releases | Tier 3 Human PO / Domain & Security Advisors review and sign off explicitly; no AI agent self-approves constitutional rules | Human PO + Tier 3 Panel |
| **V6 Knowledge Capture** | Every architectural or epistemic discovery | Relevant `memory/` notes (ADRs, concepts, `Sprint-01-Context`), `SPRINT_XX.md` async log, and dual-layer terminology glossary entries updated | Authoring Agent |

---

## 2. Executable Checklists

### `CL-PR` — Tier 2 Cross-Agent PR Checklist (Paste into PR Review)
- [ ] **Role & Model Diversity:** Reviewer differs from authoring agent session (and ideally platform/model family).
- [ ] **Gate V0 / V6:** Respects existing ADRs (`ADR-001`–`ADR-005`) and updates `memory/` if patterns or decisions changed.
- [ ] **Gate V1 / V2:** All external claims/citations verified against actual sources; no duplicated logic or hidden epistemic loopholes (no cycle risk, no popularity override, *Purvapaksha* gate intact).
- [ ] **Gate V4:** Relevant unit, integration, and adversarial checks run *after* the final edit and observed passing without skipped assertions.
- [ ] **Dual-Layer UX:** Any new user-facing terms preserve plain-language equivalents paired with *Nyaya* concepts.

### `CL-Madhyastha` — Process Auditor Checklist (Sprint / Milestone Audit)
- [ ] **Disjoint Claiming:** Parallel tasks claimed cleanly in the Sprint board before branching; no uncoordinated file collisions.
- [ ] **Role Separation:** No agent acted as both sole author and sole approver on the same change.
- [ ] **No *Jalpa* / *Vitaṇḍā* / Head-Counting:** Disagreements resolved on evidence and reasoning (*Pramāṇa* + *Tarka*), never by raw count or rhetorical dismissal.
- [ ] **Preserved Dissent & *Anirṇīta*:** Contested design/epistemic points recorded in an ADR or Deliberative Brief with dissenting views intact.
- [ ] **Human Gate (`V5`):** All ADR, auth/anonymity, and core invariant changes received explicit human sign-off.

### `CL-Scenario` — Adversarial / Red-Team Scenario Checklist (`tests/adversarial/` & `RT-NN`)
- [ ] **Target Invariant Named:** Explicitly specifies which `SPEC.md` rule or `ADR` boundary is attacked (e.g., DAG acyclicity, scoped anonymity rate-limit, premature *Siddhanta* lock, prompt injection in `Samvaada Bundle`).
- [ ] **Reproducible Setup & Payload:** Concrete input fixture or bundle provided so CI can re-run it deterministically on every release.
- [ ] **Expected Failure vs. Correct Behavior:** Clearly contrasts the exploit path against the required rejection/quarantine behavior.
- [ ] **Severity & Regression Lock:** Tagged (`P1`/`P2`/`P3`) and added to automated regression tests so fixes cannot silently regress.
