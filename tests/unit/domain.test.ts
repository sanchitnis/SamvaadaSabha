import { describe, expect, it } from 'vitest';
import {
  Actor,
  EpistemicDomainError,
  EpistemicGraph,
  SabhaNode,
} from '../../src/domain/index.js';

const verifiedCurator: Actor = {
  id: 'actor-curator-1',
  tier: 'Verified',
  role: 'Curator',
};

const verifiedProponent: Actor = {
  id: 'actor-proponent-1',
  tier: 'Verified',
  role: 'Contributor',
};

function makeNode(overrides: Partial<SabhaNode> & { id: string }): SabhaNode {
  return {
    canonicalKey: overrides.id,
    nodeType: 'Claim',
    livingState: 'Open',
    statement: `Statement for ${overrides.id}`,
    steelmanVerified: false,
    hasPramana: true,
    isPracticeSandbox: false,
    aiAssisted: false,
    createdByActorId: verifiedCurator.id,
    createdAt: '2026-12-30T00:00:00Z',
    ...overrides,
  };
}

describe('EpistemicGraph — ST-101, ST-102, ST-103', () => {
  it('enforces strict DAG acyclicity across self-loops, 2-node cycles, and deep chains', () => {
    const graph = new EpistemicGraph();
    graph.addNode(makeNode({ id: 'n1' }), verifiedCurator);
    graph.addNode(makeNode({ id: 'n2' }), verifiedCurator);
    graph.addNode(makeNode({ id: 'n3' }), verifiedCurator);

    expect(() =>
      graph.addEdge(
        {
          id: 'self',
          sourceNodeId: 'n1',
          targetNodeId: 'n1',
          edgeType: 'SUPPORTS',
          createdByActorId: verifiedCurator.id,
          createdAt: '2026-12-30T00:00:00Z',
        },
        verifiedCurator,
      ),
    ).toThrowError(EpistemicDomainError);

    graph.addEdge(
      {
        id: 'e12',
        sourceNodeId: 'n1',
        targetNodeId: 'n2',
        edgeType: 'SUPPORTS',
        createdByActorId: verifiedCurator.id,
        createdAt: '2026-12-30T00:00:00Z',
      },
      verifiedCurator,
    );

    // Direct 2-node cycle n2 -> n1
    expect(() =>
      graph.addEdge(
        {
          id: 'e21',
          sourceNodeId: 'n2',
          targetNodeId: 'n1',
          edgeType: 'REFINES',
          createdByActorId: verifiedCurator.id,
          createdAt: '2026-12-30T00:00:00Z',
        },
        verifiedCurator,
      ),
    ).toThrowError(/cycle/i);

    graph.addEdge(
      {
        id: 'e23',
        sourceNodeId: 'n2',
        targetNodeId: 'n3',
        edgeType: 'REFINES',
        createdByActorId: verifiedCurator.id,
        createdAt: '2026-12-30T00:00:00Z',
      },
      verifiedCurator,
    );

    // Transitive cycle n3 -> n1
    expect(() =>
      graph.addEdge(
        {
          id: 'e31',
          sourceNodeId: 'n3',
          targetNodeId: 'n1',
          edgeType: 'CONTESTS_INFERENCE',
          createdByActorId: verifiedCurator.id,
          createdAt: '2026-12-30T00:00:00Z',
        },
        verifiedCurator,
      ),
    ).toThrowError(/cycle/i);

    expect(graph.getTopologicalOrder()).toEqual(['n1', 'n2', 'n3']);
  });

  it('requires Verified Steelman endorsement before SteelmanVerified or ProvisionalSiddhanta', () => {
    const graph = new EpistemicGraph();
    graph.addNode(makeNode({ id: 'claim-1', hasPramana: true }), verifiedCurator);
    graph.addNode(
      makeNode({ id: 'purva-1', nodeType: 'Purvapaksha', hasPramana: true }),
      verifiedCurator,
    );

    expect(() =>
      graph.transitionNodeState('claim-1', 'SteelmanVerified', verifiedCurator),
    ).toThrowError(/SteelmanVerified/i);

    expect(() =>
      graph.transitionNodeState('claim-1', 'ProvisionalSiddhanta', verifiedCurator, {
        popularityVoteCount: 5000,
      }),
    ).toThrowError(/SteelmanVerified/i);

    graph.endorseSteelman(
      'purva-1',
      'claim-1',
      verifiedProponent,
      'Proponent',
      '2026-12-30T01:00:00Z',
    );

    const updated = graph.transitionNodeState('claim-1', 'ProvisionalSiddhanta', verifiedCurator);
    expect(updated.livingState).toBe('ProvisionalSiddhanta');
  });

  it('automatically downgrades ProvisionalSiddhanta to Contested when a contest edge attaches', () => {
    const graph = new EpistemicGraph();
    graph.addNode(makeNode({ id: 'claim-1', hasPramana: true }), verifiedCurator);
    graph.addNode(
      makeNode({ id: 'purva-1', nodeType: 'Purvapaksha', hasPramana: true }),
      verifiedCurator,
    );
    graph.endorseSteelman('purva-1', 'claim-1', verifiedProponent, 'Proponent', '2026-12-30T01:00:00Z');
    graph.transitionNodeState('claim-1', 'ProvisionalSiddhanta', verifiedCurator);

    graph.addNode(
      makeNode({ id: 'rebuttal-1', nodeType: 'Evidence', divergenceAxis: 'Evidence' }),
      verifiedCurator,
    );
    graph.addEdge(
      {
        id: 'contest-1',
        sourceNodeId: 'rebuttal-1',
        targetNodeId: 'claim-1',
        edgeType: 'CONTESTS_EVIDENCE',
        createdByActorId: verifiedCurator.id,
        createdAt: '2026-12-30T02:00:00Z',
      },
      verifiedCurator,
    );

    expect(graph.getNode('claim-1')?.livingState).toBe('Contested');
    expect(graph.getRevisions('claim-1').length).toBe(3);
  });

  it('rejects mismatched 3-divergence tags on contest edges (ST-103)', () => {
    const graph = new EpistemicGraph();
    graph.addNode(makeNode({ id: 'claim-1' }), verifiedCurator);
    graph.addNode(
      makeNode({ id: 'val-node', nodeType: 'AssumptionValue', divergenceAxis: 'Value' }),
      verifiedCurator,
    );

    expect(() =>
      graph.addEdge(
        {
          id: 'bad-div',
          sourceNodeId: 'val-node',
          targetNodeId: 'claim-1',
          edgeType: 'CONTESTS_EVIDENCE',
          createdByActorId: verifiedCurator.id,
          createdAt: '2026-12-30T02:00:00Z',
        },
        verifiedCurator,
      ),
    ).toThrowError(/divergenceAxis/i);
  });

  it('preserves lineage when merging duplicates and blocks cross-sandbox links', () => {
    const graph = new EpistemicGraph();
    graph.addNode(makeNode({ id: 'canon-1' }), verifiedCurator);
    graph.addNode(makeNode({ id: 'dup-1' }), verifiedCurator);
    graph.addNode(makeNode({ id: 'sandbox-1', isPracticeSandbox: true }), verifiedCurator);

    graph.mergeDuplicate('dup-1', 'canon-1', verifiedCurator, 'Same argument', '2026-12-30T02:00:00Z');
    const merged = graph.getNode('dup-1');
    expect(merged?.livingState).toBe('SupersededForked');
    expect(merged?.mergedIntoNodeId).toBe('canon-1');

    expect(() =>
      graph.addEdge(
        {
          id: 'leak-1',
          sourceNodeId: 'sandbox-1',
          targetNodeId: 'canon-1',
          edgeType: 'SUPPORTS',
          createdByActorId: verifiedCurator.id,
          createdAt: '2026-12-30T02:00:00Z',
        },
        verifiedCurator,
      ),
    ).toThrowError(/sandbox/i);
  });
});
