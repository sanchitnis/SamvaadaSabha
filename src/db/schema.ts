import {
  boolean,
  integer,
  jsonb,
  numeric,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from 'drizzle-orm/pg-core';

export const sensitivityTierEnum = pgEnum('sensitivity_tier', ['Standard', 'Sensitive']);
export const identityTierEnum = pgEnum('identity_tier', ['Verified', 'ScopedAnonymous']);
export const actorRoleEnum = pgEnum('actor_role', [
  'Learner',
  'Contributor',
  'Curator',
  'Synthesizer',
  'Reviewer',
]);
export const nodeTypeEnum = pgEnum('node_type', [
  'Claim',
  'Evidence',
  'Reasoning',
  'Purvapaksha',
  'AssumptionValue',
  'Synthesis',
  'Forecast',
]);
export const livingStateEnum = pgEnum('living_state', [
  'Open',
  'SteelmanVerified',
  'Contested',
  'ProvisionalSiddhanta',
  'SupersededForked',
]);
export const divergenceAxisEnum = pgEnum('divergence_axis', ['Evidence', 'Inference', 'Value']);
export const synthesisOutcomeEnum = pgEnum('synthesis_outcome', [
  'SIDDHANTA',
  'SIDDHANTA_WITH_DISSENT',
  'ANIRNITA',
  'WITHDRAWN',
]);
export const edgeTypeEnum = pgEnum('edge_type', [
  'SUPPORTS',
  'CONTESTS_EVIDENCE',
  'CONTESTS_INFERENCE',
  'CONTESTS_VALUE',
  'REFINES',
  'SUPERSEDES',
  'DUPLICATE_OF',
]);
export const verificationStatusEnum = pgEnum('verification_status', [
  'VERIFIED',
  'EXISTS',
  'MISMATCH',
  'UNVERIFIED',
]);
export const pramanaTypeEnum = pgEnum('pramana_type', [
  'Pratyaksha',
  'Anumana',
  'Upamana',
  'Shabda',
]);
export const translationProvenanceEnum = pgEnum('translation_provenance', [
  'Original',
  'ReviewedTranslation',
  'DraftTranslation',
]);
export const roundStatusEnum = pgEnum('round_status', [
  'Open',
  'CrossExam',
  'Dispositions',
  'SabhaReview',
  'Closed',
]);
export const dispositionStatusEnum = pgEnum('disposition_status', [
  'ACCEPTED',
  'ACCEPTED_MODIFIED',
  'REJECTED',
  'DEFERRED',
  'TO_SABHA',
  'EVAL',
  'PARKING_LOT',
]);
export const stagingStatusEnum = pgEnum('staging_status', [
  'PendingReview',
  'Approved',
  'Rejected',
]);

export const actors = pgTable('actors', {
  id: uuid('id').defaultRandom().primaryKey(),
  identityTier: identityTierEnum('identity_tier').notNull().default('Verified'),
  displayName: text('display_name').notNull(),
  oidcSubjectHash: text('oidc_subject_hash'),
  globalSteelmanRep: integer('global_steelman_rep').notNull().default(0),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

export const sabhas = pgTable('sabhas', {
  id: uuid('id').defaultRandom().primaryKey(),
  slug: text('slug').notNull().unique(),
  title: text('title').notNull(),
  domainCategory: text('domain_category').notNull(),
  subdomain: text('subdomain').notNull(),
  framingQuestion: text('framing_question').notNull(),
  sensitivityTier: sensitivityTierEnum('sensitivity_tier').notNull().default('Standard'),
  primaryLang: text('primary_lang').notNull().default('en'),
  isPracticeEnabled: boolean('is_practice_enabled').notNull().default(true),
  stewardActorId: uuid('steward_actor_id')
    .notNull()
    .references(() => actors.id),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

export const sabhaMemberships = pgTable('sabha_memberships', {
  id: uuid('id').defaultRandom().primaryKey(),
  sabhaId: uuid('sabha_id')
    .notNull()
    .references(() => sabhas.id),
  actorId: uuid('actor_id')
    .notNull()
    .references(() => actors.id),
  role: actorRoleEnum('role').notNull().default('Contributor'),
  scopedTokenEpochHash: text('scoped_token_epoch_hash'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

export const nodes = pgTable(
  'nodes',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    sabhaId: uuid('sabha_id')
      .notNull()
      .references(() => sabhas.id),
    canonicalKey: text('canonical_key').notNull(),
    nodeType: nodeTypeEnum('node_type').notNull(),
    livingState: livingStateEnum('living_state').notNull().default('Open'),
    divergenceAxis: divergenceAxisEnum('divergence_axis'),
    visayaRef: text('visaya_ref'),
    samsaya: text('samsaya'),
    statement: text('statement').notNull(),
    nyayaLabel: text('nyaya_label'),
    plainLabel: text('plain_label'),
    steelmanVerified: boolean('steelman_verified').notNull().default(false),
    synthesisOutcome: synthesisOutcomeEnum('synthesis_outcome'),
    hasPramana: boolean('has_pramana').notNull().default(false),
    isPracticeSandbox: boolean('is_practice_sandbox').notNull().default(false),
    supersededByNodeId: uuid('superseded_by_node_id'),
    mergedIntoNodeId: uuid('merged_into_node_id'),
    createdByActorId: uuid('created_by_actor_id')
      .notNull()
      .references(() => actors.id),
    aiAssisted: boolean('ai_assisted').notNull().default(false),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [uniqueIndex('sabha_canonical_key_idx').on(table.sabhaId, table.canonicalKey)],
);

export const nodeRevisions = pgTable('node_revisions', {
  id: uuid('id').defaultRandom().primaryKey(),
  nodeId: uuid('node_id')
    .notNull()
    .references(() => nodes.id),
  revisionNum: integer('revision_num').notNull(),
  contentHash: text('content_hash').notNull(),
  snapshot: jsonb('snapshot').notNull(),
  changeReason: text('change_reason').notNull(),
  actorId: uuid('actor_id')
    .notNull()
    .references(() => actors.id),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

export const nodeTranslations = pgTable('node_translations', {
  id: uuid('id').defaultRandom().primaryKey(),
  nodeId: uuid('node_id')
    .notNull()
    .references(() => nodes.id),
  lang: text('lang').notNull(),
  statement: text('statement').notNull(),
  provenance: translationProvenanceEnum('provenance').notNull().default('DraftTranslation'),
  translatorActorId: uuid('translator_actor_id').references(() => actors.id),
  verifiedByActorId: uuid('verified_by_actor_id').references(() => actors.id),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});

export const edges = pgTable('edges', {
  id: uuid('id').defaultRandom().primaryKey(),
  sabhaId: uuid('sabha_id')
    .notNull()
    .references(() => sabhas.id),
  sourceNodeId: uuid('source_node_id')
    .notNull()
    .references(() => nodes.id),
  targetNodeId: uuid('target_node_id')
    .notNull()
    .references(() => nodes.id),
  edgeType: edgeTypeEnum('edge_type').notNull(),
  divergenceAxis: divergenceAxisEnum('divergence_axis'),
  rationale: text('rationale'),
  createdByActorId: uuid('created_by_actor_id')
    .notNull()
    .references(() => actors.id),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

export const pramanaSources = pgTable('pramana_sources', {
  id: uuid('id').defaultRandom().primaryKey(),
  sabhaId: uuid('sabha_id')
    .notNull()
    .references(() => sabhas.id),
  citationKey: text('citation_key').notNull(),
  titleCitation: text('title_citation').notNull(),
  uriOrDoi: text('uri_or_doi'),
  sourceTier: text('source_tier').notNull().default('Record'),
  verificationStatus: verificationStatusEnum('verification_status')
    .notNull()
    .default('UNVERIFIED'),
  locator: text('locator'),
  checkedByActorId: uuid('checked_by_actor_id').references(() => actors.id),
  checkedAt: timestamp('checked_at', { withTimezone: true }),
});

export const nodeCitations = pgTable('node_citations', {
  id: uuid('id').defaultRandom().primaryKey(),
  nodeId: uuid('node_id')
    .notNull()
    .references(() => nodes.id),
  sourceId: uuid('source_id')
    .notNull()
    .references(() => pramanaSources.id),
  pramanaType: pramanaTypeEnum('pramana_type').notNull().default('Shabda'),
  excerpt: text('excerpt'),
  locator: text('locator'),
});

export const steelmanEndorsements = pgTable('steelman_endorsements', {
  id: uuid('id').defaultRandom().primaryKey(),
  purvapakshaNodeId: uuid('purvapaksha_node_id')
    .notNull()
    .references(() => nodes.id),
  targetClaimNodeId: uuid('target_claim_node_id')
    .notNull()
    .references(() => nodes.id),
  endorserActorId: uuid('endorser_actor_id')
    .notNull()
    .references(() => actors.id),
  endorserStance: text('endorser_stance').notNull(),
  endorsedAt: timestamp('endorsed_at', { withTimezone: true }).defaultNow().notNull(),
});

export const sabhaRounds = pgTable('sabha_rounds', {
  id: uuid('id').defaultRandom().primaryKey(),
  sabhaId: uuid('sabha_id')
    .notNull()
    .references(() => sabhas.id),
  roundNumber: integer('round_number').notNull(),
  status: roundStatusEnum('status').notNull().default('Open'),
  openedAt: timestamp('opened_at', { withTimezone: true }).defaultNow().notNull(),
  closedAt: timestamp('closed_at', { withTimezone: true }),
});

export const dispositions = pgTable('dispositions', {
  id: uuid('id').defaultRandom().primaryKey(),
  roundId: uuid('round_id')
    .notNull()
    .references(() => sabhaRounds.id),
  targetNodeId: uuid('target_node_id')
    .notNull()
    .references(() => nodes.id),
  status: dispositionStatusEnum('status').notNull(),
  divergenceAxis: divergenceAxisEnum('divergence_axis').notNull(),
  safetyRelevant: boolean('safety_relevant').notNull().default(false),
  uttarapakshaReply: text('uttarapaksha_reply').notNull(),
  prayojanaImpact: text('prayojana_impact'),
  decidedByActorId: uuid('decided_by_actor_id').references(() => actors.id),
  decidedAt: timestamp('decided_at', { withTimezone: true }).defaultNow().notNull(),
});

export const stagingSubmissions = pgTable('staging_submissions', {
  id: uuid('id').defaultRandom().primaryKey(),
  sabhaId: uuid('sabha_id')
    .notNull()
    .references(() => sabhas.id),
  bundleFormat: text('bundle_format').notNull(),
  rawPayload: jsonb('raw_payload').notNull(),
  submittedByActorId: uuid('submitted_by_actor_id')
    .notNull()
    .references(() => actors.id),
  isAnonymous: boolean('is_anonymous').notNull().default(false),
  validationReport: jsonb('validation_report').notNull(),
  reviewStatus: stagingStatusEnum('review_status').notNull().default('PendingReview'),
  reviewedByActorId: uuid('reviewed_by_actor_id').references(() => actors.id),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

export const forecasts = pgTable('forecasts', {
  nodeId: uuid('node_id')
    .primaryKey()
    .references(() => nodes.id),
  probability: numeric('probability', { precision: 4, scale: 3 }).notNull(),
  resolutionCriteria: text('resolution_criteria').notNull(),
  resolvesAt: timestamp('resolves_at', { withTimezone: true }).notNull(),
  resolvedOutcome: boolean('resolved_outcome'),
  brierScore: numeric('brier_score', { precision: 6, scale: 4 }),
});

export const auditLog = pgTable('audit_log', {
  id: uuid('id').defaultRandom().primaryKey(),
  sabhaId: uuid('sabha_id').references(() => sabhas.id),
  actorId: uuid('actor_id').references(() => actors.id),
  actorTier: identityTierEnum('actor_tier').notNull(),
  action: text('action').notNull(),
  targetType: text('target_type').notNull(),
  targetId: text('target_id').notNull(),
  justification: text('justification').notNull(),
  metadata: jsonb('metadata').notNull().default({}),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});
