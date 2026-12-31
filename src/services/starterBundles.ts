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
    loadSeedBundle('data/seeds/purushartha-alignment-r1.samvaada.md'),
    buildClimateStarterBundle(),
    buildSensitiveWhistleblowerBundle(),
  ];
}
