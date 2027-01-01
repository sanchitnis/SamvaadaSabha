'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Crosshair,
  Download,
  Lock,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import type { TerminologyMode } from '@/components/terminology';
import { dualTerm, type FlagshipShowcaseItem } from '@/services/frontpageCatalog';
import { StatusPill } from './StatusIconBadge';

interface FlagshipShowcaseProps {
  termMode: TerminologyMode;
  flagships: FlagshipShowcaseItem[];
}

function MiniDagGraphic({ item }: { item: FlagshipShowcaseItem }) {
  const [root, ...children] = item.previewNodes;
  const axisColor = (axis?: string) => {
    if (axis === 'Evidence') return '#0369a1';
    if (axis === 'Inference') return '#b45309';
    if (axis === 'Value') return '#6d28d9';
    return '#108a80';
  };
  const slot = 420 / Math.max(1, children.length);

  return (
    <div className="rounded-xl border border-stone-200 bg-[#faf8f5] p-3">
      <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold text-stone-600">
        <span>The main claim and what challenges it</span>
        <span className="text-[10px] text-stone-500">
          {item.nodeCount} nodes · {item.edgeCount} links
        </span>
      </div>
      <svg viewBox="0 0 420 154" role="img" aria-label={`Argument map for ${item.title}`} className="w-full">
        <rect x="72" y="8" width="276" height="38" rx="8" fill="#16325c" />
        <text x="210" y="31" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">
          {root?.label}
        </text>
        {children.map((child, i) => {
          const cx = slot * i + slot / 2;
          const color = axisColor(child.axis);
          return (
            <g key={child.id}>
              <line x1={cx} y1="92" x2={210} y2="46" stroke={color} strokeWidth="1.8" />
              <rect x={cx - 66} y="92" width="132" height="46" rx="7" fill="#fff" stroke={color} strokeWidth="2" />
              <text x={cx} y="111" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#1c1917">
                {child.label}
              </text>
              <text x={cx} y="126" textAnchor="middle" fontSize="7.8" fontWeight="600" fill={color}>
                disputes {child.axis === 'Inference' ? 'reasoning' : child.axis?.toLowerCase()}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function DivergenceSplitBar({
  counts,
}: {
  counts: { Evidence: number; Inference: number; Value: number };
}) {
  const total = Math.max(1, counts.Evidence + counts.Inference + counts.Value);
  const pct = (n: number) => `${Math.round((n / total) * 100)}%`;

  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-[11px] text-stone-600">
        <span className="font-semibold text-stone-800">Where the challenges are</span>
        <span>
          Evidence {counts.Evidence} · Reasoning {counts.Inference} · Values {counts.Value}
        </span>
      </div>
      <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-stone-100">
        <div
          style={{ width: pct(counts.Evidence) }}
          className="bg-sky-700"
          title={`Evidence edges: ${counts.Evidence}`}
        />
        <div
          style={{ width: pct(counts.Inference) }}
          className="bg-amber-600"
          title={`Inference edges: ${counts.Inference}`}
        />
        <div
          style={{ width: pct(counts.Value) }}
          className="bg-violet-700"
          title={`Value edges: ${counts.Value}`}
        />
      </div>
    </div>
  );
}

export function FlagshipShowcase({ termMode, flagships }: FlagshipShowcaseProps) {
  return (
    <section
      id="flagship-debates"
      aria-labelledby="flagship-heading"
      className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#cd760e]">
            <Sparkles className="h-3.5 w-3.5" />
            Read these first
          </span>
          <h2 id="flagship-heading" className="mt-1 font-serif text-2xl font-bold text-[#16325c]">
            Two sample debates
          </h2>
        </div>
        <p className="max-w-lg text-xs text-stone-600">
          Starting maps covering multiple dimensions across 6 foundational debates, written with AI
          help. No outside expert has reviewed them yet, and none is settled—tell us what is wrong
          or missing.
        </p>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {flagships.map((item) => (
          <article
            key={item.slug}
            className={`flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-xs transition hover:shadow-md ${
              item.isPlaceholderExpansion
                ? 'border-dashed border-stone-300'
                : 'border-solid border-[#16325c]/25'
            }`}
          >
            <div>
              {/* Top Slot Label + Status Pill */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`rounded-md px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide ${
                    item.isPlaceholderExpansion
                      ? 'bg-amber-50 text-amber-900 border border-amber-200'
                      : 'bg-teal-50 text-[#108a80] border border-teal-200'
                  }`}
                >
                  {item.slotLabel}
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  <StatusPill status={item.statusBadge} compact />
                  {item.sensitivityTier === 'Sensitive' && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2 py-0.5 text-[11px] font-medium text-rose-900">
                      <Lock className="h-3 w-3" /> Sensitive
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-2 text-[11px] font-medium text-stone-500">
                {item.domainCategory} → {item.subdomain}
              </div>

              <h3 className="mt-1 font-serif text-xl font-bold leading-snug text-[#16325c]">
                {item.title}
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-stone-700">
                <strong className="text-stone-900">
                  {dualTerm(termMode, 'Framing Question', 'Saṃśaya')}:
                </strong>{' '}
                {item.framingQuestion}
              </p>

              {/* Pictorial Mini-DAG */}
              <div className="mt-4">
                <MiniDagGraphic item={item} />
              </div>

              {/* LessWrong Double Crux Spotlight */}
              <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/60 p-3 text-xs">
                <div className="flex items-center gap-1.5 font-bold text-amber-950">
                  <Crosshair className="h-3.5 w-3.5 text-[#cd760e]" />
                  What would change minds
                </div>
                <p className="mt-1 text-stone-800">{item.doubleCrux}</p>
              </div>

              {/* 3-Axis Split Bar */}
              <div className="mt-4">
                <DivergenceSplitBar counts={item.divergenceCounts} />
              </div>
            </div>

            {/* Epistemic Health Footer + Workbench Action (No Upvotes!) */}
            <div className="mt-5 border-t border-stone-100 pt-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-600">
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-700" />
                  <strong>{item.steelmanCount}</strong> endorsed by the other side
                </span>
                <span className="inline-flex items-center gap-1">
                  <BookOpen className="h-3.5 w-3.5 text-sky-700" />
                  <strong>{item.sourceCount}</strong> {dualTerm(termMode, 'sources', 'Pramāṇa')}
                </span>
                <span className="text-[11px] text-stone-500">
                  Unreviewed starting draft
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href={`/sabhas/${encodeURIComponent(item.slug)}`}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#16325c] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#1e4378]"
                >
                  Read this debate <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={`/api/sabhas/${encodeURIComponent(item.slug)}/brief?format=md`}
                  className="inline-flex items-center gap-1 rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-xs font-medium text-stone-800 hover:bg-stone-50"
                >
                  <Download className="h-3.5 w-3.5" /> Brief
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* 6 Initial Multi-Dimensional Debates Quick Strip */}
      <div className="mt-6 rounded-2xl border border-stone-200 bg-white p-4 shadow-xs sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs font-bold uppercase tracking-wide text-[#16325c]">
            6 Initial Multi-Dimensional Debates (Open to Read)
          </div>
          <span className="text-[11px] text-stone-500">
            Click any topic to explore its Evidence, Reasoning &amp; Value dimensions
          </span>
        </div>
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              num: '01',
              title: 'AI Alignment (Multi-School + Purushartha)',
              slug: 'ai-alignment-paradigms',
              axes: 'Empirical · Interpretability · Purushartha',
            },
            {
              num: '02',
              title: 'Sovereign AI vs. Solutions for India',
              slug: 'india-sovereign-ai-vs-solutions',
              axes: 'DPI Return · Compute Autonomy · Post-Training',
            },
            {
              num: '03',
              title: 'Vasudhaiva Kutumbakam / Decoupling',
              slug: 'vasudhaiva-kutumbakam-vs-decoupling',
              axes: 'Global Commons · Chokepoints · De-Risking',
            },
            {
              num: '04',
              title: 'Clean Grid: SMR Nuclear vs. Storage',
              slug: 'grid-baseload-storage-vs-nuclear',
              axes: 'Firm Capacity · Storage Curves · 2030 Urgency',
            },
            {
              num: '05',
              title: 'Heritable Gene Editing & Bioethics',
              slug: 'heritable-gene-editing-bioethics',
              axes: 'Somatic Safety · Beneficence · Enhancement',
            },
            {
              num: '06',
              title: 'Autonomous Warfare & Human Control',
              slug: 'autonomous-warfare-laws',
              axes: 'IHL Accountability · Swarm Defense · Ethics',
            },
          ].map((d) => (
            <Link
              key={d.slug}
              href={`/sabhas/${encodeURIComponent(d.slug)}`}
              className="group flex items-start justify-between gap-2 rounded-xl border border-stone-200 bg-[#faf8f5] p-3 transition hover:border-[#108a80] hover:bg-teal-50/30"
            >
              <div>
                <div className="text-[11px] font-bold text-[#108a80]">Debate {d.num}</div>
                <div className="mt-0.5 text-xs font-bold text-[#16325c] group-hover:text-[#108a80]">
                  {d.title}
                </div>
                <div className="mt-1 text-[11px] text-stone-600">{d.axes}</div>
              </div>
              <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 text-stone-400 group-hover:text-[#108a80]" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
