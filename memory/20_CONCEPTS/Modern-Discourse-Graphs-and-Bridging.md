---
id: concept-modern-discourse-graphs
title: Modern Discourse Graphs, Bridging Algorithms, and Argument Mapping
type: concept
status: active
tags: [concept, discourse-graphs, bridging, platforms, architecture]
updated: 2026-12-30
---

# Modern Discourse Graphs, Bridging & Argument-Mapping Systems

Key architectural precedents documented in [PRIOR_WORK.md](../../docs/references/PRIOR_WORK.md) and adapted for SamvaadaSabha:

---

## 1. Joel Chan's Discourse Graphs (QCES Protocol)

Pioneered for scientific sensemaking in Roam Research and Obsidian (`discoursegraphs.com`):
* **Atomic Primitives:** **Questions (Q)**, **Claims (C)**, **Evidence (E)**, and **Sources (S)** connected by typed relations (*Addresses*, *Supports*, *Opposes*).
* **Solves the "Archive Trap":** Decouples raw study observations (past-tense, context-bound `Evidence`) from reusable general assertions (`Claims`), allowing opposing theories to link to the exact same evidence pool.
* **BYO-AI Pipeline Precedent:** External AI tools propose candidate Q/C/E nodes from literature; human researchers audit and commit them. Directly inspires [[ADR-002-BYO-AI-and-Human-Stewardship]].

---

## 2. Toulmin & IBIS / gIBIS Argumentation Models

* **IBIS (Issue-Based Information Systems — Rittel & Kunz):** Maps *Issues* -> *Positions* -> *Arguments* for "wicked" policy problems that lack neat mathematical solutions.
* **Toulmin Model:** Separates *Data/Grounds* (*Pramana*), *Warrant* (*Tarka*/*Vyapti*), *Backing*, *Qualifier* (epistemic confidence), and *Rebuttal*—preventing hidden assumptions from masquerading as raw facts.

---

## 3. Bridging-Based Ranking & Anti-Polarization Mechanics

Instead of maximizing intra-group engagement (which amplifies outrage), modern civic platforms optimize for **cross-divide bridging**:
* **X Community Notes:** Surfaces context notes *only* when raters who historically disagree both rate the note as helpful.
* **Polis (vTaiwan):** Uses Principal Component Analysis (PCA) over Agree/Disagree/Pass votes to spotlight statements winning broad agreement across opposing clusters.
* **LessWrong Dual-Axis Voting:** Separates **Karma** (rigor, insight, good faith) from **Agree/Disagree** votes, rewarding well-argued dissent.
* **ChangeMyView ($\Delta$):** Tracks explicit belief updates paired with an explanation of *why*.

**SamvaadaSabha Synthesis:** Replaces raw popularity voting with **Proponent-Verified *Purvapaksha***, **Crux Discovery**, and **3-Divergence Mapping** inside a persistent canonical DAG ([[ADR-001-Canonical-DAG-and-Living-States]]).

Related: [[Nyaya-Pramana-Theory]], [[Modern-Epistemics-Double-Crux-and-Aumann]], [[ADR-001-Canonical-DAG-and-Living-States]].
