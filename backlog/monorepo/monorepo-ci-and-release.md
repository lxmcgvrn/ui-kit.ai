---
title: Update CI, release-please and the docs deploy for the monorepo
status: done
priority: p1
type: chore
size: s
depends_on: [monorepo-tools-package]
---

## Context

Three workflows and the release config still assume one package at the repo root. Read `.github/workflows/code-quality.yml`, `publish-docs.yml`, `publish.yml` and `release-please.yml`, plus `release-please-config.json`, `release-please-manifest.json` and `CHANGELOG.md`.

Facts to work from:

- The docs deploy publishes `apps/docs/out` to Cloudflare Pages with `cloudflare/pages-action`, so the deploy directory is set in the workflow, not in a dashboard.
- release-please tracks one package at path `.`. It must track `packages/components` instead, and its changelog lives in that package, so a docs-only commit stops bumping the library.
- Turborepo's own guides cover GitHub Actions and caching; `--affected` needs full git history.

You can't run GitHub Actions here. Prove each change by running the same commands locally, and leave watching the first run on `main` to the user.

## Work required

1. Update the workflows' build, check, smoke-pack and publish steps to the new commands and paths, and the docs deploy to publish `apps/docs/out`.
2. Publish the library from `packages/components` (for example `pnpm --filter @ui-kit.ai/components publish`), checking that the tarball is the `dist`-only one the smoke test sees.
3. Point release-please's config and manifest at `packages/components`, and move `CHANGELOG.md` there with its history.
4. Cache Turbo's `.turbo` directory between runs with `actions/cache`, keyed on the lockfile. Skip a remote cache.
5. Validate the workflow YAML syntax with whatever lint is installed, and say in the commit message what could only be checked by a real run.

## Acceptance criteria

- [x] Each workflow runs only commands that exist and work at the repo root, and the commands are the ones run locally to check them.
- [x] The docs deploy step's directory is `apps/docs/out`, and `pnpm build` produces it.
- [x] `release-please-config.json` and the manifest name `packages/components` with the same component name, and `CHANGELOG.md` lives there.
- [x] `pnpm --dir packages/components pack` produces (`pnpm --filter ... pack` is not a pnpm 10 option) a tarball with `dist` only, and `pnpm smoke:pack` passes.
- [x] The commit message lists what only a real run on `main` can confirm.
- [x] `pnpm check` passes.

## Out of scope

- Merging the epic's branch or triggering a release.
- Remote Turborepo caching.
- Changing the Cloudflare project or its secrets.
