import { parse as parseYaml } from 'yaml';
import {
  Actor,
  EpistemicDomainError,
  EpistemicGraph,
  evaluateSubmissionBoundary,
  SabhaNode,
} from '../domain/index';
import { SamvaadaBundle, SamvaadaBundleSchema } from './bundleSchema';

export interface DuplicateHint {
  incomingNodeId: string;
  existingNodeId: string;
  existingCanonicalKey: string;
  similarity: number;
}

export interface BundleValidationWarning {
  code:
    | 'MISSING_PRAMANA'
    | 'UNVERIFIED_SOURCE'
    | 'DUPLICATE_HINT'
    | 'QUARANTINE_REQUIRED'
    | 'STEELMAN_UNENDORSED';
  nodeId?: string;
  message: string;
}

export interface BundleValidationError {
  code: string;
  message: string;
}

export interface BundleValidationResult {
  valid: boolean;
  routeToQuarantine: boolean;
  bundle?: SamvaadaBundle;
  graph?: EpistemicGraph;
  errors: BundleValidationError[];
  warnings: BundleValidationWarning[];
  duplicateHints: DuplicateHint[];
  bodyMarkdown?: string;
}

const UNSAFE_PATTERNS: readonly RegExp[] = [
  /<script\b/i,
  /javascript:/i,
  /on\w+\s*=/i,
  /ignore\s+(all\s+)?previous\s+instructions/i,
  /system\s*prompt\s*override/i,
];

export function detectUnsafePayload(text: string): string | null {
  for (const pattern of UNSAFE_PATTERNS) {
    if (pattern.test(text)) {
      return `Blocked potentially unsafe or prompt-injection pattern: ${pattern.source}`;
    }
  }
  return null;
}

/**
 * Deterministic trigram Dice similarity ($0 LLM cost, mirrors pg_trgm hints).
 */
export function computeTrigramSimilarity(a: string, b: string): number {
  const normA = a.toLowerCase().replace(/\s+/g, ' ').trim();
  const normB = b.toLowerCase().replace(/\s+/g, ' ').trim();

  if (normA === normB) {
    return 1;
  }
  if (normA.length < 3 || normB.length < 3) {
    return 0;
  }

  const trigramsA = new Set<string>();
  for (let i = 0; i <= normA.length - 3; i++) {
    trigramsA.add(normA.slice(i, i + 3));
  }

  const trigramsB = new Set<string>();
  for (let i = 0; i <= normB.length - 3; i++) {
    trigramsB.add(normB.slice(i, i + 3));
  }

  let overlap = 0;
  for (const tri of trigramsA) {
    if (trigramsB.has(tri)) {
      overlap++;
    }
  }

  return (2 * overlap) / (trigramsA.size + trigramsB.size);
}

/**
 * Extracts YAML frontmatter + markdown body from a Samvaada Bundle Markdown file,
 * or parses raw JSON/JSON-LD objects.
 */
export function parseBundleInput(rawInput: string | unknown): {
  parsedObject: unknown;
  bodyMarkdown?: string;
} {
  if (typeof rawInput !== 'string') {
    return { parsedObject: rawInput };
  }

  const trimmed = rawInput.trim();
  if (trimmed.startsWith('{')) {
    return { parsedObject: JSON.parse(trimmed) as unknown };
  }

  const match = trimmed.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    throw new Error(
      'Expected either a JSON/JSON-LD object or a Markdown file with YAML frontmatter (--- ... ---).',
    );
  }

  const yamlText = match[1] ?? '';
  const bodyMarkdown = match[2]?.trim() ?? '';
  const parsedObject = parseYaml(yamlText) as unknown;
  return bodyMarkdown ? { parsedObject, bodyMarkdown } : { parsedObject };
}

export interface ValidateBundleOptions {
  existingNodes?: readonly SabhaNode[];
  duplicateThreshold?: number;
}

export function validateSamvaadaBundle(
  rawInput: string | unknown,
  options: ValidateBundleOptions = {},
): BundleValidationResult {
  const errors: BundleValidationError[] = [];
  const warnings: BundleValidationWarning[] = [];
  const duplicateHints: DuplicateHint[] = [];

  if (typeof rawInput === 'string') {
    const unsafeMsg = detectUnsafePayload(rawInput);
    if (unsafeMsg) {
      return {
        valid: false,
        routeToQuarantine: false,
        errors: [{ code: 'UNSAFE_PAYLOAD', message: unsafeMsg }],
        warnings: [],
        duplicateHints: [],
      };
    }
  }

  let parsedRaw: { parsedObject: unknown; bodyMarkdown?: string };
  try {
    parsedRaw = parseBundleInput(rawInput);
  } catch (err) {
    return {
      valid: false,
      routeToQuarantine: false,
      errors: [
        {
          code: 'PARSE_ERROR',
          message: err instanceof Error ? err.message : 'Failed to parse Samvaada Bundle.',
        },
      ],
      warnings: [],
      duplicateHints: [],
    };
  }

  const schemaResult = SamvaadaBundleSchema.safeParse(parsedRaw.parsedObject);
  if (!schemaResult.success) {
    for (const issue of schemaResult.error.issues) {
      errors.push({
        code: 'SCHEMA_VALIDATION_ERROR',
        message: `${issue.path.join('.') || 'root'}: ${issue.message}`,
      });
    }
    return {
      valid: false,
      routeToQuarantine: false,
      errors,
      warnings,
      duplicateHints,
    };
  }

  const bundle = schemaResult.data;

  // Check every string field for unsafe XSS / prompt injection payloads even if JSON input was passed
  for (const node of bundle.nodes) {
    const unsafeNodeMsg = detectUnsafePayload(`${node.statement} ${node.samsaya ?? ''}`);
    if (unsafeNodeMsg) {
      errors.push({ code: 'UNSAFE_PAYLOAD', message: `Node "${node.id}": ${unsafeNodeMsg}` });
    }
  }
  if (errors.length > 0) {
    return {
      valid: false,
      routeToQuarantine: false,
      bundle,
      errors,
      warnings,
      duplicateHints,
    };
  }

  const actor: Actor = {
    id: `steward:${bundle.sabha.human_steward}`,
    tier: bundle.sabha.actor_tier,
    role: 'Contributor',
    displayName: bundle.sabha.human_steward,
  };

  let routeToQuarantine = false;
  try {
    const boundary = evaluateSubmissionBoundary(bundle.sabha.sensitivity_tier, actor);
    routeToQuarantine = boundary.routeToQuarantine;
    if (routeToQuarantine) {
      warnings.push({
        code: 'QUARANTINE_REQUIRED',
        message: boundary.reason,
      });
    }
  } catch (err) {
    if (err instanceof EpistemicDomainError) {
      errors.push({ code: err.code, message: err.message });
    }
  }

  const sourceMap = new Map(bundle.sources.map((s) => [s.key, s]));
  const graph = new EpistemicGraph();
  const now = new Date().toISOString();
  const threshold = options.duplicateThreshold ?? 0.45;

  for (const bNode of bundle.nodes) {
    if (
      (bNode.type === 'Claim' ||
        bNode.type === 'Evidence' ||
        bNode.type === 'Reasoning' ||
        bNode.type === 'Purvapaksha') &&
      bNode.citations.length === 0
    ) {
      warnings.push({
        code: 'MISSING_PRAMANA',
        nodeId: bNode.id,
        message: `Node "${bNode.id}" (${bNode.type}) has no Pramana citation keys.`,
      });
    }

    for (const key of bNode.citations) {
      const source = sourceMap.get(key);
      if (!source || source.status === 'UNVERIFIED' || source.status === 'MISMATCH') {
        warnings.push({
          code: 'UNVERIFIED_SOURCE',
          nodeId: bNode.id,
          message: `Node "${bNode.id}" references citation "${key}" with status "${source?.status ?? 'MISSING_FROM_BUNDLE_SOURCES'}".`,
        });
      }
    }

    if (bNode.type === 'Purvapaksha' && !bNode.steelman_verified) {
      warnings.push({
        code: 'STEELMAN_UNENDORSED',
        nodeId: bNode.id,
        message: `Counter-view "${bNode.id}" is not yet Steelman-Verified by a proponent.`,
      });
    }

    // Check against existing canonical nodes for trigram similarity hints
    for (const existing of options.existingNodes ?? []) {
      const similarity = computeTrigramSimilarity(bNode.statement, existing.statement);
      if (similarity >= threshold) {
        duplicateHints.push({
          incomingNodeId: bNode.id,
          existingNodeId: existing.id,
          existingCanonicalKey: existing.canonicalKey,
          similarity: Number(similarity.toFixed(3)),
        });
        warnings.push({
          code: 'DUPLICATE_HINT',
          nodeId: bNode.id,
          message: `Node "${bNode.id}" resembles existing canonical node "${existing.canonicalKey}" (similarity=${similarity.toFixed(2)}).`,
        });
      }
    }

    const domainNode: SabhaNode = {
      id: bNode.id,
      canonicalKey: bNode.id,
      nodeType: bNode.type,
      livingState: bNode.status,
      statement: bNode.statement,
      ...(bNode.divergence_axis !== undefined ? { divergenceAxis: bNode.divergence_axis } : {}),
      ...(bNode.visaya !== undefined ? { visayaRef: bNode.visaya } : {}),
      ...(bNode.samsaya !== undefined ? { samsaya: bNode.samsaya } : {}),
      ...(bNode.nyaya_label !== undefined ? { nyayaLabel: bNode.nyaya_label } : {}),
      ...(bNode.plain_label !== undefined ? { plainLabel: bNode.plain_label } : {}),
      steelmanVerified: bNode.steelman_verified,
      hasPramana: bNode.citations.length > 0,
      isPracticeSandbox: false,
      aiAssisted: bundle.sabha.ai_assisted,
      createdByActorId: actor.id,
      createdAt: now,
    };

    try {
      graph.addNode(domainNode, actor, 'Imported from Samvaada Bundle');
    } catch (err) {
      if (err instanceof EpistemicDomainError) {
        errors.push({ code: err.code, message: err.message });
      }
    }
  }

  for (let i = 0; i < bundle.edges.length; i++) {
    const bEdge = bundle.edges[i]!;
    const edgeId = bEdge.id ?? `edge-${i + 1}-${bEdge.from}-to-${bEdge.to}`;
    try {
      graph.addEdge(
        {
          id: edgeId,
          sourceNodeId: bEdge.from,
          targetNodeId: bEdge.to,
          edgeType: bEdge.type,
          ...(bEdge.divergence_axis !== undefined ? { divergenceAxis: bEdge.divergence_axis } : {}),
          ...(bEdge.rationale !== undefined ? { rationale: bEdge.rationale } : {}),
          createdByActorId: actor.id,
          createdAt: now,
        },
        actor,
      );
    } catch (err) {
      if (err instanceof EpistemicDomainError) {
        errors.push({ code: err.code, message: err.message });
      }
    }
  }

  return {
    valid: errors.length === 0,
    routeToQuarantine,
    bundle,
    graph,
    errors,
    warnings,
    duplicateHints,
    ...(parsedRaw.bodyMarkdown !== undefined ? { bodyMarkdown: parsedRaw.bodyMarkdown } : {}),
  };
}
