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
  const [n0, n1, n2, n3] = item.previewNodes;
  const isPlaceholder = item.isPlaceholderExpansion;

  const axisColor = (axis?: string) => {
    if (axis === 'Evidence') return '#0369a1';
    if (axis === 'Inference') return '#b45309';
    if (axis === 'Value') return '#6d28d9';
    return '#108a80';
  };

  return (
    <div className="rounded-xl border border-stone-200 bg-[#faf8f5] p-3">
      <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold text-stone-600">
        <span>Pictorial Argument Map (DAG Snapshot)</span>
        <span className="text-[10px] text-stone-500">
          {item.nodeCount} nodes · {item.edgeCount} directed edges
        </span>
      </div>
      <svg
        viewBox="0 0 420 154"
        role="img"
        aria-label={`Mini argument graph for ${item.title}`}
        className="w-full"
      >
        <defs>
          <marker
            id={`arrow-${item.slug}`}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569" />
          </marker>
        </defs>

        {/* Central Anchor Claim (top center) */}
        <rect
          x="96"
          y="8"
          width="228"
          height="36"
          rx="8"
          fill="#16325c"
          stroke={isPlaceholder ? '#94a3b8' : '#16325c'}
          strokeDasharray={isPlaceholder ? '4 3' : undefined}
        />
        <text x="210" y="23" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff">
          {n0?.id}: {n0?.label}
        </text>
        <text x="210" y="36" textAnchor="middle" fontSize="8" fill="#cbd5e1">
          {n0?.steelmanVerified ? '★ Steelman-Verified Anchor' : 'Core Canonical Claim'}
        </text>

        {/* Connecting edges from 3 lower nodes */}
        <line
          x1="70"
          y1="88"
          x2="155"
          y2="46"
          stroke={axisColor(n1?.axis)}
          strokeWidth="1.8"
          markerEnd={`url(#arrow-${item.slug})`}
        />
        <line
          x1="210"
          y1="88"
          x2="210"
          y2="46"
          stroke={axisColor(n2?.axis)}
          strokeWidth="1.8"
          strokeDasharray={n2?.axis === 'Inference' ? '4 2' : undefined}
          markerEnd={`url(#arrow-${item.slug})`}
        />
        <line
          x1="350"
          y1="88"
          x2="265"
          y2="46"
          stroke={axisColor(n3?.axis)}
          strokeWidth="1.8"
          markerEnd={`url(#arrow-${item.slug})`}
        />

        {/* Lower Left Node */}
        <rect
          x="8"
          y="88"
          width="126"
          height="46"
          rx="7"
          fill="#fff"
          stroke={axisColor(n1?.axis)}
          strokeWidth="2"
        />
        <text x="71" y="104" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#1c1917">
          {n1?.id}
        </text>
        <text x="71" y="116" textAnchor="middle" fontSize="7.8" fill="#44403c">
          {n1?.label.slice(0, 24)}
        </text>
        <text x="71" y="128" textAnchor="middle" fontSize="7.3" fontWeight="600" fill={axisColor(n1?.axis)}>
          {n1?.role} · {n1?.axis ?? 'Support'}
        </text>

        {/* Lower Center Node */}
        <rect
          x="147"
          y="88"
          width="126"
          height="46"
          rx="7"
          fill="#fff"
          stroke={axisColor(n2?.axis)}
          strokeWidth="2"
          strokeDasharray={n2?.axis === 'Inference' ? '4 2' : undefined}
        />
        <text x="210" y="104" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#1c1917">
          {n2?.id}
        </text>
        <text x="210" y="116" textAnchor="middle" fontSize="7.8" fill="#44403c">
          {n2?.label.slice(0, 24)}
        </text>
        <text x="210" y="128" textAnchor="middle" fontSize="7.3" fontWeight="600" fill={axisColor(n2?.axis)}>
          {n2?.role} · {n2?.axis ?? 'Logic'}
        </text>

        {/* Lower Right Node */}
        <rect
          x="286"
          y="88"
          width="126"
          height="46"
          rx="7"
          fill={n3?.role === 'Synthesis' ? '#f0fdfa' : '#fff'}
          stroke={axisColor(n3?.axis)}
          strokeWidth="2"
          strokeDasharray={isPlaceholder && n3?.role === 'Synthesis' ? '3 3' : undefined}
        />
        <text x="349" y="104" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#1c1917">
          {n3?.id}
        </text>
        <text x="349" y="116" textAnchor="middle" fontSize="7.8" fill="#44403c">
          {n3?.label.slice(0, 24)}
        </text>
        <text x="349" y="128" textAnchor="middle" fontSize="7.3" fontWeight="600" fill={axisColor(n3?.axis)}>
          {n3?.role} · {n3?.axis ?? 'Synthesis'}
        </text>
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
        <span className="font-semibold text-stone-800">3-Axis Divergence Split</span>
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
            On the Platform Today
          </span>
          <h2 id="flagship-heading" className="mt-1 font-serif text-2xl font-bold text-[#16325c]">
            Flagship Deep Debates (1–2 Reference Sabhas)
          </h2>
        </div>
        <p className="max-w-lg text-xs text-stone-600">
          Rather than diluting attention across hundreds of shallow threads, we build one or two
          reference debates to full canonical depth—showing exact{' '}
          {dualTerm(termMode, 'evidence', 'Pramāṇa')},{' '}
          {dualTerm(termMode, 'opposing steelmen', 'Pūrvapakṣa')}, and open cruxes.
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
                  Double Crux Spotlight (What Would Move Both Sides?)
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
                  <strong>{item.steelmanCount}</strong> steelman-verified
                </span>
                <span className="inline-flex items-center gap-1">
                  <BookOpen className="h-3.5 w-3.5 text-sky-700" />
                  <strong>{item.sourceCount}</strong> {dualTerm(termMode, 'sources', 'Pramāṇa')}
                </span>
                <span className="text-[11px] text-stone-500">
                  {item.isPlaceholderExpansion
                    ? 'Expanding starter seed → deep build next'
                    : 'Reference flagship · live DAG'}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href={`/sabhas/${encodeURIComponent(item.slug)}`}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#16325c] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#1e4378]"
                >
                  Open Interactive Graph &amp; Steelman Gate <ArrowRight className="h-3.5 w-3.5" />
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
    </section>
  );
}
