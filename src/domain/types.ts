export type NodeType =
  | 'Claim'
  | 'Evidence'
  | 'Reasoning'
  | 'Purvapaksha'
  | 'AssumptionValue'
  | 'Synthesis'
  | 'Forecast';

export type EdgeType =
  | 'SUPPORTS'
  | 'CONTESTS_EVIDENCE'
  | 'CONTESTS_INFERENCE'
  | 'CONTESTS_VALUE'
  | 'REFINES'
  | 'SUPERSEDES'
  | 'DUPLICATE_OF';

export type LivingState =
  | 'Open'
  | 'SteelmanVerified'
  | 'Contested'
  | 'ProvisionalSiddhanta'
  | 'SupersededForked';

export type DivergenceAxis = 'Evidence' | 'Inference' | 'Value';

export type SynthesisOutcome =
  | 'SIDDHANTA'
  | 'SIDDHANTA_WITH_DISSENT'
  | 'ANIRNITA'
  | 'WITHDRAWN';

export type SensitivityTier = 'Standard' | 'Sensitive';

export type ActorTier = 'Verified' | 'ScopedAnonymous';

export type ActorRole =
  | 'Learner'
  | 'Contributor'
  | 'Curator'
  | 'Synthesizer'
  | 'Reviewer';

export type EndorserStance = 'Proponent' | 'CalibratedNeutral';

export type EpistemicErrorCode =
  | 'CYCLE_DETECTED'
  | 'SELF_LOOP'
  | 'MISSING_NODE'
  | 'DUPLICATE_NODE_ID'
  | 'DIVERGENCE_MISMATCH'
  | 'STEELMAN_NOT_VERIFIED'
  | 'POPULARITY_OVERRIDE_FORBIDDEN'
  | 'ANONYMOUS_BOUNDARY_VIOLATION'
  | 'SANDBOX_ISOLATION_VIOLATION'
  | 'INVALID_STATE_TRANSITION'
  | 'MISSING_PRAMANA';

export class EpistemicDomainError extends Error {
  public readonly code: EpistemicErrorCode;

  constructor(code: EpistemicErrorCode, message: string) {
    super(message);
    this.name = 'EpistemicDomainError';
    this.code = code;
  }
}

export interface Actor {
  id: string;
  tier: ActorTier;
  role: ActorRole;
  displayName?: string;
}

export interface SabhaNode {
  id: string;
  canonicalKey: string;
  nodeType: NodeType;
  livingState: LivingState;
  statement: string;
  divergenceAxis?: DivergenceAxis;
  visayaRef?: string;
  samsaya?: string;
  nyayaLabel?: string;
  plainLabel?: string;
  steelmanVerified: boolean;
  synthesisOutcome?: SynthesisOutcome;
  hasPramana: boolean;
  supersededByNodeId?: string;
  mergedIntoNodeId?: string;
  isPracticeSandbox: boolean;
  aiAssisted: boolean;
  createdByActorId: string;
  createdAt: string;
}

export interface SabhaEdge {
  id: string;
  sourceNodeId: string;
  targetNodeId: string;
  edgeType: EdgeType;
  divergenceAxis?: DivergenceAxis;
  rationale?: string;
  createdByActorId: string;
  createdAt: string;
}

export interface SteelmanEndorsement {
  id: string;
  purvapakshaNodeId: string;
  targetClaimNodeId: string;
  endorserActorId: string;
  endorserTier: ActorTier;
  stance: EndorserStance;
  endorsedAt: string;
}

export interface NodeRevision {
  revisionNum: number;
  nodeId: string;
  snapshot: SabhaNode;
  reason: string;
  actorId: string;
  createdAt: string;
}
