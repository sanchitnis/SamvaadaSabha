'use client';

import React, { useState } from 'react';
import type { TerminologyMode } from '@/components/terminology';
import type { SabhaSummaryItem } from '@/components/SabhaWorkbench';
import { CATALOG_TOPICS, type FlagshipShowcaseItem } from '@/services/frontpageCatalog';
import { BrandHeader } from './BrandHeader';
import { HeroComparisonVisual } from './HeroComparisonVisual';
import { DeliberationLoopVisual } from './DeliberationLoopVisual';
import { FlagshipShowcase } from './FlagshipShowcase';
import { CategoryTopicMatrix } from './CategoryTopicMatrix';
import { WorksToday } from './WorksToday';
import { SiteFooter } from './SiteFooter';

interface HomeLandingProps {
  liveSabhas: SabhaSummaryItem[];
  flagships: FlagshipShowcaseItem[];
}

export function HomeLanding({ liveSabhas, flagships }: HomeLandingProps) {
  const [termMode, setTermMode] = useState<TerminologyMode>('dual');
  const primarySlug = liveSabhas[0]?.slug ?? 'purushartha-alignment-r1';

  return (
    <div className="min-h-screen bg-[#faf8f5] text-stone-900">
      <BrandHeader
        termMode={termMode}
        onChangeTermMode={setTermMode}
        primarySabhaSlug={primarySlug}
      />
      <main>
        <HeroComparisonVisual
          termMode={termMode}
          primarySabhaSlug={primarySlug}
          liveSabhaCount={liveSabhas.length}
          totalTopicsCount={CATALOG_TOPICS.length}
        />
        <WorksToday primarySabhaSlug={primarySlug} />
        <DeliberationLoopVisual termMode={termMode} />
        <FlagshipShowcase termMode={termMode} flagships={flagships} />
        <CategoryTopicMatrix liveSabhas={liveSabhas} />
        <SiteFooter primarySabhaSlug={primarySlug} />
      </main>
    </div>
  );
}
