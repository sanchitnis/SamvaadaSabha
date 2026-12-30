# SamvaadaSabha UI/UX Guidelines (`UI_UX_GUIDELINES.md`)

**Status:** Draft v0.1 (Foundation)  
**Aligned With:** [INTENT.md](../../INTENT.md) | [SPEC.md](../spec/SPEC.md)

---

## 1. Design Philosophy: *Calm Deliberation*

Most discourse UIs are engineered for speed, dopamine, and conflict—infinite scroll, red notification badges, public follower/like counts, and nested quote-dunks. SamvaadaSabha enforces **Calm Deliberation**:

* **High Signal, Low Tempo:** Generous whitespace, readable editorial typography, and intentional friction before posting a rebuttal.
* **Map Before Thread:** Entering a topic first shows the **Divergence Overview** (what is agreed, where views split, and why), not the loudest recent comment.
* **No Vanity Scoreboards:** Hide raw upvote totals on contested claims; surface *Steelman Endorsement* and *Evidence Quality* instead.

---

## 2. Dual-Layer Terminology Pattern

To welcome international participants and students without diluting *Nyaya* rigor:

* Primary controls show plain-language labels paired subtly with their *Nyaya* term (with optional toggle for **Classic Nyaya**, **Plain Language**, or **Dual View**):
  * `Evidence & Sources (Pramana)`
  * `Best Opposing View (Purvapaksha)`
  * `Reasoning Chain (Tarka)`
  * `Provisional Synthesis (Siddhanta)`
* Hover/focus glossary popovers explain terms in 1–2 plain sentences without pulling the reader out of context.

---

## 3. Core Information Architecture & Views

### 3.1 Three-Zoom Navigation (Progressive Disclosure)
1. **Zoom 1 — Sabha Overview (Executive Map):** Framing question, key *Provisional Siddhanta*, and the 3-column Divergence Summary (`Facts / Evidence`, `Reasoning / Models`, `Values / Trade-offs`).
2. **Zoom 2 — Interactive Argument Graph (DAG):** Clean visual cluster view where nodes show status badges and divergence shapes; clicking any node opens the side Inspector without losing spatial context.
3. **Zoom 3 — Node Inspector & *Pramana* Drawer:** Full claim text, verified *Purvapaksha* cards, linked sources with excerpts, revision history, and state-transition log.

### 3.2 Accessible Visual Encoding (Never Color Alone)

Divergence types and node states MUST pair distinct **icons/shapes + text labels** with colorblind-safe palettes:

* **Evidentiary (*Pramana*):** Document/magnifying-glass icon + solid border
* **Inferential (*Tarka*):** Branch/logic-gate icon + dashed border
* **Axiomatic / Value:** Balance-scale icon + double border
* **Forecast:** Compass/clock icon + resolution countdown badge

---

## 4. Key Interaction Flows

### 4.1 The *Purvapaksha* (Steelman) Gate
When a user clicks **"Contest This Claim"**:
1. They choose *how* they are contesting: **Evidence**, **Reasoning**, or **Values**.
2. Before writing their counter-claim, the UI displays the target claim's existing *Purvapaksha* (or prompts them to write/select one) and asks: *"Confirm you are addressing this strongest version of the opposing view."*
3. If the point already matches a canonical node suggested in real time, the UI offers a 1-click **"Strengthen / Endorse Existing Node"** action to prevent duplicates.

### 4.2 Personal AI Chatbot Bridge & Bundle Import UX
* **Zero-Token Prompt Bridge:** Node and Sabha actions include a **"Copy Prompt for Your AI Chatbot"** button (with task presets: *Steelman / Purvapaksha*, *Find Pramana Gaps*, *Translate*, *Check Fallacies / Hetvabhasa*) so contributors can use their personal AI subscriptions effortlessly.
* **Import Structured Brief Drawer:** Supports direct paste from a chatbot, Markdown/YAML file upload, or GitHub link.
* Visual diff preview showing which nodes are *new*, which *match existing canonical nodes*, and which lack *Pramana* citations before human confirmation.

### 4.3 Sensitive-Topic Anonymous UX
* Clear, calm banner indicating when a Sabha permits scoped anonymity.
* Transparent status indicator for anonymous submissions (`Pending Epistemic Review`) so contributors understand why changes aren't instantly live on the canonical graph.

### 4.4 Learner Practice Mode UX
* Dedicated **"Practice & Learn"** badge and sandbox indicator so learners clearly know they are honing skills without risk of breaking live public graphs.
* Interactive self-check prompts (*"Did you separate the factual claim from the value judgment?"*, *"Would a proponent of this view recognize your summary?"*).

---

## 5. Accessibility, Multilingual & Cross-Cultural Standards

* **WCAG 2.2 AA Minimum:** Full keyboard navigation across graph nodes (arrow/tab traversal + tree-list fallback view for screen readers—never trap users in canvas-only graphs).
* **Multilingual First:** Support Unicode, RTL scripts (Arabic, Hebrew, Urdu, etc.), Devanagari, CJK, and Latin scripts cleanly; clearly distinguish **Original Author Language** vs. **Reviewed Translation** vs. **Machine/Draft Translation**.
* **Low-Bandwidth Resilience:** Text/outline view of every DAG loads cleanly over slow connections without requiring heavy WebGL graph rendering.
