import { Sparkline } from '@/components/analytics/Sparkline';
import { Card, CardTitle } from '@/components/ui/card';
import {
  commentPlaybook,
  engagementBreakdown,
  performanceTimeline,
  platformScorecard,
  trendingTopics
} from '@/lib/data';

const engagementData = performanceTimeline
  .slice()
  .reverse()
  .map((point) => point.engagement);

export default function AnalyticsPage() {
  return (
    <div className="space-y-8">
      <section className="grid gap-6 lg:grid-cols-[1.1fr,0.9fr]">
        <Card>
          <CardTitle
            eyebrow="Macro View"
            title="Engagement Trend"
            description="30-day aggregate of likes, comments, and saves across channels."
          />
          <div className="mt-6 rounded-2xl bg-slate-50/80 p-4">
            <Sparkline data={engagementData} />
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-3 text-sm text-slate-600">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                7-day Avg.
              </p>
              <p className="mt-1 text-xl font-semibold text-slate-900">
                {Math.round(engagementData.slice(-7).reduce((acc, cur) => acc + cur, 0) / 7).toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Highest Day
              </p>
              <p className="mt-1 text-xl font-semibold text-slate-900">
                {Math.max(...engagementData).toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Volatility
              </p>
              <p className="mt-1 text-xl font-semibold text-emerald-600">Low</p>
            </div>
          </div>
        </Card>

        <Card>
          <CardTitle
            eyebrow="Momentum Map"
            title="Trending Themes"
            description="Topics gaining traction within our engaged audience segments."
          />
          <ul className="mt-4 space-y-3">
            {trendingTopics.map((topic) => (
              <li key={topic.theme} className="rounded-2xl bg-slate-50 p-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-slate-700">{topic.theme}</p>
                  <span className="rounded-full bg-primary-100 px-3 py-1 text-xs font-semibold text-primary-600">
                    {(topic.momentum * 100).toFixed(0)} momentum
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-500">{topic.hook}</p>
              </li>
            ))}
          </ul>
        </Card>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardTitle
            eyebrow="Channel Breakdown"
            title="Contribution & Lift"
            description="Weighted share of engagement plus rolling 4-week trajectory."
          />
          <div className="mt-4 space-y-4">
            {engagementBreakdown.map((entry) => (
              <div key={entry.channel}>
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-slate-700">{entry.channel}</p>
                  <span className="text-xs font-semibold text-emerald-600">{entry.lift}</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-slate-200">
                  <div
                    className="h-2 rounded-full bg-primary-500"
                    style={{ width: `${entry.contributions * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardTitle
            eyebrow="Conversation Blueprint"
            title="Comment Playbook"
            description="Default behaviors. Sensitive items are always routed back for approval."
          />
          <ul className="mt-4 space-y-4">
            {commentPlaybook.map((rule) => (
              <li key={rule.kind} className="rounded-2xl bg-slate-50 p-4">
                <p className="text-sm font-semibold text-slate-700">{rule.kind}</p>
                <p className="mt-2 text-sm text-slate-500">{rule.recommendation}</p>
              </li>
            ))}
          </ul>
        </Card>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        {platformScorecard.map((platform) => (
          <Card key={platform.platform}>
            <CardTitle eyebrow="Scorecard" title={platform.platform} />
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              {platform.highlights.map((highlight) => (
                <li key={highlight} className="rounded-xl bg-slate-50 p-3">
                  {highlight}
                </li>
              ))}
            </ul>
            <div className="mt-4 rounded-xl bg-primary-50 p-4 text-sm text-primary-700">
              <p className="text-xs font-semibold uppercase tracking-wide text-primary-500">Next Move</p>
              <p className="mt-2">{platform.focus}</p>
            </div>
          </Card>
        ))}
      </section>
    </div>
  );
}
