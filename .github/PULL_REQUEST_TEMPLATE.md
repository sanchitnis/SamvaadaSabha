## Summary
<!-- Briefly describe what this PR changes and which Sprint/Backlog item it addresses. -->

## Linked Backlog & Memory
- Backlog Item(s): <!-- e.g., EP-01 / ST-102 -->
- Relevant ADRs / Memory Notes: <!-- e.g., ADR-001 -->
- Authoring Agent / Human & Platform: <!-- e.g., Human + Antigravity / Copilot / Cursor -->

---

## Tier 1: Deterministic Checks (`V1` / `V4` / `V6`)
- [ ] Unit & integration tests pass (`TEST_PLAN.md`) after final edit
- [ ] Adversarial / security `RT-NN` checks pass (if touching graph mutations, auth, or ingestion)
- [ ] Gate `V1` Source Check: Any new citations/standards verified against primary sources (no memory-only links)
- [ ] Docs, `memory/` vault, and Sprint log updated if architecture, concepts, or decisions changed

## Tier 2: Cross-Agent Review (`V2` / `V3` — Must differ from authoring agent/session)
- [ ] **Epistemic Integrity Check:** Preserves DAG acyclicity, *Purvapaksha* fairness, 3-divergence separation, and *hetvābhāsa* fallacy check
- [ ] **Architecture & Code Quality Check:** Clean boundaries, no duplicate logic, ADR-compliant (`ADR-001`–`ADR-005`)
- [ ] **Security / Anti-Hijacking Check:** No Sybil/anonymity bypass or unsanitized bundle ingestion
- [ ] **UX / Accessibility Check:** Calm deliberation, dual-layer terminology, WCAG 2.2 AA (if UI)
- [ ] **Madhyastha Process Check:** Disjoint task claimed cleanly; every review comment dispositioned without head-counting

## Tier 3: Human Expert Sign-Off (Required for ADRs, Auth/Anonymity, Core Epistemic Rules, Sprint Releases)
- [ ] Human Product/Architecture Owner reviewed
- [ ] Domain / Epistemic / Security Expert sign-off (mark N/A for minor internal refactors)
