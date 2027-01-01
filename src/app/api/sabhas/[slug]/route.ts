import { NextResponse } from 'next/server';
import { sabhaService } from '@/services/sabhaService';

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> },
) {
  const { slug } = await context.params;
  const data = await sabhaService.getSabha(slug);
  if (!data) {
    return NextResponse.json({ error: `Sabha "${slug}" not found.` }, { status: 404 });
  }

  return NextResponse.json({
    slug: data.record.slug,
    sabha: data.record.bundle.sabha,
    sources: data.record.bundle.sources,
    citationsByNode: Object.fromEntries(
      data.record.bundle.nodes.map((n) => [n.id, n.citations]),
    ),
    syntheses: data.record.bundle.syntheses,
    nodes: data.nodes,
    edges: data.edges,
    revisionsByNode: data.revisionsByNode,
    quarantineQueue: data.record.quarantineQueue,
    brief: data.brief,
    storageBackend: data.record.storageBackend,
  });
}
