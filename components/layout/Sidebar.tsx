'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { clsx } from 'clsx';
import { Fragment } from 'react';

const navigationItems = [
  { href: '/', label: 'Overview', icon: '📊' },
  { href: '/content', label: 'Content Studio', icon: '📝' },
  { href: '/calendar', label: 'Calendar', icon: '🗓️' },
  { href: '/analytics', label: 'Analytics', icon: '📈' },
  { href: '/reports', label: 'Reports', icon: '🧾' },
  { href: '/settings', label: 'Settings', icon: '⚙️' }
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden h-screen w-64 flex-shrink-0 border-r border-slate-200 bg-white/80 backdrop-blur-xl lg:flex">
      <div className="flex h-full w-full flex-col gap-6 p-6">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-100 text-xl">
            🤖
          </div>
          <div>
            <p className="text-sm font-semibold text-primary-600">Agentic Suite</p>
            <h1 className="text-lg font-bold text-slate-900">Social Control</h1>
          </div>
        </div>

        <nav className="flex-1 space-y-1">
          {navigationItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Fragment key={item.href}>
                <Link
                  href={item.href}
                  className={clsx(
                    'flex items-center gap-3 rounded-xl px-4 py-2 text-sm font-medium transition',
                    isActive
                      ? 'bg-primary-100 text-primary-700 shadow-sm'
                      : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
                  )}
                >
                  <span className="text-lg" aria-hidden>
                    {item.icon}
                  </span>
                  {item.label}
                </Link>
              </Fragment>
            );
          })}
        </nav>

        <div className="rounded-2xl bg-gradient-to-tr from-primary-500 to-primary-400 p-6 text-white shadow-lg">
          <p className="text-sm font-semibold uppercase tracking-wide text-white/70">Weekly Goal</p>
          <p className="mt-2 text-2xl font-bold">+18% engagement</p>
          <p className="mt-3 text-sm text-white/80">
            Maintain consistency and respond within 30 minutes to top-tier comments.
          </p>
        </div>
      </div>
    </aside>
  );
}
