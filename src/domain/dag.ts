import {
  groupContestEdgesByDivergence,
  isContestEdgeType,
  ThreeAxisSummary,
  validateContestEdgeDivergence,
} from './divergence';
import { assertValidStateTransition } from './stateMachine';
import {
  Actor,
  EndorserStance,
  EpistemicDomainError,
  LivingState,
  NodeRevision,
  SabhaEdge,
  SabhaNode,
  SteelmanEndorsement,
} from './types';

/**
 * Pure deterministic Canonical Argument Graph (DAG) engine.
 * Enforces cycle rejection, sandbox isolation, living state transitions,
 * and immutable node revision history.
 */
export class EpistemicGraph {
  private readonly nodes = new Map<string, SabhaNode>();
  private readonly canonicalKeys = new Set<string>();
  private readonly edges = new Map<string, SabhaEdge>();
  private readonly outgoing = new Map<string, Set<string>>();
  private readonly incoming = new Map<string, Set<string>>();
  private readonly revisions = new Map<string, NodeRevision[]>();
  private readonly endorsements: SteelmanEndorsement[] = [];

  public addNode(node: SabhaNode, actor: Actor, reason = 'Initial creation'): SabhaNode {
    if (this.nodes.has(node.id)) {
      throw new EpistemicDomainError(
        'DUPLICATE_NODE_ID',
        `Node with id "${node.id}" already exists in graph.`,
      );
    }
    if (this.canonicalKeys.has(node.canonicalKey)) {
      throw new EpistemicDomainError(
        'DUPLICATE_NODE_ID',
        `Node with canonicalKey "${node.canonicalKey}" already exists in graph.`,
      );
    }

    const stored: SabhaNode = { ...node };
    this.nodes.set(stored.id, stored);
    this.canonicalKeys.add(stored.canonicalKey);
    this.outgoing.set(stored.id, new Set());
    this.incoming.set(stored.id, new Set());
    this.recordRevision(stored, reason, actor.id);
    return { ...stored };
  }

  public getNode(nodeId: string): SabhaNode | undefined {
    const node = this.nodes.get(nodeId);
    return node ? { ...node } : undefined;
  }

  public listNodes(): SabhaNode[] {
    return Array.from(this.nodes.values(), (n) => ({ ...n }));
  }

  public listEdges(): SabhaEdge[] {
    return Array.from(this.edges.values(), (e) => ({ ...e }));
  }

  public getRevisions(nodeId: string): NodeRevision[] {
    return (this.revisions.get(nodeId) ?? []).map((rev) => ({
      ...rev,
      snapshot: { ...rev.snapshot },
    }));
  }

  /**
   * Adds a directed edge after verifying endpoints, sandbox isolation,
   * 3-divergence rules, and strict DAG acyclicity.
   */
  public addEdge(edge: SabhaEdge, actor: Actor): SabhaEdge {
    const source = this.nodes.get(edge.sourceNodeId);
    const target = this.nodes.get(edge.targetNodeId);

    if (!source || !target) {
      throw new EpistemicDomainError(
        'MISSING_NODE',
        `Cannot add edge "${edge.id}": missing source "${edge.sourceNodeId}" or target "${edge.targetNodeId}".`,
      );
    }

    if (edge.sourceNodeId === edge.targetNodeId) {
      throw new EpistemicDomainError(
        'SELF_LOOP',
        `Self-loop edge "${edge.id}" on node "${edge.sourceNodeId}" is forbidden.`,
      );
    }

    if (source.isPracticeSandbox !== target.isPracticeSandbox) {
      throw new EpistemicDomainError(
        'SANDBOX_ISOLATION_VIOLATION',
        `Cannot link practice sandbox node "${source.id}" with canonical node "${target.id}".`,
      );
    }

    const resolvedAxis = validateContestEdgeDivergence(edge, source);

    // Cycle check: if target can already reach source, adding source -> target introduces a cycle.
    if (this.hasPath(edge.targetNodeId, edge.sourceNodeId)) {
      throw new EpistemicDomainError(
        'CYCLE_DETECTED',
        `Edge "${edge.sourceNodeId}" -> "${edge.targetNodeId}" would introduce a cycle in the DAG.`,
      );
    }

    const storedEdge: SabhaEdge = resolvedAxis
      ? { ...edge, divergenceAxis: resolvedAxis }
      : { ...edge };

    this.edges.set(storedEdge.id, storedEdge);
    this.outgoing.get(storedEdge.sourceNodeId)!.add(storedEdge.targetNodeId);
    this.incoming.get(storedEdge.targetNodeId)!.add(storedEdge.sourceNodeId);

    // SPEC.md §4 Rule 2: A new contest edge downgrades ProvisionalSiddhanta to Contested.
    if (isContestEdgeType(storedEdge.edgeType) && target.livingState === 'ProvisionalSiddhanta') {
      target.livingState = 'Contested';
      this.recordRevision(
        target,
        `Downgraded to Contested by edge "${storedEdge.id}" (${storedEdge.edgeType})`,
        actor.id,
      );
    }

    return { ...storedEdge };
  }

  public endorseSteelman(
    purvapakshaNodeId: string,
    targetClaimNodeId: string,
    actor: Actor,
    stance: EndorserStance,
    endorsedAt: string,
  ): SteelmanEndorsement {
    const purvapakshaNode = this.nodes.get(purvapakshaNodeId);
    const targetClaimNode = this.nodes.get(targetClaimNodeId);

    if (!purvapakshaNode || !targetClaimNode) {
      throw new EpistemicDomainError(
        'MISSING_NODE',
        'Both Purvapaksha and target Claim nodes must exist to record an endorsement.',
      );
    }

    if (actor.tier === 'ScopedAnonymous') {
      throw new EpistemicDomainError(
        'ANONYMOUS_BOUNDARY_VIOLATION',
        'Scoped anonymous actors cannot issue Steelman endorsements.',
      );
    }

    const endorsement: SteelmanEndorsement = {
      id: `endorse-${this.endorsements.length + 1}`,
      purvapakshaNodeId,
      targetClaimNodeId,
      endorserActorId: actor.id,
      endorserTier: actor.tier,
      stance,
      endorsedAt,
    };

    this.endorsements.push(endorsement);
    purvapakshaNode.steelmanVerified = true;
    if (purvapakshaNode.livingState === 'Open') {
      purvapakshaNode.livingState = 'SteelmanVerified';
      this.recordRevision(
        purvapakshaNode,
        `Steelman verified by ${stance} (${actor.id})`,
        actor.id,
      );
    }

    return { ...endorsement };
  }

  public transitionNodeState(
    nodeId: string,
    targetState: LivingState,
    actor: Actor,
    options?: {
      supersededByNodeId?: string;
      popularityVoteCount?: number;
      reason?: string;
    },
  ): SabhaNode {
    const node = this.nodes.get(nodeId);
    if (!node) {
      throw new EpistemicDomainError('MISSING_NODE', `Node "${nodeId}" not found.`);
    }

    if (options?.supersededByNodeId && !this.nodes.has(options.supersededByNodeId)) {
      throw new EpistemicDomainError(
        'MISSING_NODE',
        `Successor node "${options.supersededByNodeId}" not found.`,
      );
    }

    const nodeEndorsements = this.endorsements.filter(
      (e) => e.purvapakshaNodeId === nodeId || e.targetClaimNodeId === nodeId,
    );

    const hasUnresolvedContestEdges = Array.from(this.edges.values()).some(
      (e) => e.targetNodeId === nodeId && isContestEdgeType(e.edgeType),
    );

    const transitionCtx = {
      actor,
      endorsementsForNode: nodeEndorsements,
      hasUnresolvedContestEdges,
      ...(options?.supersededByNodeId !== undefined
        ? { supersededByNodeId: options.supersededByNodeId }
        : {}),
      ...(options?.popularityVoteCount !== undefined
        ? { popularityVoteCount: options.popularityVoteCount }
        : {}),
    };

    assertValidStateTransition(node, targetState, transitionCtx);

    node.livingState = targetState;
    if (targetState === 'SupersededForked' && options?.supersededByNodeId) {
      node.supersededByNodeId = options.supersededByNodeId;
    }

    this.recordRevision(
      node,
      options?.reason ?? `Transitioned to ${targetState}`,
      actor.id,
    );
    return { ...node };
  }

  /**
   * Merges a duplicate node into an existing canonical node via an acyclic DUPLICATE_OF edge
   * while preserving the duplicate node's revision history.
   */
  public mergeDuplicate(
    duplicateNodeId: string,
    canonicalNodeId: string,
    actor: Actor,
    rationale: string,
    createdAt: string,
  ): SabhaEdge {
    const dupNode = this.nodes.get(duplicateNodeId);
    if (!dupNode) {
      throw new EpistemicDomainError('MISSING_NODE', `Duplicate node "${duplicateNodeId}" not found.`);
    }

    const edge = this.addEdge(
      {
        id: `dup-${duplicateNodeId}-to-${canonicalNodeId}`,
        sourceNodeId: duplicateNodeId,
        targetNodeId: canonicalNodeId,
        edgeType: 'DUPLICATE_OF',
        rationale,
        createdByActorId: actor.id,
        createdAt,
      },
      actor,
    );

    dupNode.mergedIntoNodeId = canonicalNodeId;
    dupNode.livingState = 'SupersededForked';
    dupNode.supersededByNodeId = canonicalNodeId;
    this.recordRevision(dupNode, `Merged as duplicate of "${canonicalNodeId}": ${rationale}`, actor.id);

    return edge;
  }

  public getThreeAxisSummary(): ThreeAxisSummary {
    return groupContestEdgesByDivergence(Array.from(this.edges.values()));
  }

  public getTopologicalOrder(): string[] {
    const inDegree = new Map<string, number>();
    for (const id of this.nodes.keys()) {
      inDegree.set(id, this.incoming.get(id)?.size ?? 0);
    }

    const queue: string[] = [];
    for (const [id, deg] of inDegree.entries()) {
      if (deg === 0) {
        queue.push(id);
      }
    }

    const order: string[] = [];
    while (queue.length > 0) {
      const current = queue.shift()!;
      order.push(current);
      for (const next of this.outgoing.get(current) ?? []) {
        const nextDeg = (inDegree.get(next) ?? 0) - 1;
        inDegree.set(next, nextDeg);
        if (nextDeg === 0) {
          queue.push(next);
        }
      }
    }

    return order;
  }

  private hasPath(startId: string, goalId: string): boolean {
    if (startId === goalId) {
      return true;
    }

    const visited = new Set<string>();
    const stack: string[] = [startId];

    while (stack.length > 0) {
      const current = stack.pop()!;
      if (current === goalId) {
        return true;
      }
      if (visited.has(current)) {
        continue;
      }
      visited.add(current);

      for (const next of this.outgoing.get(current) ?? []) {
        if (!visited.has(next)) {
          stack.push(next);
        }
      }
    }

    return false;
  }

  private recordRevision(node: SabhaNode, reason: string, actorId: string): void {
    const history = this.revisions.get(node.id) ?? [];
    history.push({
      revisionNum: history.length + 1,
      nodeId: node.id,
      snapshot: { ...node },
      reason,
      actorId,
      createdAt: node.createdAt,
    });
    this.revisions.set(node.id, history);
  }
}
