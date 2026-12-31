'use client';

import React from 'react';
import Link from 'next/link';
import {
  Award,
  BookOpen,
  Compass,
  Crosshair,
  GraduationCap,
  Layers,
  Scale,
  ShieldCheck,
  Users,
} from 'lucide-react';
import type { TerminologyMode } from '@/components/terminology';
import { dualTerm } from '@/services/frontpageCatalog';

interface LessWrongToolkitAndRolesProps {
  termMode: TerminologyMode;
  primarySabhaSlug: string;
}

export function LessWrongToolkitAndRoles({
  termMode,
  primarySabhaSlug,
}: LessWrongToolkitAndRolesProps) {
  const lwPractices = [
    {
      title: 'Epistemic Status Over Certainty',
      tag: 'LessWrong Norm → Living States',
      body: 'Every node states how settled it is (Open, Steelman-Verified, Contested, Provisional Synthesis) so contributors update in public without losing face.',
      Icon: Layers,
    },
    {
      title: 'Rigor Separate From Agreement',
      tag: 'Dual-Axis Evaluation',
      body: 'Inspired by LessWrong’s Karma vs. Agree/Disagree split—we track Steelman Endorsements and Pramāṇa citations, never raw upvote mobs.',
      Icon: Scale,
    },
    {
      title: 'Double Crux Hunting',
      tag: 'CFAR / LessWrong Method',
      body: 'Instead of trading 50 surface talking points, participants isolate the hinge premise Y that would change both sides’ conclusion.',
      Icon: Crosshair,
    },
    {
      title: 'Falsification & Calibration',
      tag: 'Popper + Forecasting',
      body: 'Reasoning and Forecast nodes declare explicit falsification triggers and target dates so track records compound over time.',
      Icon: Compass,
    },
  ];

  const roles = [
    {
      role: 'Learner & Student',
      badge: 'Practice Sandbox',
      desc: 'Practice summarizing opposing views fairly and distinguishing facts from values without affecting public graphs.',
      Icon: GraduationCap,
    },
    {
      role: 'Contributor',
      badge: 'Verified or Scoped-Anon',
      desc: 'Submit claims, primary sources (Pramāṇa), or draft Samvaada Bundles from your own AI chatbot.',
      Icon: BookOpen,
    },
    {
      role: 'Steelmanner / Curator',
      badge: 'Earn Steelman Trust',
      desc: 'Merge duplicate points into canonical nodes and verify Pūrvapakṣa fairness.',
      Icon: ShieldCheck,
    },
    {
      role: 'Synthesizer & Reviewer',
      badge: 'Deliberative Briefs',
      desc: 'Compile neutral Siddhānta briefs preserving dissent and audit high-impact citations.',
      Icon: Award,
    },
  ];

  return (
    <>
      <section
        id="epistemic-toolkit"
        aria-labelledby="toolkit-heading"
        className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8"
      >
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: LessWrong-Inspired Epistemic Toolkit */}
          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6 lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-wider text-[#108a80]">
              Epistemic Toolkit · Inspired by LessWrong &amp; Nyāya
            </span>
            <h2 id="toolkit-heading" className="mt-1 font-serif text-2xl font-bold text-[#16325c]">
              4 Rationalist Practices Built Into the Interface
            </h2>
            <p className="mt-1 text-xs text-stone-600">
              Instead of relying on willpower alone, SamvaadaSabha encodes proven rationalist norms
              directly into the graph structure.
            </p>

            <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
              {lwPractices.map(({ title, tag, body, Icon }) => (
                <div
                  key={title}
                  className="rounded-xl border border-stone-200 bg-[#faf8f5] p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#16325c] text-white">
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <span className="rounded bg-white px-2 py-0.5 text-[10px] font-semibold text-[#108a80] border border-stone-200">
                      {tag}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-sm font-bold text-[#16325c]">{title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-stone-600">{body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Progressive Roles & Learner Track */}
          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6 lg:col-span-5">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#cd760e]">
              <Users className="h-3.5 w-3.5" />
              Progressive Participation
            </div>
            <h2 className="mt-1 font-serif text-2xl font-bold text-[#16325c]">
              Enter as a Learner, Grow Into a Steward
            </h2>
            <p className="mt-1 text-xs text-stone-600">
              High rigor never means gatekeeping. Start by practicing{' '}
              {dualTerm(termMode, 'steelmanning', 'Pūrvapakṣa')} in minutes.
            </p>

            <div className="mt-5 space-y-2.5">
              {roles.map(({ role, badge, desc, Icon }) => (
                <div
                  key={role}
                  className="flex items-start gap-3 rounded-xl border border-stone-200 bg-[#faf8f5] p-3"
                >
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-[#108a80] border border-teal-200">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-1">
                      <span className="text-xs font-bold text-[#16325c]">{role}</span>
                      <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-medium text-stone-600 border border-stone-200">
                        {badge}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] leading-snug text-stone-600">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4">
              <Link
                href={`/sabhas/${encodeURIComponent(primarySabhaSlug)}`}
                className="inline-flex w-full items-center justify-center rounded-xl bg-[#108a80] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#0d746b]"
              >
                Launch Live Sabha Workbench →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Calm Branded Footer */}
      <footer className="mt-6 border-t border-stone-200 bg-white/80">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <img
              src="/logo-mark-sm.png"
              alt="SamvaadaSabha mark"
              width={36}
              height={36}
              className="h-9 w-9 object-contain"
            />
            <div>
              <div className="font-serif text-sm font-bold text-[#16325c]">
                SamvaadaSabha · संवाद सभा
              </div>
              <div className="text-xs text-stone-500">
                Exploring the truth together — not winning individual arguments.
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-stone-600">
            <Link href={`/sabhas/${encodeURIComponent(primarySabhaSlug)}`} className="hover:text-[#16325c]">
              Flagship Workbench
            </Link>
            <a
              href={`/api/sabhas/${encodeURIComponent(primarySabhaSlug)}/brief?format=md`}
              className="hover:text-[#16325c]"
            >
              Sample Deliberative Brief (.md)
            </a>
            <a href="/api/health" className="hover:text-[#16325c]">
              System Health
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
