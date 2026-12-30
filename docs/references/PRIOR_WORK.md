# References & Prior Work (`PRIOR_WORK.md`)

**Status:** Expanded Comparative Research v0.2  
**Purpose:** Ground SamvaadaSabha in rigorous philosophical, academic, and software precedent—explicitly documenting what existing platforms and methods achieve, where they break down, and how SamvaadaSabha synthesizes and extends them.

---

## 1. Classical Philosophical & Epistemic Foundations

| Tradition / Work | Key Concepts Adopted | Relevance to SamvaadaSabha |
| :--- | :--- | :--- |
| **Indian *Nyaya* Tradition** (*Nyaya Sutras* of Aksapada Gautama; *Navya-Nyaya*) | *Vada* (truth-seeking) vs. *Jalpa* (win-at-all-costs) vs. *Vitanda* (destructive critique); *Pramana* (*Pratyaksha*, *Anumana*, *Upamana*, *Shabda*); *Panchavayava* (5-step demonstration); *Purvapaksha* (strongest opposing stance); *Tarka* (counterfactual reasoning); *Hetvabhasa* (fallacy taxonomy); *Siddhanta* (provisional/settled conclusion) | Supplies SamvaadaSabha's core epistemic ethos, steelman-first gate, fallacy diagnostics, and dual-layer vocabulary. See [[Nyaya-Tradition-and-Debate-Modes]] in `memory/`. |
| **Socratic *Elenchus* & Dialectics** | Exposing hidden contradictions through disciplined questioning | Guides learner exercises and assumption-surfacing workflows. |
| **Popperian Falsification** (Karl Popper) | Claims gain scientific standing from explicit falsification conditions | Anchors *Tarka* reasoning and auditable Forecast nodes. |

---

## 2. Argumentation Theory, Epistemology & Negotiation Frameworks

| Framework | Core Contribution | How SamvaadaSabha Uses It |
| :--- | :--- | :--- |
| **IBIS / gIBIS** (Horst Rittel & Werner Kunz, 1970) | Issue-Based Information Systems mapping *Issues*, *Positions*, and *Arguments* for "wicked problems" | Inspires the non-linear graph structure for complex policy and societal trade-offs. |
| **Toulmin Model of Argument** (Stephen Toulmin, 1958) | Separates *Claim*, *Data/Grounds*, *Warrant*, *Backing*, *Qualifier*, and *Rebuttal* | Informs atomic separation between *Pramana* (grounds), *Tarka* (warrant), and *Claim*. |
| **Rapoport's Rules** (Anatol Rapoport / Daniel Dennett) | Re-express the opponent's view so they say *"I wish I'd put it that way"*, list agreements & lessons learned *before* rebutting | Operationalized as our mandatory *Purvapaksha* (Steelman-Verified) workflow. |
| **Double Crux** (CFAR / LessWrong) | Isolate a shared premise $Y$ such that both parties agree *"if $Y$ is true we hold $X$; if false we hold $\neg X$"* | Powers *Crux Discovery* edges to turn stalemates into testable investigations. |
| **Aumann's Agreement Theorem** (Robert Aumann, 1976) | Rational agents with common priors who transparently share posteriors cannot agree to disagree | Motivates transparent evidence/assumption sharing while explicitly mapping *Value* divergences where priors differ. |
| **Ladder of Inference** (Chris Argyris) | Traces leaps from observable data to selected meanings, assumptions, and beliefs | Used in UI prompts to help contributors separate *Pramana* from inferential leaps. |
| **Principled Negotiation** (Fisher & Ury, *Getting to Yes*) | Separate people from the problem; focus on *interests* not positions; invent mutual-gain options; use objective criteria | Guides *Axiomatic/Value* divergence mapping and *Siddhanta* synthesis briefs. |
| **Nonviolent Communication (NVC)** (Marshall Rosenberg) | Separates *Observations*, *Feelings*, *Needs*, and *Requests* to lower defensiveness | Shapes Calm-Deliberation tone and sensitive-topic moderation norms. |
| **Sociocracy / Consent Governance** | Decisions pass when there are no *"paramount reasoned objections"* (*safe enough to try*), avoiding unanimity paralysis | Informs how *Provisional Siddhanta* can advance without requiring 100% unanimous agreement. |

---

## 3. Existing Digital Epistemic, Discourse & Forecasting Platforms

### 3.1 Deep-Dive Profiles of Key Precedents

#### A. LessWrong (and the Rationalist Ecosystem: Alignment Forum, EA Forum)
* **What it does well:**
  * **Explicit Epistemic Norms:** Strong culture of intellectual charity, separating identity from belief (*"hold beliefs lightly"*), and tagging posts with **Epistemic Status** (e.g., *speculative*, *confident*, *thinking out loud*).
  * **Dual-Axis Voting (Karma vs. Agree/Disagree):** Separates *comment quality/rigor* (Karma) from *personal agreement* (Agree/Disagree votes), encouraging users to upvote well-reasoned dissent.
  * **Double Crux & Curriculum ("The Sequences"):** Combines a shared foundational curriculum on biases/probability with collaborative crux-finding techniques.
* **Limitations SamvaadaSabha addresses:**
  * Remains **chronological blog + nested comment threads**—insights on recurring debates (e.g., AI timelines, policy) scatter across hundreds of posts rather than converging into one canonical DAG.
  * High implicit cultural barrier for newcomers/learners and narrow domain reach compared to global civic/policy commons.

#### B. Discourse Graphs (Joel Chan / Protocol Labs / Roam & Obsidian)
* **What it does well:**
  * **QCES Primitives:** Decomposes research into modular **Questions**, **Claims**, **Evidence**, and **Sources** linked by typed relations (*Supports*, *Opposes*, *Addresses*), solving the knowledge-worker "archive trap."
  * **Human-Verified, AI-Proposed Synthesis:** Demonstrates how external AI tools can extract candidate claims/evidence while human researchers verify and commit them to the graph.
* **Limitations SamvaadaSabha addresses:**
  * Built primarily for individual or small-lab scientific literature review rather than public, adversarial multi-stakeholder deliberation with *Purvapaksha* endorsement, value-trade-off mapping, and scoped anonymity.

#### C. ChangeMyView (`/r/ChangeMyView`)
* **What it does well:**
  * **Delta ($\Delta$) Incentive:** Quantifies genuine mind-changes and requires the recipient to explain *what* shifted their view.
  * **Strict Good-Faith Norms:** Prohibits hostile drive-by comments and enforces substantive engagement.
* **Limitations SamvaadaSabha addresses:**
  * Linear Reddit threads do not deduplicate claims across topics; every week, similar topics restart from zero without building cumulative, multilingual epistemic memory.

#### D. Kialo, Canonical Debate Lab (`DebateMap`), Arguman & DebateGraph
* **Kialo:** Clean hierarchical Pro/Con trees eliminate duplicate threads, but binary Pro/Con framing flattens multi-dimensional trade-offs and lacks *Evidence vs. Inference vs. Value* separation or proponent-verified steelmanning.
* **Canonical Debate Lab / DebateMap:** Pioneers atomic, single-sentence canonical nodes and multidimensional reply structures, validating the feasibility of deduplicated argument graphs.
* **DebateGraph & Arguman:** Proved visual policy/logic mapping in civic and educational contexts, yet struggled with high authoring friction for casual users and lacked progressive formalization or learner tracks.

#### E. Polis, Community Notes, Loomio & Consider.it
* **Polis (e.g., *vTaiwan*):** Uses PCA clustering on Agree/Disagree/Pass votes to discover cross-cluster "rough consensus" statements—brilliant for mass civic listening, though shallow on causal chains (*Tarka*) and long-term evidence trails (*Pramana*).
* **X Community Notes:** Uses a **bridging algorithm** requiring agreement from historically disagreeing raters before publishing context—proving cross-partisan resistance to capture, though limited to reactive short annotations on social posts.
* **Loomio & Consider.it:** Effective for bounded group decisions and consensus-blocking workflows, but not structured for open, cross-border knowledge graphs.

#### F. Wikipedia & Metaculus
* **Wikipedia:** Gold standard for neutral synthesis and citation norms on *settled facts*, but structurally unsuited for active ideological, policy, or normative disagreements.
* **Metaculus / PredictionBook:** Gold standard for quantitative forecasting, explicit resolution criteria, and Brier calibration—which SamvaadaSabha adopts directly for `Forecast` nodes, while embedding forecasts inside broader causal and policy debates.

---

## 4. Comparative Matrix

| Platform / System | Canonical Graph (No Loops) | Separates Facts / Logic / Values | Mandatory Steelman (*Purvapaksha*) | Bridging / Anti-Polarization | Learner Track & BYO-AI | Scoped Anonymity |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **LessWrong** | No (Posts + threads) | Partial (cultural norm) | Cultural norm | Dual-axis voting + Double Crux | Sequences (reading) | Pseudonymous |
| **Discourse Graphs** | Yes (QCES DAG) | Partial (Claim vs. Evidence) | No | No (research synthesis) | BYO-AI friendly | N/A (PKM/lab) |
| **Kialo** | Partial (Pro/Con tree) | No | No | Weak | Educational use | Pseudonymous |
| **ChangeMyView** | No (Reddit threads) | No | Rule-encouraged | Delta ($\Delta$) | No | Pseudonymous |
| **Polis** | No (Statement pool) | No | No | PCA bridging clusters | No | Anonymous/light |
| **Community Notes** | No (Post annotations) | Partial (Citations) | No | Cross-partisan bridging | No | Pseudonymous |
| **Wikipedia** | Yes (Canonical articles) | Settled facts only | NPOV policy | Talk-page consensus | No | IP / Account |
| **Metaculus** | No (Question list) | Forecasts + criteria | No | Calibration scoring | No | Account |
| **SamvaadaSabha** | **Yes (Living DAG)** | **Yes (3-Divergence Model)** | **Yes (Proponent-Verified)** | **Yes (Steelman + Crux)** | **Yes (Both)** | **Hybrid (Scoped)** |

---

## 5. Summary: SamvaadaSabha's Unique Synthesis

SamvaadaSabha integrates the strongest proven mechanisms across these traditions:
* **LessWrong's** epistemic charity, dual-axis quality vs. agreement separation, and **Double Crux** crux-hunting;
* **Discourse Graphs' & Canonical Debate's** atomic, deduplicated, typed-node DAG architecture;
* **Community Notes' & Polis'** cross-divide bridging invariants;
* **Metaculus's** auditable forecasting and calibration;
* **Classical *Nyaya*'s** *Vada* ethos, *Pramana* grounding, *Hetvabhasa* diagnostics, and **proponent-endorsed *Purvapaksha***—all delivered through **progressive formalization**, **open learner sandboxes**, **hybrid verified/scoped-anonymous trust**, and **human-stewarded BYO-AI workflows**.
