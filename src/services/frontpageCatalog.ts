import type { TerminologyMode } from '@/components/terminology';
import type { SabhaSummaryItem } from '@/components/SabhaWorkbench';
import type { DivergenceAxis, SabhaEdge, SabhaNode } from '@/domain/types';

export type DomainCategoryId =
  | 'governance'
  | 'forecasting'
  | 'science-tech'
  | 'ethics-culture';

export type TopicStatusKind =
  | 'deep-flagship'
  | 'contested'
  | 'provisional-siddhanta'
  | 'steelman-verified'
  | 'sensitive'
  | 'forecast'
  | 'placeholder';

export interface CatalogTopic {
  id: string;
  title: string;
  categoryId: DomainCategoryId;
  subdomain: string;
  framingQuestion: string;
  cruxQuestion: string;
  status: TopicStatusKind;
  secondaryStatuses?: TopicStatusKind[];
  divergenceFocus: DivergenceAxis | 'Balanced';
  sabhaSlug?: string;
  targetResolution?: string;
}

export interface DomainCategorySummary {
  id: DomainCategoryId;
  name: string;
  nyayaLens: string;
  description: string;
  accentHex: string;
}

export interface FlagshipShowcaseItem {
  slug: string;
  slotLabel: string;
  isPlaceholderExpansion: boolean;
  title: string;
  domainCategory: string;
  subdomain: string;
  framingQuestion: string;
  doubleCrux: string;
  statusBadge: TopicStatusKind;
  sensitivityTier: 'Standard' | 'Sensitive';
  nodeCount: number;
  edgeCount: number;
  sourceCount: number;
  steelmanCount: number;
  divergenceCounts: Record<DivergenceAxis, number>;
  previewNodes: Array<{
    id: string;
    label: string;
    role: 'Claim' | 'Purvapaksha' | 'Reasoning' | 'Evidence' | 'AssumptionValue' | 'Synthesis';
    axis?: DivergenceAxis;
    steelmanVerified?: boolean;
  }>;
  previewEdges: Array<{
    from: string;
    to: string;
    kind: string;
  }>;
}

export const DOMAIN_CATEGORIES: DomainCategorySummary[] = [
  {
    id: 'science-tech',
    name: 'Science, Technology & Society',
    nyayaLens: 'Tarka & Pramāṇa · Frontier Systems',
    description:
      'AI alignment architectures, clean energy engineering, bioethics, and technology-driven institutional shifts.',
    accentHex: '#108a80',
  },
  {
    id: 'governance',
    name: 'Governance & Public Policy',
    nyayaLens: 'Nīti & Nyāya · Civic Trade-offs',
    description:
      'Legislation, whistleblower safety, digital rights vs. security, economic policy, and global coordination.',
    accentHex: '#16325c',
  },
  {
    id: 'forecasting',
    name: 'Predictions & Forecasting',
    nyayaLens: 'Anumāna · Calibrated Horizons',
    description:
      'Time-bound, falsifiable predictions anchored to explicit priors, resolution criteria, and empirical evidence.',
    accentHex: '#cd760e',
  },
  {
    id: 'ethics-culture',
    name: 'Ethics, Culture & Values',
    nyayaLens: 'Dharma & Puruṣārtha · Axioms',
    description:
      'Irreducible value trade-offs mapped transparently without forcing artificial consensus across plural traditions.',
    accentHex: '#6d28d9',
  },
];

export const CATALOG_TOPICS: CatalogTopic[] = [
  // 1. Science, Technology & Society
  {
    id: 'topic-purushartha',
    title: 'Purushartha Alignment for Agent Swarms',
    categoryId: 'science-tech',
    subdomain: 'AI Governance, Work & Education',
    framingQuestion:
      'Can a dharma-first, moksha-oriented purushartha architecture serve as a coherent, corrigible value specification for superintelligent agent swarms?',
    cruxQuestion:
      'Does strict lexical priority fail under catastrophe edge cases unless modeled with scoped emergency exceptions (utsarga-apavāda)?',
    status: 'deep-flagship',
    secondaryStatuses: ['contested'],
    divergenceFocus: 'Inference',
    sabhaSlug: 'purushartha-alignment-r1',
  },
  {
    id: 'topic-grid-baseload',
    title: 'Clean Grid Baseload: SMR Nuclear vs. Long-Duration Storage',
    categoryId: 'science-tech',
    subdomain: 'Climate, Energy & Development Trade-offs',
    framingQuestion:
      'For rapid 2035 grid decarbonization, should public capital prioritize firm SMR nuclear capacity or LFP/long-duration storage overbuild?',
    cruxQuestion:
      'Will 100-hour iron-air storage cross below $20/kWh installed before SMR fleets achieve repeatable sub-5-year construction?',
    status: 'provisional-siddhanta',
    secondaryStatuses: ['steelman-verified'],
    divergenceFocus: 'Evidence',
    sabhaSlug: 'grid-baseload-storage-vs-nuclear',
  },
  {
    id: 'topic-germline-ethics',
    title: 'Heritable Gene Editing Thresholds & Bioethics',
    categoryId: 'science-tech',
    subdomain: 'Bioethics & Frontier Science',
    framingQuestion:
      'Where should global bioethics draw the boundary between monogenic disease eradication and heritable cognitive/trait enhancement?',
    cruxQuestion:
      'Can somatic delivery reliably cure polygenic risk without heritable off-target drift?',
    status: 'placeholder',
    divergenceFocus: 'Value',
  },
  {
    id: 'topic-ai-pedagogy',
    title: 'AI Tutors vs. Human Classroom Pedagogy',
    categoryId: 'science-tech',
    subdomain: 'AI Governance, Work & Education',
    framingQuestion:
      'Do personalized AI tutors narrow global mastery gaps or erode Socratic peer formation and epistemic resilience?',
    cruxQuestion:
      'Do longitudinal cohorts retain critical reasoning when AI scaffolding is removed on transfer exams?',
    status: 'placeholder',
    divergenceFocus: 'Evidence',
  },

  // 2. Governance & Public Policy
  {
    id: 'topic-whistleblower',
    title: 'Frontier AI Safety Disclosures & Audit Escrow',
    categoryId: 'governance',
    subdomain: 'Digital Rights, Free Speech & Security',
    framingQuestion:
      'How should safety-critical model evaluation failures be escalated when internal reporting channels face commercial conflict?',
    cruxQuestion:
      'Do NDA exemptions require an independent third-party escrow before public disclosure to avoid proliferation risk?',
    status: 'sensitive',
    secondaryStatuses: ['contested'],
    divergenceFocus: 'Value',
    sabhaSlug: 'ai-audit-whistleblower-protections',
  },
  {
    id: 'topic-compute-treaties',
    title: 'National Sovereignty vs. Global Compute Verification',
    categoryId: 'governance',
    subdomain: 'Geopolitics, Sovereignty & Global Integration',
    framingQuestion:
      'Are hardware-level telemetry and international compute caps enforceable without triggering covert proliferation?',
    cruxQuestion:
      'Can cryptographic workload attestation verify safety compliance without leaking proprietary weights or sovereign state data?',
    status: 'placeholder',
    divergenceFocus: 'Inference',
  },
  {
    id: 'topic-digital-id',
    title: 'Privacy-Preserving Digital Identity vs. Sybil Defense',
    categoryId: 'governance',
    subdomain: 'Digital Rights, Free Speech & Security',
    framingQuestion:
      'Can zero-knowledge proof-of-personhood protect civic platforms from bot swarms without creating state surveillance choke points?',
    cruxQuestion:
      'Do hardware-backed ZK credentials remain unlinkable under subpoena or metadata correlation?',
    status: 'placeholder',
    divergenceFocus: 'Inference',
  },
  {
    id: 'topic-ubi-vs-subsidies',
    title: 'Universal Basic Income vs. Targeted Wage Subsidies',
    categoryId: 'governance',
    subdomain: 'Economic Models & Inequality',
    framingQuestion:
      'Under rapid automation, does unconditional cash transfer outperform targeted wage subsidies and retraining credits?',
    cruxQuestion:
      'Does unconditional income induce inflation in supply-constrained housing and healthcare markets?',
    status: 'placeholder',
    divergenceFocus: 'Evidence',
  },

  // 3. Predictions & Forecasting
  {
    id: 'topic-forecast-software',
    title: 'Autonomous Engineering Share in Production Codebases (2028)',
    categoryId: 'forecasting',
    subdomain: 'Technology & AI Trajectories',
    framingQuestion:
      'Will autonomous multi-agent coding systems author >50% of merged enterprise PRs with <1% rollback rate by Q4 2028?',
    cruxQuestion:
      'Does formal verification tooling scale fast enough to bound subtle architectural regressions in long-horizon PRs?',
    status: 'forecast',
    secondaryStatuses: ['placeholder'],
    divergenceFocus: 'Inference',
    targetResolution: '2028-12-31',
  },
  {
    id: 'topic-forecast-storage',
    title: '100-Hour Storage Cost Crossing <$20/kWh by 2030',
    categoryId: 'forecasting',
    subdomain: 'Climate & Public Health Risks',
    framingQuestion:
      'Will grid-scale 100-hour non-lithium storage achieve turnkey installed capex below $20/kWh in OECD markets before 2030?',
    cruxQuestion:
      'Do iron-air round-trip efficiency losses (~40–45%) get offset by cheap surplus solar curtailment hours?',
    status: 'forecast',
    secondaryStatuses: ['placeholder'],
    divergenceFocus: 'Evidence',
    targetResolution: '2030-01-01',
  },
  {
    id: 'topic-forecast-trade',
    title: 'Multipolar Trade Fragmentation vs. Regional Blocs',
    categoryId: 'forecasting',
    subdomain: 'Macroeconomic & Geopolitical Shifts',
    framingQuestion:
      'Will bilateral semiconductor & critical-mineral tariff walls shrink cross-bloc intermediate trade by >20% through 2029?',
    cruxQuestion:
      'Do transshipment hubs in ASEAN and Latin America neutralize direct tariff decoupling?',
    status: 'forecast',
    secondaryStatuses: ['placeholder'],
    divergenceFocus: 'Evidence',
    targetResolution: '2029-12-31',
  },

  // 4. Ethics, Culture & Values
  {
    id: 'topic-open-weights',
    title: 'Open-Source AI Weights vs. Proliferation Risk',
    categoryId: 'ethics-culture',
    subdomain: 'Value, Cultural & Lifestyle Debates',
    framingQuestion:
      'Should frontier capability weights remain open by default for democratic auditing, or gated above capability thresholds?',
    cruxQuestion:
      'At what marginal uplift threshold do bio/cyber risks outweigh the defensive value of open red-teaming?',
    status: 'placeholder',
    divergenceFocus: 'Value',
  },
  {
    id: 'topic-tradition-modernity',
    title: 'Pluralistic Constitutionalism vs. Civic Tradition',
    categoryId: 'ethics-culture',
    subdomain: 'Traditionalism vs. Modernism',
    framingQuestion:
      'How should civic institutions balance inherited community norms with individual exit and autonomy rights?',
    cruxQuestion:
      'Which domains permit voluntary opt-in communal norms without eroding equal protection?',
    status: 'placeholder',
    divergenceFocus: 'Value',
  },
  {
    id: 'topic-conservation-land',
    title: 'Biodiversity Corridors vs. Rural Livelihood Land Use',
    categoryId: 'ethics-culture',
    subdomain: 'Bio-conservation vs. Land Use',
    framingQuestion:
      'When rewilding corridors conflict with smallholder agriculture, what compensation and co-stewardship models remain just?',
    cruxQuestion:
      'Do direct ecosystem-service payments sustain community consent across electoral cycles?',
    status: 'placeholder',
    divergenceFocus: 'Balanced',
  },
];

export function buildFlagshipShowcases(
  sabhaSummaries: SabhaSummaryItem[],
  sabhaDetails: Record<
    string,
    { nodes: SabhaNode[]; edges: SabhaEdge[]; sourceCount: number }
  >,
): FlagshipShowcaseItem[] {
  const bySlug = new Map(sabhaSummaries.map((s) => [s.slug, s]));

  const buildDivergenceCounts = (edges: SabhaEdge[]): Record<DivergenceAxis, number> => {
    const counts: Record<DivergenceAxis, number> = { Evidence: 0, Inference: 0, Value: 0 };
    for (const e of edges) {
      if (e.edgeType === 'CONTESTS_EVIDENCE' || e.divergenceAxis === 'Evidence') counts.Evidence++;
      if (e.edgeType === 'CONTESTS_INFERENCE' || e.divergenceAxis === 'Inference') counts.Inference++;
      if (e.edgeType === 'CONTESTS_VALUE' || e.divergenceAxis === 'Value') counts.Value++;
    }
    return counts;
  };

  const r1Summary = bySlug.get('purushartha-alignment-r1');
  const r1Detail = sabhaDetails['purushartha-alignment-r1'];
  const r1Nodes = r1Detail?.nodes ?? [];
  const r1Edges = r1Detail?.edges ?? [];

  const gridSummary = bySlug.get('grid-baseload-storage-vs-nuclear');
  const gridDetail = sabhaDetails['grid-baseload-storage-vs-nuclear'];
  const gridNodes = gridDetail?.nodes ?? [];
  const gridEdges = gridDetail?.edges ?? [];

  return [
    {
      slug: 'purushartha-alignment-r1',
      slotLabel: 'Flagship #1 · Deep Build Active',
      isPlaceholderExpansion: false,
      title:
        r1Summary?.title ??
        'Purushartha Alignment: Ordered Value Architectures & Corrigibility for Agent Swarms',
      domainCategory: r1Summary?.domainCategory ?? 'Science, Technology & Society',
      subdomain: r1Summary?.subdomain ?? 'AI Governance, Work & Education',
      framingQuestion:
        r1Summary?.framingQuestion ??
        'Can a dharma-first, moksha-oriented purushartha architecture serve as a coherent, corrigible value specification for superintelligent agent swarms?',
      doubleCrux:
        'Can strict lexical dharma > artha > kama ordering survive catastrophe edge cases without classical Nyāya-Mīmāṃsā scoped exceptions (utsarga-apavāda)?',
      statusBadge: 'deep-flagship',
      sensitivityTier: r1Summary?.sensitivityTier ?? 'Standard',
      nodeCount: r1Summary?.nodeCount ?? r1Nodes.length,
      edgeCount: r1Summary?.edgeCount ?? r1Edges.length,
      sourceCount: r1Detail?.sourceCount ?? 7,
      steelmanCount: r1Nodes.filter((n) => n.steelmanVerified).length,
      divergenceCounts: buildDivergenceCounts(r1Edges),
      previewNodes: [
        {
          id: 'A-000',
          label: 'Lexical Dharma → Artha → Kāma',
          role: 'Claim',
        },
        {
          id: 'Kautilya',
          label: 'Kauṭilya: Artha Causal Floor',
          role: 'Purvapaksha',
          axis: 'Value',
        },
        {
          id: 'Apavada',
          label: 'Utsarga-Apavāda Exception Logic',
          role: 'Reasoning',
          axis: 'Inference',
        },
        {
          id: 'Wu2025',
          label: 'Multi-Agent Vāda Evidence',
          role: 'Evidence',
          axis: 'Evidence',
        },
      ],
      previewEdges: [
        { from: 'Kautilya', to: 'A-000', kind: 'Value' },
        { from: 'Apavada', to: 'A-000', kind: 'Inference' },
        { from: 'Wu2025', to: 'A-000', kind: 'Evidence' },
      ],
    },
    {
      slug: 'grid-baseload-storage-vs-nuclear',
      slotLabel: 'Flagship #2 · Deep Build Placeholder',
      isPlaceholderExpansion: true,
      title:
        gridSummary?.title ??
        'Clean Grid Baseload: Small Modular Nuclear vs. Long-Duration Storage',
      domainCategory: gridSummary?.domainCategory ?? 'Science, Technology & Society',
      subdomain: gridSummary?.subdomain ?? 'Climate, Energy & Development Trade-offs',
      framingQuestion:
        gridSummary?.framingQuestion ??
        'For rapid 2035 grid decarbonization, should public capital prioritize firm SMR nuclear capacity or LFP/long-duration storage overbuild?',
      doubleCrux:
        'Will 100-hour iron-air storage reach <$20/kWh installed before SMR deployments eliminate schedule-overrun premiums?',
      statusBadge: 'provisional-siddhanta',
      sensitivityTier: gridSummary?.sensitivityTier ?? 'Standard',
      nodeCount: gridSummary?.nodeCount ?? gridNodes.length,
      edgeCount: gridSummary?.edgeCount ?? gridEdges.length,
      sourceCount: gridDetail?.sourceCount ?? 2,
      steelmanCount: gridNodes.filter((n) => n.steelmanVerified).length,
      divergenceCounts: buildDivergenceCounts(gridEdges),
      previewNodes: [
        {
          id: 'Firm',
          label: 'Firm Clean Baseload (>80% RE)',
          role: 'Claim',
          steelmanVerified: true,
        },
        {
          id: 'Storage',
          label: 'Solar + 8h LFP + Transmission',
          role: 'Purvapaksha',
          axis: 'Evidence',
          steelmanVerified: true,
        },
        {
          id: 'Urgency',
          label: '2030 Carbon vs. 2040 Cost',
          role: 'AssumptionValue',
          axis: 'Value',
        },
        {
          id: 'Synth',
          label: 'Siddhānta w/ Dissent Draft',
          role: 'Synthesis',
        },
      ],
      previewEdges: [
        { from: 'Storage', to: 'Firm', kind: 'Evidence' },
        { from: 'Urgency', to: 'Firm', kind: 'Value' },
        { from: 'Firm', to: 'Synth', kind: 'Synthesis' },
      ],
    },
  ];
}

export function dualTerm(
  mode: TerminologyMode,
  plain: string,
  nyaya: string,
): string {
  if (mode === 'plain') return plain;
  if (mode === 'nyaya') return nyaya;
  return `${plain} (${nyaya})`;
}
