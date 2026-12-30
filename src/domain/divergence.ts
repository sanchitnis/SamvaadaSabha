import {
  DivergenceAxis,
  EdgeType,
  EpistemicDomainError,
  SabhaEdge,
  SabhaNode,
} from './types';

const CONTEST_EDGE_TO_AXIS: Partial<Record<EdgeType, DivergenceAxis>> = {
  CONTESTS_EVIDENCE: 'Evidence',
  CONTESTS_INFERENCE: 'Inference',
  CONTESTS_VALUE: 'Value',
};

export function isContestEdgeType(edgeType: EdgeType): boolean {
  return edgeType in CONTEST_EDGE_TO_AXIS;
}

export function requiredAxisForEdge(edgeType: EdgeType): DivergenceAxis | undefined {
  return CONTEST_EDGE_TO_AXIS[edgeType];
}

/**
 * Enforces ST-103: Every contest edge must declare one of the three divergence
 * types (Evidence, Inference, Value) and cannot mismatch an explicit axis.
 */
export function validateContestEdgeDivergence(
  edge: SabhaEdge,
  sourceNode: SabhaNode,
): DivergenceAxis | undefined {
  const expectedAxis = requiredAxisForEdge(edge.edgeType);
  if (!expectedAxis) {
    return edge.divergenceAxis ?? sourceNode.divergenceAxis;
  }

  if (edge.divergenceAxis && edge.divergenceAxis !== expectedAxis) {
    throw new EpistemicDomainError(
      'DIVERGENCE_MISMATCH',
      `Edge "${edge.id}" of type ${edge.edgeType} cannot carry divergenceAxis "${edge.divergenceAxis}"; expected "${expectedAxis}".`,
    );
  }

  if (sourceNode.divergenceAxis && sourceNode.divergenceAxis !== expectedAxis) {
    throw new EpistemicDomainError(
      'DIVERGENCE_MISMATCH',
      `Source node "${sourceNode.id}" has divergenceAxis "${sourceNode.divergenceAxis}" which conflicts with edge type ${edge.edgeType}.`,
    );
  }

  return expectedAxis;
}

export interface ThreeAxisSummary {
  Evidence: SabhaEdge[];
  Inference: SabhaEdge[];
  Value: SabhaEdge[];
}

export function groupContestEdgesByDivergence(edges: readonly SabhaEdge[]): ThreeAxisSummary {
  const summary: ThreeAxisSummary = {
    Evidence: [],
    Inference: [],
    Value: [],
  };

  for (const edge of edges) {
    const axis = requiredAxisForEdge(edge.edgeType);
    if (axis) {
      summary[axis].push(edge);
    }
  }

  return summary;
}
