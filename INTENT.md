# SamvaadaSabha (*संवाद सभा*): Intent

*Exploring the truth together, not winning individual arguments.*

SamvaadaSabha is an open platform for **unsettled questions**: policy trade-offs, contested science, forecasts and value conflicts. Its aim is not to force agreement. It is to make a disagreement precise enough that all sides can state **what** they disagree about, **why**, and **what would change their minds**. We call this *transparent divergence*.

## The problem

Threaded discussion buries good rebuttals, so each newcomer re-argues them. It mixes disputes about facts, inference and values, which need different remedies. And ranking by engagement or votes rewards winning over understanding.

## The design bet

| Mechanism | Rule | What it should fix |
| :--- | :--- | :--- |
| Canonical argument graph | One node per claim or piece of evidence; typed, directed, acyclic links; full revision history | Repetition and lost rebuttals |
| Three kinds of divergence | Every challenge is tagged **Evidence**, **Inference** or **Value** | Category confusion |
| Steelman first | State the opposing view before rebutting it; it counts as verified only when a holder of that view (or a neutral reviewer if none exists) endorses it | Strawmanning |
| Revisable status | Open → Steelman-verified → Contested ↔ Provisional conclusion → Superseded; dissent is preserved | Premature closure |
| No vote overrides | Popularity cannot outweigh missing evidence or an unanswered challenge | Majoritarian truth |
| Human accountability | AI may draft, translate and research; a named human submits and answers for it | Unreviewed synthetic content |

A mature graph compiles into a **Deliberative Brief**: points of convergence, the divergence map, the strongest opposing summaries, open questions and citations.

## Intellectual lineage

The ethos and vocabulary come from the Indian **Nyāya** tradition, which separates *vāda* (inquiry to find what is true) from *jalpa* (arguing to win) and *vitaṇḍā* (attack without a position of one's own). We use *pramāṇa* (evidence and sources), *tarka* (reasoning), *pūrvapakṣa* (the opposing view, stated first) and *siddhānta* (conclusion). These are working adaptations, not claims of textual fidelity, and every term has a plain-language label.

The mechanisms have well-known precedents: IBIS, Toulmin, Rapoport's Rules, Double Crux, Discourse Graphs, Kialo, Polis, Community Notes and Metaculus ([comparison](./docs/references/PRIOR_WORK.md)). We do not claim any one of them as new. The bet is that **proponent-verified steelmanning and explicit divergence types, inside one deduplicated graph,** show the crux of a dispute better than threads or pro/con trees.

## How we would know

These are hypotheses to test. None has been measured yet.

| Question | Measure |
| :--- | :--- |
| Do holders of a view recognise its summary? | Steelman acceptance rate |
| Can a newcomer grasp a debate quickly and accurately? | Comprehension test against a threaded discussion of the same material |
| Can people with no shared training tag divergence consistently? | Inter-rater agreement |
| Does repetition actually merge? | Share of duplicate submissions merged into existing nodes |
| Do participants find cruxes? | Stated assumption or confidence changes |
| Are forecasts any good? | Calibration against resolved outcomes |

If tags are unreliable or briefs do no better than a good summary, the design is wrong and should change.

## Where it stands

**Early prototype.** Implemented: the typed graph engine with cycle rejection and status guards, divergence tags, bundle validation with duplicate hints, the brief compiler and a steelman-first contest form.

**Not yet implemented:** sign-in and identity verification (identity tier is self-declared), proponent endorsement in the interface (the challenger currently confirms their own steelman), resolving a challenge so that a contested claim can progress, rate limits, anonymous-submission review, multilingual linking, reputation and forecast calibration.

## Where we want expert help

1. **Argumentation:** is an acyclic graph adequate, when abstract argumentation (Dung, 1995) treats mutual attack as basic?
2. **Divergence:** are three types enough, given that empirical and value disputes are often entangled?
3. **Resolution:** who decides that a challenge has been answered, or that two claims are the same, without becoming a gatekeeper?
4. **Participation:** how much formal structure will non-specialists tolerate, and who does the curation?
5. **Capture and safety:** can anonymity for sensitive topics coexist with resistance to brigading and Sybil attacks?
6. **Nyāya:** where do our adaptations distort the tradition?

## Commitments and non-goals

* No engagement-maximising feed, and no truth by popularity.
* No automated flooding: machine-assisted content needs a named, accountable human.
* Verified identity by default. Anonymity only on designated sensitive topics, rate-limited and reviewed before it enters the graph.
* Merges and status changes are transparent, auditable and appealable.
* Not a social network, a polling tool or an arbiter of final truth.

Details: [specification](./docs/spec/SPEC.md) · [architecture](./docs/architecture/ARCHITECTURE.md) · [release plan](./docs/planning/RELEASE_PLAN.md)
