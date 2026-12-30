import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { eq } from 'drizzle-orm';
import { getNeonDb } from '../src/db/client';
import { ensureTrgmExtension } from '../src/db/queries';
import { actors, edges, nodes, pramanaSources, sabhas } from '../src/db/schema';
import { validateSamvaadaBundle } from '../src/ingestion/index';

async function main() {
  const db = getNeonDb();
  if (!db) {
    console.error('DATABASE_URL is not set. Copy .env.example to .env and configure Neon Postgres first.');
    process.exit(1);
  }

  await ensureTrgmExtension(db);

  const seedPath = resolve(process.cwd(), 'data/seeds/purushartha-alignment-r1.samvaada.md');
  const validated = validateSamvaadaBundle(readFileSync(seedPath, 'utf8'));
  if (!validated.valid || !validated.bundle || !validated.graph) {
    console.error('Seed validation failed:', validated.errors);
    process.exit(1);
  }

  const bundle = validated.bundle;
  const existingSabha = await db
    .select()
    .from(sabhas)
    .where(eq(sabhas.slug, bundle.sabha.slug))
    .limit(1);

  if (existingSabha.length > 0) {
    console.log(`Sabha "${bundle.sabha.slug}" already seeded in Neon Postgres.`);
    return;
  }

  const [steward] = await db
    .insert(actors)
    .values({
      identityTier: 'Verified',
      displayName: bundle.sabha.human_steward,
    })
    .returning();

  const [sabha] = await db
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

  const nodeKeyToUuid = new Map<string, string>();
  for (const bNode of bundle.nodes) {
    const [inserted] = await db
      .insert(nodes)
      .values({
        sabhaId: sabha!.id,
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
    nodeKeyToUuid.set(bNode.id, inserted!.id);
  }

  for (const bEdge of bundle.edges) {
    const srcId = nodeKeyToUuid.get(bEdge.from);
    const tgtId = nodeKeyToUuid.get(bEdge.to);
    if (srcId && tgtId) {
      await db.insert(edges).values({
        sabhaId: sabha!.id,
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
      sabhaId: sabha!.id,
      citationKey: src.key,
      titleCitation: src.citation,
      uriOrDoi: src.uri_or_doi ?? null,
      verificationStatus: src.status,
      locator: src.locator ?? null,
    });
  }

  console.log(`Seeded "${bundle.sabha.slug}" (${bundle.nodes.length} nodes, ${bundle.edges.length} edges) into Neon.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
