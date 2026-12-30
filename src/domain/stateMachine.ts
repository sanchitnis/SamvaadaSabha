import {
  Actor,
  EpistemicDomainError,
  LivingState,
  SabhaNode,
  SensitivityTier,
  SteelmanEndorsement,
} from './types';

export interface StateTransitionContext {
  actor: Actor;
  endorsementsForNode: readonly SteelmanEndorsement[];
  hasUnresolvedContestEdges: boolean;
  supersededByNodeId?: string;
  popularityVoteCount?: number;
}

export interface SubmissionBoundaryResult {
  allowed: boolean;
  routeToQuarantine: boolean;
  reason: string;
}

/**
 * Enforces ADR-003: Scoped anonymity is allowed ONLY in Sensitive Sabhas
 * and must always route to the Pending Epistemic Review quarantine queue.
 */
export function evaluateSubmissionBoundary(
  sensitivityTier: SensitivityTier,
  actor: Actor,
): SubmissionBoundaryResult {
  if (actor.tier === 'Verified') {
    return {
      allowed: true,
      routeToQuarantine: false,
      reason: 'Verified identity allowed for canonical workflow.',
    };
  }

  if (sensitivityTier === 'Standard') {
    throw new EpistemicDomainError(
      'ANONYMOUS_BOUNDARY_VIOLATION',
      'Scoped anonymous submissions are forbidden in Standard Sabhas.',
    );
  }

  return {
    allowed: true,
    routeToQuarantine: true,
    reason: 'Sensitive Sabha anonymous submission routed to Pending Review quarantine.',
  };
}

/**
 * Enforces ST-102 + non-negotiable invariants:
 * - No popularity-vote overrides over missing Pramana, unresolved contests, or unendorsed Purvapaksha.
 * - SteelmanVerified requires >= 1 Verified Proponent or CalibratedNeutral endorsement.
 * - SupersededForked preserves lineage via supersededByNodeId.
 */
export function assertValidStateTransition(
  node: SabhaNode,
  targetState: LivingState,
  ctx: StateTransitionContext,
): void {
  if (node.livingState === targetState) {
    return;
  }

  if (ctx.actor.tier === 'ScopedAnonymous') {
    throw new EpistemicDomainError(
      'ANONYMOUS_BOUNDARY_VIOLATION',
      'Scoped anonymous actors cannot transition canonical epistemic states.',
    );
  }

  const validVerifiedEndorsements = ctx.endorsementsForNode.filter(
    (e) =>
      e.endorserTier === 'Verified' &&
      (e.stance === 'Proponent' || e.stance === 'CalibratedNeutral'),
  );

  if (targetState === 'SteelmanVerified') {
    if (validVerifiedEndorsements.length === 0) {
      throw new EpistemicDomainError(
        'STEELMAN_NOT_VERIFIED',
        `Node "${node.id}" cannot become SteelmanVerified without at least one Verified proponent or calibrated neutral endorsement.`,
      );
    }
    return;
  }

  if (targetState === 'ProvisionalSiddhanta') {
    const voteHint =
      ctx.popularityVoteCount !== undefined ? ` (votes=${ctx.popularityVoteCount} cannot override epistemic gates)` : '';

    if (!node.hasPramana) {
      throw new EpistemicDomainError(
        'POPULARITY_OVERRIDE_FORBIDDEN',
        `Node "${node.id}" cannot reach ProvisionalSiddhanta without Pramana evidence${voteHint}.`,
      );
    }

    if (ctx.hasUnresolvedContestEdges) {
      throw new EpistemicDomainError(
        'POPULARITY_OVERRIDE_FORBIDDEN',
        `Node "${node.id}" has active unresolved contest edges and cannot become ProvisionalSiddhanta${voteHint}.`,
      );
    }

    if (!node.steelmanVerified && validVerifiedEndorsements.length === 0) {
      throw new EpistemicDomainError(
        'STEELMAN_NOT_VERIFIED',
        `Node "${node.id}" must be SteelmanVerified before advancing to ProvisionalSiddhanta${voteHint}.`,
      );
    }
    return;
  }

  if (targetState === 'SupersededForked') {
    if (!ctx.supersededByNodeId || ctx.supersededByNodeId === node.id) {
      throw new EpistemicDomainError(
        'INVALID_STATE_TRANSITION',
        `Node "${node.id}" transitioning to SupersededForked must reference a distinct successor node.`,
      );
    }
    return;
  }

  if (node.livingState === 'SupersededForked') {
    throw new EpistemicDomainError(
      'INVALID_STATE_TRANSITION',
      `Superseded node "${node.id}" is historical and cannot revert to "${targetState}".`,
    );
  }
}
