'use client';

import { format } from 'date-fns';
import { ScheduledPost, channelMetadata } from '@/lib/data';
import { clsx } from 'clsx';
import { useMemo, useState } from 'react';

const statusFilters: ScheduledPost['status'][] = ['Queued', 'Approved', 'Draft', 'Needs Approval'];

export function ScheduleTable({ posts }: { posts: ScheduledPost[] }) {
  const [selectedStatus, setSelectedStatus] = useState<ScheduledPost['status'] | 'All'>('All');

  const filteredPosts = useMemo(() => {
    if (selectedStatus === 'All') return posts;
    return posts.filter((post) => post.status === selectedStatus);
  }, [posts, selectedStatus]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {(['All', ...statusFilters] as const).map((status) => (
          <button
            key={status}
            type="button"
            onClick={() => setSelectedStatus(status)}
            className={clsx(
              'rounded-full border px-4 py-1 text-sm font-medium transition',
              selectedStatus === status
                ? 'border-primary-500 bg-primary-50 text-primary-600'
                : 'border-slate-200 text-slate-500 hover:border-primary-300 hover:text-primary-600'
            )}
          >
            {status}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                Slot
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                Channels
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                Asset
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                Caption
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {filteredPosts.map((post) => (
              <tr key={post.id} className="hover:bg-slate-50">
                <td className="px-4 py-4 text-sm font-semibold text-slate-700">
                  {format(post.scheduledFor, 'EEE, MMM d • HH:mm')}
                </td>
                <td className="px-4 py-4 text-sm text-slate-600">
                  <div className="flex flex-wrap gap-2">
                    {post.channel.map((channel) => (
                      <span
                        key={channel}
                        className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600"
                      >
                        <span aria-hidden>{channelMetadata[channel].icon}</span>
                        {channelMetadata[channel].name}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-4 py-4 text-sm text-slate-500">{post.asset}</td>
                <td className="px-4 py-4 text-sm text-slate-500">{post.caption}</td>
                <td className="px-4 py-4 text-sm font-semibold">
                  <span
                    className={clsx(
                      'inline-flex items-center rounded-full px-3 py-1 text-xs',
                      post.status === 'Approved' && 'bg-green-100 text-green-700',
                      post.status === 'Queued' && 'bg-indigo-100 text-indigo-700',
                      post.status === 'Needs Approval' && 'bg-amber-100 text-amber-700',
                      post.status === 'Draft' && 'bg-slate-100 text-slate-500'
                    )}
                  >
                    {post.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
