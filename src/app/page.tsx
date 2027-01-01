import { HomeLanding } from '@/components/home/HomeLanding';
import { buildFlagshipShowcases } from '@/services/frontpageCatalog';
import { sabhaService } from '@/services/sabhaService';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const sabhas = await sabhaService.listSabhas();
  const [alignDetail, indiaDetail] = await Promise.all([
    sabhaService.getSabha('ai-alignment-paradigms'),
    sabhaService.getSabha('india-sovereign-ai-vs-solutions'),
  ]);

  const detailsMap: Record<
    string,
    {
      nodes: NonNullable<typeof alignDetail>['nodes'];
      edges: NonNullable<typeof alignDetail>['edges'];
      sourceCount: number;
    }
  > = {};

  if (alignDetail) {
    detailsMap['ai-alignment-paradigms'] = {
      nodes: alignDetail.nodes,
      edges: alignDetail.edges,
      sourceCount: alignDetail.record.bundle.sources.length,
    };
  }
  if (indiaDetail) {
    detailsMap['india-sovereign-ai-vs-solutions'] = {
      nodes: indiaDetail.nodes,
      edges: indiaDetail.edges,
      sourceCount: indiaDetail.record.bundle.sources.length,
    };
  }

  const flagships = buildFlagshipShowcases(sabhas, detailsMap);

  return <HomeLanding liveSabhas={sabhas} flagships={flagships} />;
}
