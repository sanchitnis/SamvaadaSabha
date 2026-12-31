import React from 'react';
import Link from 'next/link';
import { Check, Minus } from 'lucide-react';

const WORKS = [
  'Read a debate as a map of claims, objections and sources',
  'Object to a claim, after restating it, on evidence, reasoning or values',
  'Import an argument drafted with your own AI chatbot; loops are rejected and likely duplicates flagged',
  'Download the current state of a debate as a brief (.md or JSON-LD)',
];

const NOT_YET = [
  'No sign-in: anyone can post, and names and identity type are not checked',
  'No way for the other side to confirm that a restatement is fair',
  'No way to reply, withdraw or close an objection, so a challenged claim stays challenged',
  'No review screen for held anonymous submissions, no translation, no forecast scoring',
];

export function WorksToday({ primarySabhaSlug }: { primarySabhaSlug: string }) {
  return (
    <section id="works-today" aria-labelledby="works-heading" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs sm:p-7">
        <h2 id="works-heading" className="font-serif text-2xl font-bold text-[#16325c]">
          What works today, and what does not
        </h2>
        <div className="mt-5 grid gap-6 md:grid-cols-2">
          {(
            [
              ['You can', WORKS, Check, 'text-[#108a80]'],
              ['Not built yet', NOT_YET, Minus, 'text-[#cd760e]'],
            ] as const
          ).map(([title, items, Icon, color]) => (
            <div key={title}>
              <h3 className="text-sm font-bold text-[#16325c]">{title}</h3>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-stone-700">
                {items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <Icon className={`mt-1 h-4 w-4 shrink-0 ${color}`} aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-5 border-t border-stone-100 pt-4 text-sm text-stone-700">
          <strong className="text-stone-900">Know one of these subjects?</strong> Pick a claim in a{' '}
          <Link href={`/sabhas/${encodeURIComponent(primarySabhaSlug)}`} className="font-semibold text-[#108a80] underline">
            sample debate
          </Link>{' '}
          and challenge the weakest step, or{' '}
          <a href="https://github.com/sanchitnis/SamvaadaSabha/issues" className="font-semibold text-[#108a80] underline">
            tell us what is missing
          </a>
          .
        </p>
      </div>
    </section>
  );
}
