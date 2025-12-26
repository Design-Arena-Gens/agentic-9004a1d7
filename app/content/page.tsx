'use client';

import { FormEvent, useMemo, useState } from 'react';
import { Card, CardTitle } from '@/components/ui/card';
import { channelMetadata, postingWindows } from '@/lib/data';
import { format } from 'date-fns';

type CaptionPlan = {
  platform: string;
  optimizedCaption: string;
  hashtags: string[];
  callToAction: string;
  bestTime: string;
};

const coreCtas = ['Learn more', 'Save for later', 'Share with your team', 'DM us to collaborate'];

export default function ContentStudioPage() {
  const [rawCaption, setRawCaption] = useState('');
  const [coreMessage, setCoreMessage] = useState('');
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(['instagram', 'linkedin']);
  const [tone, setTone] = useState<'Playful' | 'Professional' | 'Bold'>('Professional');
  const [plans, setPlans] = useState<CaptionPlan[]>([]);

  const platformOptions = useMemo(
    () =>
      Object.entries(channelMetadata).map(([key, info]) => ({
        value: key,
        label: info.name,
        icon: info.icon
      })),
    []
  );

  function handlePlatformToggle(value: string) {
    setSelectedPlatforms((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  }

  function buildCaptionPlan(message: string, base: string, platform: string): CaptionPlan {
    const platformKey = platform as keyof typeof channelMetadata;
    const persona = channelMetadata[platformKey];
    const slot = postingWindows[platformKey][0];
    const hashtags = base
      .split(' ')
      .filter((word) => word.length > 5)
      .slice(0, 3)
      .map((word) => `#${word.replace(/[^a-zA-Z]/g, '').toLowerCase()}`)
      .filter((tag, index, arr) => tag && arr.indexOf(tag) === index);

    const finalTags = [
      ...hashtags,
      ...persona.primaryGoal
        .split(' ')
        .slice(0, 2)
        .map((word) => `#${word.replace(/[^a-zA-Z]/g, '').toLowerCase()}`)
    ]
      .filter(Boolean)
      .slice(0, 5);

    const emojiLead = tone === 'Playful' ? '✨' : tone === 'Bold' ? '🚨' : '📌';
    const emojiCTA = tone === 'Playful' ? '👇' : tone === 'Bold' ? '⚡' : '👉';

    const optimizedCaption = [
      `${emojiLead} ${message}`,
      base ? `\n${base.trim()}` : '',
      `\n${emojiCTA} ${coreCtas[Math.floor(Math.random() * coreCtas.length)]}`
    ]
      .join('')
      .trim();

    return {
      platform: persona.name,
      optimizedCaption,
      hashtags: finalTags,
      callToAction: `${emojiCTA} ${coreCtas[Math.floor(Math.random() * coreCtas.length)]}`,
      bestTime: `${slot.day} at ${slot.time}`
    };
  }

  function handleGenerate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!coreMessage && !rawCaption) return;

    const baseMessage = coreMessage || rawCaption;
    const generated = selectedPlatforms.map((platform) =>
      buildCaptionPlan(baseMessage, rawCaption, platform)
    );
    setPlans(generated);
  }

  return (
    <div className="space-y-8">
      <section className="grid gap-6 lg:grid-cols-[1.1fr,0.9fr]">
        <Card>
          <CardTitle
            eyebrow="Creative Workspace"
            title="Caption Refinery"
            description="We keep your voice intact while polishing for each channel. Nothing goes live without your approval."
          />

          <form className="mt-6 space-y-5" onSubmit={handleGenerate}>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Core Message
              </label>
              <textarea
                value={coreMessage}
                onChange={(event) => setCoreMessage(event.target.value)}
                placeholder="What do you need to communicate?"
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white/80 p-4 text-sm text-slate-700 shadow-inner focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-100"
                rows={3}
              />
            </div>

            <div>
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Draft Caption (optional)
              </label>
              <textarea
                value={rawCaption}
                onChange={(event) => setRawCaption(event.target.value)}
                placeholder="Paste your current caption draft and we will elevate it."
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white/80 p-4 text-sm text-slate-700 shadow-inner focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-100"
                rows={4}
              />
            </div>

            <div>
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Platforms
              </label>
              <div className="mt-2 flex flex-wrap gap-2">
                {platformOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => handlePlatformToggle(option.value)}
                    className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition ${
                      selectedPlatforms.includes(option.value)
                        ? 'border-primary-500 bg-primary-50 text-primary-600'
                        : 'border-slate-200 text-slate-500 hover:border-primary-300 hover:text-primary-600'
                    }`}
                  >
                    <span className="text-lg" aria-hidden>
                      {option.icon}
                    </span>
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Desired Tone
              </label>
              <div className="mt-2 flex gap-3">
                {(['Professional', 'Playful', 'Bold'] as const).map((value) => (
                  <label
                    key={value}
                    className={`flex cursor-pointer items-center gap-2 rounded-2xl border px-4 py-2 text-sm ${
                      tone === value
                        ? 'border-primary-500 bg-primary-50 text-primary-600'
                        : 'border-slate-200 text-slate-500 hover:border-primary-200 hover:text-primary-600'
                    }`}
                  >
                    <input
                      type="radio"
                      name="tone"
                      value={value}
                      checked={tone === value}
                      onChange={() => setTone(value)}
                      className="hidden"
                    />
                    {value}
                  </label>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between">
              <p className="text-xs text-slate-500">
                Approved slots only. Once you confirm, we queue assets and await your go signal.
              </p>
              <button
                type="submit"
                className="rounded-full bg-primary-600 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-primary-600/40 transition hover:bg-primary-700"
              >
                Generate Optimizations
              </button>
            </div>
          </form>
        </Card>

        <Card>
          <CardTitle
            eyebrow="Guardrails"
            title="Posting Rules"
            description="We only publish with explicit approvals. Here are the defaults we're honoring."
          />
          <ul className="mt-4 space-y-3 text-sm text-slate-600">
            <li className="rounded-2xl bg-slate-50 p-4">
              ✅ No content goes live without your assets and scheduled approval window.
            </li>
            <li className="rounded-2xl bg-slate-50 p-4">
              ✅ Captions are rewritten per platform but core messaging stays intact.
            </li>
            <li className="rounded-2xl bg-slate-50 p-4">
              ✅ We flag sensitive topics and wait for your instruction before engaging.
            </li>
            <li className="rounded-2xl bg-slate-50 p-4">
              ✅ Hashtags rotate to avoid spam and stay aligned with brand voice.
            </li>
            <li className="rounded-2xl bg-slate-50 p-4">
              ✅ We recommend best posting windows, you give the final go / no-go.
            </li>
          </ul>
        </Card>
      </section>

      {plans.length > 0 ? (
        <section className="grid gap-6 lg:grid-cols-2">
          {plans.map((plan) => (
            <Card key={plan.platform}>
              <CardTitle
                eyebrow={plan.platform}
                title="Optimized Caption"
                description="Crafted for tone, pacing, and performance while honoring your message."
              />
              <div className="mt-4 space-y-4 text-sm text-slate-600">
                <div className="rounded-2xl bg-slate-50 p-4 whitespace-pre-wrap">
                  {plan.optimizedCaption}
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Recommended CTA
                  </p>
                  <p className="mt-1 text-sm font-semibold text-primary-600">{plan.callToAction}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Suggested Hashtags
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {plan.hashtags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Best Slot
                  </p>
                  <p className="mt-1 text-sm text-slate-500">{plan.bestTime}</p>
                  <p className="text-xs text-slate-400">
                    Generated on {format(new Date(), 'MMM d, yyyy • HH:mm')}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </section>
      ) : (
        <Card className="border-dashed border-2 border-primary-200 bg-primary-50/40 text-center">
          <div className="space-y-3 py-10">
            <p className="text-lg font-semibold text-primary-600">Awaiting your creative brief</p>
            <p className="text-sm text-primary-500">
              Share your next asset and we will draft platform-ready captions, schedules, and hashtags
              — always pending your approval.
            </p>
          </div>
        </Card>
      )}
    </div>
  );
}
