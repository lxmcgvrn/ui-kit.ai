---
title: Record the docs site's speed before the monorepo split
status: todo
priority: p1
type: chore
size: s
---

## Context

The split must not slow down the docs site. We spent a lot of effort making it fast to iterate on, and "fast" has no number written down yet, so nothing can tell us whether the split regressed it. Read `backlog/monorepo/README.md` first, then the docs `next.config.mjs` and `src/docs/AGENTS.md`.

Rough figures from earlier tuning, to sanity-check what you measure: warm pages answer in 50–170ms, an edit renders in 0.1–0.2s, a production build takes 17–25s. Measure with `curl` against a dev server started by the script. The Browser pane gets in the way if the user is clicking around.

The user often keeps their own `pnpm dev` running, and Next 16 refuses a second `next dev` in the same directory while that one holds its lock. If the script can't start its server for that reason, don't kill theirs: set this ticket `blocked` with the reason.

## Work required

Write `scripts/docs-perf.ts`, runnable with `tsx` and with no new dependencies. It measures:

1. **Cold start**: from spawning `next dev` in `src/docs` to the first 200 on `/docs/components/tooltip`.
2. **Warm page**: the median over five fetches of five different pages, after each has been visited once.
3. **Edit to render, component**: change a visible string in a component source file, then poll a page that renders it until the new string appears.
4. **Edit to render, docs page**: the same for an `.mdx` page.
5. **Production build**: wall time of `pnpm build:docs`.

Take the median of at least three runs for metrics 1 to 4. The script restores every file it edits, even when it fails, and leaves `git status` as it found it. Run it, and write the results into the `## Baselines` section of `backlog/monorepo/README.md`: the date, the machine, the command, and one number per metric.

## Acceptance criteria

- [ ] `pnpm exec tsx scripts/docs-perf.ts` prints one number per metric and exits 0.
- [ ] After a run, `git status --short` shows nothing the script changed, including after a run interrupted with Ctrl-C.
- [ ] `## Baselines` in `backlog/monorepo/README.md` holds a dated table with the five metrics.
- [ ] Two runs in a row agree within about 20% on each metric. If one can't, the README says why.
- [ ] `pnpm check` passes.

## Out of scope

- Making the docs faster.
- Changing the Next, Turbopack or MDX configuration.
- Measuring the library's tests or the library build.
