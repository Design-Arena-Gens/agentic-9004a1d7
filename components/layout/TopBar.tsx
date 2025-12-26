'use client';

import { useMemo } from 'react';
import { format } from 'date-fns';

export function TopBar() {
  const now = useMemo(() => new Date(), []);

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-slate-200 bg-white/70 px-6 backdrop-blur-xl">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
          Social Media Command Center
        </p>
        <h2 className="text-lg font-semibold text-slate-900">
          {format(now, 'EEEE, MMMM do')}
        </h2>
      </div>
      <div className="flex items-center gap-3">
        <div className="rounded-full bg-primary-100 px-3 py-1 text-xs font-medium text-primary-700">
          SLA: 28m response
        </div>
        <button
          type="button"
          className="rounded-full bg-primary-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-primary-600/40 transition hover:bg-primary-700"
        >
          New Brief
        </button>
      </div>
    </header>
  );
}
