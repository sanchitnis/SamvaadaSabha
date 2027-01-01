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
  dimensionsSummary: string;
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
    nyayaLens: 'Nīti & Nyāya · Civic & Strategic Trade-offs',
    description:
      'Sovereign AI capital allocation, geoeconomic interdependence vs. decoupling, autonomous warfare, and audit channels.',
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
    id: 'topic-ai-alignment',
    title: 'AI Alignment: Competing Value & Safety Architectures',
    categoryId: 'science-tech',
    subdomain: 'AI Governance, Work & Education',
    framingQuestion:
      'Which alignment paradigm—empirical preference learning, mechanistic interpretability, formal corrigibility, or ordered value constraints such as Purushartha—scales safely for agentic systems?',
    cruxQuestion:
      'Can iterative behavioral oversight catch latent strategic alignment-faking without white-box verification or explicit constraint hierarchies?',
    dimensionsSummary:
      'Constitutional AI & RLHF · Mechanistic Interpretability · Corrigibility · Purushartha Agent Swarms',
    status: 'contested',
    divergenceFocus: 'Balanced',
    sabhaSlug: 'ai-alignment-paradigms',
  },
  {
    id: 'topic-purushartha',
    title: 'Purushartha Alignment (Deep Branch: Agent Swarm Constraints)',
    categoryId: 'science-tech',
    subdomain: 'AI Governance, Work & Education',
    framingQuestion:
      'Can a dharma-first, moksha-oriented purushartha architecture serve as a coherent, corrigible value specification for superintelligent agent swarms?',
    cruxQuestion:
      'Can a strict dharma → artha → kāma order handle an emergency where keeping one duty causes a catastrophe, or does it need stated exceptions?',
    dimensionsSummary:
      'Kautilya Artha Primacy · Utsarga-Apavāda Logic · Off-Switch Duty Conflicts · Multi-Agent Debate',
    status: 'contested',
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
      'How cheap must long-duration storage get before firm power stops being needed, and will it get there in time?',
    dimensionsSummary:
      'Firm Low-Carbon Capacity · 100-Hour Storage Cost Curve · Delivery Speed · 2030 Emissions Urgency',
    status: 'contested',
    divergenceFocus: 'Evidence',
    sabhaSlug: 'grid-baseload-storage-vs-nuclear',
  },
  {
    id: 'topic-germline-ethics',
    title: 'Heritable Gene Editing Thresholds & Bioethics',
    categoryId: 'science-tech',
    subdomain: 'Bioethics & Frontier Science',
    framingQuestion:
      'Where should global bioethics draw the boundary between prohibiting heritable germline modification and permitting narrow therapeutic edits for severe monogenic conditions?',
    cruxQuestion:
      'Can somatic CRISPR and embryo screening address nearly all monogenic risks, or do homozygous cases justify narrow germline pathways?',
    dimensionsSummary:
      'Somatic vs. Germline Safety · Homozygous Beneficence · Enhancement Slippery Slope · Global Access Equity',
    status: 'contested',
    divergenceFocus: 'Value',
    sabhaSlug: 'heritable-gene-editing-bioethics',
  },

  // 2. Governance & Public Policy
  {
    id: 'topic-india-sovereign-ai',
    title: 'Investment in Sovereign AI vs. AI-Based Solutions for India',
    categoryId: 'governance',
    subdomain: 'Economic Models & Inequality',
    framingQuestion:
      'Should India allocate scarce public and venture capital primarily to sovereign foundation models & compute, or to applied AI solutions integrated with Digital Public Infrastructure (DPI)?',
    cruxQuestion:
      'Does a shared domestic GPU pool for Indic post-training capture most sovereignty benefits without frontier pretraining cost?',
    dimensionsSummary:
      'DPI Application Return · Geopolitical Compute Chokepoints · Indic Linguistic Depth · Tiered Post-Training',
    status: 'contested',
    divergenceFocus: 'Balanced',
    sabhaSlug: 'india-sovereign-ai-vs-solutions',
  },
  {
    id: 'topic-vasudhaiva-decoupling',
    title: 'Vasudhaiva Kutumbakam vs. Geoeconomic Decoupling',
    categoryId: 'governance',
    subdomain: 'Geopolitics, Sovereignty & Global Integration',
    framingQuestion:
      'In an era of weaponized supply chains and frontier tech rivalry, can cooperative global commons (Vasudhaiva Kutumbakam) remain viable against defensive geoeconomic decoupling?',
    cruxQuestion:
      'Can narrow "small yard, high fence" de-risking prevent security-dilemma spirals without sacrificing shared AI/climate governance?',
    dimensionsSummary:
      'Open Scientific Commons · Chokepoint Coercion · Supply-Chain Re-Routing · Cosmopolitan vs. National Duty',
    status: 'contested',
    divergenceFocus: 'Value',
    sabhaSlug: 'vasudhaiva-kutumbakam-vs-decoupling',
  },
  {
    id: 'topic-autonomous-warfare',
    title: 'Autonomous Warfare & Meaningful Human Control',
    categoryId: 'governance',
    subdomain: 'Geopolitics, Sovereignty & Global Integration',
    framingQuestion:
      'Can Lethal Autonomous Weapons Systems (LAWS) ever comply with International Humanitarian Law and strategic stability, or must states enact binding prohibitions?',
    cruxQuestion:
      'In jammed drone-swarm combat, does defensive autonomy reduce errors or trigger uncontrollable flash-war escalation?',
    dimensionsSummary:
      'IHL Accountability · Jammed-Spectrum Defense · Low-Cost Proliferation · Moral Agency Thresholds',
    status: 'contested',
    divergenceFocus: 'Inference',
    sabhaSlug: 'autonomous-warfare-laws',
  },
  {
    id: 'topic-whistleblower',
    title: 'Frontier AI Safety Disclosures & Audit Escrow',
    categoryId: 'governance',
    subdomain: 'Digital Rights, Free Speech & Security',
    framingQuestion:
      'How should safety-critical model evaluation failures be escalated when internal reporting channels face commercial conflict?',
    cruxQuestion:
      'Do NDA exemptions require an independent third-party escrow before public disclosure to avoid proliferation risk?',
    dimensionsSummary:
      'NDA Safe Harbors · Third-Party Escrow · Proliferation Risks · Protected Anonymity',
    status: 'sensitive',
    secondaryStatuses: ['contested'],
    divergenceFocus: 'Value',
    sabhaSlug: 'ai-audit-whistleblower-protections',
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
    dimensionsSummary: 'Verification Tooling · Enterprise Liability · Code Review Bottlenecks',
    status: 'forecast',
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
    dimensionsSummary: 'Iron-Air Capex · Solar Curtailment Arbitrage · Transmission Substitution',
    status: 'forecast',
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
      'Do connector hubs in ASEAN and Latin America neutralize direct tariff decoupling?',
    dimensionsSummary: 'Connector-Hub Re-Routing · Semiconductor Export Rules · Mineral Concentration',
    status: 'forecast',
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
    dimensionsSummary: 'Democratic Auditing · Marginal Bio/Cyber Uplift · Gatekeeper Concentration',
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
    dimensionsSummary: 'Voluntary Exit Rights · Cultural Continuity · Equal Civic Protection',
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
    dimensionsSummary: 'Ecosystem Payments · Rural Stewardship · Ecological Connectivity',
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

  const alignSummary = bySlug.get('ai-alignment-paradigms');
  const alignDetail = sabhaDetails['ai-alignment-paradigms'];
  const alignNodes = alignDetail?.nodes ?? [];
  const alignEdges = alignDetail?.edges ?? [];

  const indiaSummary = bySlug.get('india-sovereign-ai-vs-solutions');
  const indiaDetail = sabhaDetails['india-sovereign-ai-vs-solutions'];
  const indiaNodes = indiaDetail?.nodes ?? [];
  const indiaEdges = indiaDetail?.edges ?? [];

  return [
    {
      slug: 'ai-alignment-paradigms',
      slotLabel: 'Sample 1 · AI alignment schools',
      isPlaceholderExpansion: false,
      title:
        alignSummary?.title ?? 'AI Alignment: Competing Value & Safety Architectures',
      domainCategory: alignSummary?.domainCategory ?? 'Science, Technology & Society',
      subdomain: alignSummary?.subdomain ?? 'AI Governance, Work & Education',
      framingQuestion:
        alignSummary?.framingQuestion ??
        'Which alignment paradigm—empirical preference learning, mechanistic interpretability, formal corrigibility, or ordered value constraints such as Purushartha—provides reliable safety as agentic systems scale?',
      doubleCrux:
        'Can iterative behavioral red-teaming catch latent alignment-faking without white-box verification or explicit constraint hierarchies like Purushartha?',
      statusBadge: 'contested',
      sensitivityTier: alignSummary?.sensitivityTier ?? 'Standard',
      nodeCount: alignSummary?.nodeCount ?? alignNodes.length,
      edgeCount: alignSummary?.edgeCount ?? alignEdges.length,
      sourceCount: alignDetail?.sourceCount ?? 0,
      steelmanCount: alignNodes.filter((n) => n.steelmanVerified).length,
      divergenceCounts: buildDivergenceCounts(alignEdges),
      previewNodes: [
        { id: 'root', label: 'RLHF alone cannot guarantee safety', role: 'Claim' },
        { id: 'const', label: 'Empirical scaling works', role: 'Purvapaksha', axis: 'Evidence' },
        { id: 'interp', label: 'White-box circuit checks', role: 'Reasoning', axis: 'Inference' },
        { id: 'puru', label: 'Purushartha constraints', role: 'AssumptionValue', axis: 'Value' },
      ],
      previewEdges: [],
    },
    {
      slug: 'india-sovereign-ai-vs-solutions',
      slotLabel: 'Sample 2 · Sovereign AI vs. solutions',
      isPlaceholderExpansion: false,
      title:
        indiaSummary?.title ??
        'Investment in Sovereign AI vs. AI-Based Solutions for India',
      domainCategory: indiaSummary?.domainCategory ?? 'Governance & Public Policy',
      subdomain: indiaSummary?.subdomain ?? 'Economic Models & Inequality',
      framingQuestion:
        indiaSummary?.framingQuestion ??
        'Should India allocate scarce public and venture capital primarily to sovereign foundation models & compute infrastructure, or to applied AI solutions integrated with Digital Public Infrastructure (DPI)?',
      doubleCrux:
        'Can shared domestic GPU clusters for Indic post-training capture most sovereignty benefits at a fraction of frontier pretraining cost?',
      statusBadge: 'contested',
      sensitivityTier: indiaSummary?.sensitivityTier ?? 'Standard',
      nodeCount: indiaSummary?.nodeCount ?? indiaNodes.length,
      edgeCount: indiaSummary?.edgeCount ?? indiaEdges.length,
      sourceCount: indiaDetail?.sourceCount ?? 0,
      steelmanCount: indiaNodes.filter((n) => n.steelmanVerified).length,
      divergenceCounts: buildDivergenceCounts(indiaEdges),
      previewNodes: [
        { id: 'root', label: 'Applied DPI AI beats $1B pretraining', role: 'Claim' },
        { id: 'sovereign', label: 'Foreign models carry choke risk', role: 'Purvapaksha', axis: 'Value' },
        { id: 'posttrain', label: 'Shared Indic post-training path', role: 'Reasoning', axis: 'Inference' },
      ],
      previewEdges: [],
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
