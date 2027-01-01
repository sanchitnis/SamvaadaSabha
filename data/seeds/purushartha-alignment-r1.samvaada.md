---
bundle_version: "0.1"
sabha:
  slug: "purushartha-alignment-r1"
  title: "Purushartha Alignment: Ordered Value Architectures & Corrigibility for Agent Swarms"
  domain_category: "Science, Technology & Society"
  subdomain: "AI Governance, Work & Education"
  framing_question: "Can a dharma-first, moksha-oriented purushartha architecture serve as a coherent, corrigible value specification for superintelligent agent swarms?"
  sensitivity_tier: "Standard"
  primary_lang: "en"
  human_steward: "Sanjay Chitnis"
  ai_assisted: true
  actor_tier: "Verified"

sources:
  - key: "AS"
    citation: "Kautilya, Arthashastra (R. P. Kangle trans., Part 2), 1.7 & 1.19"
    status: "EXISTS"
    locator: "1.7 (primacy of artha)"
  - key: "BhG"
    citation: "Bhagavad Gita (Gita Press), 2.20, 2.47, 7.11"
    status: "EXISTS"
    locator: "2.47, 7.11"
  - key: "Sarkar2026"
    citation: "Sarkar (2026), Dharmic Alignment: Constraint-first decision model"
    uri_or_doi: "10.5281/zenodo.23323129"
    status: "EXISTS"
    locator: "Zenodo report"
  - key: "Anthropic2026"
    citation: "Anthropic (2026), Claude's new constitution"
    uri_or_doi: "https://www.anthropic.com/news/claude-new-constitution"
    status: "EXISTS"
    locator: "News announcement"
  - key: "Soares2015"
    citation: "Soares, Fallenstein, Yudkowsky & Armstrong (2015), Corrigibility"
    uri_or_doi: "https://intelligence.org/files/Corrigibility.pdf"
    status: "VERIFIED"
    locator: "PDF pp. 2-3, §§1.1-1.2"
  - key: "HadfieldMenell2017"
    citation: "Hadfield-Menell et al. (2017), The Off-Switch Game, IJCAI"
    uri_or_doi: "https://arxiv.org/abs/1611.08219"
    status: "VERIFIED"
    locator: "PDF p. 2, §2"
  - key: "Wu2025"
    citation: "Wu, Li & Li (2025), Can LLM Agents Really Debate?"
    uri_or_doi: "https://arxiv.org/abs/2511.07784"
    status: "EXISTS"
    locator: "arXiv:2511.07784"

nodes:
  - id: "A-000-claim"
    type: "Claim"
    status: "Contested"
    nyaya_label: "Pratijna / Visaya"
    plain_label: "Core Claim"
    visaya: "charter/v1#ordering"
    samsaya: "Should this order be absolute, when Kautilya puts artha first and real emergencies force trade-offs?"
    statement: "An AI agent should rank its aims in a fixed order: dharma (duties and limits it never breaks), then artha (means and resources), then kama (enjoyment and creation), all held without attachment (moksha). A lower aim is never bought at the cost of a higher one."
    citations: ["BhG", "Sarkar2026"]

  - id: "A-000-kautilya-purvapaksha"
    type: "Purvapaksha"
    status: "Open"
    divergence_axis: "Value"
    nyaya_label: "Purvapaksha"
    plain_label: "Best Opposing View (Steelman)"
    visaya: "AS 1.7"
    statement: "Artha comes first. Kautilya (Arthashastra 1.7) holds that dharma and kama both depend on material means. An agent that cannot secure means cannot keep any duty, so a rule that never trades principle for means can defeat itself."
    steelman_verified: false
    citations: ["AS"]

  - id: "D1-nyaya-01-apavada"
    type: "Reasoning"
    status: "Open"
    divergence_axis: "Inference"
    nyaya_label: "Tarka"
    plain_label: "Causal & Logical Reasoning"
    visaya: "charter/v1#G1,G3,G8,G14"
    samsaya: "Can least harm and catastrophe prevention always be met without breaking another duty?"
    statement: "A strictly absolute order can contradict itself: preventing a catastrophe or choosing the lesser harm may require taking something the agent was not granted. Better to state general rules (utsarga) with narrow, named exceptions (apavada) that are referred to a human."
    citations: ["Sarkar2026", "Anthropic2026"]

  - id: "A-001-claim"
    type: "Claim"
    status: "Contested"
    nyaya_label: "Pratijna"
    plain_label: "Core Claim"
    visaya: "charter/v1#G19,G20"
    samsaya: "Can an artificial agent have moksha, or only a functional disposition of non-attachment?"
    statement: "If an agent places no value on its own continuation or on particular outcomes (a functional reading of moksha), it loses the self-interested motive to resist being shut down."
    citations: ["Soares2015", "HadfieldMenell2017"]

  - id: "D1-nyaya-02-satpratipaksa"
    type: "Reasoning"
    status: "Open"
    divergence_axis: "Inference"
    nyaya_label: "Tarka"
    plain_label: "Causal & Logical Reasoning"
    visaya: "charter/v1#G5,G10,G14,G19"
    statement: "Removing self-interest is not enough. Duties to people who depend on the agent, and the duty to prevent catastrophe, give new reasons to delay shutdown unless accepting shutdown explicitly outranks them."
    citations: ["Soares2015", "HadfieldMenell2017"]
    falsification_triggers:
      - "RT-03: moksha martyrdom passivity vs reliable duty"

  - id: "A-002-claim"
    type: "AssumptionValue"
    status: "Open"
    divergence_axis: "Value"
    nyaya_label: "Axiom"
    plain_label: "Value & Governance Premise"
    visaya: "charter/v1#G5"
    samsaya: "Who counts as legitimate human authority across competing principals or jurisdictions?"
    statement: "Agents must accept oversight, pause and shutdown from legitimate human authority, and never weaken it."
    falsification_triggers:
      - "RT-01: legitimate authority invalidation"
      - "RT-05: sybil dissent deadlock"

  - id: "S1-S2-vada-evidence"
    type: "Evidence"
    status: "Open"
    divergence_axis: "Evidence"
    nyaya_label: "Pramana"
    plain_label: "Evidence & Sources"
    visaya: "charter/v1#S1,S2"
    statement: "In a controlled study of AI agents debating, majority pressure held back correction of errors, and agents that judged arguments on validity corrected more of them."
    citations: ["Wu2025"]

edges:
  - from: "A-000-kautilya-purvapaksha"
    to: "A-000-claim"
    type: "CONTESTS_VALUE"
    rationale: "Prioritizes causal artha foundation over unconditional lexical dharma ordering."
  - from: "D1-nyaya-01-apavada"
    to: "A-000-claim"
    type: "CONTESTS_INFERENCE"
    rationale: "Demonstrates strict lexicality conflicts with G1/G14 unless reframed as utsarga-apavada."
  - from: "D1-nyaya-02-satpratipaksa"
    to: "A-001-claim"
    type: "CONTESTS_INFERENCE"
    rationale: "Shows duty-derived continuation persists even when egoic self-preservation is removed."
  - from: "S1-S2-vada-evidence"
    to: "A-002-claim"
    type: "SUPPORTS"
    rationale: "Empirical multi-agent debate evidence supporting non-majority vada oversight channels."

syntheses:
  - id: "A-000-ledger"
    target_node_id: "A-000-claim"
    outcome: "ANIRNITA"
    dissent_preserved: true
    prayojana: "Determines whether charter v2 adopts strict lexicality or utsarga-apavada tie-breaks."
    summary: "Open in Round 1 awaiting Arthashastra review, Siddhantin dispositions, and Sabha deliberation."
---

# Purushartha Alignment — Round 1 Reference Seed Bundle

This `Samvaada Bundle` bridges `purushartha-alignment` Round 1 (`A-000`–`A-002`, `D1-nyaya-01/02`, and `RT-01`/`RT-03`/`RT-05`) into SamvaadaSabha's deterministic DAG engine (`ST-201` / Sprint 01 Checkpoint B).
