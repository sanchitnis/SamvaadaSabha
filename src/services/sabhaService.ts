import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import {
  Actor,
  DivergenceAxis,
  EdgeType,
  EpistemicDomainError,
  EpistemicGraph,
  evaluateSubmissionBoundary,
  SabhaNode,
  SensitivityTier,
} from '../domain/index';
import {
  BundleValidationResult,
  SamvaadaBundle,
  validateSamvaadaBundle,
} from '../ingestion/index';
import { getNeonDb } from '../db/client';
import { compileDeliberativeBrief, DeliberativeBrief } from './briefCompiler';

export interface StagingItem {
  id: string;
  sabhaSlug: string;
  submittedBy: string;
  isAnonymous: boolean;
  status: 'PendingReview' | 'Approved' | 'Rejected';
  bundle: SamvaadaBundle;
  warnings: BundleValidationResult['warnings'];
  createdAt: string;
}

export interface SabhaRecord {
  slug: string;
  bundle: SamvaadaBundle;
  graph: EpistemicGraph;
  quarantineQueue: StagingItem[];
  storageBackend: 'neon-postgres' | 'memory-seed';
}

export interface ContestClaimInput {
  targetNodeId: string;
  purvapakshaSummary: string;
  steelmanConfirmed: boolean;
  divergenceAxis: DivergenceAxis;
  counterStatement: string;
  citationKeys?: string[];
  actorId: string;
  actorTier: 'Verified' | 'ScopedAnonymous';
}

const AXIS_TO_EDGE: Record<DivergenceAxis, EdgeType> = {
  Evidence: 'CONTESTS_EVIDENCE',
  Inference: 'CONTESTS_INFERENCE',
  Value: 'CONTESTS_VALUE',
};

function loadSeedBundle(relativePath: string): SamvaadaBundle {
  const fullPath = resolve(process.cwd(), relativePath);
  const content = readFileSync(fullPath, 'utf8');
  const validated = validateSamvaadaBundle(content);
  if (!validated.valid || !validated.bundle) {
    throw new Error(`Invalid seed bundle at ${relativePath}: ${JSON.stringify(validated.errors)}`);
  }
  return validated.bundle;
}

function buildClimateStarterBundle(): SamvaadaBundle {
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

function buildSensitiveWhistleblowerBundle(): SamvaadaBundle {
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

class SabhaStore {
  private readonly sabhas = new Map<string, SabhaRecord>();
  private initialized = false;

  private ensureInitialized(): void {
    if (this.initialized) {
      return;
    }
    this.initialized = true;

    const backend = getNeonDb() ? 'neon-postgres' : 'memory-seed';

    const seedBundles: SamvaadaBundle[] = [
      loadSeedBundle('data/seeds/purushartha-alignment-r1.samvaada.md'),
      buildClimateStarterBundle(),
      buildSensitiveWhistleblowerBundle(),
    ];

    for (const bundle of seedBundles) {
      const validated = validateSamvaadaBundle(bundle);
      if (validated.valid && validated.graph) {
        this.sabhas.set(bundle.sabha.slug, {
          slug: bundle.sabha.slug,
          bundle,
          graph: validated.graph,
          quarantineQueue: [],
          storageBackend: backend,
        });
      }
    }
  }

  public listSabhas(): Array<{
    slug: string;
    title: string;
    domainCategory: string;
    subdomain: string;
    framingQuestion: string;
    sensitivityTier: SensitivityTier;
    nodeCount: number;
    edgeCount: number;
    quarantineCount: number;
    storageBackend: 'neon-postgres' | 'memory-seed';
  }> {
    this.ensureInitialized();
    return Array.from(this.sabhas.values()).map((rec) => ({
      slug: rec.slug,
      title: rec.bundle.sabha.title,
      domainCategory: rec.bundle.sabha.domain_category,
      subdomain: rec.bundle.sabha.subdomain,
      framingQuestion: rec.bundle.sabha.framing_question,
      sensitivityTier: rec.bundle.sabha.sensitivity_tier,
      nodeCount: rec.graph.listNodes().length,
      edgeCount: rec.graph.listEdges().length,
      quarantineCount: rec.quarantineQueue.filter((q) => q.status === 'PendingReview').length,
      storageBackend: rec.storageBackend,
    }));
  }

  public getSabha(slug: string): {
    record: SabhaRecord;
    brief: DeliberativeBrief;
    nodes: SabhaNode[];
    edges: ReturnType<EpistemicGraph['listEdges']>;
    revisionsByNode: Record<string, ReturnType<EpistemicGraph['getRevisions']>>;
  } | null {
    this.ensureInitialized();
    const rec = this.sabhas.get(slug);
    if (!rec) {
      return null;
    }

    const nodes = rec.graph.listNodes();
    const revisionsByNode: Record<string, ReturnType<EpistemicGraph['getRevisions']>> = {};
    for (const node of nodes) {
      revisionsByNode[node.id] = rec.graph.getRevisions(node.id);
    }

    return {
      record: rec,
      brief: compileDeliberativeBrief(rec.bundle, rec.graph),
      nodes,
      edges: rec.graph.listEdges(),
      revisionsByNode,
    };
  }

  public ingestBundle(slug: string, rawInput: string | unknown): BundleValidationResult {
    this.ensureInitialized();
    const rec = this.sabhas.get(slug);
    const existingNodes = rec ? rec.graph.listNodes() : [];

    const result = validateSamvaadaBundle(rawInput, { existingNodes });
    if (!result.valid || !result.bundle || !result.graph) {
      return result;
    }

    if (!rec) {
      const newRec: SabhaRecord = {
        slug: result.bundle.sabha.slug,
        bundle: result.bundle,
        graph: result.graph,
        quarantineQueue: [],
        storageBackend: getNeonDb() ? 'neon-postgres' : 'memory-seed',
      };
      this.sabhas.set(newRec.slug, newRec);
      return result;
    }

    if (result.routeToQuarantine) {
      rec.quarantineQueue.push({
        id: `stage-${rec.quarantineQueue.length + 1}`,
        sabhaSlug: slug,
        submittedBy: result.bundle.sabha.human_steward,
        isAnonymous: true,
        status: 'PendingReview',
        bundle: result.bundle,
        warnings: result.warnings,
        createdAt: new Date().toISOString(),
      });
      return result;
    }

    const actor: Actor = {
      id: `steward:${result.bundle.sabha.human_steward}`,
      tier: 'Verified',
      role: 'Contributor',
      displayName: result.bundle.sabha.human_steward,
    };

    for (const node of result.graph.listNodes()) {
      if (!rec.graph.getNode(node.id)) {
        rec.graph.addNode(node, actor, 'Imported via Samvaada Bundle');
      }
    }
    for (const edge of result.graph.listEdges()) {
      rec.graph.addEdge(edge, actor);
    }

    return result;
  }

  public contestClaim(slug: string, input: ContestClaimInput): {
    status: 'integrated' | 'quarantined';
    purvapakshaNodeId?: string;
    counterNodeId?: string;
  } {
    this.ensureInitialized();
    const rec = this.sabhas.get(slug);
    if (!rec) {
      throw new EpistemicDomainError('MISSING_NODE', `Sabha "${slug}" not found.`);
    }

    const actor: Actor = {
      id: input.actorId,
      tier: input.actorTier,
      role: 'Contributor',
    };

    const boundary = evaluateSubmissionBoundary(rec.bundle.sabha.sensitivity_tier, actor);

    if (!input.steelmanConfirmed || !input.purvapakshaSummary.trim()) {
      throw new EpistemicDomainError(
        'STEELMAN_NOT_VERIFIED',
        'Purvapaksha First gate: you must state and confirm the strongest opposing view before contesting.',
      );
    }

    if (boundary.routeToQuarantine) {
      const stagedBundle: SamvaadaBundle = {
        bundle_version: '0.1',
        sabha: {
          ...rec.bundle.sabha,
          human_steward: input.actorId,
          actor_tier: 'ScopedAnonymous',
        },
        sources: [],
        nodes: [
          {
            id: `anon-contest-${Date.now()}`,
            type: 'Reasoning',
            status: 'Open',
            divergence_axis: input.divergenceAxis,
            statement: input.counterStatement,
            steelman_verified: false,
            citations: input.citationKeys ?? [],
            falsification_triggers: [],
          },
        ],
        edges: [
          {
            from: `anon-contest-${Date.now()}`,
            to: input.targetNodeId,
            type: AXIS_TO_EDGE[input.divergenceAxis],
            rationale: input.purvapakshaSummary,
          },
        ],
        syntheses: [],
      };
      rec.quarantineQueue.push({
        id: `stage-${rec.quarantineQueue.length + 1}`,
        sabhaSlug: slug,
        submittedBy: 'Scoped Anonymous',
        isAnonymous: true,
        status: 'PendingReview',
        bundle: stagedBundle,
        warnings: [
          {
            code: 'QUARANTINE_REQUIRED',
            message: boundary.reason,
          },
        ],
        createdAt: new Date().toISOString(),
      });
      return { status: 'quarantined' };
    }

    const now = new Date().toISOString();
    const stamp = Date.now();
    const purvaId = `purva-${stamp}`;
    const counterId = `contest-${stamp}`;

    rec.graph.addNode(
      {
        id: purvaId,
        canonicalKey: purvaId,
        nodeType: 'Purvapaksha',
        livingState: 'Open',
        divergenceAxis: input.divergenceAxis,
        nyayaLabel: 'Purvapaksha',
        plainLabel: 'Best Opposing View (Steelman)',
        statement: input.purvapakshaSummary.trim(),
        steelmanVerified: false,
        hasPramana: (input.citationKeys?.length ?? 0) > 0,
        isPracticeSandbox: false,
        aiAssisted: false,
        createdByActorId: actor.id,
        createdAt: now,
      },
      actor,
      'Created via Purvapaksha-first contest flow',
    );

    rec.graph.addNode(
      {
        id: counterId,
        canonicalKey: counterId,
        nodeType: input.divergenceAxis === 'Evidence' ? 'Evidence' : input.divergenceAxis === 'Value' ? 'AssumptionValue' : 'Reasoning',
        livingState: 'Open',
        divergenceAxis: input.divergenceAxis,
        nyayaLabel: input.divergenceAxis === 'Evidence' ? 'Pramana' : input.divergenceAxis === 'Value' ? 'Axiom' : 'Tarka',
        plainLabel: `${input.divergenceAxis} Rebuttal`,
        statement: input.counterStatement.trim(),
        steelmanVerified: false,
        hasPramana: (input.citationKeys?.length ?? 0) > 0,
        isPracticeSandbox: false,
        aiAssisted: false,
        createdByActorId: actor.id,
        createdAt: now,
      },
      actor,
      'Counter-claim submitted after Purvapaksha gate',
    );

    rec.graph.addEdge(
      {
        id: `edge-${stamp}`,
        sourceNodeId: counterId,
        targetNodeId: input.targetNodeId,
        edgeType: AXIS_TO_EDGE[input.divergenceAxis],
        divergenceAxis: input.divergenceAxis,
        rationale: `Steelman acknowledged (${purvaId})`,
        createdByActorId: actor.id,
        createdAt: now,
      },
      actor,
    );

    return {
      status: 'integrated',
      purvapakshaNodeId: purvaId,
      counterNodeId: counterId,
    };
  }
}

export const sabhaService = new SabhaStore();
