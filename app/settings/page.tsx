'use client';

import { useState } from 'react';
import { Card, CardTitle } from '@/components/ui/card';

export default function SettingsPage() {
  const [autoCaption, setAutoCaption] = useState(false);
  const [autoTiming, setAutoTiming] = useState(false);
  const [notifications, setNotifications] = useState({
    approvals: true,
    comments: true,
    escalations: true
  });

  const [language, setLanguage] = useState<'English' | 'Roman Urdu'>('English');

  return (
    <div className="space-y-8">
      <Card>
        <CardTitle
          eyebrow="Command"
          title="Automation Permissions"
          description="Toggle what the agent can optimize automatically. Everything stays permission first."
        />
        <div className="mt-4 space-y-4 text-sm text-slate-600">
          <label className="flex w-full items-center justify-between rounded-2xl bg-slate-50 p-4">
            <span>
              <span className="font-semibold text-slate-700">Caption Optimization</span>
              <p className="text-xs text-slate-500">
                When enabled, we auto-improve your draft captions while preserving intent.
              </p>
            </span>
            <Toggle checked={autoCaption} onChange={setAutoCaption} />
          </label>

          <label className="flex w-full items-center justify-between rounded-2xl bg-slate-50 p-4">
            <span>
              <span className="font-semibold text-slate-700">Posting Time Adjustments</span>
              <p className="text-xs text-slate-500">
                Approve automated nudge to shift slots into higher performing windows.
              </p>
            </span>
            <Toggle checked={autoTiming} onChange={setAutoTiming} />
          </label>
        </div>
      </Card>

      <Card>
        <CardTitle
          eyebrow="Signals"
          title="Notification Preferences"
          description="Real-time alerts so you never miss an approval window or high-signal comment."
        />
        <div className="mt-4 space-y-4 text-sm text-slate-600">
          {(
            [
              ['approvals', 'New approval requests'],
              ['comments', 'Priority comment summaries'],
              ['escalations', 'Sensitive escalation alerts']
            ] as const
          ).map(([key, label]) => (
            <label key={key} className="flex w-full items-center justify-between rounded-2xl bg-slate-50 p-4">
              <span className="font-semibold text-slate-700">{label}</span>
              <Toggle
                checked={notifications[key]}
                onChange={(value) => setNotifications((prev) => ({ ...prev, [key]: value }))}
              />
            </label>
          ))}
        </div>
      </Card>

      <Card>
        <CardTitle
          eyebrow="Voice"
          title="Communication Style"
          description="Choose how the agent communicates with you and the community."
        />
        <div className="mt-4 flex gap-3">
          {(['English', 'Roman Urdu'] as const).map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setLanguage(value)}
              className={`rounded-2xl border px-5 py-2 text-sm font-semibold transition ${
                language === value
                  ? 'border-primary-500 bg-primary-50 text-primary-600'
                  : 'border-slate-200 text-slate-500 hover:border-primary-300 hover:text-primary-600'
              }`}
            >
              {value}
            </button>
          ))}
        </div>
        <p className="mt-3 text-xs text-slate-500">
          We honor this tone in all drafts, summaries, and notifications.
        </p>
      </Card>
    </div>
  );
}

function Toggle({
  checked,
  onChange
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-8 w-16 items-center rounded-full transition ${
        checked ? 'bg-primary-500' : 'bg-slate-300'
      }`}
    >
      <span
        className={`inline-block h-6 w-6 transform rounded-full bg-white transition ${
          checked ? 'translate-x-8' : 'translate-x-2'
        }`}
      />
    </button>
  );
}
