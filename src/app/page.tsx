import { SabhaWorkbench } from '@/components/SabhaWorkbench';
import { sabhaService } from '@/services/sabhaService';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const sabhas = await sabhaService.listSabhas();
  const firstSlug = sabhas[0]?.slug ?? 'purushartha-alignment-r1';
  const initial = (await sabhaService.getSabha(firstSlug))!;

  return (
    <main>
      <SabhaWorkbench
        initialSabhas={sabhas}
        initialDetail={{
          slug: initial.record.slug,
          sabha: initial.record.bundle.sabha,
          sources: initial.record.bundle.sources,
          nodes: initial.nodes,
          edges: initial.edges,
          brief: initial.brief,
          quarantineQueue: initial.record.quarantineQueue,
          storageBackend: initial.record.storageBackend,
        }}
      />
    </main>
  );
}
