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
      ai_assisted: false,
      actor_tier: 'Verified',
    },
    sources: [
      {
        key: 'IEA2025',
        citation: 'IEA World Energy Outlook (2025) — Grid Firming & LCOE tables',
        status: 'EXISTS',
        locator: 'Ch. 4, Grid Flexibility',
      },
      {
        key: 'NREL2024',
        citation: 'NREL Annual Technology Baseline (2024) — Utility Battery & Nuclear CAPEX',
        status: 'EXISTS',
        locator: 'ATB 2024 Summary',
      },
    ],
    nodes: [
      {
        id: 'baseload-claim-1',
        type: 'Claim',
        status: 'SteelmanVerified',
        nyaya_label: 'Pratijna',
        plain_label: 'Core Claim',
        samsaya: 'Can storage + renewables alone meet multi-day winter dunkelflaute reliability?',
        statement:
          'Firm clean generation (nuclear/geothermal) lowers total system cost once renewable share exceeds 80%.',
        steelman_verified: true,
        citations: ['IEA2025'],
        falsification_triggers: ['100-hour iron-air storage falls below $20/kWh installed by 2030'],
      },
      {
        id: 'storage-purvapaksha-1',
        type: 'Purvapaksha',
        status: 'SteelmanVerified',
        divergence_axis: 'Evidence',
        nyaya_label: 'Purvapaksha',
        plain_label: 'Best Opposing View (Steelman)',
        statement:
          'Solar + 8-hour LFP + geographic transmission interconnect delivers faster MW/year deployment without nuclear schedule-overrun risk.',
        steelman_verified: true,
        citations: ['NREL2024'],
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
          'Near-term 2030 cumulative emissions reduction may outweigh 2040 steady-state grid cost minimization.',
        steelman_verified: false,
        citations: ['IEA2025'],
        falsification_triggers: [],
      },
    ],
    edges: [
      {
        from: 'storage-purvapaksha-1',
        to: 'baseload-claim-1',
        type: 'CONTESTS_EVIDENCE',
        rationale: 'Disputes SMR delivery timelines and empirical cost curves against LFP deployment.',
      },
      {
        from: 'timeline-value-1',
        to: 'baseload-claim-1',
        type: 'CONTESTS_VALUE',
        rationale: 'Weights 2030 emissions urgency above long-run firm-capacity cost optimality.',
      },
    ],
    syntheses: [
      {
        id: 'baseload-synthesis',
        target_node_id: 'baseload-claim-1',
        outcome: 'SIDDHANTA_WITH_DISSENT',
        dissent_preserved: true,
        prayojana: 'Determines public R&D vs deployment subsidy split.',
        summary:
          'Broad convergence that both storage and transmission are needed immediately; divergence remains on 2035 firm nuclear cost risk.',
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
      ai_assisted: false,
      actor_tier: 'Verified',
    },
    sources: [
      {
        key: 'Greenblatt2024',
        citation: 'Greenblatt et al. (2024), Alignment Faking in Large Language Models',
        uri_or_doi: 'https://arxiv.org/abs/2412.14093',
        status: 'VERIFIED',
        locator: 'PDF p. 1, abstract',
      },
    ],
    nodes: [
      {
        id: 'whistle-claim-1',
        type: 'Claim',
        status: 'Open',
        nyaya_label: 'Pratijna',
        plain_label: 'Core Claim',
        samsaya: 'Do NDA exemptions require an independent third-party escrow before public disclosure?',
        statement:
          'Verified external safety auditors need legally protected escrow channels before public release of frontier model vulnerabilities.',
        steelman_verified: false,
        citations: ['Greenblatt2024'],
        falsification_triggers: [],
      },
    ],
    edges: [],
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
