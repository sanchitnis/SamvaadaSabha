'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Compass,
  Cpu,
  Crosshair,
  Landmark,
  Scale,
  X,
} from 'lucide-react';
import type { SabhaSummaryItem } from '@/components/SabhaWorkbench';
import {
  CATALOG_TOPICS,
  DOMAIN_CATEGORIES,
  type CatalogTopic,
  type DomainCategoryId,
  type TopicStatusKind,
} from '@/services/frontpageCatalog';
import { StatusPill, TOPIC_STATUS_META } from './StatusIconBadge';

interface CategoryTopicMatrixProps {
  liveSabhas: SabhaSummaryItem[];
}

type FilterMode = 'all' | 'live' | 'placeholder' | 'sensitive' | 'forecast';

const CATEGORY_ICON: Record<DomainCategoryId, React.ComponentType<{ className?: string }>> = {
  'science-tech': Cpu,
  governance: Landmark,
  forecasting: Compass,
  'ethics-culture': Scale,
};

export function CategoryTopicMatrix({ liveSabhas }: CategoryTopicMatrixProps) {
  const [filter, setFilter] = useState<FilterMode>('all');
  const [selectedPlaceholder, setSelectedPlaceholder] = useState<CatalogTopic | null>(null);

  const liveBySlug = useMemo(
    () => new Map(liveSabhas.map((s) => [s.slug, s])),
    [liveSabhas],
  );

  const matchesFilter = (topic: CatalogTopic): boolean => {
    if (filter === 'all') return true;
    if (filter === 'live') return Boolean(topic.sabhaSlug && liveBySlug.has(topic.sabhaSlug));
    if (filter === 'placeholder') return !topic.sabhaSlug;
    if (filter === 'sensitive')
      return topic.status === 'sensitive' || topic.secondaryStatuses?.includes('sensitive') === true;
    if (filter === 'forecast')
      return topic.status === 'forecast' || topic.secondaryStatuses?.includes('forecast') === true;
    return true;
  };

  const legendKeys: TopicStatusKind[] = [
    'deep-flagship',
    'contested',
    'provisional-siddhanta',
    'steelman-verified',
    'sensitive',
    'forecast',
    'placeholder',
  ];

  return (
    <section
      id="categories-matrix"
      aria-labelledby="categories-heading"
      className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8"
    >
      <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs sm:p-7">
        {/* Header + Filter Controls */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#108a80]">
              Global Domain Directory
            </span>
            <h2 id="categories-heading" className="mt-1 font-serif text-2xl font-bold text-[#16325c]">
              4 Categories &amp; Key Debate Topics
            </h2>
            <p className="mt-1 max-w-2xl text-xs text-stone-600">
              Every topic carries an explicit epistemic status glyph (shape + icon + label)—showing
              at a glance which debates are live deep graphs, sensitive/anonymous, time-bound
              forecasts, or open placeholders awaiting sources.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter debate topics"
            className="flex flex-wrap gap-1.5 rounded-xl border border-stone-200 bg-[#faf8f5] p-1 text-xs"
          >
            {(
              [
                ['all', `All Topics (${CATALOG_TOPICS.length})`],
                ['live', `Live Seeded (${liveSabhas.length})`],
                ['forecast', 'Forecasts'],
                ['sensitive', 'Sensitive'],
                ['placeholder', 'Placeholders'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                aria-pressed={filter === key}
                onClick={() => setFilter(key)}
                className={`rounded-lg px-2.5 py-1.5 font-medium transition ${
                  filter === key
                    ? 'bg-[#16325c] text-white'
                    : 'text-stone-700 hover:bg-stone-200/70'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Pictorial Status Icon Legend */}
        <div className="mt-5 rounded-xl border border-stone-200 bg-[#faf8f5] p-3">
          <div className="mb-2 text-[11px] font-bold uppercase tracking-wide text-stone-600">
            Pictorial Status Key (Accessible Shape + Icon + Label)
          </div>
          <div className="flex flex-wrap gap-2">
            {legendKeys.map((statusKey) => (
              <div key={statusKey} className="flex items-center gap-1.5">
                <StatusPill status={statusKey} compact />
                <span className="hidden text-[11px] text-stone-500 xl:inline">
                  {TOPIC_STATUS_META[statusKey].label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 4 Category Cards */}
        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          {DOMAIN_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICON[category.id];
            const topics = CATALOG_TOPICS.filter(
              (t) => t.categoryId === category.id && matchesFilter(t),
            );
            const totalInCategory = CATALOG_TOPICS.filter(
              (t) => t.categoryId === category.id,
            ).length;

            return (
              <div
                key={category.id}
                className="flex flex-col rounded-2xl border border-stone-200 bg-[#faf8f5]/70 p-4 sm:p-5"
              >
                <div className="flex items-start justify-between gap-3 border-b border-stone-200 pb-3">
                  <div className="flex items-start gap-3">
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-xs"
                      style={{ backgroundColor: category.accentHex }}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-bold text-[#16325c]">
                        {category.name}
                      </h3>
                      <div className="text-[11px] font-medium text-[#108a80]">
                        {category.nyayaLens}
                      </div>
                    </div>
                  </div>
                  <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-stone-700 border border-stone-200">
                    {totalInCategory} topics
                  </span>
                </div>

                <p className="mt-2.5 text-xs text-stone-600">{category.description}</p>

                <ul className="mt-4 space-y-2.5">
                  {topics.length === 0 ? (
                    <li className="rounded-xl border border-dashed border-stone-300 bg-white p-4 text-center text-xs text-stone-500">
                      No topics match this filter in {category.name}.
                    </li>
                  ) : (
                    topics.map((topic) => {
                      const live = topic.sabhaSlug ? liveBySlug.get(topic.sabhaSlug) : undefined;
                      return (
                        <li
                          key={topic.id}
                          className="rounded-xl border border-stone-200 bg-white p-3.5 transition hover:border-[#16325c]/40"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div className="min-w-0 flex-1">
                              <div className="text-[11px] font-medium text-stone-500">
                                {topic.subdomain}
                                {topic.targetResolution
                                  ? ` · Resolves ${topic.targetResolution}`
                                  : ''}
                              </div>
                              <div className="mt-0.5 text-sm font-bold text-[#16325c]">
                                {topic.title}
                              </div>
                            </div>
                            <div className="flex flex-wrap items-center gap-1">
                              <StatusPill status={topic.status} compact />
                              {topic.secondaryStatuses?.map((sec) => (
                                <StatusPill key={sec} status={sec} compact />
                              ))}
                            </div>
                          </div>

                          <p className="mt-1.5 text-xs leading-relaxed text-stone-600">
                            {topic.framingQuestion}
                          </p>

                          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-stone-100 pt-2 text-[11px]">
                            <span className="font-medium text-stone-600">
                              Primary Divergence:{' '}
                              <strong className="text-stone-900">{topic.divergenceFocus}</strong>
                              {live ? ` · ${live.nodeCount} nodes / ${live.edgeCount} edges` : ''}
                            </span>

                            {live ? (
                              <Link
                                href={`/sabhas/${encodeURIComponent(live.slug)}`}
                                className="inline-flex items-center gap-1 font-semibold text-[#108a80] hover:text-[#16325c]"
                              >
                                Open Sabha <ArrowRight className="h-3 w-3" />
                              </Link>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setSelectedPlaceholder(topic)}
                                className="inline-flex items-center gap-1 font-semibold text-[#16325c] underline decoration-stone-300 underline-offset-2 hover:text-[#108a80]"
                              >
                                Inspect Crux &amp; Seed Prompt
                              </button>
                            )}
                          </div>
                        </li>
                      );
                    })
                  )}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Interactive Placeholder Topic Preview Drawer */}
        {selectedPlaceholder && (
          <div
            role="dialog"
            aria-label={`Placeholder topic preview: ${selectedPlaceholder.title}`}
            className="mt-6 rounded-2xl border-2 border-dashed border-[#16325c]/40 bg-[#faf8f5] p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <StatusPill status={selectedPlaceholder.status} />
                  <span className="text-xs font-medium text-stone-500">
                    {selectedPlaceholder.subdomain}
                  </span>
                </div>
                <h3 className="mt-2 font-serif text-lg font-bold text-[#16325c]">
                  {selectedPlaceholder.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPlaceholder(null)}
                aria-label="Close topic preview"
                className="rounded-lg border border-stone-200 bg-white p-1.5 text-stone-500 hover:text-stone-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-3 grid gap-3 md:grid-cols-2">
              <div className="rounded-xl border border-stone-200 bg-white p-3.5 text-xs">
                <div className="flex items-center gap-1.5 font-bold text-[#16325c]">
                  <BookOpen className="h-3.5 w-3.5 text-[#108a80]" />
                  Framing Question (Saṃśaya)
                </div>
                <p className="mt-1.5 text-stone-700">{selectedPlaceholder.framingQuestion}</p>
              </div>
              <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-3.5 text-xs">
                <div className="flex items-center gap-1.5 font-bold text-amber-950">
                  <Crosshair className="h-3.5 w-3.5 text-[#cd760e]" />
                  Starter Double Crux
                </div>
                <p className="mt-1.5 text-stone-800">{selectedPlaceholder.cruxQuestion}</p>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-600">
              <span>
                This topic is currently a structured placeholder. You can help seed it using a{' '}
                <code>Samvaada Bundle</code> in the Workbench.
              </span>
              <Link
                href="/sabhas/purushartha-alignment-r1"
                className="inline-flex items-center gap-1 rounded-lg bg-[#16325c] px-3 py-1.5 font-semibold text-white hover:bg-[#1e4378]"
              >
                See Live Reference Format <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
