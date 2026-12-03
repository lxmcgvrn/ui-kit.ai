---
title: Screenshot every example with Vitest's visual regression tests
status: done
priority: p2
type: test
size: m
depends_on: [vitest-4-upgrade, examples-package]
---

## Context

With Vitest 4 in place and the examples in `packages/examples`, each example can become a screenshot test. Follow Vitest's guide (https://vitest.dev/guide/browser/visual-regression-testing) as closely as possible, with the least custom code. Read the epic's `README.md` for the decisions: Chromium only, run locally on macOS, its own script, and screenshots committed in Vitest's default folder.

Read `packages/components/vitest.config.mjs` for how browser tests load the library CSS today. Read the examples package's provider for MSW, and the guide's advice on fonts, animations and viewports.

## Work required

1. Add `packages/examples/vitest.config.mjs` with one browser project named `vrt`, as the guide sets it up:
   - Chromium only, through the Playwright provider, headless.
   - One fixed viewport.
   - It includes only `*.vrt.test.tsx`.
2. Add a setup file that:
   - loads the library and theme CSS;
   - turns animations and transitions off;
   - serves MSW's `mockServiceWorker.js` from the package's `public/`, so examples that fetch get mock data.
3. Add one test file, `src/examples.vrt.test.tsx`. It finds every example with `import.meta.glob`, and makes one test per example, named `<component>/<example>`. Each test renders the example in the package's provider, waits for `document.fonts.ready`, and calls `toMatchScreenshot` on the rendered example.
4. Add `test:visual` and `test:visual:update` scripts (the second passes `--update`), and a root `pnpm test:visual` through Turbo. Keep both out of `pnpm check`.
5. Generate the references on macOS, review them, and commit them under `packages/examples/src/__screenshots__/`.
6. Add a short section to `CONTRIBUTING.md`: when to run `pnpm test:visual`, how to update the references, and that they are macOS references.

## Acceptance criteria

- [x] `pnpm test:visual` runs one test per example, and passes on macOS with the committed references.
- [x] There is one reference screenshot per example in `packages/examples/src/__screenshots__/`, named for Chromium on macOS.
- [x] Changing a component's color, for example `Button`'s background, fails that component's tests with a diff image. Revert the change afterwards.
- [x] A new example file gets a test with no other change.
- [x] The test code walks no directories itself: it finds examples with `import.meta.glob`.
- [x] `pnpm check` doesn't run the visual tests.
- [x] `CONTRIBUTING.md` explains running and updating the references.

## Out of scope

- A CI workflow, other browsers, Docker, and references for other platforms.
- Dark-mode screenshots and interaction states, such as an open popover or a focused field.
- Changing examples to make them screenshot-friendly, apart from what a test needs to be stable.
