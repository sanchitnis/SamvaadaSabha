'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { TerminologyMode } from '@/components/terminology';

interface BrandHeaderProps {
  termMode: TerminologyMode;
  onChangeTermMode: (mode: TerminologyMode) => void;
  primarySabhaSlug: string;
}

export function BrandHeader({
  termMode,
  onChangeTermMode,
  primarySabhaSlug,
}: BrandHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-stone-200/90 bg-[#faf8f5]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        {/* Side-by-side logo lockup + mobile fallback */}
        <div className="flex items-center justify-between gap-3">
          <Link href="/" className="group flex items-center gap-3 focus:outline-none">
            <img
              src="/logo-horizontal.png"
              alt="SamvaadaSabha — Exploring the truth together, not winning individual arguments"
              width={460}
              height={107}
              className="hidden h-12 w-auto object-contain sm:block"
            />
            <div className="flex items-center gap-2.5 sm:hidden">
              <img
                src="/logo-mark-sm.png"
                alt="SamvaadaSabha emblem"
                width={40}
                height={40}
                className="h-10 w-10 object-contain"
              />
              <div>
                <div className="font-serif text-base font-bold tracking-wide text-[#16325c]">
                  SAMVAADASABHA
                </div>
                <div className="text-[11px] italic text-stone-600">
                  Exploring the truth together
                </div>
              </div>
            </div>
          </Link>

          <Link
            href={`/sabhas/${encodeURIComponent(primarySabhaSlug)}`}
            className="inline-flex items-center gap-1 rounded-lg bg-[#16325c] px-3 py-1.5 text-xs font-medium text-white shadow-xs transition hover:bg-[#1e4378] lg:hidden"
          >
            Workbench <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Navigation + Terminology Mode Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 lg:justify-end">
          <nav
            aria-label="Front page sections"
            className="flex flex-wrap items-center gap-4 text-xs font-medium text-stone-700"
          >
            <a href="#why-samvaada" className="hover:text-[#16325c]">
              Why &amp; How
            </a>
            <a href="#flagship-debates" className="hover:text-[#16325c]">
              Flagship Debates
            </a>
            <a href="#categories-matrix" className="hover:text-[#16325c]">
              Categories &amp; Topics
            </a>
            <a href="#epistemic-toolkit" className="hover:text-[#16325c]">
              Toolkit &amp; Roles
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <div
              role="group"
              aria-label="Dual-layer terminology display mode"
              className="inline-flex rounded-lg border border-stone-200 bg-white p-0.5 text-[11px]"
            >
              {(
                [
                  ['plain', 'Plain'],
                  ['dual', 'Dual'],
                  ['nyaya', 'Nyāya'],
                ] as const
              ).map(([mode, label]) => (
                <button
                  key={mode}
                  type="button"
                  aria-pressed={termMode === mode}
                  onClick={() => onChangeTermMode(mode)}
                  className={`rounded-md px-2 py-1 font-medium transition ${
                    termMode === mode
                      ? 'bg-[#16325c] text-white'
                      : 'text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <Link
              href={`/sabhas/${encodeURIComponent(primarySabhaSlug)}`}
              className="hidden items-center gap-1.5 rounded-lg bg-[#16325c] px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-[#1e4378] lg:inline-flex"
            >
              Open Sabha Workbench <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
