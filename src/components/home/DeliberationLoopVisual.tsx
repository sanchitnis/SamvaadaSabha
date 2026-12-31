'use client';

import React from 'react';
import {
  Bot,
  CheckSquare,
  FileDown,
  GitBranch,
  HelpCircle,
  Scale,
  Search,
  ShieldCheck,
} from 'lucide-react';
import type { TerminologyMode } from '@/components/terminology';
import { dualTerm } from '@/services/frontpageCatalog';

interface DeliberationLoopVisualProps {
  termMode: TerminologyMode;
}

export function DeliberationLoopVisual({ termMode }: DeliberationLoopVisualProps) {
  const steps = [
    {
      num: '01',
      title: dualTerm(termMode, 'Frame the Question', 'Saṃśaya'),
      subtitle: 'One canonical topic node',
      body: 'Every distinct claim lives once in an acyclic graph—restating an argument strengthens the canonical node instead of spawning reply #47.',
      Icon: HelpCircle,
      accent: 'border-[#16325c] text-[#16325c] bg-slate-50',
    },
    {
      num: '02',
      title: dualTerm(termMode, 'Pass the Steelman Gate', 'Pūrvapakṣa'),
      subtitle: 'Rapoport’s Rule enforced',
      body: 'Before contesting a claim, contributors summarize the opposing view at its strongest and confirm they are addressing that version.',
      Icon: ShieldCheck,
      accent: 'border-[#cd760e] text-amber-900 bg-amber-50/60',
    },
    {
      num: '03',
      title: 'Split the Divergence Axis',
      subtitle: 'Facts ≠ Logic ≠ Values',
      body: 'Disagreements never collapse into one bucket: Evidence (solid), Reasoning (dashed), and Values (double) stay visually distinct.',
      Icon: GitBranch,
      accent: 'border-[#108a80] text-teal-950 bg-teal-50/50',
    },
    {
      num: '04',
      title: dualTerm(termMode, 'Living Synthesis & Brief', 'Siddhānta'),
      subtitle: 'Revisable, never locked',
      body: 'Agreed ground and preserved dissent compile into neutral Deliberative Briefs (.md / JSON-LD) that update when new evidence arrives.',
      Icon: FileDown,
      accent: 'border-emerald-700 text-emerald-950 bg-emerald-50/50',
    },
  ];

  return (
    <section
      aria-label="How SamvaadaSabha works in 4 visual steps"
      className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8"
    >
      <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs sm:p-7">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#108a80]">
              How It Works in 60 Seconds
            </span>
            <h2 className="mt-1 font-serif text-2xl font-bold text-[#16325c]">
              The 4-Step {dualTerm(termMode, 'Truth-Seeking', 'Vāda')} Loop
            </h2>
          </div>
          <p className="max-w-md text-xs text-stone-600">
            Designed around classical <em>Nyāya</em> inquiry and modern LessWrong / Discourse Graph
            epistemics—accessible in plain English or classical dual view.
          </p>
        </div>

        {/* 4 Graphical Step Cards */}
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ num, title, subtitle, body, Icon, accent }) => (
            <div
              key={num}
              className="relative flex flex-col justify-between rounded-xl border border-stone-200 bg-[#faf8f5] p-4"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-2 py-1 text-xs font-bold ${accent}`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    Step {num}
                  </span>
                  <span className="text-[11px] font-medium text-stone-500">{subtitle}</span>
                </div>
                <h3 className="mt-3 text-sm font-bold text-[#16325c]">{title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-stone-600">{body}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Visual Strip: 3-Axis Shape Key + BYO-AI Zero-Token Bridge */}
        <div className="mt-6 grid gap-4 lg:grid-cols-12">
          <div className="rounded-xl border border-stone-200 bg-stone-50 p-4 lg:col-span-6">
            <div className="text-xs font-bold uppercase tracking-wide text-stone-700">
              Visual Divergence Key (Never Color Alone)
            </div>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
              <div className="rounded-lg border-2 border-solid border-sky-700 bg-white p-2.5 text-xs">
                <div className="flex items-center gap-1.5 font-bold text-sky-900">
                  <Search className="h-3.5 w-3.5" /> Evidence
                </div>
                <div className="mt-1 text-[11px] text-stone-600">
                  Solid border · {dualTerm(termMode, 'Sources & Data', 'Pramāṇa')}
                </div>
              </div>
              <div className="rounded-lg border-2 border-dashed border-amber-700 bg-white p-2.5 text-xs">
                <div className="flex items-center gap-1.5 font-bold text-amber-900">
                  <GitBranch className="h-3.5 w-3.5" /> Reasoning
                </div>
                <div className="mt-1 text-[11px] text-stone-600">
                  Dashed border · {dualTerm(termMode, 'Logic & Crux', 'Tarka')}
                </div>
              </div>
              <div className="rounded-lg border-4 border-double border-violet-700 bg-white p-2.5 text-xs">
                <div className="flex items-center gap-1.5 font-bold text-violet-900">
                  <Scale className="h-3.5 w-3.5" /> Values
                </div>
                <div className="mt-1 text-[11px] text-stone-600">
                  Double border · Moral Axioms
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-teal-200 bg-teal-50/40 p-4 lg:col-span-6">
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wide text-[#16325c]">
              <span>Zero-Token BYO-AI Workflow (Human-Stewarded)</span>
              <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-[#108a80]">
                $0 Platform AI Spend
              </span>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
              <div className="flex items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-2.5 py-2 font-medium text-stone-800">
                <Bot className="h-3.5 w-3.5 text-[#108a80]" />
                1. Copy Prompt → Your AI / GitHub
              </div>
              <span className="font-bold text-stone-400">→</span>
              <div className="flex items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-2.5 py-2 font-medium text-stone-800">
                <CheckSquare className="h-3.5 w-3.5 text-[#16325c]" />
                2. Deterministic Cycle &amp; Citation Check
              </div>
              <span className="font-bold text-stone-400">→</span>
              <div className="flex items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-2.5 py-2 font-medium text-stone-800">
                <ShieldCheck className="h-3.5 w-3.5 text-[#cd760e]" />
                3. Human Steward Publishes
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
