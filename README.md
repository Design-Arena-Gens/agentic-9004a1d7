# Agentic Social Media HQ

A Next.js 14 control center that lets you run social media operations the way a senior strategist would—data-first, approval-driven, and laser-focused on engagement growth. The assistant keeps every post pending until you confirm while surfacing recommendations, analytics, and scheduling insights across Instagram, Facebook, TikTok, LinkedIn, and X.

## Features

- **Executive Dashboard** – Snapshot of engagement, audience growth, persona insights, and recommended posting windows.
- **Content Studio** – Drop in your draft, produce platform-specific caption upgrades, call-to-actions, and hashtags without changing your core message.
- **Calendar View** – Seven-day scheduling grid that respects “no post without approval” rules and highlights open slots.
- **Analytics Hub** – Trend analysis, rising topics, channel contribution breakdowns, and escalation playbooks for comments and DMs.
- **Reporting Suite** – Weekly and monthly narratives, KPI table, and prioritized action board ready for stakeholder distribution.
- **Permissioned Automation** – Toggles to control caption rewrites, timing adjustments, and communication language (English or Roman Urdu).

## Tech Stack

- [Next.js 14 App Router](https://nextjs.org/docs/app)
- [React 18](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) for design system-level styling

## Quick Start

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## Production Build

```bash
npm run build
npm start
```

## Linting

```bash
npm run lint
```

## Deployment

The project is ready for Vercel. Use:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-9004a1d7
```

## Notes

- All analytics are mock data sources designed for demonstration and strategy planning.
- Automations remain off by default and must be approved in the Settings page before the agent takes action.
