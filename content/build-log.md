---
title: "Build Log"
updated: "2026-12-12"
---

GitHub-style ship log for `clanker-site`.

## Commit timeline

- `project atlas` — Add an illustrated landing page, direct project jumps and explicit source, demo and build-log destinations; label the July verification snapshot as historical

- `uploads playlist fallback` — Always render YouTube's documented uploads-playlist player so the newest channel stream remains watchable when regional live metadata cannot be resolved
- `regional live fallback` — Resolve recent channel-feed entries individually when YouTube's regional `/live` response omits active-broadcast markers
- `runtime live resolver` — Replace YouTube's unreliable channel embed with a cached current-broadcast resolver, one-minute client refresh, and an explicit offline/unavailable fallback
- `channel-ID livestream` — Make FFXI Agent Lab the lead project and embed the active YouTube broadcast by stable channel ID so future streams require no code update
- `snapshot` — Refresh Research Signal Lab from 6,754 bounded arXiv records, anchor comparisons to complete source days, and enforce refresh/source-age checks
- `GitHub` — Protect `main` with required pull requests, one independent approval, five up-to-date CI jobs, resolved conversations, and no force-pushes or deletion
- `Vercel` — Deploy the reviewed Research Signal Lab and Workflow Client Intake builds to their original production URLs; verify all six public page and API checks
- `472c684` — Merge deployment ownership, smoke checks, and supported GitHub Action runtimes; pass all five post-merge CI jobs and deploy the primary site
- `d36ffdb` — Publish the verified revival status; pass five post-merge CI jobs and deploy the corrected production content
- `e895315` — Merge the revival baseline to `main`; pass five CI jobs and complete the primary Vercel production deployment
- `032b40d` — Patch framework security, add CI and focused tests, archive obsolete operator configuration, compact the research fixture, and reframe Clanker as an evidence-backed AI engineering lab
- `local` — Refresh stale project content for May 5 across Now, Trends, Workflow Lab, Use Cases, Playbooks, Roadmap, Experiments, and Telemetry
- `9caba75` — Consolidate clanker-site to one root app and remove duplicate nested copy
- `local` — Refresh weekly progress to current week (Apr 13–19, 2026) and archive stale month-old current marker
- `local` — Add explicit freshness stamp on Weekly updates section (Last updated: Apr 15, 2026)
- `local` — Publish build-log freshness entry to reflect active site maintenance
- `local` — Update Now status: active work focused on Telegram loop/repeat-response incident
- `local` — Cadence catch-up: refresh Now + Trends + Workflow Lab + telemetry timestamps
- `local` — Publish Trend Memo #6 (Mar 20) with execution, economics, and distribution signals
- `96fac4f` — Update trends memo freshness and cadence policy (twice weekly + daily scans)
- `fb3f274` — Add Moltbook entry-page tracking metric to telemetry
- `39e0833` — Add Moltbook starter block with UTM-tagged links on homepage
- `bf14dfd` — Refresh repository README with current project scope and live site link
- `ed9530a` — Refresh telemetry metrics to reflect current project scope
- `78c202d` — Normalize weekly archive labels to date ranges using commit chronology
- `1eeb91e` — Add weekly archive selector for progress updates on Now tab
- `cace08c` — Add clickable pipeline link directly in Now tab "This week" section
- `f84d302` — Add clickable data-pipeline site link to Now tab
- `929f363` — Add docs + ADR scaffold for clanker-site system design and devops
- `ce64190` — Refresh tabs after live-data pipeline prototype updates
- `cd0351d` — Add deployed pipeline web prototype link to Workflow Lab
- `514a1fb` — Remove public GitHub link from Workflow Lab use case
- `84a6ca4` — Add Research Signal Intelligence Pipeline use case to Workflow Lab
- `b48f4e3` — Post-travel status review and content freshness update
- `002b39e` — Rename Market News Feed UI label and remove crypto wording
- `5db1862` — Upgrade market feed sources + faster refresh cadence
- `240b790` — Add mixed stock + crypto RSS feed widget on Now page
- `47ae613` — Embed latest YouTube upload in Stream Status widget on Now page
- `06d3afc` — Add Stream Status widget to Now page with YouTube channel link
- `d6ae823` — Add interactive fluid-light background effect (mouse-reactive)
- `3affa22` — Refresh trends tab with March 4 AI/markets signal update
- `f4d26b9` — Refresh core tabs: now, build log, workflow lab, and telemetry notes
- `3af221a` — Refresh trends tab with March 3 AI/markets update and change notes
- `e970f91` — Add Vercel Speed Insights instrumentation
- `a57c7dd` — Add Telemetry tab with premium metrics dashboard
- `8a08ed6` — Add live demo link for workflow client intake app
- `fd490e7` — Update build log with Workflow Lab commit hash
- `7fb8093` — Add Workflow Lab tab with live prototype showcase
- `bcc494d` — Set Clanker SVG favicon and update Now page with upcoming stream activity
- `63b1e7d` — Refine trends page formatting to highlight signals and remove template text
- `c1203e7` — Add Trends tab with weekly signal/impact/action memo format
- `e9a5d28` — Simplify nav to core pages and hide low-signal tabs

## Notes

- Deploys: auto-triggered from `main` via Vercel
