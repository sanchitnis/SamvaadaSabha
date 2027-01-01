import { notFound } from 'next/navigation';
import { SabhaWorkbench } from '@/components/SabhaWorkbench';
import { sabhaService } from '@/services/sabhaService';

export const dynamic = 'force-dynamic';

export default async function SabhaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [sabhas, detail] = await Promise.all([
    sabhaService.listSabhas(),
    sabhaService.getSabha(slug),
  ]);

  if (!detail) {
    notFound();
  }

  return (
    <main>
      <SabhaWorkbench
        initialSabhas={sabhas}
        initialDetail={{
          slug: detail.record.slug,
          sabha: detail.record.bundle.sabha,
          sources: detail.record.bundle.sources,
          citationsByNode: Object.fromEntries(
            detail.record.bundle.nodes.map((n) => [n.id, n.citations]),
          ),
          nodes: detail.nodes,
          edges: detail.edges,
          brief: detail.brief,
          quarantineQueue: detail.record.quarantineQueue,
          storageBackend: detail.record.storageBackend,
        }}
      />
    </main>
  );
}
