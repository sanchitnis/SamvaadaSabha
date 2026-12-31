'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowRight, CheckCircle2, Clock, GitBranch, Scale, Search } from 'lucide-react';
import type { TerminologyMode } from '@/components/terminology';
import { dualTerm } from '@/services/frontpageCatalog';

interface HeroComparisonVisualProps {
  termMode: TerminologyMode;
  primarySabhaSlug: string;
  liveSabhaCount: number;
  totalTopicsCount: number;
}

export function HeroComparisonVisual({
  termMode,
  primarySabhaSlug,
  liveSabhaCount,
  totalTopicsCount,
}: HeroComparisonVisualProps) {
  return (
    <section
      id="why-samvaada"
      aria-labelledby="hero-heading"
      className="mx-auto max-w-7xl px-4 pb-10 pt-8 sm:px-6 lg:px-8 lg:pt-12"
    >
      <div className="grid items-center gap-8 lg:grid-cols-12">
        {/* Left: 90-second Plain-Language Value Pitch */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50/80 px-3 py-1 text-xs font-medium text-[#108a80]">
            <Clock className="h-3.5 w-3.5" />
            <span>1–3 Minute Overview · Canonical Argument Commons</span>
          </div>

          <h1
            id="hero-heading"
            className="mt-4 font-serif text-3xl font-bold leading-tight tracking-tight text-[#16325c] sm:text-4xl lg:text-[2.6rem]"
          >
            Wikipedia maps settled facts.
            <span className="mt-1 block text-[#108a80]">
              SamvaadaSabha maps unsettled questions.
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-stone-700">
            Online comment feeds bury real insights under outrage, duplicate replies, and mixed-up
            facts vs. values.{' '}
            <strong className="font-semibold text-stone-900">SamvaadaSabha</strong> turns any
            complex debate into a single, living argument map—where opponents must{' '}
            <span className="underline decoration-[#cd760e] decoration-2 underline-offset-4">
              {dualTerm(termMode, 'steelman each other fairly', 'Pūrvapakṣa')}
            </span>{' '}
            before contesting a single claim.
          </p>

          {/* 3 Instant Value Pills */}
          <div className="mt-6 grid gap-2.5 sm:grid-cols-3">
            <div className="rounded-xl border border-stone-200 bg-white p-3 shadow-xs">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#16325c]">
                <Search className="h-3.5 w-3.5 text-sky-700" />
                {dualTerm(termMode, 'Facts', 'Pramāṇa')}
              </div>
              <p className="mt-1 text-[11px] leading-snug text-stone-600">
                Primary sources &amp; data verified separately from opinions.
              </p>
            </div>
            <div className="rounded-xl border border-stone-200 bg-white p-3 shadow-xs">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#16325c]">
                <GitBranch className="h-3.5 w-3.5 text-amber-700" />
                {dualTerm(termMode, 'Reasoning', 'Tarka')}
              </div>
              <p className="mt-1 text-[11px] leading-snug text-stone-600">
                Causal chains, assumptions &amp; testable Double Cruxes.
              </p>
            </div>
            <div className="rounded-xl border border-stone-200 bg-white p-3 shadow-xs">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#16325c]">
                <Scale className="h-3.5 w-3.5 text-violet-700" />
                Values &amp; Trade-offs
              </div>
              <p className="mt-1 text-[11px] leading-snug text-stone-600">
                Honest moral priorities mapped without forced consensus.
              </p>
            </div>
          </div>

          {/* Primary Actions + Quick Counters */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="#flagship-debates"
              className="inline-flex items-center gap-2 rounded-xl bg-[#16325c] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1e4378]"
            >
              See Flagship Debates <ArrowDown className="h-4 w-4" />
            </a>
            <Link
              href={`/sabhas/${encodeURIComponent(primarySabhaSlug)}`}
              className="inline-flex items-center gap-2 rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm font-semibold text-[#16325c] shadow-xs transition hover:border-[#108a80] hover:bg-teal-50/40"
            >
              Try Interactive Graph <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-stone-600">
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#108a80]" />
              <strong>{liveSabhaCount}</strong> live seeded Sabhas
            </span>
            <span>·</span>
            <span>
              <strong>{totalTopicsCount}</strong> mapped topics across 4 domains
            </span>
            <span>·</span>
            <span>
              <strong>$0</strong> server AI token lock-in
            </span>
          </div>
        </div>

        {/* Right: Rich Pictorial Comparison Graphic (Broken Feed vs. Canonical Sabha DAG) */}
        <div className="lg:col-span-6">
          <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-5">
            <div className="mb-3 flex items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-bold text-[#16325c]">
                  Why Public Discourse Fails — And How a Sabha Fixes It
                </h2>
                <p className="text-xs text-stone-500">
                  Visual comparison: Chronological Noise vs. Canonical Argument Map (DAG)
                </p>
              </div>
              <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-900">
                No Vote Mobbing
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {/* Panel 1: Broken Discourse */}
              <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-3">
                <div className="flex items-center justify-between text-xs font-bold text-rose-900">
                  <span>1. Social / Comment Thread</span>
                  <span className="rounded bg-rose-100 px-1.5 py-0.5 text-[10px]">
                    Jalpa &amp; Noise
                  </span>
                </div>
                <svg
                  viewBox="0 0 260 220"
                  role="img"
                  aria-label="Diagram of a broken linear comment thread where replies repeat, loop, and mix facts with outrage"
                  className="mt-2 w-full"
                >
                  {/* Tangled arrows */}
                  <path
                    d="M42 40 C95 20, 120 85, 65 100 C25 110, 175 115, 200 72"
                    fill="none"
                    stroke="#e11d48"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                  />
                  <path
                    d="M70 155 C135 190, 195 140, 140 112"
                    fill="none"
                    stroke="#fb7185"
                    strokeWidth="2"
                  />
                  {/* Chaotic reply cards */}
                  <rect x="12" y="16" width="142" height="34" rx="6" fill="#fff" stroke="#fda4af" />
                  <text x="20" y="31" fontSize="9.5" fontWeight="700" fill="#881337">
                    @userA: Hot take!
                  </text>
                  <text x="20" y="43" fontSize="8.5" fill="#9f1239">
                    ▲ 4.2k likes (outrage)
                  </text>

                  <rect x="92" y="64" width="154" height="36" rx="6" fill="#fff" stroke="#fda4af" />
                  <text x="100" y="79" fontSize="9.5" fontWeight="700" fill="#881337">
                    @userB: Strawman reply
                  </text>
                  <text x="100" y="92" fontSize="8.5" fill="#9f1239">
                    Mixes data + moral insult
                  </text>

                  <rect x="18" y="114" width="154" height="34" rx="6" fill="#fff" stroke="#fda4af" />
                  <text x="26" y="129" fontSize="9.5" fontWeight="700" fill="#881337">
                    @userC: Same point #47
                  </text>
                  <text x="26" y="141" fontSize="8.5" fill="#9f1239">
                    Buried insight · repeats loop
                  </text>

                  <rect x="64" y="164" width="180" height="40" rx="6" fill="#ffe4e6" stroke="#e11d48" />
                  <text x="74" y="181" fontSize="9.5" fontWeight="700" fill="#881337">
                    Outcome: Chronological Amnesia
                  </text>
                  <text x="74" y="195" fontSize="8.5" fill="#9f1239">
                    Newcomers restart from zero
                  </text>
                </svg>
              </div>

              {/* Panel 2: SamvaadaSabha Canonical DAG */}
              <div className="rounded-xl border border-teal-200 bg-teal-50/40 p-3">
                <div className="flex items-center justify-between text-xs font-bold text-[#16325c]">
                  <span>2. Canonical Sabha Graph</span>
                  <span className="rounded bg-teal-100 px-1.5 py-0.5 text-[10px] text-teal-900">
                    Vāda &amp; Clarity
                  </span>
                </div>
                <svg
                  viewBox="0 0 260 220"
                  role="img"
                  aria-label="Diagram of SamvaadaSabha acyclic graph separating a framing question into Steelman, Evidence, Reasoning, Value branches, and Synthesis"
                  className="mt-2 w-full"
                >
                  <defs>
                    <marker
                      id="hero-arrow"
                      viewBox="0 0 10 10"
                      refX="8"
                      refY="5"
                      markerWidth="5"
                      markerHeight="5"
                      orient="auto-start-reverse"
                    >
                      <path d="M 0 1 L 10 5 L 0 9 z" fill="#16325c" />
                    </marker>
                  </defs>

                  {/* Top Question Node */}
                  <rect x="44" y="10" width="172" height="32" rx="8" fill="#16325c" />
                  <text x="130" y="24" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff">
                    Framing Doubt (Saṃśaya)
                  </text>
                  <text x="130" y="36" textAnchor="middle" fontSize="8" fill="#cbd5e1">
                    1 canonical node · zero duplicates
                  </text>

                  {/* Steelman Shield */}
                  <rect x="34" y="54" width="192" height="30" rx="7" fill="#fef3c7" stroke="#cd760e" strokeWidth="1.5" />
                  <text x="130" y="68" textAnchor="middle" fontSize="9" fontWeight="700" fill="#78350f">
                    ★ Steelman Gate (Pūrvapakṣa)
                  </text>
                  <text x="130" y="79" textAnchor="middle" fontSize="8" fill="#92400e">
                    Opponent confirms fairness first
                  </text>

                  <line x1="130" y1="42" x2="130" y2="54" stroke="#16325c" strokeWidth="1.5" markerEnd="url(#hero-arrow)" />

                  {/* 3 Divergence Branches */}
                  <line x1="80" y1="84" x2="46" y2="108" stroke="#0369a1" strokeWidth="1.5" markerEnd="url(#hero-arrow)" />
                  <line x1="130" y1="84" x2="130" y2="108" stroke="#b45309" strokeWidth="1.5" strokeDasharray="3 2" markerEnd="url(#hero-arrow)" />
                  <line x1="180" y1="84" x2="214" y2="108" stroke="#6d28d9" strokeWidth="1.5" markerEnd="url(#hero-arrow)" />

                  {/* Evidence */}
                  <rect x="8" y="110" width="76" height="44" rx="6" fill="#fff" stroke="#0369a1" strokeWidth="2" />
                  <text x="46" y="126" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#0c4a6e">
                    Evidence
                  </text>
                  <text x="46" y="138" textAnchor="middle" fontSize="7.5" fill="#475569">
                    Pramāṇa
                  </text>
                  <text x="46" y="149" textAnchor="middle" fontSize="7.2" fill="#0369a1">
                    Solid border
                  </text>

                  {/* Reasoning */}
                  <rect x="92" y="110" width="76" height="44" rx="6" fill="#fff" stroke="#b45309" strokeWidth="2" strokeDasharray="4 2" />
                  <text x="130" y="126" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#78350f">
                    Reasoning
                  </text>
                  <text x="130" y="138" textAnchor="middle" fontSize="7.5" fill="#475569">
                    Tarka / Crux
                  </text>
                  <text x="130" y="149" textAnchor="middle" fontSize="7.2" fill="#b45309">
                    Dashed border
                  </text>

                  {/* Values */}
                  <rect x="176" y="110" width="76" height="44" rx="6" fill="#fff" stroke="#6d28d9" strokeWidth="2.5" />
                  <rect x="179" y="113" width="70" height="38" rx="4" fill="none" stroke="#6d28d9" strokeWidth="0.9" />
                  <text x="214" y="126" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#4c1d95">
                    Values
                  </text>
                  <text x="214" y="138" textAnchor="middle" fontSize="7.5" fill="#475569">
                    Axioms
                  </text>
                  <text x="214" y="149" textAnchor="middle" fontSize="7.2" fill="#6d28d9">
                    Double border
                  </text>

                  {/* Convergence lines */}
                  <line x1="46" y1="154" x2="105" y2="174" stroke="#108a80" strokeWidth="1.4" />
                  <line x1="130" y1="154" x2="130" y2="174" stroke="#108a80" strokeWidth="1.4" />
                  <line x1="214" y1="154" x2="155" y2="174" stroke="#108a80" strokeWidth="1.4" />

                  {/* Synthesis */}
                  <rect x="30" y="174" width="200" height="34" rx="8" fill="#108a80" />
                  <text x="130" y="190" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#fff">
                    Transparent Divergence &amp; Synthesis
                  </text>
                  <text x="130" y="201" textAnchor="middle" fontSize="7.8" fill="#ccfbf1">
                    Brief exported · Dissent preserved
                  </text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
