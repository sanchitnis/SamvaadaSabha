import { z } from 'zod';

export const NodeTypeSchema = z.enum([
  'Claim',
  'Evidence',
  'Reasoning',
  'Purvapaksha',
  'AssumptionValue',
  'Synthesis',
  'Forecast',
]);

export const EdgeTypeSchema = z.enum([
  'SUPPORTS',
  'CONTESTS_EVIDENCE',
  'CONTESTS_INFERENCE',
  'CONTESTS_VALUE',
  'REFINES',
  'SUPERSEDES',
  'DUPLICATE_OF',
]);

export const LivingStateSchema = z.enum([
  'Open',
  'SteelmanVerified',
  'Contested',
  'ProvisionalSiddhanta',
  'SupersededForked',
]);

export const DivergenceAxisSchema = z.enum(['Evidence', 'Inference', 'Value']);

export const SynthesisOutcomeSchema = z.enum([
  'SIDDHANTA',
  'SIDDHANTA_WITH_DISSENT',
  'ANIRNITA',
  'WITHDRAWN',
]);

export const BundleSourceSchema = z.object({
  key: z.string().min(1),
  citation: z.string().min(1),
  uri_or_doi: z.string().optional(),
  status: z.enum(['VERIFIED', 'EXISTS', 'MISMATCH', 'UNVERIFIED']).default('UNVERIFIED'),
  locator: z.string().optional(),
});

export const BundleNodeSchema = z.object({
  id: z.string().min(1),
  type: NodeTypeSchema,
  status: LivingStateSchema.default('Open'),
  divergence_axis: DivergenceAxisSchema.optional(),
  nyaya_label: z.string().optional(),
  plain_label: z.string().optional(),
  visaya: z.string().optional(),
  samsaya: z.string().optional(),
  statement: z.string().min(1),
  steelman_verified: z.boolean().default(false),
  citations: z.array(z.string()).default([]),
  falsification_triggers: z.array(z.string()).default([]),
});

export const BundleEdgeSchema = z.object({
  id: z.string().min(1).optional(),
  from: z.string().min(1),
  to: z.string().min(1),
  type: EdgeTypeSchema,
  divergence_axis: DivergenceAxisSchema.optional(),
  rationale: z.string().optional(),
});

export const BundleSynthesisSchema = z.object({
  id: z.string().min(1),
  target_node_id: z.string().min(1).optional(),
  outcome: SynthesisOutcomeSchema,
  dissent_preserved: z.boolean().default(true),
  summary: z.string().optional(),
  prayojana: z.string().optional(),
});

export const BundleSabhaSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  domain_category: z.string().min(1),
  subdomain: z.string().min(1),
  framing_question: z.string().min(1),
  sensitivity_tier: z.enum(['Standard', 'Sensitive']).default('Standard'),
  primary_lang: z.string().default('en'),
  human_steward: z.string().min(1),
  ai_assisted: z.boolean().default(false),
  actor_tier: z.enum(['Verified', 'ScopedAnonymous']).default('Verified'),
});

export const SamvaadaBundleSchema = z.object({
  bundle_version: z.string().min(1),
  sabha: BundleSabhaSchema,
  sources: z.array(BundleSourceSchema).default([]),
  nodes: z.array(BundleNodeSchema).min(1),
  edges: z.array(BundleEdgeSchema).default([]),
  syntheses: z.array(BundleSynthesisSchema).default([]),
});

export type SamvaadaBundle = z.infer<typeof SamvaadaBundleSchema>;
export type BundleNode = z.infer<typeof BundleNodeSchema>;
export type BundleEdge = z.infer<typeof BundleEdgeSchema>;
export type BundleSource = z.infer<typeof BundleSourceSchema>;
