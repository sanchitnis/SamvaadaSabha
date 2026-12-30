---
id: adr-003
title: ADR-003 Hybrid Identity and Scoped Anonymity
type: adr
status: accepted
tags: [adr, identity, security, anonymity]
updated: 2026-12-30
---

# ADR-003: Hybrid Identity & Scoped Anonymity

## Context
Verified identities anchor long-term epistemic trust and accountability, but strict real-name-only rules silence whistleblowers and vulnerable contributors on sensitive political, social, or institutional topics. Conversely, unrestricted anonymity invites Sybil brigading and *Jalpa* flooding.

## Decision
1. **Verified Identity** is the default encouraged tier for full reputation, curation, synthesis, and *Purvapaksha* endorsement.
2. **Scoped Anonymous Participation** is permitted *only* inside Sabhas flagged `Sensitive`.
3. Anonymous contributions must pass:
   * Unlinkable rate-limit tokens (anti-Sybil without PII), and
   * A mandatory `Pending Epistemic Review` quarantine queue before entering the canonical DAG.

## Consequences
* **Positive:** Protects vulnerable truth-seekers while defending canonical graph quality against hijacking.
* **Trade-off:** Adds reviewer workload in `Sensitive` Sabhas and requires strict adversarial testing (`TEST_PLAN.md`).
