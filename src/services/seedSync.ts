import { and, eq } from 'drizzle-orm';
import type { PgDatabase, PgQueryResultHKT } from 'drizzle-orm/pg-core';
import { edges, nodeRevisions, nodes, pramanaSources, sabhas } from '../db/schema';
import type { SamvaadaBundle } from '../ingestion/index';

/** Sources that earlier sample bundles cited and that no longer support anything. */
const RETIRED_SOURCES: Record<string, string[]> = {
  'grid-baseload-storage-vs-nuclear': ['IEA2025'],
  'ai-audit-whistleblower-protections': ['Greenblatt2024'],
};

/**
 * Brings an already-seeded Sabha in line with its sample bundle. Seeding skips existing
 * Sabhas, so edits to the bundle files never reach the database without this.
 * Only rows named by the bundle are touched; contributors' claims and links are kept.
 * Returns the list of changes; writes them only when `apply` is true.
 */
export async function syncSeedContent<T extends PgQueryResultHKT, S extends Record<string, unknown>>(
  db: PgDatabase<T, S>,
  bundle: SamvaadaBundle,
  apply: boolean,
): Promise<string[]> {
  const { slug } = bundle.sabha;
  const [sabha] = await db.select().from(sabhas).where(eq(sabhas.slug, slug)).limit(1);
  if (!sabha) return [`${slug}: not in the database yet, it will be seeded on first visit`];
  const changes: string[] = [];

  const sources = await db.select().from(pramanaSources).where(eq(pramanaSources.sabhaId, sabha.id));
  for (const src of bundle.sources) {
    const row = sources.find((s) => s.citationKey === src.key);
    const values = {
      titleCitation: src.citation,
      uriOrDoi: src.uri_or_doi ?? null,
      verificationStatus: src.status,
      locator: src.locator ?? null,
    };
    const same =
      row && Object.entries(values).every(([k, v]) => row[k as keyof typeof values] === v);
    if (same) continue;
    changes.push(`${slug}: ${row ? 'update' : 'add'} source ${src.key}`);
    if (!apply) continue;
    if (row) await db.update(pramanaSources).set(values).where(eq(pramanaSources.id, row.id));
    else await db.insert(pramanaSources).values({ sabhaId: sabha.id, citationKey: src.key, ...values });
  }
  for (const row of sources) {
    if (!RETIRED_SOURCES[slug]?.includes(row.citationKey)) continue;
    changes.push(`${slug}: remove source ${row.citationKey}`);
    if (apply) await db.delete(pramanaSources).where(eq(pramanaSources.id, row.id));
  }

  const existing = await db.select().from(nodes).where(eq(nodes.sabhaId, sabha.id));
  const ids = new Map(existing.map((n) => [n.canonicalKey, n.id]));
  for (const node of bundle.nodes) {
    const values = {
      nodeType: node.type,
      livingState: node.status,
      divergenceAxis: node.divergence_axis ?? null,
      samsaya: node.samsaya ?? null,
      statement: node.statement,
      nyayaLabel: node.nyaya_label ?? null,
      plainLabel: node.plain_label ?? null,
      steelmanVerified: node.steelman_verified,
      hasPramana: node.citations.length > 0,
      aiAssisted: bundle.sabha.ai_assisted,
    };
    const row = existing.find((n) => n.canonicalKey === node.id);
    const revisions = row
      ? await db.select().from(nodeRevisions).where(eq(nodeRevisions.nodeId, row.id))
      : [];
    const latest = revisions.sort((a, b) => b.revisionNum - a.revisionNum)[0];
    const snapshot = latest?.snapshot as Partial<SamvaadaBundle['nodes'][number]> | undefined;
    const same =
      row &&
      Object.entries(values).every(([k, v]) => row[k as keyof typeof values] === v) &&
      JSON.stringify(snapshot?.citations ?? []) === JSON.stringify(node.citations) &&
      JSON.stringify(snapshot?.falsification_triggers ?? []) ===
        JSON.stringify(node.falsification_triggers);
    if (same) continue;
    changes.push(`${slug}: ${row ? 'update' : 'add'} claim ${node.id}`);
    if (!apply) continue;

    let nodeId = row?.id;
    if (nodeId) {
      await db.update(nodes).set(values).where(eq(nodes.id, nodeId));
    } else {
      const [inserted] = await db
        .insert(nodes)
        .values({
          sabhaId: sabha.id,
          canonicalKey: node.id,
          createdByActorId: sabha.stewardActorId,
          ...values,
        })
        .returning({ id: nodes.id });
      nodeId = inserted!.id;
      ids.set(node.id, nodeId);
    }
    await db.insert(nodeRevisions).values({
      nodeId,
      revisionNum: (latest?.revisionNum ?? 0) + 1,
      contentHash: `seed-sync-${node.id}`,
      snapshot: node,
      changeReason: 'Sample content revised',
      actorId: sabha.stewardActorId,
    });
  }

  for (const edge of bundle.edges) {
    const source = ids.get(edge.from);
    const target = ids.get(edge.to);
    const [row] =
      source && target
        ? await db
            .select({ id: edges.id })
            .from(edges)
            .where(
              and(
                eq(edges.sourceNodeId, source),
                eq(edges.targetNodeId, target),
                eq(edges.edgeType, edge.type),
              ),
            )
        : [];
    if (row) continue;
    changes.push(`${slug}: add link ${edge.from} -> ${edge.to}`);
    if (apply && source && target) {
      await db.insert(edges).values({
        sabhaId: sabha.id,
        sourceNodeId: source,
        targetNodeId: target,
        edgeType: edge.type,
        divergenceAxis: edge.divergence_axis ?? null,
        rationale: edge.rationale ?? null,
        createdByActorId: sabha.stewardActorId,
      });
    }
  }

  return changes;
}
