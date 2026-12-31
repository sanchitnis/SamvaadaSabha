import { HomeLanding } from '@/components/home/HomeLanding';
import { buildFlagshipShowcases } from '@/services/frontpageCatalog';
import { sabhaService } from '@/services/sabhaService';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const sabhas = await sabhaService.listSabhas();
  const [r1, grid] = await Promise.all([
    sabhaService.getSabha('purushartha-alignment-r1'),
    sabhaService.getSabha('grid-baseload-storage-vs-nuclear'),
  ]);

  const detailsMap: Record<
    string,
    {
      nodes: NonNullable<typeof r1>['nodes'];
      edges: NonNullable<typeof r1>['edges'];
      sourceCount: number;
    }
  > = {};

  if (r1) {
    detailsMap['purushartha-alignment-r1'] = {
      nodes: r1.nodes,
      edges: r1.edges,
      sourceCount: r1.record.bundle.sources.length,
    };
  }
  if (grid) {
    detailsMap['grid-baseload-storage-vs-nuclear'] = {
      nodes: grid.nodes,
      edges: grid.edges,
      sourceCount: grid.record.bundle.sources.length,
    };
  }

  const flagships = buildFlagshipShowcases(sabhas, detailsMap);

  return <HomeLanding liveSabhas={sabhas} flagships={flagships} />;
}
