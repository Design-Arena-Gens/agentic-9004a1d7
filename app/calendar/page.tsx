import { Card, CardTitle } from '@/components/ui/card';
import { channelMetadata, scheduledPosts } from '@/lib/data';
import { addDays, format, startOfToday } from 'date-fns';

const today = startOfToday();
const days = Array.from({ length: 7 }).map((_, index) => addDays(today, index));

export default function CalendarPage() {
  const grouped = days.map((day) => {
    const entries = scheduledPosts
      .filter((post) => format(post.scheduledFor, 'yyyy-MM-dd') === format(day, 'yyyy-MM-dd'))
      .sort((a, b) => a.scheduledFor.getTime() - b.scheduledFor.getTime());
    return { day, entries };
  });

  return (
    <div className="space-y-8">
      <Card>
        <CardTitle
          eyebrow="Publishing Map"
          title="Seven Day Calendar"
          description="Every slot is recommended for approval. We execute only when you confirm."
        />
        <div className="mt-6 grid gap-4 lg:grid-cols-7">
          {grouped.map(({ day, entries }) => (
            <div key={day.toISOString()} className="rounded-2xl border border-slate-200 bg-white p-4">
              <div className="flex flex-col">
                <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  {format(day, 'EEE')}
                </span>
                <span className="text-lg font-semibold text-slate-900">{format(day, 'MMM d')}</span>
              </div>
              <div className="mt-4 space-y-3">
                {entries.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-3 text-xs text-slate-400">
                    Waiting for approved asset
                  </div>
                ) : (
                  entries.map((entry) => (
                    <div key={entry.id} className="rounded-xl bg-primary-50/50 p-3 text-xs text-slate-600">
                      <p className="text-sm font-semibold text-slate-700">
                        {format(entry.scheduledFor, 'HH:mm')} • {entry.asset}
                      </p>
                      <p className="mt-1 line-clamp-2">{entry.caption}</p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {entry.channel.map((channel) => (
                          <span
                            key={channel}
                            className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-1 text-[11px] font-semibold text-primary-600"
                          >
                            <span aria-hidden>
                              {channelMetadata[channel as keyof typeof channelMetadata].icon}
                            </span>
                            {channelMetadata[channel as keyof typeof channelMetadata].name}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <CardTitle
          eyebrow="Cadence Strategy"
          title="Why These Slots"
          description="Slots are chosen from past performance, audience heat, and cross-channel uplift."
        />
        <ul className="mt-4 space-y-4 text-sm text-slate-600">
          <li className="rounded-2xl bg-slate-50 p-4">
            📈 <span className="font-semibold">Stacking demand</span> — mid-week early evenings drive the
            highest save-to-view ratio across Instagram and TikTok.
          </li>
          <li className="rounded-2xl bg-slate-50 p-4">
            🧠 <span className="font-semibold">Thought-leadership windows</span> — Tuesday mornings remain
            best for LinkedIn decisions makers engaging with C-suite POV content.
          </li>
          <li className="rounded-2xl bg-slate-50 p-4">
            🤝 <span className="font-semibold">Conversation velocity</span> — Monday morning X threads set
            up the week with agenda-setting narratives.
          </li>
        </ul>
      </Card>
    </div>
  );
}
