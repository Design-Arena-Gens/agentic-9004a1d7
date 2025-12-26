import { Card, CardTitle } from '@/components/ui/card';
import { performanceTimeline, weeklyMetrics } from '@/lib/data';
import { format } from 'date-fns';

const weekNotes = [
  'Instagram reels with transformation hooks produced 2.3x retention vs. previous week.',
  'LinkedIn carousel on product narrative achieved 38% save rate — top decile performance.',
  'Community Q&A thread on X delivered 4 qualified inbound partnership requests.'
];

const monthNotes = [
  'Net new followers up 11.4% MoM, driven by consistent thought-leadership cadence.',
  'Average engagement rate improved to 6.8% (from 5.1%), exceeding industry benchmark by 1.9x.',
  'Content mix diversified: 42% short-form video, 33% thought-leadership, 25% community-led assets.'
];

const actionPlan = [
  {
    title: 'Double down on educational micro-video series',
    impact: 'High',
    rationale: 'Top driver of saves and shares; convert into weekly episodic format with recurring CTA.',
    owner: 'Creative Pod'
  },
  {
    title: 'Launch LinkedIn newsletter companion to carousel drops',
    impact: 'Medium',
    rationale: 'Opportunity to capture executive audience emails during peak engagement windows.',
    owner: 'Demand Team'
  },
  {
    title: 'Pilot A/B on TikTok hook pacing',
    impact: 'Medium',
    rationale: 'Retain top-of-funnel reach by testing 0.8s vs 1.3s text overlays on video intros.',
    owner: 'Growth Squad'
  }
];

export default function ReportsPage() {
  const currentLabel = performanceTimeline[0].label;
  const startLabel = performanceTimeline[performanceTimeline.length - 1].label;

  return (
    <div className="space-y-8">
      <section className="grid gap-6 lg:grid-cols-[1.1fr,0.9fr]">
        <Card>
          <CardTitle
            eyebrow="Weekly Summary"
            title={`${startLabel} → ${currentLabel}`}
            description="Human-readable recap you can ship to stakeholders without edits."
          />
          <ul className="mt-4 space-y-3 text-sm text-slate-600">
            {weekNotes.map((note) => (
              <li key={note} className="rounded-2xl bg-slate-50 p-4">
                {note}
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <CardTitle
            eyebrow="Monthly Pulse"
            title={`As of ${format(new Date(), 'MMM d, yyyy')}`}
            description="Key narrative arcs and what changed versus last month."
          />
          <ul className="mt-4 space-y-3 text-sm text-slate-600">
            {monthNotes.map((note) => (
              <li key={note} className="rounded-2xl bg-slate-50 p-4">
                {note}
              </li>
            ))}
          </ul>
        </Card>
      </section>

      <Card>
        <CardTitle
          eyebrow="Performance Stack"
          title="KPI Table"
          description="Level-set with leadership. Every recommendation ties back to a north-star metric."
        />
        <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200">
          <table className="min-w-full divide-y divide-slate-200 text-sm text-slate-600">
            <thead className="bg-slate-50 text-xs uppercase">
              <tr>
                <th className="px-4 py-3 text-left font-semibold text-slate-500">Metric</th>
                <th className="px-4 py-3 text-left font-semibold text-slate-500">Value</th>
                <th className="px-4 py-3 text-left font-semibold text-slate-500">Trend</th>
                <th className="px-4 py-3 text-left font-semibold text-slate-500">Benchmark</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {weeklyMetrics.map((metric) => (
                <tr key={metric.label}>
                  <td className="px-4 py-4 font-semibold text-slate-700">{metric.label}</td>
                  <td className="px-4 py-4">{metric.value}</td>
                  <td
                    className={`px-4 py-4 font-semibold ${
                      metric.indicator === 'up' ? 'text-emerald-600' : 'text-rose-500'
                    }`}
                  >
                    {metric.trend}
                  </td>
                  <td className="px-4 py-4 text-slate-500">{metric.supporting}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card>
        <CardTitle
          eyebrow="Action Board"
          title="Prioritized Initiatives"
          description="Approval required before execution. Each move shows owner and expected impact."
        />
        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          {actionPlan.map((item) => (
            <div key={item.title} className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4">
              <p className="text-sm font-semibold text-slate-700">{item.title}</p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-primary-500">
                Impact {item.impact}
              </p>
              <p className="mt-2 text-sm text-slate-500">{item.rationale}</p>
              <p className="mt-3 text-xs text-slate-400">Proposed owner: {item.owner}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-slate-500">
            Ready to export? Generate PDF and share the link with leadership when aligned.
          </p>
          <button
            type="button"
            className="rounded-full border border-primary-500 px-5 py-2 text-sm font-semibold text-primary-600 transition hover:bg-primary-50"
          >
            Download PDF
          </button>
        </div>
      </Card>
    </div>
  );
}
