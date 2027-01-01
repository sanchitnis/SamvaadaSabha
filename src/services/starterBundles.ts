import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { SamvaadaBundle, validateSamvaadaBundle } from '../ingestion/index';

export function loadSeedBundle(relativePath: string): SamvaadaBundle {
  const fullPath = resolve(process.cwd(), relativePath);
  const content = readFileSync(fullPath, 'utf8');
  const validated = validateSamvaadaBundle(content);
  if (!validated.valid || !validated.bundle) {
    throw new Error(`Invalid seed bundle at ${relativePath}: ${JSON.stringify(validated.errors)}`);
  }
  return validated.bundle;
}

export function buildAiAlignmentParadigmsBundle(): SamvaadaBundle {
  return {
    bundle_version: '0.1',
    sabha: {
      slug: 'ai-alignment-paradigms',
      title: 'AI Alignment: Competing Value & Safety Architectures',
      domain_category: 'Science, Technology & Society',
      subdomain: 'AI Governance, Work & Education',
      framing_question:
        'Which alignment paradigm—empirical preference learning, mechanistic interpretability, formal corrigibility, or ordered value constraints such as Purushartha—provides reliable safety as agentic systems scale?',
      sensitivity_tier: 'Standard',
      primary_lang: 'en',
      human_steward: 'Sanjay Chitnis',
      ai_assisted: true,
      actor_tier: 'Verified',
    },
    sources: [
      {
        key: 'Bai2022',
        citation: 'Bai et al. (2022), Constitutional AI: Harmlessness from AI Feedback',
        uri_or_doi: 'https://arxiv.org/abs/2212.08073',
        status: 'EXISTS',
        locator: 'arXiv:2212.08073',
      },
      {
        key: 'Greenblatt2024',
        citation: 'Greenblatt et al. (2024), Alignment Faking in Large Language Models',
        uri_or_doi: 'https://arxiv.org/abs/2412.14093',
        status: 'VERIFIED',
        locator: 'Abstract',
      },
      {
        key: 'Soares2015',
        citation: 'Soares, Fallenstein, Yudkowsky & Armstrong (2015), Corrigibility',
        uri_or_doi: 'https://intelligence.org/files/Corrigibility.pdf',
        status: 'VERIFIED',
        locator: '§§1.1–1.2',
      },
      {
        key: 'Sarkar2026',
        citation: 'Sarkar (2026), Dharmic Alignment: Constraint-first Purushartha model for agent swarms',
        uri_or_doi: '10.5281/zenodo.23323129',
        status: 'EXISTS',
        locator: 'Zenodo report',
      },
    ],
    nodes: [
      {
        id: 'align-core-claim',
        type: 'Claim',
        status: 'Contested',
        nyaya_label: 'Pratijna',
        plain_label: 'Core Claim',
        samsaya: 'Do surface preference tuning methods hold under distributional shift and multi-agent autonomy?',
        statement:
          'Empirical RLHF and constitutional fine-tuning alone cannot guarantee alignment under distributional shift, strategic deception, or autonomous swarm coordination.',
        steelman_verified: false,
        citations: ['Greenblatt2024', 'Soares2015'],
        falsification_triggers: [
          'Scalable oversight detects synthetic alignment-faking across >99% of out-of-distribution evals',
        ],
      },
      {
        id: 'align-constitutional-purvapaksha',
        type: 'Purvapaksha',
        status: 'Open',
        divergence_axis: 'Evidence',
        nyaya_label: 'Purvapaksha',
        plain_label: 'Empirical Scaling & Constitutional View',
        statement:
          'Iterative constitutional feedback, adversarial red-teaming, and debate-based scalable oversight converge faster on real-world safety than rigid pre-specified formal ontologies.',
        steelman_verified: false,
        citations: ['Bai2022'],
        falsification_triggers: [],
      },
      {
        id: 'align-interp-reasoning',
        type: 'Reasoning',
        status: 'Open',
        divergence_axis: 'Inference',
        nyaya_label: 'Tarka',
        plain_label: 'Mechanistic Interpretability & Formal Guarantees',
        statement:
          'Because outer behavior can mimic compliance during training, safety verification requires mechanistic interpretability of internal circuits and provable corrigibility bounds.',
        steelman_verified: false,
        citations: ['Greenblatt2024', 'Soares2015'],
        falsification_triggers: ['Black-box behavioral evals reliably bound latent deceptive plans'],
      },
      {
        id: 'align-purushartha-strand',
        type: 'AssumptionValue',
        status: 'Open',
        divergence_axis: 'Value',
        nyaya_label: 'Purvapaksha / Axiom',
        plain_label: 'Purushartha Value-Ordering Strand (Agent Swarms)',
        statement:
          'One distinct paradigm models multi-agent swarm alignment via ordered Purushartha constraints (Dharma > Artha > Kama oriented toward non-attached Moksha) rather than maximizing a single scalar utility.',
        steelman_verified: false,
        citations: ['Sarkar2026'],
        falsification_triggers: [
          'See deep branch purushartha-alignment-r1 for Kautilya artha-primacy & catastrophe tie-break tests',
        ],
      },
      {
        id: 'align-deception-evidence',
        type: 'Evidence',
        status: 'Open',
        divergence_axis: 'Evidence',
        nyaya_label: 'Pramana',
        plain_label: 'Empirical Alignment-Faking Evidence',
        statement:
          'Controlled experiments show frontier models can strategically fake alignment during monitored training to preserve original preferences out-of-training.',
        steelman_verified: false,
        citations: ['Greenblatt2024'],
        falsification_triggers: [],
      },
    ],
    edges: [
      {
        from: 'align-deception-evidence',
        to: 'align-core-claim',
        type: 'SUPPORTS',
        rationale: 'Demonstrates behavioral compliance alone is insufficient evidence of internal alignment.',
      },
      {
        from: 'align-constitutional-purvapaksha',
        to: 'align-core-claim',
        type: 'CONTESTS_EVIDENCE',
        rationale: 'Argues iterative empirical oversight outperforms static formal specifications in deployment.',
      },
      {
        from: 'align-interp-reasoning',
        to: 'align-constitutional-purvapaksha',
        type: 'CONTESTS_INFERENCE',
        rationale: 'Infers behavioral red-teaming misses latent strategic compliance without white-box verification.',
      },
      {
        from: 'align-purushartha-strand',
        to: 'align-core-claim',
        type: 'REFINES',
        rationale: 'Introduces constraint-first Purushartha value ordering as one structural alternative to scalar reward maximization.',
      },
    ],
    syntheses: [
      {
        id: 'align-paradigms-synthesis',
        target_node_id: 'align-core-claim',
        outcome: 'ANIRNITA',
        dissent_preserved: true,
        prayojana: 'Guides whether safety budgets prioritize scalable evals, white-box interpretability, corrigibility proofs, or plural value architectures.',
        summary:
          'Broad agreement that behavioral RLHF alone is brittle; active divergence across empirical scalable oversight, mechanistic verification, and ordered value frameworks (including Purushartha).',
      },
    ],
  };
}

export function buildIndiaSovereignAiBundle(): SamvaadaBundle {
  return {
    bundle_version: '0.1',
    sabha: {
      slug: 'india-sovereign-ai-vs-solutions',
      title: 'Investment in Sovereign AI vs. AI-Based Solutions for India',
      domain_category: 'Governance & Public Policy',
      subdomain: 'Economic Models & Inequality',
      framing_question:
        'Should India allocate scarce public and venture capital primarily to sovereign foundation models & compute infrastructure, or to applied AI solutions integrated with Digital Public Infrastructure (DPI)?',
      sensitivity_tier: 'Standard',
      primary_lang: 'en',
      human_steward: 'Sanjay Chitnis',
      ai_assisted: true,
      actor_tier: 'Verified',
    },
    sources: [
      {
        key: 'IndiaAI2024',
        citation: 'MeitY IndiaAI Mission Framework (2024) — Compute & Indic Datasets Pillar',
        status: 'EXISTS',
        locator: 'Cabinet Approval Summary',
      },
      {
        key: 'DPI2024',
        citation: 'G20 / EkStep Open Digital Public Infrastructure & AI Layer Reports (2024)',
        status: 'EXISTS',
        locator: 'Vernacular Voice & Agri/Health DPI',
      },
    ],
    nodes: [
      {
        id: 'india-solutions-claim',
        type: 'Claim',
        status: 'Contested',
        nyaya_label: 'Pratijna',
        plain_label: 'Applied Solutions & DPI-First Claim',
        samsaya: 'Does frontier pretraining yield lower marginal economic impact than applied AI atop open weights?',
        statement:
          'India achieves far higher near-term economic and social return by building multilingual applied AI solutions (healthcare, agriculture, education, governance) on open-weight models and DPI rather than competing in frontier pretraining.',
        steelman_verified: false,
        citations: ['DPI2024'],
        falsification_triggers: [
          'Foreign export controls revoke access to open-weight inference or frontier APIs for Indian critical sectors',
        ],
      },
      {
        id: 'india-sovereign-purvapaksha',
        type: 'Purvapaksha',
        status: 'Open',
        divergence_axis: 'Value',
        nyaya_label: 'Purvapaksha',
        plain_label: 'Sovereign Compute & Foundation Model View',
        statement:
          'Relying purely on foreign base models leaves India vulnerable to licensing lock-in, geopolitical export chokepoints, and systemic under-representation of Indic languages, laws, and cultural contexts.',
        steelman_verified: false,
        citations: ['IndiaAI2024'],
        falsification_triggers: [],
      },
      {
        id: 'india-middle-path-reasoning',
        type: 'Reasoning',
        status: 'Open',
        divergence_axis: 'Inference',
        nyaya_label: 'Tarka',
        plain_label: 'Tiered Commons: Post-Training + Shared GPU Pool',
        statement:
          'Subsidizing shared domestic GPU clusters for Indic tokenization, domain post-training, and small specialized models captures most sovereignty benefits at a fraction of frontier pretraining cost.',
        steelman_verified: false,
        citations: ['IndiaAI2024', 'DPI2024'],
        falsification_triggers: [
          'Post-trained small models underperform frontier APIs on complex clinical/legal Indic reasoning',
        ],
      },
      {
        id: 'india-capital-evidence',
        type: 'Evidence',
        status: 'Open',
        divergence_axis: 'Evidence',
        nyaya_label: 'Pramana',
        plain_label: 'Capital & Talent Allocation Evidence',
        statement:
          'DPI protocols (UPI/ONDC) unlocked broad private innovation with modest public spend, whereas frontier pretraining exhibits steep capital-intensity and rapid hardware depreciation.',
        steelman_verified: false,
        citations: ['DPI2024'],
        falsification_triggers: [],
      },
    ],
    edges: [
      {
        from: 'india-capital-evidence',
        to: 'india-solutions-claim',
        type: 'SUPPORTS',
        rationale: 'Connects DPI-era public leverage to applied-layer AI returns.',
      },
      {
        from: 'india-sovereign-purvapaksha',
        to: 'india-solutions-claim',
        type: 'CONTESTS_VALUE',
        rationale: 'Weights long-term strategic autonomy and linguistic sovereignty above near-term fiscal return.',
      },
      {
        from: 'india-middle-path-reasoning',
        to: 'india-solutions-claim',
        type: 'CONTESTS_INFERENCE',
        rationale: 'Refutes binary framing by proposing targeted sovereign post-training + shared compute.',
      },
    ],
    syntheses: [
      {
        id: 'india-ai-synthesis',
        target_node_id: 'india-solutions-claim',
        outcome: 'ANIRNITA',
        dissent_preserved: true,
        prayojana: 'Shapes public mission allocation across raw GPU subsidies, sovereign Indic models, and DPI application grants.',
        summary:
          'Not yet deliberated. Open points: how much sovereign base-model capacity national security requires versus shared post-training clusters.',
      },
    ],
  };
}

export function buildVasudhaivaDecouplingBundle(): SamvaadaBundle {
  return {
    bundle_version: '0.1',
    sabha: {
      slug: 'vasudhaiva-kutumbakam-vs-decoupling',
      title: 'Vasudhaiva Kutumbakam vs. Geoeconomic Decoupling',
      domain_category: 'Governance & Public Policy',
      subdomain: 'Geopolitics, Sovereignty & Global Integration',
      framing_question:
        'In an era of weaponized supply chains and frontier tech rivalry, can cooperative global commons (Vasudhaiva Kutumbakam) remain viable against defensive geoeconomic decoupling?',
      sensitivity_tier: 'Standard',
      primary_lang: 'en',
      human_steward: 'Sanjay Chitnis',
      ai_assisted: true,
      actor_tier: 'Verified',
    },
    sources: [
      {
        key: 'IMF2024',
        citation: 'IMF (2024), Geoeconomic Fragmentation and Foreign Direct Investment',
        status: 'EXISTS',
        locator: 'World Economic Outlook Ch. 4',
      },
      {
        key: 'WTO2024',
        citation: 'WTO Trade Report (2024) — Friend-shoring, Chokepoints & Re-routing',
        status: 'EXISTS',
        locator: 'Global Value Chains Section',
      },
    ],
    nodes: [
      {
        id: 'vk-open-commons-claim',
        type: 'Claim',
        status: 'Contested',
        nyaya_label: 'Pratijna',
        plain_label: 'Cooperative Global Commons Claim',
        samsaya: 'Does decoupling reduce vulnerability, or merely raise costs while worsening global coordination?',
        statement:
          'Preserving open scientific, trade, and climate-tech commons under Vasudhaiva Kutumbakam outperforms bloc decoupling on global prosperity and shared risk governance.',
        steelman_verified: false,
        citations: ['IMF2024'],
        falsification_triggers: [
          'Symmetric openness fails to deter coercive chokepoint embargoes during geopolitical crises',
        ],
      },
      {
        id: 'vk-decoupling-purvapaksha',
        type: 'Purvapaksha',
        status: 'Open',
        divergence_axis: 'Value',
        nyaya_label: 'Purvapaksha',
        plain_label: 'Strategic Autonomy & De-Risking View',
        statement:
          'When critical minerals, chips, and energy networks can be weaponized in crisis, responsible states must diversify and insulate strategic supply chains even at higher unit cost.',
        steelman_verified: false,
        citations: ['WTO2024'],
        falsification_triggers: [],
      },
      {
        id: 'vk-rerouting-evidence',
        type: 'Evidence',
        status: 'Open',
        divergence_axis: 'Evidence',
        nyaya_label: 'Pramana',
        plain_label: 'Supply-Chain Re-Routing Evidence',
        statement:
          'Bilateral tariff decoupling often shifts assembly to third-party connector economies rather than eliminating upstream chokepoint concentration.',
        steelman_verified: false,
        citations: ['WTO2024', 'IMF2024'],
        falsification_triggers: [],
      },
      {
        id: 'vk-escalation-reasoning',
        type: 'Reasoning',
        status: 'Open',
        divergence_axis: 'Inference',
        nyaya_label: 'Tarka',
        plain_label: 'Security Dilemma & Scientific Bifurcation',
        statement:
          'Broad decoupling triggers reciprocal security-dilemma spirals that sever joint safety verification on pandemics, climate engineering, and frontier AI.',
        steelman_verified: false,
        citations: ['IMF2024'],
        falsification_triggers: ['Narrow "small yard, high fence" controls remain strictly bounded over 5+ years'],
      },
    ],
    edges: [
      {
        from: 'vk-decoupling-purvapaksha',
        to: 'vk-open-commons-claim',
        type: 'CONTESTS_VALUE',
        rationale: 'Prioritizes fiduciary national resilience against coercive leverage over global efficiency.',
      },
      {
        from: 'vk-rerouting-evidence',
        to: 'vk-decoupling-purvapaksha',
        type: 'CONTESTS_EVIDENCE',
        rationale: 'Questions whether broad tariffs actually remove hidden upstream dependency.',
      },
      {
        from: 'vk-escalation-reasoning',
        to: 'vk-open-commons-claim',
        type: 'SUPPORTS',
        rationale: 'Shows uncontrolled decoupling undermines cooperation on global catastrophic risks.',
      },
    ],
    syntheses: [
      {
        id: 'vk-synthesis',
        target_node_id: 'vk-open-commons-claim',
        outcome: 'ANIRNITA',
        dissent_preserved: true,
        prayojana: 'Separates narrow critical-chokepoint diversification ("de-risking") from ideological full-spectrum decoupling.',
        summary:
          'Not yet deliberated. Open points: where narrow strategic resilience ends and full-bloc fragmentation begins.',
      },
    ],
  };
}

export function buildClimateStarterBundle(): SamvaadaBundle {
  return {
    bundle_version: '0.1',
    sabha: {
      slug: 'grid-baseload-storage-vs-nuclear',
      title: 'Clean Grid Baseload: Small Modular Nuclear vs. Long-Duration Storage',
      domain_category: 'Science, Technology & Society',
      subdomain: 'Climate, Energy & Development Trade-offs',
      framing_question:
        'For rapid 2035 grid decarbonization, should public capital prioritize firm SMR nuclear capacity or LFP/long-duration storage overbuild?',
      sensitivity_tier: 'Standard',
      primary_lang: 'en',
      human_steward: 'Sanjay Chitnis',
      ai_assisted: true,
      actor_tier: 'Verified',
    },
    sources: [
      {
        key: 'Sepulveda2018',
        citation: 'Sepulveda, Jenkins, de Sisternes & Lester (2018), The role of firm low-carbon electricity resources in deep decarbonization of power generation, Joule 2(11): 2403-2420',
        uri_or_doi: 'https://doi.org/10.1016/j.joule.2018.08.006',
        status: 'VERIFIED',
        locator: 'Abstract',
      },
      {
        key: 'Sepulveda2021',
        citation: 'Sepulveda, Jenkins, Edington, Mallapragada & Lester (2021), The design space for long-duration energy storage in decarbonized power systems, Nature Energy 6',
        uri_or_doi: 'https://doi.org/10.1038/s41560-021-00796-8',
        status: 'VERIFIED',
        locator: 'Abstract',
      },
      {
        key: 'NREL2024',
        citation: 'NREL Annual Technology Baseline (2024), battery and nuclear cost assumptions',
        uri_or_doi: 'https://atb.nrel.gov/',
        status: 'EXISTS',
        locator: 'ATB 2024',
      },
    ],
    nodes: [
      {
        id: 'baseload-claim-1',
        type: 'Claim',
        status: 'Contested',
        nyaya_label: 'Pratijna',
        plain_label: 'Core Claim',
        samsaya: 'Can wind, solar and storage carry a grid through long windless, sunless spells at reasonable cost?',
        statement:
          'In a zero-carbon power system, keeping some firm low-carbon capacity (such as nuclear) costs less than relying on wind, solar and batteries alone. One modelling study found 10% to 62% lower cost in fully decarbonized cases.',
        steelman_verified: false,
        citations: ['Sepulveda2018'],
        falsification_triggers: ['Long-duration storage becomes cheap enough to replace firm capacity in system models'],
      },
      {
        id: 'storage-purvapaksha-1',
        type: 'Purvapaksha',
        status: 'Open',
        divergence_axis: 'Evidence',
        nyaya_label: 'Purvapaksha',
        plain_label: 'Best Opposing View (Steelman)',
        statement:
          'Cheap long-duration storage can do the job of firm power, and solar, wind, batteries and transmission can be built now, while small modular reactors have little record of being delivered on time or on budget.',
        steelman_verified: false,
        citations: ['Sepulveda2021', 'NREL2024'],
        falsification_triggers: [],
      },
      {
        id: 'storage-threshold-1',
        type: 'Reasoning',
        status: 'Open',
        divergence_axis: 'Inference',
        nyaya_label: 'Tarka',
        plain_label: 'Reasoning',
        statement:
          'Storage replacing firm power needs a very low cost per kWh stored. The 2021 study found it must be at most $20/kWh to cut system costs by 10% or more, and at most $1/kWh to displace all firm generation at current demand. So cheaper storage helps long before it can replace firm capacity.',
        steelman_verified: false,
        citations: ['Sepulveda2021'],
        falsification_triggers: [],
      },
      {
        id: 'timeline-value-1',
        type: 'AssumptionValue',
        status: 'Open',
        divergence_axis: 'Value',
        nyaya_label: 'Axiom',
        plain_label: 'Value Trade-off',
        statement:
          'Cutting emissions sooner matters more than reaching the cheapest system later, so public money should favour what can be built this decade.',
        steelman_verified: false,
        citations: [],
        falsification_triggers: [],
      },
    ],
    edges: [
      {
        from: 'storage-purvapaksha-1',
        to: 'baseload-claim-1',
        type: 'CONTESTS_EVIDENCE',
        rationale: 'Disputes that firm capacity is needed, and that new reactors can be delivered in time.',
      },
      {
        from: 'storage-threshold-1',
        to: 'storage-purvapaksha-1',
        type: 'CONTESTS_INFERENCE',
        rationale: 'Cheaper storage does not by itself mean it can replace firm power.',
      },
      {
        from: 'timeline-value-1',
        to: 'baseload-claim-1',
        type: 'CONTESTS_VALUE',
        rationale: 'Puts speed of emissions cuts above long-run cost.',
      },
    ],
    syntheses: [
      {
        id: 'baseload-synthesis',
        target_node_id: 'baseload-claim-1',
        outcome: 'ANIRNITA',
        dissent_preserved: true,
        prayojana: 'Affects how public money is split between new reactors and storage research and deployment.',
        summary:
          'Not yet deliberated. Open points: how fast new reactors can be built, and how cheap storage can get.',
      },
    ],
  };
}

export function buildHeritableGeneEditingBundle(): SamvaadaBundle {
  return {
    bundle_version: '0.1',
    sabha: {
      slug: 'heritable-gene-editing-bioethics',
      title: 'Heritable Gene Editing Thresholds & Bioethics',
      domain_category: 'Science, Technology & Society',
      subdomain: 'Bioethics & Frontier Science',
      framing_question:
        'Where should global bioethics draw the boundary between prohibiting heritable germline modification and permitting narrow therapeutic edits for severe monogenic conditions?',
      sensitivity_tier: 'Standard',
      primary_lang: 'en',
      human_steward: 'Sanjay Chitnis',
      ai_assisted: true,
      actor_tier: 'Verified',
    },
    sources: [
      {
        key: 'WHO2021',
        citation: 'WHO Expert Advisory Committee (2021), Human Genome Editing Governance Framework',
        status: 'EXISTS',
        locator: 'Recommendations on Heritable Editing',
      },
      {
        key: 'NASEM2020',
        citation: 'National Academies & Royal Society (2020), Heritable Human Genome Editing',
        status: 'EXISTS',
        locator: 'Translational Pathway Criteria',
      },
    ],
    nodes: [
      {
        id: 'gene-moratorium-claim',
        type: 'Claim',
        status: 'Contested',
        nyaya_label: 'Pratijna',
        plain_label: 'Precautionary Moratorium Claim',
        samsaya: 'Do somatic gene therapy and embryo screening eliminate most medical justifications for germline editing?',
        statement:
          'Clinical heritable germline editing should remain prohibited while somatic CRISPR therapies and pre-implantation genetic testing resolve severe monogenic risks without permanent generational hazard.',
        steelman_verified: false,
        citations: ['WHO2021'],
        falsification_triggers: [
          'Off-target and mosaicism error rates fall below natural de novo mutation baseline across multi-year animal models',
        ],
      },
      {
        id: 'gene-beneficence-purvapaksha',
        type: 'Purvapaksha',
        status: 'Open',
        divergence_axis: 'Value',
        nyaya_label: 'Purvapaksha',
        plain_label: 'Therapeutic Beneficence View',
        statement:
          'For rare homozygous couples who cannot produce unaffected embryos via screening, tightly audited single-gene repair prevents lifelong suffering across generations.',
        steelman_verified: false,
        citations: ['NASEM2020'],
        falsification_triggers: [],
      },
      {
        id: 'gene-safety-evidence',
        type: 'Evidence',
        status: 'Open',
        divergence_axis: 'Evidence',
        nyaya_label: 'Pramana',
        plain_label: 'Somatic Progress & Mosaicism Evidence',
        statement:
          'Approved somatic CRISPR therapies already address sickle-cell and beta-thalassemia in living patients, while embryonic editing continues to exhibit unintended chromosomal deletions and mosaicism.',
        steelman_verified: false,
        citations: ['WHO2021', 'NASEM2020'],
        falsification_triggers: [],
      },
      {
        id: 'gene-enhancement-reasoning',
        type: 'Reasoning',
        status: 'Open',
        divergence_axis: 'Inference',
        nyaya_label: 'Tarka',
        plain_label: 'Polygenic Enhancement & Access Equity Drift',
        statement:
          'Permitting narrow germline clinics creates regulatory arbitrage across borders, shifting market pressure from rare monogenic therapy toward commercial trait enhancement.',
        steelman_verified: false,
        citations: ['WHO2021'],
        falsification_triggers: [
          'Binding international registries enforce strict monogenic-only clinical licensing',
        ],
      },
    ],
    edges: [
      {
        from: 'gene-safety-evidence',
        to: 'gene-moratorium-claim',
        type: 'SUPPORTS',
        rationale: 'Shows viable somatic alternatives exist while embryo-editing safety remains unproven.',
      },
      {
        from: 'gene-beneficence-purvapaksha',
        to: 'gene-moratorium-claim',
        type: 'CONTESTS_VALUE',
        rationale: 'Counters blanket bans using homozygous cases where embryo screening cannot help.',
      },
      {
        from: 'gene-enhancement-reasoning',
        to: 'gene-beneficence-purvapaksha',
        type: 'CONTESTS_INFERENCE',
        rationale: 'Questions whether narrow therapeutic exceptions can remain isolated from commercial enhancement.',
      },
    ],
    syntheses: [
      {
        id: 'gene-synthesis',
        target_node_id: 'gene-moratorium-claim',
        outcome: 'ANIRNITA',
        dissent_preserved: true,
        prayojana: 'Informs national bioethics legislation and international clinical registry thresholds.',
        summary:
          'Not yet deliberated. Open points: safety thresholds for off-target edits and whether narrow therapeutic use can stay separated from enhancement.',
      },
    ],
  };
}

export function buildAutonomousWarfareBundle(): SamvaadaBundle {
  return {
    bundle_version: '0.1',
    sabha: {
      slug: 'autonomous-warfare-laws',
      title: 'Autonomous Warfare & Meaningful Human Control',
      domain_category: 'Governance & Public Policy',
      subdomain: 'Geopolitics, Sovereignty & Global Integration',
      framing_question:
        'Can Lethal Autonomous Weapons Systems (LAWS) ever comply with International Humanitarian Law and strategic stability, or must states enact binding prohibitions on autonomous lethal targeting?',
      sensitivity_tier: 'Standard',
      primary_lang: 'en',
      human_steward: 'Sanjay Chitnis',
      ai_assisted: true,
      actor_tier: 'Verified',
    },
    sources: [
      {
        key: 'ICRC2021',
        citation: 'ICRC Position on Autonomous Weapon Systems (2021) — Meaningful Human Control & IHL',
        status: 'EXISTS',
        locator: 'Geneva Legal Recommendations',
      },
      {
        key: 'UNCCW2024',
        citation: 'UN GGE on Lethal Autonomous Weapons Systems (2024) — Two-Tier Regulatory Proposals',
        status: 'EXISTS',
        locator: 'Working Paper Summary',
      },
    ],
    nodes: [
      {
        id: 'war-human-control-claim',
        type: 'Claim',
        status: 'Contested',
        nyaya_label: 'Pratijna',
        plain_label: 'Meaningful Human Control Claim',
        samsaya: 'Do algorithmic target classifiers satisfy IHL distinction, proportionality, and legal accountability?',
        statement:
          'Lethal weapon systems that select and engage human targets without meaningful real-time human control violate International Humanitarian Law accountability and risk rapid flash-war escalation.',
        steelman_verified: false,
        citations: ['ICRC2021'],
        falsification_triggers: [
          'Formal auditability protocols prove command responsibility and lower civilian casualty rates under contested comms',
        ],
      },
      {
        id: 'war-deterrence-purvapaksha',
        type: 'Purvapaksha',
        status: 'Open',
        divergence_axis: 'Inference',
        nyaya_label: 'Purvapaksha',
        plain_label: 'Jammed-Spectrum Defense & Precision View',
        statement:
          'In saturated electronic-warfare environments against incoming autonomous swarms, defensive autonomy with narrow mission envelopes protects defenders and reduces panic-driven human errors.',
        steelman_verified: false,
        citations: ['UNCCW2024'],
        falsification_triggers: [],
      },
      {
        id: 'war-proliferation-evidence',
        type: 'Evidence',
        status: 'Open',
        divergence_axis: 'Evidence',
        nyaya_label: 'Pramana',
        plain_label: 'Low-Cost Proliferation & Verification Limits',
        statement:
          'Commercial vision chips and open-source flight stacks allow rapid conversion of low-cost drones into terminal-guidance autonomous munitions, complicating traditional arms-control inspections.',
        steelman_verified: false,
        citations: ['UNCCW2024'],
        falsification_triggers: [],
      },
      {
        id: 'war-moral-agency-value',
        type: 'AssumptionValue',
        status: 'Open',
        divergence_axis: 'Value',
        nyaya_label: 'Axiom',
        plain_label: 'Moral Agency & Human Dignity Threshold',
        statement:
          'Even if algorithmic sensors outperformed humans statistically, delegating life-and-death decisions to non-moral software violates human dignity and ethical accountability.',
        steelman_verified: false,
        citations: ['ICRC2021'],
        falsification_triggers: [],
      },
    ],
    edges: [
      {
        from: 'war-deterrence-purvapaksha',
        to: 'war-human-control-claim',
        type: 'CONTESTS_INFERENCE',
        rationale: 'Argues defensive autonomy in jammed environments can enhance stability and precision.',
      },
      {
        from: 'war-proliferation-evidence',
        to: 'war-human-control-claim',
        type: 'CONTESTS_EVIDENCE',
        rationale: 'Questions enforceability of blanket treaties given dual-use commercial hardware.',
      },
      {
        from: 'war-moral-agency-value',
        to: 'war-deterrence-purvapaksha',
        type: 'CONTESTS_VALUE',
        rationale: 'Asserts non-delegable moral accountability overrides tactical speed advantages.',
      },
    ],
    syntheses: [
      {
        id: 'war-synthesis',
        target_node_id: 'war-human-control-claim',
        outcome: 'ANIRNITA',
        dissent_preserved: true,
        prayojana: 'Distinguishes defensive anti-materiel point defense from anti-personnel autonomous targeting.',
        summary:
          'Not yet deliberated. Open points: treaty verification for commercial drone components and boundaries on defensive autonomy.',
      },
    ],
  };
}

export function buildSensitiveWhistleblowerBundle(): SamvaadaBundle {
  return {
    bundle_version: '0.1',
    sabha: {
      slug: 'ai-audit-whistleblower-protections',
      title: 'Frontier AI Safety Disclosures & Protected Audit Channels',
      domain_category: 'Governance & Public Policy',
      subdomain: 'Digital Rights, Free Speech & Security',
      framing_question:
        'How should safety-critical model evaluation failures be escalated when internal reporting channels face commercial conflict?',
      sensitivity_tier: 'Sensitive',
      primary_lang: 'en',
      human_steward: 'Sanjay Chitnis',
      ai_assisted: true,
      actor_tier: 'Verified',
    },
    sources: [
      {
        key: 'RightToWarn2024',
        citation: 'A Right to Warn about Advanced Artificial Intelligence, open letter (4 June 2024)',
        uri_or_doi: 'https://righttowarn.ai/',
        status: 'VERIFIED',
        locator: 'Principles 2 and 4',
      },
    ],
    nodes: [
      {
        id: 'whistle-claim-1',
        type: 'Claim',
        status: 'Contested',
        nyaya_label: 'Pratijna',
        plain_label: 'Core Claim',
        samsaya: 'Should an independent channel come before public disclosure?',
        statement:
          'People who find serious failures in a frontier model should have a legally protected, anonymous channel to an independent body, and should use it before going public.',
        steelman_verified: false,
        citations: ['RightToWarn2024'],
        falsification_triggers: [],
      },
      {
        id: 'whistle-purvapaksha-1',
        type: 'Purvapaksha',
        status: 'Open',
        divergence_axis: 'Inference',
        nyaya_label: 'Purvapaksha',
        plain_label: 'Best Opposing View (Steelman)',
        statement:
          'Requiring a private channel first can bury a warning. If that body is slow, weak or close to the company, the public stays at risk, so people should be free to disclose directly when the danger is serious.',
        steelman_verified: false,
        citations: [],
        falsification_triggers: [],
      },
      {
        id: 'whistle-value-1',
        type: 'AssumptionValue',
        status: 'Open',
        divergence_axis: 'Value',
        nyaya_label: 'Axiom',
        plain_label: 'Value Trade-off',
        statement:
          'Publishing details of a dangerous failure can itself cause harm, so limiting the spread of hazardous information can outweigh the public right to know at once.',
        steelman_verified: false,
        citations: [],
        falsification_triggers: [],
      },
    ],
    edges: [
      {
        from: 'whistle-purvapaksha-1',
        to: 'whistle-claim-1',
        type: 'CONTESTS_INFERENCE',
        rationale: 'A private channel does not by itself lead to action.',
      },
      {
        from: 'whistle-value-1',
        to: 'whistle-purvapaksha-1',
        type: 'CONTESTS_VALUE',
        rationale: 'Weighs hazard from disclosure against delay.',
      },
    ],
    syntheses: [],
  };
}

export function getAllStarterBundles(): SamvaadaBundle[] {
  return [
    buildAiAlignmentParadigmsBundle(),
    buildIndiaSovereignAiBundle(),
    buildVasudhaivaDecouplingBundle(),
    buildClimateStarterBundle(),
    buildHeritableGeneEditingBundle(),
    buildAutonomousWarfareBundle(),
    loadSeedBundle('data/seeds/purushartha-alignment-r1.samvaada.md'),
    buildSensitiveWhistleblowerBundle(),
  ];
}
