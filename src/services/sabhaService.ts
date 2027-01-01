import { and, eq, inArray } from 'drizzle-orm';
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
  BundleNode,
  BundleValidationResult,
  SamvaadaBundle,
  validateSamvaadaBundle,
} from '../ingestion/index';
import { getNeonDb, NeonDatabase } from '../db/client';
import { wouldEdgeCreateCycleInDb } from '../db/queries';
import {
  actors,
  edges,
  nodeRevisions,
  nodes,
  pramanaSources,
  sabhas,
  stagingSubmissions,
} from '../db/schema';
import { compileDeliberativeBrief, DeliberativeBrief } from './briefCompiler';
import { syncSeedContent } from './seedSync';
import { getAllStarterBundles } from './starterBundles';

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

async function persistBundleToNeon(db: NeonDatabase, bundle: SamvaadaBundle): Promise<void> {
  const existing = await db
    .select({ id: sabhas.id })
    .from(sabhas)
    .where(eq(sabhas.slug, bundle.sabha.slug))
    .limit(1);

  if (existing.length > 0) {
    return;
  }

  const [steward] = await db
    .insert(actors)
    .values({
      identityTier: 'Verified',
      displayName: bundle.sabha.human_steward,
    })
    .returning();

  const [sabhaRow] = await db
    .insert(sabhas)
    .values({
      slug: bundle.sabha.slug,
      title: bundle.sabha.title,
      domainCategory: bundle.sabha.domain_category,
      subdomain: bundle.sabha.subdomain,
      framingQuestion: bundle.sabha.framing_question,
      sensitivityTier: bundle.sabha.sensitivity_tier,
      primaryLang: bundle.sabha.primary_lang,
      stewardActorId: steward!.id,
    })
    .returning();

  const keyToUuid = new Map<string, string>();
  for (const bNode of bundle.nodes) {
    const [inserted] = await db
      .insert(nodes)
      .values({
        sabhaId: sabhaRow!.id,
        canonicalKey: bNode.id,
        nodeType: bNode.type,
        livingState: bNode.status,
        divergenceAxis: bNode.divergence_axis ?? null,
        visayaRef: bNode.visaya ?? null,
        samsaya: bNode.samsaya ?? null,
        statement: bNode.statement,
        nyayaLabel: bNode.nyaya_label ?? null,
        plainLabel: bNode.plain_label ?? null,
        steelmanVerified: bNode.steelman_verified,
        hasPramana: bNode.citations.length > 0,
        createdByActorId: steward!.id,
        aiAssisted: bundle.sabha.ai_assisted,
      })
      .returning();

    keyToUuid.set(bNode.id, inserted!.id);

    await db.insert(nodeRevisions).values({
      nodeId: inserted!.id,
      revisionNum: 1,
      contentHash: `seed-${bNode.id}`,
      snapshot: bNode,
      changeReason: 'Initial seed import',
      actorId: steward!.id,
    });
  }

  for (const bEdge of bundle.edges) {
    const srcId = keyToUuid.get(bEdge.from);
    const tgtId = keyToUuid.get(bEdge.to);
    if (srcId && tgtId) {
      await db.insert(edges).values({
        sabhaId: sabhaRow!.id,
        sourceNodeId: srcId,
        targetNodeId: tgtId,
        edgeType: bEdge.type,
        divergenceAxis: bEdge.divergence_axis ?? null,
        rationale: bEdge.rationale ?? null,
        createdByActorId: steward!.id,
      });
    }
  }

  for (const src of bundle.sources) {
    await db.insert(pramanaSources).values({
      sabhaId: sabhaRow!.id,
      citationKey: src.key,
      titleCitation: src.citation,
      uriOrDoi: src.uri_or_doi ?? null,
      verificationStatus: src.status,
      locator: src.locator ?? null,
    });
  }
}

class SabhaStore {
  private readonly memorySabhas = new Map<string, SabhaRecord>();
  private memoryInitialized = false;
  private neonStarterSynced = false;

  private async ensureNeonStarterSabhasSynced(db: NeonDatabase): Promise<void> {
    if (this.neonStarterSynced) {
      return;
    }
    for (const bundle of getAllStarterBundles()) {
      await persistBundleToNeon(db, bundle);
      await syncSeedContent(db, bundle, true);
    }
    this.neonStarterSynced = true;
  }

  private ensureMemoryInitialized(): void {
    if (this.memoryInitialized) {
      return;
    }
    this.memoryInitialized = true;

    for (const bundle of getAllStarterBundles()) {
      const validated = validateSamvaadaBundle(bundle);
      if (validated.valid && validated.graph) {
        this.memorySabhas.set(bundle.sabha.slug, {
          slug: bundle.sabha.slug,
          bundle,
          graph: validated.graph,
          quarantineQueue: [],
          storageBackend: 'memory-seed',
        });
      }
    }
  }

  public async seedAllStarterBundlesToNeon(): Promise<number> {
    const db = getNeonDb();
    if (!db) return 0;

    let seeded = 0;
    for (const bundle of getAllStarterBundles()) {
      await persistBundleToNeon(db, bundle);
      seeded++;
    }
    return seeded;
  }

  public async listSabhas(): Promise<
    Array<{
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
    }>
  > {
    const db = getNeonDb();
    if (db) {
      try {
        await this.ensureNeonStarterSabhasSynced(db);
        const refreshedSabhas = await db.select().from(sabhas);
        const allNodes = await db.select({ id: nodes.id, sabhaId: nodes.sabhaId }).from(nodes);
        const allEdges = await db.select({ id: edges.id, sabhaId: edges.sabhaId }).from(edges);
        const allStaging = await db
          .select({ sabhaId: stagingSubmissions.sabhaId, status: stagingSubmissions.reviewStatus })
          .from(stagingSubmissions);

        return refreshedSabhas.map((s) => ({
          slug: s.slug,
          title: s.title,
          domainCategory: s.domainCategory,
          subdomain: s.subdomain,
          framingQuestion: s.framingQuestion,
          sensitivityTier: s.sensitivityTier,
          nodeCount: allNodes.filter((n) => n.sabhaId === s.id).length,
          edgeCount: allEdges.filter((e) => e.sabhaId === s.id).length,
          quarantineCount: allStaging.filter(
            (q) => q.sabhaId === s.id && q.status === 'PendingReview',
          ).length,
          storageBackend: 'neon-postgres',
        }));
      } catch {
        // Fallback cleanly to local seed store if Postgres endpoint is unreachable locally
      }
    }

    this.ensureMemoryInitialized();
    return Array.from(this.memorySabhas.values()).map((rec) => ({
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

  public async getSabha(slug: string): Promise<{
    record: SabhaRecord;
    brief: DeliberativeBrief;
    nodes: SabhaNode[];
    edges: ReturnType<EpistemicGraph['listEdges']>;
    revisionsByNode: Record<string, ReturnType<EpistemicGraph['getRevisions']>>;
  } | null> {
    const db = getNeonDb();
    if (db) {
      try {
        await this.ensureNeonStarterSabhasSynced(db);
        const [sabhaRow] = await db.select().from(sabhas).where(eq(sabhas.slug, slug)).limit(1);
        if (sabhaRow) {
          const [dbNodes, dbEdges, dbSources, dbStaging, dbSteward] = await Promise.all([
            db.select().from(nodes).where(eq(nodes.sabhaId, sabhaRow.id)),
            db.select().from(edges).where(eq(edges.sabhaId, sabhaRow.id)),
            db.select().from(pramanaSources).where(eq(pramanaSources.sabhaId, sabhaRow.id)),
            db.select().from(stagingSubmissions).where(eq(stagingSubmissions.sabhaId, sabhaRow.id)),
            db.select().from(actors).where(eq(actors.id, sabhaRow.stewardActorId)).limit(1),
          ]);

          const uuidToKey = new Map(dbNodes.map((n) => [n.id, n.canonicalKey]));
          // Citations and falsification triggers are kept only in the revision snapshots.
          const dbRevisions = dbNodes.length
            ? await db
                .select()
                .from(nodeRevisions)
                .where(inArray(nodeRevisions.nodeId, dbNodes.map((n) => n.id)))
            : [];
          dbRevisions.sort((a, b) => a.revisionNum - b.revisionNum);
          const snapshots = new Map(
            dbRevisions.map((r) => [r.nodeId, r.snapshot as Partial<BundleNode>]),
          );
          const graph = new EpistemicGraph();
          const stewardActor: Actor = {
            id: sabhaRow.stewardActorId,
            tier: 'Verified',
            role: 'Curator',
            displayName: dbSteward[0]?.displayName ?? 'Steward',
          };

          for (const n of dbNodes) {
            graph.addNode(
              {
                id: n.canonicalKey,
                canonicalKey: n.canonicalKey,
                nodeType: n.nodeType,
                livingState: n.livingState,
                statement: n.statement,
                ...(n.divergenceAxis ? { divergenceAxis: n.divergenceAxis } : {}),
                ...(n.visayaRef ? { visayaRef: n.visayaRef } : {}),
                ...(n.samsaya ? { samsaya: n.samsaya } : {}),
                ...(n.nyayaLabel ? { nyayaLabel: n.nyayaLabel } : {}),
                ...(n.plainLabel ? { plainLabel: n.plainLabel } : {}),
                steelmanVerified: n.steelmanVerified,
                hasPramana: n.hasPramana,
                isPracticeSandbox: n.isPracticeSandbox,
                aiAssisted: n.aiAssisted,
                createdByActorId: n.createdByActorId,
                createdAt: n.createdAt.toISOString(),
              },
              stewardActor,
              'Loaded from Neon Postgres',
            );
          }

          for (const e of dbEdges) {
            const srcKey = uuidToKey.get(e.sourceNodeId);
            const tgtKey = uuidToKey.get(e.targetNodeId);
            if (srcKey && tgtKey) {
              graph.addEdge(
                {
                  id: e.id,
                  sourceNodeId: srcKey,
                  targetNodeId: tgtKey,
                  edgeType: e.edgeType,
                  ...(e.divergenceAxis ? { divergenceAxis: e.divergenceAxis } : {}),
                  ...(e.rationale ? { rationale: e.rationale } : {}),
                  createdByActorId: e.createdByActorId,
                  createdAt: e.createdAt.toISOString(),
                },
                stewardActor,
              );
            }
          }

          const starterMatch = getAllStarterBundles().find((b) => b.sabha.slug === slug);
          const bundle: SamvaadaBundle = {
            bundle_version: '0.1',
            sabha: {
              slug: sabhaRow.slug,
              title: sabhaRow.title,
              domain_category: sabhaRow.domainCategory,
              subdomain: sabhaRow.subdomain,
              framing_question: sabhaRow.framingQuestion,
              sensitivity_tier: sabhaRow.sensitivityTier,
              primary_lang: sabhaRow.primaryLang,
              human_steward: dbSteward[0]?.displayName ?? 'Sanjay Chitnis',
              ai_assisted: false,
              actor_tier: 'Verified',
            },
            sources: dbSources.map((src) => ({
              key: src.citationKey,
              citation: src.titleCitation,
              ...(src.uriOrDoi ? { uri_or_doi: src.uriOrDoi } : {}),
              status: src.verificationStatus,
              ...(src.locator ? { locator: src.locator } : {}),
            })),
            nodes: dbNodes.map((n) => ({
              id: n.canonicalKey,
              type: n.nodeType,
              status: n.livingState,
              ...(n.divergenceAxis ? { divergence_axis: n.divergenceAxis } : {}),
              ...(n.nyayaLabel ? { nyaya_label: n.nyayaLabel } : {}),
              ...(n.plainLabel ? { plain_label: n.plainLabel } : {}),
              ...(n.visayaRef ? { visaya: n.visayaRef } : {}),
              ...(n.samsaya ? { samsaya: n.samsaya } : {}),
              statement: n.statement,
              steelman_verified: n.steelmanVerified,
              citations: snapshots.get(n.id)?.citations ?? [],
              falsification_triggers: snapshots.get(n.id)?.falsification_triggers ?? [],
            })),
            edges: dbEdges.map((e) => ({
              id: e.id,
              from: uuidToKey.get(e.sourceNodeId) ?? e.sourceNodeId,
              to: uuidToKey.get(e.targetNodeId) ?? e.targetNodeId,
              type: e.edgeType,
              ...(e.divergenceAxis ? { divergence_axis: e.divergenceAxis } : {}),
              ...(e.rationale ? { rationale: e.rationale } : {}),
            })),
            syntheses: starterMatch?.syntheses ?? [],
          };

          const graphNodes = graph.listNodes();
          const revisionsByNode: Record<string, ReturnType<EpistemicGraph['getRevisions']>> = {};
          for (const node of graphNodes) {
            revisionsByNode[node.id] = graph.getRevisions(node.id);
          }

          const record: SabhaRecord = {
            slug,
            bundle,
            graph,
            quarantineQueue: dbStaging.map((q) => ({
              id: q.id,
              sabhaSlug: slug,
              submittedBy: q.isAnonymous ? 'Scoped Anonymous' : 'Contributor',
              isAnonymous: q.isAnonymous,
              status: q.reviewStatus,
              bundle: q.rawPayload as SamvaadaBundle,
              warnings: [],
              createdAt: q.createdAt.toISOString(),
            })),
            storageBackend: 'neon-postgres',
          };

          return {
            record,
            brief: compileDeliberativeBrief(bundle, graph),
            nodes: graphNodes,
            edges: graph.listEdges(),
            revisionsByNode,
          };
        }
      } catch {
        // Fallback cleanly to local seed store
      }
    }

    this.ensureMemoryInitialized();
    const rec = this.memorySabhas.get(slug);
    if (!rec) {
      return null;
    }

    const graphNodes = rec.graph.listNodes();
    const revisionsByNode: Record<string, ReturnType<EpistemicGraph['getRevisions']>> = {};
    for (const node of graphNodes) {
      revisionsByNode[node.id] = rec.graph.getRevisions(node.id);
    }

    return {
      record: rec,
      brief: compileDeliberativeBrief(rec.bundle, rec.graph),
      nodes: graphNodes,
      edges: rec.graph.listEdges(),
      revisionsByNode,
    };
  }

  public async ingestBundle(
    slug: string,
    rawInput: string | unknown,
  ): Promise<BundleValidationResult> {
    const existing = await this.getSabha(slug);
    const existingNodes = existing ? existing.nodes : [];

    const result = validateSamvaadaBundle(rawInput, { existingNodes });
    if (!result.valid || !result.bundle || !result.graph) {
      return result;
    }

    const db = getNeonDb();
    if (db) {
      try {
        await this.ensureNeonStarterSabhasSynced(db);
        const [sabhaRow] = await db.select().from(sabhas).where(eq(sabhas.slug, slug)).limit(1);
        if (!sabhaRow) {
          await persistBundleToNeon(db, result.bundle);
          return result;
        }

        const [submitter] = await db
          .insert(actors)
          .values({
            identityTier: result.bundle.sabha.actor_tier,
            displayName: result.bundle.sabha.human_steward,
          })
          .returning();

        if (result.routeToQuarantine) {
          await db.insert(stagingSubmissions).values({
            sabhaId: sabhaRow.id,
            bundleFormat: 'MarkdownYAML',
            rawPayload: result.bundle,
            submittedByActorId: submitter!.id,
            isAnonymous: true,
            validationReport: { warnings: result.warnings, duplicateHints: result.duplicateHints },
            reviewStatus: 'PendingReview',
          });
          return result;
        }

        const dbNodes = await db.select().from(nodes).where(eq(nodes.sabhaId, sabhaRow.id));
        const keyToUuid = new Map(dbNodes.map((n) => [n.canonicalKey, n.id]));

        for (const bNode of result.bundle.nodes) {
          if (!keyToUuid.has(bNode.id)) {
            const [inserted] = await db
              .insert(nodes)
              .values({
                sabhaId: sabhaRow.id,
                canonicalKey: bNode.id,
                nodeType: bNode.type,
                livingState: bNode.status,
                divergenceAxis: bNode.divergence_axis ?? null,
                visayaRef: bNode.visaya ?? null,
                samsaya: bNode.samsaya ?? null,
                statement: bNode.statement,
                nyayaLabel: bNode.nyaya_label ?? null,
                plainLabel: bNode.plain_label ?? null,
                steelmanVerified: bNode.steelman_verified,
                hasPramana: bNode.citations.length > 0,
                createdByActorId: submitter!.id,
                aiAssisted: result.bundle.sabha.ai_assisted,
              })
              .returning();
            keyToUuid.set(bNode.id, inserted!.id);
          }
        }

        for (const bEdge of result.bundle.edges) {
          const srcId = keyToUuid.get(bEdge.from);
          const tgtId = keyToUuid.get(bEdge.to);
          if (srcId && tgtId) {
            const createsCycle = await wouldEdgeCreateCycleInDb(db, sabhaRow.id, srcId, tgtId);
            if (createsCycle) {
              throw new EpistemicDomainError(
                'CYCLE_DETECTED',
                `Edge "${bEdge.from}" -> "${bEdge.to}" rejected by DB recursive CTE cycle check.`,
              );
            }
            await db.insert(edges).values({
              sabhaId: sabhaRow.id,
              sourceNodeId: srcId,
              targetNodeId: tgtId,
              edgeType: bEdge.type,
              divergenceAxis: bEdge.divergence_axis ?? null,
              rationale: bEdge.rationale ?? null,
              createdByActorId: submitter!.id,
            });
          }
        }

        return result;
      } catch (err) {
        if (err instanceof EpistemicDomainError) {
          return {
            ...result,
            valid: false,
            errors: [{ code: err.code, message: err.message }],
          };
        }
        // Fallback to memory store if DB unreachable locally
      }
    }

    this.ensureMemoryInitialized();
    const rec = this.memorySabhas.get(slug);
    if (!rec) {
      this.memorySabhas.set(result.bundle.sabha.slug, {
        slug: result.bundle.sabha.slug,
        bundle: result.bundle,
        graph: result.graph,
        quarantineQueue: [],
        storageBackend: 'memory-seed',
      });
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

  public async contestClaim(
    slug: string,
    input: ContestClaimInput,
  ): Promise<{
    status: 'integrated' | 'quarantined';
    purvapakshaNodeId?: string;
    counterNodeId?: string;
  }> {
    const existing = await this.getSabha(slug);
    if (!existing) {
      throw new EpistemicDomainError('MISSING_NODE', `Sabha "${slug}" not found.`);
    }

    const actor: Actor = {
      id: input.actorId,
      tier: input.actorTier,
      role: 'Contributor',
    };

    const boundary = evaluateSubmissionBoundary(
      existing.record.bundle.sabha.sensitivity_tier,
      actor,
    );

    if (!input.steelmanConfirmed || !input.purvapakshaSummary.trim()) {
      throw new EpistemicDomainError(
        'STEELMAN_NOT_VERIFIED',
        'Purvapaksha First gate: you must state and confirm the strongest opposing view before contesting.',
      );
    }

    const stamp = Date.now();
    const purvaKey = `purva-${stamp}`;
    const counterKey = `contest-${stamp}`;

    const db = getNeonDb();
    if (db) {
      try {
        await this.ensureNeonStarterSabhasSynced(db);
        const [sabhaRow] = await db.select().from(sabhas).where(eq(sabhas.slug, slug)).limit(1);
        if (sabhaRow) {
          const [actorRow] = await db
            .insert(actors)
            .values({
              identityTier: input.actorTier,
              displayName: input.actorTier === 'Verified' ? input.actorId : 'Scoped Anonymous',
            })
            .returning();

          if (boundary.routeToQuarantine) {
            await db.insert(stagingSubmissions).values({
              sabhaId: sabhaRow.id,
              bundleFormat: 'ContestAction',
              rawPayload: input,
              submittedByActorId: actorRow!.id,
              isAnonymous: true,
              validationReport: { warnings: [{ code: 'QUARANTINE_REQUIRED', message: boundary.reason }] },
              reviewStatus: 'PendingReview',
            });
            return { status: 'quarantined' };
          }

          const [targetNodeRow] = await db
            .select()
            .from(nodes)
            .where(and(eq(nodes.sabhaId, sabhaRow.id), eq(nodes.canonicalKey, input.targetNodeId)))
            .limit(1);
          if (!targetNodeRow) {
            throw new EpistemicDomainError(
              'MISSING_NODE',
              `Target node "${input.targetNodeId}" not found.`,
            );
          }

          await db.insert(nodes).values({
            sabhaId: sabhaRow.id,
            canonicalKey: purvaKey,
            nodeType: 'Purvapaksha',
            livingState: 'Open',
            divergenceAxis: input.divergenceAxis,
            nyayaLabel: 'Purvapaksha',
            plainLabel: 'Best Opposing View (Steelman)',
            statement: input.purvapakshaSummary.trim(),
            steelmanVerified: false,
            hasPramana: (input.citationKeys?.length ?? 0) > 0,
            createdByActorId: actorRow!.id,
            aiAssisted: false,
          });

          const [counterRow] = await db
            .insert(nodes)
            .values({
              sabhaId: sabhaRow.id,
              canonicalKey: counterKey,
              nodeType:
                input.divergenceAxis === 'Evidence'
                  ? 'Evidence'
                  : input.divergenceAxis === 'Value'
                    ? 'AssumptionValue'
                    : 'Reasoning',
              livingState: 'Open',
              divergenceAxis: input.divergenceAxis,
              nyayaLabel:
                input.divergenceAxis === 'Evidence'
                  ? 'Pramana'
                  : input.divergenceAxis === 'Value'
                    ? 'Axiom'
                    : 'Tarka',
              plainLabel: `${input.divergenceAxis} Rebuttal`,
              statement: input.counterStatement.trim(),
              steelmanVerified: false,
              hasPramana: (input.citationKeys?.length ?? 0) > 0,
              createdByActorId: actorRow!.id,
              aiAssisted: false,
            })
            .returning();

          await db.insert(edges).values({
            sabhaId: sabhaRow.id,
            sourceNodeId: counterRow!.id,
            targetNodeId: targetNodeRow.id,
            edgeType: AXIS_TO_EDGE[input.divergenceAxis],
            divergenceAxis: input.divergenceAxis,
            rationale: `Steelman acknowledged (${purvaKey})`,
            createdByActorId: actorRow!.id,
          });

          if (targetNodeRow.livingState === 'ProvisionalSiddhanta') {
            await db
              .update(nodes)
              .set({ livingState: 'Contested' })
              .where(eq(nodes.id, targetNodeRow.id));
          }

          return {
            status: 'integrated',
            purvapakshaNodeId: purvaKey,
            counterNodeId: counterKey,
          };
        }
      } catch (err) {
        if (err instanceof EpistemicDomainError) {
          throw err;
        }
        // Fallback to memory store if DB unreachable locally
      }
    }

    this.ensureMemoryInitialized();
    const rec = this.memorySabhas.get(slug);
    if (!rec) {
      throw new EpistemicDomainError('MISSING_NODE', `Sabha "${slug}" not found.`);
    }

    if (boundary.routeToQuarantine) {
      rec.quarantineQueue.push({
        id: `stage-${rec.quarantineQueue.length + 1}`,
        sabhaSlug: slug,
        submittedBy: 'Scoped Anonymous',
        isAnonymous: true,
        status: 'PendingReview',
        bundle: rec.bundle,
        warnings: [{ code: 'QUARANTINE_REQUIRED', message: boundary.reason }],
        createdAt: new Date().toISOString(),
      });
      return { status: 'quarantined' };
    }

    const now = new Date().toISOString();
    rec.graph.addNode(
      {
        id: purvaKey,
        canonicalKey: purvaKey,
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
        id: counterKey,
        canonicalKey: counterKey,
        nodeType:
          input.divergenceAxis === 'Evidence'
            ? 'Evidence'
            : input.divergenceAxis === 'Value'
              ? 'AssumptionValue'
              : 'Reasoning',
        livingState: 'Open',
        divergenceAxis: input.divergenceAxis,
        nyayaLabel:
          input.divergenceAxis === 'Evidence'
            ? 'Pramana'
            : input.divergenceAxis === 'Value'
              ? 'Axiom'
              : 'Tarka',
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
        sourceNodeId: counterKey,
        targetNodeId: input.targetNodeId,
        edgeType: AXIS_TO_EDGE[input.divergenceAxis],
        divergenceAxis: input.divergenceAxis,
        rationale: `Steelman acknowledged (${purvaKey})`,
        createdByActorId: actor.id,
        createdAt: now,
      },
      actor,
    );

    return {
      status: 'integrated',
      purvapakshaNodeId: purvaKey,
      counterNodeId: counterKey,
    };
  }
}

export const sabhaService = new SabhaStore();
