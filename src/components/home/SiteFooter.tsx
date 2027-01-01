import React from 'react';
import Link from 'next/link';

export function SiteFooter({ primarySabhaSlug }: { primarySabhaSlug: string }) {
  const slug = encodeURIComponent(primarySabhaSlug);
  return (
    <footer className="mt-6 border-t border-stone-200 bg-white/80">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <img src="/logo-mark-sm.png" alt="SamvaadaSabha mark" width={36} height={36} className="h-9 w-9 object-contain" />
          <div>
            <div className="font-serif text-sm font-bold text-[#16325c]">SamvaadaSabha · संवाद सभा</div>
            <div className="text-xs text-stone-500">
              Exploring the truth together — not winning individual arguments.
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-xs text-stone-600">
          <Link href={`/sabhas/${slug}`} className="hover:text-[#16325c]">
            Sample debates
          </Link>
          <a href={`/api/sabhas/${slug}/brief?format=md`} className="hover:text-[#16325c]">
            Sample brief (.md)
          </a>
          <a href="https://github.com/sanchitnis/SamvaadaSabha" className="hover:text-[#16325c]">
            Source on GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
