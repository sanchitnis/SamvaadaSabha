'use client';

import React from 'react';
import {
  CheckCircle2,
  CircleDashed,
  Compass,
  GitFork,
  Lock,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import type { TopicStatusKind } from '@/services/frontpageCatalog';

export interface StatusMeta {
  label: string;
  shortLabel: string;
  description: string;
  badgeClass: string;
  shapeHint: string;
}

export const TOPIC_STATUS_META: Record<TopicStatusKind, StatusMeta> = {
  'deep-flagship': {
    label: 'Deep Flagship',
    shortLabel: 'Flagship',
    description: 'Multi-node living graph actively expanded as a reference debate.',
    badgeClass: 'border-2 border-solid border-[#16325c] bg-[#16325c] text-white',
    shapeHint: 'Solid filled pill',
  },
  contested: {
    label: 'Contested',
    shortLabel: 'Contested',
    description: 'Active divergence mapped across Evidence, Reasoning, or Value axes.',
    badgeClass: 'border-2 border-dashed border-amber-700 bg-amber-50 text-amber-950',
    shapeHint: 'Dashed border',
  },
  'provisional-siddhanta': {
    label: 'Provisional Synthesis',
    shortLabel: 'Synthesis',
    description: 'Converged ground documented while preserving structured dissent.',
    badgeClass: 'border-2 border-solid border-[#108a80] bg-teal-50 text-teal-950',
    shapeHint: 'Solid teal border',
  },
  'steelman-verified': {
    label: 'Steelman-Verified',
    shortLabel: 'Steelman ✓',
    description: 'Opposing proponents endorsed the fairness of the Pūrvapakṣa summary.',
    badgeClass: 'border border-solid border-emerald-700 bg-emerald-50 text-emerald-950',
    shapeHint: 'Shield badge',
  },
  sensitive: {
    label: 'Sensitive · Scoped Anonymity',
    shortLabel: 'Sensitive',
    description: 'Privacy-preserving anonymous submissions routed via epistemic review.',
    badgeClass: 'border-2 border-double border-rose-700 bg-rose-50 text-rose-950',
    shapeHint: 'Double border + lock',
  },
  forecast: {
    label: 'Forecast Horizon',
    shortLabel: 'Forecast',
    description: 'Time-bound testable prediction with explicit resolution criteria.',
    badgeClass: 'border border-solid border-sky-700 bg-sky-50 text-sky-950',
    shapeHint: 'Compass + target date',
  },
  placeholder: {
    label: 'Placeholder · Seeking Pramāṇa',
    shortLabel: 'Placeholder',
    description: 'Framing question & crux ready; open for sources, steelmen, and bundles.',
    badgeClass: 'border border-dotted border-stone-400 bg-stone-100 text-stone-700',
    shapeHint: 'Dotted outline',
  },
};

export function StatusIcon({
  status,
  className = 'h-3.5 w-3.5',
}: {
  status: TopicStatusKind;
  className?: string;
}) {
  switch (status) {
    case 'deep-flagship':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'contested':
      return <GitFork className={className} aria-hidden="true" />;
    case 'provisional-siddhanta':
      return <CheckCircle2 className={className} aria-hidden="true" />;
    case 'steelman-verified':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'sensitive':
      return <Lock className={className} aria-hidden="true" />;
    case 'forecast':
      return <Compass className={className} aria-hidden="true" />;
    case 'placeholder':
      return <CircleDashed className={className} aria-hidden="true" />;
  }
}

export function StatusPill({
  status,
  compact = false,
}: {
  status: TopicStatusKind;
  compact?: boolean;
}) {
  const meta = TOPIC_STATUS_META[status];
  return (
    <span
      title={`${meta.label}: ${meta.description}`}
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${meta.badgeClass}`}
    >
      <StatusIcon status={status} className="h-3 w-3 shrink-0" />
      <span>{compact ? meta.shortLabel : meta.label}</span>
    </span>
  );
}
