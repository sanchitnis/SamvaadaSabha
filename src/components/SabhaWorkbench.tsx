'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  ClipboardCopy,
  CheckCircle2,
  Download,
  FileText,
  GitBranch,
  HelpCircle,
  Lock,
  Scale,
  Search,
  ShieldAlert,
  Upload,
} from 'lucide-react';
import type { DivergenceAxis, SabhaEdge, SabhaNode } from '@/domain/types';
import { validateSamvaadaBundle } from '@/ingestion/bundleValidator';
import type { BundleSource } from '@/ingestion/bundleSchema';
import type { DeliberativeBrief } from '@/services/briefCompiler';
import { DUAL_TERMS, formatTerm, type TerminologyMode } from './terminology';

export interface SabhaSummaryItem {
  slug: string;
  title: string;
  domainCategory: string;
  subdomain: string;
  framingQuestion: string;
  sensitivityTier: 'Standard' | 'Sensitive';
  nodeCount: number;
  edgeCount: number;
  quarantineCount: number;
  storageBackend: 'neon-postgres' | 'memory-seed';
}

export interface SabhaDetailPayload {
  slug: string;
  sabha: {
    slug: string;
    title: string;
    domain_category: string;
    subdomain: string;
    framing_question: string;
    sensitivity_tier: 'Standard' | 'Sensitive';
    human_steward: string;
  };
  sources: BundleSource[];
  citationsByNode: Record<string, string[]>;
  nodes: SabhaNode[];
  edges: SabhaEdge[];
  brief: DeliberativeBrief;
  quarantineQueue: Array<{ id: string; submittedBy: string; status: string }>;
  storageBackend: 'neon-postgres' | 'memory-seed';
}

interface Props {
  initialSabhas: SabhaSummaryItem[];
  initialDetail: SabhaDetailPayload;
}

type ZoomLevel = 'overview' | 'graph' | 'inspector';

const SOURCE_STATUS_LABEL: Record<BundleSource['status'], string> = {
  VERIFIED: 'Checked',
  EXISTS: 'Exists, claim not checked',
  MISMATCH: 'Does not support the claim',
  UNVERIFIED: 'Not checked',
};

const DIVERGENCE_STYLE: Record<
  DivergenceAxis,
  { borderClass: string; badgeClass: string; shapeHint: string }
> = {
  Evidence: {
    borderClass: 'border-2 border-solid border-sky-700',
    badgeClass: 'bg-sky-50 text-sky-900 border border-sky-300',
    shapeHint: 'Solid border · Evidence',
  },
  Inference: {
    borderClass: 'border-2 border-dashed border-amber-700',
    badgeClass: 'bg-amber-50 text-amber-900 border border-amber-300',
    shapeHint: 'Dashed border · Reasoning',
  },
  Value: {
    borderClass: 'border-4 border-double border-violet-700',
    badgeClass: 'bg-violet-50 text-violet-900 border border-violet-300',
    shapeHint: 'Double border · Values',
  },
};

export function SabhaWorkbench({ initialSabhas, initialDetail }: Props) {
  const [sabhas, setSabhas] = useState<SabhaSummaryItem[]>(initialSabhas);
  const [detail, setDetail] = useState<SabhaDetailPayload>(initialDetail);
  const [zoom, setZoom] = useState<ZoomLevel>('overview');
  const [termMode, setTermMode] = useState<TerminologyMode>('dual');
  const [showGlossary, setShowGlossary] = useState(false);
  const [selectedNodeId, setSelectedNodeId] = useState<string>(
    initialDetail.nodes[0]?.id ?? '',
  );
  const [copiedPromptLabel, setCopiedPromptLabel] = useState<string | null>(null);

  // Contest Claim (Purvapaksha Gate) state
  const [showContestDrawer, setShowContestDrawer] = useState(false);
  const [purvapakshaSummary, setPurvapakshaSummary] = useState('');
  const [steelmanConfirmed, setSteelmanConfirmed] = useState(false);
  const [divergenceAxis, setDivergenceAxis] = useState<DivergenceAxis>('Inference');
  const [counterStatement, setCounterStatement] = useState('');
  const [actorTier, setActorTier] = useState<'Verified' | 'ScopedAnonymous'>('Verified');
  const [contestFeedback, setContestFeedback] = useState<string | null>(null);

  // BYO-AI Bundle Import Drawer state
  const [showImportDrawer, setShowImportDrawer] = useState(false);
  const [bundleDraftText, setBundleDraftText] = useState('');
  const [importFeedback, setImportFeedback] = useState<string | null>(null);

  const selectedNode = useMemo(
    () => detail.nodes.find((n) => n.id === selectedNodeId) ?? detail.nodes[0],
    [detail.nodes, selectedNodeId],
  );

  const citedSources = useMemo(() => {
    const keys = new Set(detail.citationsByNode[selectedNode?.id ?? ''] ?? []);
    return detail.sources.filter((s) => keys.has(s.key));
  }, [detail.citationsByNode, detail.sources, selectedNode?.id]);

  const livePreviewValidation = useMemo(() => {
    if (!bundleDraftText.trim()) return null;
    return validateSamvaadaBundle(bundleDraftText, { existingNodes: detail.nodes });
  }, [bundleDraftText, detail.nodes]);

  async function selectSabha(slug: string) {
    const res = await fetch(`/api/sabhas/${encodeURIComponent(slug)}`);
    if (!res.ok) return;
    const data = (await res.json()) as SabhaDetailPayload;
    setDetail(data);
    setSelectedNodeId(data.nodes[0]?.id ?? '');
    setContestFeedback(null);
  }

  async function refreshCurrentSabha() {
    const [listRes, detailRes] = await Promise.all([
      fetch('/api/sabhas'),
      fetch(`/api/sabhas/${encodeURIComponent(detail.slug)}`),
    ]);
    if (listRes.ok) {
      const listJson = (await listRes.json()) as { sabhas: SabhaSummaryItem[] };
      setSabhas(listJson.sabhas);
    }
    if (detailRes.ok) {
      const detailJson = (await detailRes.json()) as SabhaDetailPayload;
      setDetail(detailJson);
    }
  }

  function copyStructuredPrompt(preset: 'purvapaksha' | 'pramana' | 'hetvabhasa' | 'translate') {
    const target = selectedNode;
    const claimText = target ? target.statement : detail.sabha.framing_question;
    const prompts: Record<typeof preset, string> = {
      purvapaksha: `You are assisting a contributor on SamvaadaSabha.\nSabha: ${detail.sabha.title}\nTarget Claim (${target?.canonicalKey ?? 'Sabha'}): "${claimText}"\nTask: Draft the strongest possible Steelman (Purvapaksha) for this position that its proponents would endorse. Output valid Samvaada Bundle YAML frontmatter with divergence_axis (Evidence | Inference | Value).`,
      pramana: `Target Claim: "${claimText}"\nTask: Identify missing empirical or primary-text evidence (Pramana), list verifiable citations with exact locators, and flag unverified claims.`,
      hetvabhasa: `Target Claim: "${claimText}"\nTask: Check this reasoning chain (Tarka) for formal fallacies (Hetvabhasa: circularity, false equivalence, unestablished premise, or counter-balanced reasons) and suggest falsification conditions.`,
      translate: `Target Claim: "${claimText}"\nTask: Translate faithfully into the target language while preserving plain-language clarity alongside Nyaya terms.`,
    };

    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      void navigator.clipboard.writeText(prompts[preset]);
    }
    setCopiedPromptLabel(preset);
    setTimeout(() => setCopiedPromptLabel(null), 2500);
  }

  async function handleSubmitContest(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedNode) return;
    setContestFeedback(null);

    const res = await fetch(`/api/sabhas/${encodeURIComponent(detail.slug)}/contest`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        targetNodeId: selectedNode.id,
        purvapakshaSummary,
        steelmanConfirmed,
        divergenceAxis,
        counterStatement,
        actorTier,
        actorId: actorTier === 'Verified' ? 'verified-prototype-user' : 'scoped-anon-session',
      }),
    });

    const json = (await res.json()) as { status?: string; error?: string };
    if (!res.ok) {
      setContestFeedback(json.error ?? 'Contest submission rejected.');
      return;
    }

    setContestFeedback(
      json.status === 'quarantined'
        ? 'Anonymous submission routed safely to Pending Epistemic Review quarantine.'
        : 'Counter-argument integrated into the Canonical DAG.',
    );
    setPurvapakshaSummary('');
    setCounterStatement('');
    setSteelmanConfirmed(false);
    await refreshCurrentSabha();
  }

  async function handleImportBundle(e: React.FormEvent) {
    e.preventDefault();
    setImportFeedback(null);

    const res = await fetch('/api/sabhas', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ slug: detail.slug, bundle: bundleDraftText }),
    });

    const json = (await res.json()) as {
      valid: boolean;
      routeToQuarantine?: boolean;
      errors?: Array<{ message: string }>;
    };

    if (!res.ok || !json.valid) {
      setImportFeedback(
        json.errors?.map((err) => err.message).join(' | ') ?? 'Bundle validation failed.',
      );
      return;
    }

    setImportFeedback(
      json.routeToQuarantine
        ? 'Bundle validated and queued in Pending Epistemic Review.'
        : 'Samvaada Bundle validated and merged into the active Sabha.',
    );
    setBundleDraftText('');
    await refreshCurrentSabha();
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Header & Calm Brand Banner */}
      <header className="mb-6 rounded-xl border border-stone-200 bg-white p-5 shadow-xs">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#16325c] hover:text-[#108a80]"
          >
            <img
              src="/logo-mark-sm.png"
              alt="SamvaadaSabha mark"
              width={26}
              height={26}
              className="h-6 w-6 object-contain"
            />
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to home</span>
          </Link>
          <span className="text-[11px] italic text-stone-500">
            Exploring the truth together — not winning individual arguments
          </span>
        </div>
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                SamvaadaSabha · संवाद सभा
              </span>
              <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-medium text-stone-700">
                Sample debate · written with AI help · not expert-reviewed
              </span>
              {detail.sabha.sensitivity_tier === 'Sensitive' && (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-900">
                  <Lock className="h-3 w-3" /> Sensitive Sabha (Scoped Anonymity Permitted)
                </span>
              )}
            </div>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-stone-900">
              {detail.sabha.title}
            </h1>
            <p className="mt-1 text-sm text-stone-600">
              <strong className="font-medium text-stone-800">
                {formatTerm('samsaya', termMode)}:
              </strong>{' '}
              {detail.sabha.framing_question}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Dual-Layer Terminology Switcher (ST-402) */}
            <div
              role="group"
              aria-label="Terminology display mode"
              className="inline-flex rounded-lg border border-stone-200 bg-stone-50 p-1 text-xs"
            >
              {(
                [
                  ['dual', 'Dual View'],
                  ['plain', 'Plain Language'],
                  ['nyaya', 'Classic Nyāya'],
                ] as const
              ).map(([mode, label]) => (
                <button
                  key={mode}
                  type="button"
                  aria-pressed={termMode === mode}
                  onClick={() => setTermMode(mode)}
                  className={`rounded-md px-2.5 py-1 font-medium transition ${
                    termMode === mode
                      ? 'bg-stone-900 text-white'
                      : 'text-stone-700 hover:bg-stone-200'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setShowGlossary((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-800 hover:bg-stone-50"
            >
              <HelpCircle className="h-3.5 w-3.5" /> Glossary
            </button>

            <a
              href={`/api/sabhas/${encodeURIComponent(detail.slug)}/brief?format=md`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-800 hover:bg-stone-50"
            >
              <Download className="h-3.5 w-3.5" /> Brief (.md)
            </a>
          </div>
        </div>

        {/* Sabha Switcher */}
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-stone-100 pt-3">
          <span className="text-xs font-medium text-stone-500">Sabhas:</span>
          {sabhas.map((s) => (
            <button
              key={s.slug}
              type="button"
              onClick={() => void selectSabha(s.slug)}
              className={`rounded-lg px-3 py-1 text-xs font-medium transition ${
                s.slug === detail.slug
                  ? 'bg-stone-800 text-white'
                  : 'border border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100'
              }`}
            >
              {s.slug === 'purushartha-alignment-r1' ? '★ ' : ''}
              {s.title.length > 48 ? `${s.title.slice(0, 48)}…` : s.title} ({s.nodeCount})
            </button>
          ))}
        </div>
      </header>

      {/* Inline Glossary Popover Drawer */}
      {showGlossary && (
        <section
          aria-label="Dual-Layer Epistemic Glossary"
          className="mb-6 rounded-xl border border-stone-200 bg-white p-4 shadow-xs"
        >
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-stone-900">
              Dual-Layer Terminology Glossary (Nyāya ↔ Plain Language)
            </h2>
            <button
              type="button"
              onClick={() => setShowGlossary(false)}
              className="text-xs text-stone-500 hover:text-stone-800"
            >
              Close
            </button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {Object.values(DUAL_TERMS).map((t) => (
              <div key={t.key} className="rounded-lg border border-stone-100 bg-stone-50 p-3 text-xs">
                <div className="font-semibold text-stone-900">
                  {t.plain} · {t.nyaya} ({t.devanagari})
                </div>
                <p className="mt-1 text-stone-600">{t.gloss}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Three-Zoom Navigation Tabs + BYO-AI Actions */}
      <nav
        aria-label="Three-zoom deliberation navigation"
        className="mb-6 flex flex-wrap items-center justify-between gap-3"
      >
        <div className="inline-flex rounded-xl border border-stone-200 bg-white p-1 shadow-xs">
          {(
            [
              ['overview', '1 · Where they disagree'],
              ['graph', '2 · All claims and links'],
              ['inspector', '3 · One claim: sources and challenge'],
            ] as const
          ).map(([tab, label]) => (
            <button
              key={tab}
              type="button"
              aria-pressed={zoom === tab}
              onClick={() => setZoom(tab)}
              className={`rounded-lg px-3.5 py-2 text-xs font-medium transition ${
                zoom === tab ? 'bg-stone-900 text-white' : 'text-stone-700 hover:bg-stone-100'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setShowImportDrawer((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs font-medium text-stone-800 hover:bg-stone-50"
          >
            <Upload className="h-3.5 w-3.5" /> Import Samvaada Bundle
          </button>
          <button
            type="button"
            onClick={() => {
              setShowContestDrawer(true);
              setZoom('inspector');
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-stone-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-stone-800"
          >
            <Scale className="h-3.5 w-3.5" /> Contest Selected Claim
          </button>
        </div>
      </nav>

      {/* Bundle Import Drawer (Zero-Token BYO-AI) */}
      {showImportDrawer && (
        <section className="mb-6 rounded-xl border border-stone-300 bg-white p-5 shadow-xs">
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-stone-900">
              Import Structured Brief (`Samvaada Bundle` YAML/Markdown or JSON-LD)
            </h2>
            <button
              type="button"
              onClick={() => setShowImportDrawer(false)}
              className="text-xs text-stone-500 hover:text-stone-900"
            >
              Close
            </button>
          </div>
          <p className="mb-3 text-xs text-stone-600">
            Paste output from your personal AI chatbot or GitHub bundle. Validation runs deterministically
            (cycle check, trigram duplicate hints, missing-{formatTerm('pramana', termMode)} warnings) at $0 server AI cost.
          </p>
          <form onSubmit={(e) => void handleImportBundle(e)} className="space-y-3">
            <textarea
              rows={7}
              value={bundleDraftText}
              onChange={(e) => setBundleDraftText(e.target.value)}
              placeholder="Paste YAML frontmatter (--- ... ---) or JSON Samvaada Bundle..."
              className="w-full rounded-lg border border-stone-300 p-3 font-mono text-xs text-stone-900 focus:border-stone-700 focus:outline-none"
            />
            {livePreviewValidation && (
              <div className="rounded-lg border border-stone-200 bg-stone-50 p-3 text-xs">
                <div className="font-medium text-stone-900">
                  Live Client Check:{' '}
                  {livePreviewValidation.valid ? 'Schema & DAG Acyclic ✓' : 'Validation Errors'}
                </div>
                {livePreviewValidation.errors.map((err, i) => (
                  <p key={i} className="mt-1 text-red-700">
                    • [{err.code}] {err.message}
                  </p>
                ))}
                {livePreviewValidation.warnings.map((w, i) => (
                  <p key={i} className="mt-1 text-amber-800">
                    • [{w.code}] {w.message}
                  </p>
                ))}
              </div>
            )}
            {importFeedback && (
              <p className="text-xs font-medium text-stone-800">{importFeedback}</p>
            )}
            <button
              type="submit"
              className="rounded-lg bg-stone-900 px-4 py-2 text-xs font-medium text-white hover:bg-stone-800"
            >
              Validate & Import Bundle
            </button>
          </form>
        </section>
      )}

      {/* ZOOM 1: SABHA DIVERGENCE OVERVIEW */}
      {zoom === 'overview' && (
        <section aria-label="Sabha Divergence Overview" className="space-y-6">
          {/* 3-Column Divergence Summary */}
          <div className="grid gap-4 md:grid-cols-3">
            {(
              [
                [
                  'Evidence',
                  formatTerm('pramana', termMode),
                  Search,
                  detail.brief.divergenceMap.Evidence,
                ],
                [
                  'Inference',
                  formatTerm('tarka', termMode),
                  GitBranch,
                  detail.brief.divergenceMap.Inference,
                ],
                ['Value', 'Axioms & Value Trade-offs', Scale, detail.brief.divergenceMap.Value],
              ] as const
            ).map(([axis, heading, Icon, items]) => (
              <div
                key={axis}
                className={`rounded-xl bg-white p-4 shadow-xs ${DIVERGENCE_STYLE[axis].borderClass}`}
              >
                <div className="flex items-center justify-between">
                  <h2 className="inline-flex items-center gap-1.5 text-sm font-semibold text-stone-900">
                    <Icon className="h-4 w-4" /> {heading}
                  </h2>
                  <span className="rounded-full bg-stone-100 px-2 py-0.5 text-xs font-medium text-stone-700">
                    {items.length}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-stone-500">
                  {DIVERGENCE_STYLE[axis].shapeHint}
                </p>

                <ul className="mt-3 space-y-2.5 text-xs">
                  {items.length === 0 ? (
                    <li className="text-stone-500">No active contest edges on this axis.</li>
                  ) : (
                    items.map((item) => (
                      <li
                        key={item.edgeId}
                        className="rounded-lg border border-stone-200 bg-stone-50 p-2.5"
                      >
                        <div className="font-medium text-stone-900">
                          {item.sourceKey} → {item.targetKey}
                        </div>
                        <p className="mt-1 text-stone-700">{item.sourceStatement}</p>
                      </li>
                    ))
                  )}
                </ul>
              </div>
            ))}
          </div>

          {/* Provisional Siddhanta & Anirnita Open Debates */}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-stone-200 bg-white p-5 shadow-xs">
              <h2 className="inline-flex items-center gap-1.5 text-sm font-semibold text-stone-900">
                <CheckCircle2 className="h-4 w-4 text-emerald-700" />{' '}
                {formatTerm('siddhanta', termMode)}
              </h2>
              <div className="mt-3 space-y-2 text-xs">
                {detail.brief.convergedSiddhanta.length === 0 ? (
                  <p className="text-stone-600">
                    No nodes have reached Provisional Siddhānta yet—preserving open inquiry without
                    premature locks.
                  </p>
                ) : (
                  detail.brief.convergedSiddhanta.map((n) => (
                    <div key={n.id} className="rounded-lg border border-emerald-200 bg-emerald-50 p-3">
                      <div className="font-semibold">{n.canonicalKey}</div>
                      <p className="mt-1">{n.statement}</p>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="rounded-xl border border-stone-200 bg-white p-5 shadow-xs">
              <h2 className="inline-flex items-center gap-1.5 text-sm font-semibold text-stone-900">
                <AlertTriangle className="h-4 w-4 text-amber-700" />{' '}
                {formatTerm('anirnita', termMode)}
              </h2>
              <div className="mt-3 space-y-2 text-xs">
                {detail.brief.anirnitaOpenDebates.length === 0 ? (
                  <p className="text-stone-600">No open synthesis ledger records yet.</p>
                ) : (
                  detail.brief.anirnitaOpenDebates.map((d) => (
                    <div key={d.id} className="rounded-lg border border-amber-200 bg-amber-50 p-3">
                      <div className="font-semibold text-amber-950">
                        {d.id} · {d.outcome}
                      </div>
                      {d.summary && <p className="mt-1 text-stone-800">{d.summary}</p>}
                      {d.prayojana && (
                        <p className="mt-1 text-stone-600">
                          <strong>Impact (Prayojana):</strong> {d.prayojana}
                        </p>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ZOOM 2: ARGUMENT GRAPH & ACCESSIBLE OUTLINE FALLBACK */}
      {zoom === 'graph' && (
        <section aria-label="Canonical Argument Graph and Outline" className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-xl border border-stone-200 bg-white p-5 shadow-xs lg:col-span-2">
            <h2 className="text-sm font-semibold text-stone-900">
              Canonical Argument Graph (DAG — Acyclic Nodes & Edges)
            </h2>
            <p className="mt-1 text-xs text-stone-500">
              Select any node to open the Node & {formatTerm('pramana', termMode)} Inspector.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {detail.nodes.map((node) => {
                const axisStyle = node.divergenceAxis
                  ? DIVERGENCE_STYLE[node.divergenceAxis].borderClass
                  : 'border border-stone-300';
                const isSelected = node.id === selectedNode?.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => {
                      setSelectedNodeId(node.id);
                      setZoom('inspector');
                    }}
                    className={`rounded-xl bg-stone-50 p-3.5 text-left transition hover:bg-stone-100 ${axisStyle} ${
                      isSelected ? 'ring-2 ring-stone-900' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-stone-900">
                        {node.canonicalKey}
                      </span>
                      <span className="rounded bg-white px-1.5 py-0.5 text-[11px] font-medium text-stone-700">
                        {node.nodeType} · {node.livingState}
                      </span>
                    </div>
                    <p className="mt-2 line-clamp-3 text-xs text-stone-700">{node.statement}</p>
                    <div className="mt-2 flex flex-wrap gap-1.5 text-[11px]">
                      {node.steelmanVerified && (
                        <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-emerald-900">
                          Steelman-Verified
                        </span>
                      )}
                      {!node.hasPramana && (
                        <span className="rounded bg-amber-100 px-1.5 py-0.5 text-amber-900">
                          Needs Pramāṇa
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Accessible Keyboard Outline Fallback (WCAG 2.2 AA) */}
          <aside className="rounded-xl border border-stone-200 bg-white p-5 shadow-xs">
            <h2 className="text-sm font-semibold text-stone-900">
              All links, as a list
            </h2>
            <ul className="mt-3 space-y-2 text-xs">
              {detail.edges.map((edge) => (
                <li key={edge.id} className="rounded-lg border border-stone-200 bg-stone-50 p-2.5">
                  <div className="font-medium text-stone-900">
                    {edge.sourceNodeId}{' '}
                    <span className="text-stone-500">[{edge.edgeType}]</span> → {edge.targetNodeId}
                  </div>
                  {edge.rationale && <p className="mt-1 text-stone-600">{edge.rationale}</p>}
                </li>
              ))}
            </ul>
          </aside>
        </section>
      )}

      {/* ZOOM 3: NODE INSPECTOR, PRAMANA DRAWER & PURVAPAKSHA GATE */}
      {zoom === 'inspector' && selectedNode && (
        <section aria-label="Node Inspector" className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-4 rounded-xl border border-stone-200 bg-white p-5 shadow-xs lg:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wide text-stone-500">
                  {selectedNode.nodeType} · {selectedNode.livingState}
                </span>
                <h2 className="text-lg font-semibold text-stone-900">
                  {selectedNode.canonicalKey}
                </h2>
              </div>
              <select
                aria-label="Select node to inspect"
                value={selectedNode.id}
                onChange={(e) => setSelectedNodeId(e.target.value)}
                className="rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-xs text-stone-800"
              >
                {detail.nodes.map((n) => (
                  <option key={n.id} value={n.id}>
                    {n.canonicalKey} ({n.nodeType})
                  </option>
                ))}
              </select>
            </div>

            <p className="rounded-lg bg-stone-50 p-4 text-sm text-stone-900">
              {selectedNode.statement}
            </p>

            {selectedNode.samsaya && (
              <div className="text-xs text-stone-700">
                <strong>{formatTerm('samsaya', termMode)}:</strong> {selectedNode.samsaya}
              </div>
            )}

            {/* Zero-Token BYO-AI Prompt Bridge */}
            <div className="rounded-xl border border-stone-200 bg-stone-50 p-4">
              <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-stone-900">
                <ClipboardCopy className="h-3.5 w-3.5" /> Copy Prompt for Your Personal AI Chatbot
                ($0 Platform Cost)
              </div>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    ['purvapaksha', `Draft ${formatTerm('purvapaksha', termMode)}`],
                    ['pramana', `Find ${formatTerm('pramana', termMode)} Gaps`],
                    ['hetvabhasa', 'Check Fallacies (Hetvābhāsa)'],
                    ['translate', 'Translate Node'],
                  ] as const
                ).map(([preset, label]) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => copyStructuredPrompt(preset)}
                    className="rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-medium text-stone-800 hover:bg-stone-100"
                  >
                    {copiedPromptLabel === preset ? 'Copied to Clipboard ✓' : label}
                  </button>
                ))}
              </div>
            </div>

            {/* Pramana Citations */}
            <div>
              <h3 className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold text-stone-900">
                <BookOpen className="h-3.5 w-3.5" /> {formatTerm('pramana', termMode)} cited for this point
              </h3>
              <ul className="space-y-1.5 text-xs">
                {citedSources.length === 0 && (
                  <li className="text-stone-500">No source cited yet.</li>
                )}
                {citedSources.map((src) => (
                  <li key={src.key} className="rounded border border-stone-200 bg-stone-50 px-3 py-2">
                    <span className="font-semibold text-stone-900">{src.key}</span>{' '}
                    <span className="rounded bg-white px-1.5 py-0.5 text-[10px] font-medium text-stone-700">
                      {SOURCE_STATUS_LABEL[src.status]}
                    </span>{' '}
                    —{' '}
                    {src.uri_or_doi ? (
                      <a
                        href={
                          src.uri_or_doi.startsWith('https://')
                            ? src.uri_or_doi
                            : `https://doi.org/${src.uri_or_doi}`
                        }
                        target="_blank"
                        rel="noreferrer"
                        className="underline"
                      >
                        {src.citation}
                      </a>
                    ) : (
                      src.citation
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Panel: Contest Claim with Purvapaksha Gate (ST-403) */}
          <aside className="rounded-xl border border-stone-200 bg-white p-5 shadow-xs">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="inline-flex items-center gap-1.5 text-sm font-semibold text-stone-900">
                <ShieldAlert className="h-4 w-4 text-stone-800" /> Contest Claim (Pūrvapakṣa Gate)
              </h3>
              {!showContestDrawer && (
                <button
                  type="button"
                  onClick={() => setShowContestDrawer(true)}
                  className="text-xs font-medium text-stone-600 underline"
                >
                  Open
                </button>
              )}
            </div>

            <form onSubmit={(e) => void handleSubmitContest(e)} className="space-y-3 text-xs">
              <div>
                <label className="mb-1 block font-medium text-stone-800">
                  1. Divergence Axis (required)
                </label>
                <select
                  value={divergenceAxis}
                  onChange={(e) => setDivergenceAxis(e.target.value as DivergenceAxis)}
                  className="w-full rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-stone-900"
                >
                  <option value="Evidence">Evidence (Pramāṇa)</option>
                  <option value="Inference">Reasoning (Tarka)</option>
                  <option value="Value">Values / Axioms</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block font-medium text-stone-800">
                  2. State {formatTerm('purvapaksha', termMode)} First
                </label>
                <textarea
                  required
                  rows={3}
                  value={purvapakshaSummary}
                  onChange={(e) => setPurvapakshaSummary(e.target.value)}
                  placeholder="Summarize the target claim at its strongest before objecting..."
                  className="w-full rounded-lg border border-stone-300 p-2 text-stone-900"
                />
              </div>

              <label className="flex items-start gap-2 text-stone-700">
                <input
                  type="checkbox"
                  checked={steelmanConfirmed}
                  onChange={(e) => setSteelmanConfirmed(e.target.checked)}
                  className="mt-0.5"
                />
                <span>
                  I confirm I am addressing this strongest version of the opposing view.
                </span>
              </label>

              <div>
                <label className="mb-1 block font-medium text-stone-800">
                  3. Your Counter-Claim / Evidence
                </label>
                <textarea
                  required
                  rows={3}
                  value={counterStatement}
                  onChange={(e) => setCounterStatement(e.target.value)}
                  placeholder="Provide your specific rebuttal, source, or assumption difference..."
                  className="w-full rounded-lg border border-stone-300 p-2 text-stone-900"
                />
              </div>

              <div>
                <label className="mb-1 block font-medium text-stone-800">
                  Identity Mode (ADR-003)
                </label>
                <select
                  value={actorTier}
                  onChange={(e) =>
                    setActorTier(e.target.value as 'Verified' | 'ScopedAnonymous')
                  }
                  className="w-full rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-stone-900"
                >
                  <option value="Verified">Named contributor (not checked yet)</option>
                  <option value="ScopedAnonymous">
                    Scoped Anonymous (Sensitive Sabhas Only)
                  </option>
                </select>
              </div>

              {contestFeedback && (
                <div className="rounded-lg border border-stone-200 bg-stone-50 p-2.5 font-medium text-stone-800">
                  {contestFeedback}
                </div>
              )}

              <button
                type="submit"
                className="w-full rounded-lg bg-stone-900 px-3 py-2 font-medium text-white hover:bg-stone-800"
              >
                Submit Rebuttal
              </button>
            </form>

            {detail.quarantineQueue.length > 0 && (
              <div className="mt-4 border-t border-stone-100 pt-3 text-xs">
                <div className="inline-flex items-center gap-1 font-semibold text-amber-900">
                  <FileText className="h-3.5 w-3.5" /> Pending Quarantine Queue:{' '}
                  {detail.quarantineQueue.length}
                </div>
              </div>
            )}
          </aside>
        </section>
      )}
    </div>
  );
}
