import { Sparkline } from '@/components/analytics/Sparkline';
import { ScheduleTable } from '@/components/posts/ScheduleTable';
import { Card, CardTitle } from '@/components/ui/card';
import {
  audiencePersona,
  channelMetadata,
  contentInsights,
  performanceTimeline,
  postingWindows,
  scheduledPosts,
  weeklyMetrics
} from '@/lib/data';

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {weeklyMetrics.map((metric) => (
          <Card key={metric.label} className="relative overflow-hidden">
            <CardTitle eyebrow="Weekly Pulse" title={metric.label} />
            <div className="mt-6 flex items-end justify-between">
              <div>
                <p className="text-3xl font-semibold text-slate-900">{metric.value}</p>
                <p
                  className={
                    metric.indicator === 'up'
                      ? 'mt-1 text-sm font-semibold text-emerald-600'
                      : 'mt-1 text-sm font-semibold text-rose-500'
                  }
                >
                  {metric.trend}
                </p>
              </div>
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                {metric.supporting}
              </span>
            </div>
          </Card>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.05fr,0.95fr]">
        <Card>
          <CardTitle
            eyebrow="Engagement Trajectory"
            title="Performance Timeline"
            description="Engagement, reach, and saves tracked across the last 30 days."
          />
          <div className="mt-6">
            <Sparkline data={performanceTimeline.map((point) => point.engagement)} />
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {['engagement', 'reach', 'saves'].map((key) => (
              <div key={key} className="rounded-xl bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  {key}
                </p>
                <p className="mt-2 text-xl font-semibold text-slate-900">
                  {performanceTimeline[0][key as 'engagement' | 'reach' | 'saves'].toLocaleString()}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Last touchpoint • {performanceTimeline[performanceTimeline.length - 1].label}
                </p>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardTitle
            eyebrow="Audience Heatmap"
            title="Priority Posting Windows"
            description="Top performing slots from the last 8 weeks, confidence-weighted."
          />
          <div className="mt-6 space-y-4">
            {Object.entries(postingWindows).map(([channel, slots]) => (
              <div key={channel} className="rounded-xl bg-slate-50/80 p-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-slate-700">
                    <span className="mr-2 text-lg" aria-hidden>
                      {channelMetadata[channel as keyof typeof channelMetadata].icon}
                    </span>
                    {channelMetadata[channel as keyof typeof channelMetadata].name}
                  </p>
                  <span className="text-xs font-semibold uppercase tracking-wide text-primary-500">
                    {channelMetadata[channel as keyof typeof channelMetadata].primaryGoal}
                  </span>
                </div>
                <div className="mt-3 space-y-2">
                  {slots.map((slot) => (
                    <div key={`${slot.day}-${slot.time}`} className="flex items-center gap-3">
                      <div className="w-28 text-sm text-slate-500">
                        {slot.day} • {slot.time}
                      </div>
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-200">
                        <div
                          className="h-full rounded-full bg-primary-500"
                          style={{ width: `${slot.confidence * 100}%` }}
                        />
                      </div>
                      <span className="w-12 text-right text-xs font-semibold text-slate-500">
                        {(slot.confidence * 100).toFixed(0)}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.7fr,1.3fr]">
        <Card>
          <CardTitle
            eyebrow="Insight Engine"
            title="Strategic Content Signals"
            description="Data-backed observations paired with next actions you can brief instantly."
          />
          <ul className="mt-4 space-y-4">
            {contentInsights.map((item) => (
              <li key={item.title} className="rounded-xl bg-slate-50 p-4">
                <p className="text-sm font-semibold text-slate-700">{item.title}</p>
                <p className="mt-2 text-sm text-slate-500">
                  <span className="font-semibold text-primary-600">Insight:</span> {item.insight}
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  <span className="font-semibold text-primary-600">Action:</span> {item.recommendation}
                </p>
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <CardTitle
            eyebrow="Calendar Control"
            title="Upcoming Schedule"
            description="Every slot remains approval-first. No automation runs without explicit consent."
          />
          <div className="mt-4">
            <ScheduleTable posts={scheduledPosts} />
          </div>
        </Card>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardTitle
            eyebrow="Audience Modeling"
            title="Persona Breakdown"
            description="Who is engaging and how to meet them where they are."
          />
          <div className="mt-4 space-y-4">
            {audiencePersona.map((persona) => (
              <div key={persona.segment} className="rounded-xl bg-slate-50 p-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-slate-700">{persona.segment}</p>
                  <span className="rounded-full bg-primary-100 px-3 py-1 text-xs font-semibold text-primary-600">
                    {persona.size}
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-500">{persona.needs}</p>
                <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Resonant hooks
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {persona.contentHooks.map((hook) => (
                    <span
                      key={hook}
                      className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-primary-500 shadow-inner"
                    >
                      {hook}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardTitle
            eyebrow="Operational Guardrails"
            title="How We Moderate"
            description="Every action routes through your approvals and brand guidelines."
          />
          <ul className="mt-4 space-y-4">
            <li className="rounded-xl bg-slate-50 p-4">
              <p className="text-sm font-semibold text-slate-700">Posting Discipline</p>
              <p className="mt-2 text-sm text-slate-500">
                No auto-publishing. Slots are queued with optimized recommendations and held until you
                confirm.
              </p>
            </li>
            <li className="rounded-xl bg-slate-50 p-4">
              <p className="text-sm font-semibold text-slate-700">Sensitive Comment Escalations</p>
              <p className="mt-2 text-sm text-slate-500">
                Flagged in under 10 minutes with suggested replies. Nothing posts without a human
                decision.
              </p>
            </li>
            <li className="rounded-xl bg-slate-50 p-4">
              <p className="text-sm font-semibold text-slate-700">Insights Transparency</p>
              <p className="mt-2 text-sm text-slate-500">
                Every recommendation shows its data source so strategy stays defensible.
              </p>
            </li>
          </ul>
        </Card>
      </section>
    </div>
  );
}
