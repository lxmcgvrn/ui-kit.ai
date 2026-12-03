# Epic: Visual regression tests from the docs examples

Every component has examples (286 across 74 components), and today they live in the docs app, at `apps/docs/components/examples/<component>/<example>.tsx`. Each example is a screenshot test waiting to happen. This epic moves the examples into their own package and turns every one into a visual regression test with Vitest's built-in `toMatchScreenshot`, so a new example is a new test, with no extra work.

## Decisions

- **The examples get their own package, `packages/examples`** (`@ui-kit.ai/examples`, private), shaped like `packages/mocks`. They have two consumers, the docs and the visual tests, and neither is the library.
  - Co-locating them in the components package was rejected. The library would take on the examples' dependencies (MSW and React Query through the mocks, `zod`, `@hookform/resolvers`), its lint and type rules would apply to docs samples, and the examples would import the package from inside itself.
  - Keeping them in the docs app was rejected, because visual testing isn't the docs' job.
  - Next.js already imports `components`, `theme` and `mocks` from source, with no `transpilePackages` or aliases, so a fourth package needs nothing new.
- **Stay as close to Vitest's guide as possible, with the least custom code.** One test file finds the examples with Vite's built-in `import.meta.glob`: no script walks the directories. Screenshots go where Vitest puts them by default: `packages/examples/src/__screenshots__/`, committed to git.
- **Vitest 4 first.** `toMatchScreenshot` doesn't exist in Vitest 3.0.8, which the repo uses today.
- **Chromium only, run locally on macOS for now.** There are no GitHub Actions minutes left. Vitest names each reference by browser and platform (`<name>-chromium-darwin.png`), so the committed references are the macOS ones.
- **Their own script, not part of `pnpm check`.** The guide runs visual tests as a separate project with its own script. Run `pnpm test:visual` before merging a change that could alter how components look.
- **One fixed viewport, the light color scheme, and animations off**, following the guide's advice on stable screenshots.

## Not decided here

- Running the tests in CI. The guide's approach is a Linux runner with a manually triggered workflow that runs `--update` and commits the result. Moving there means regenerating every reference on Linux.
- Docker, for contributors who aren't on macOS.
- Dark-mode screenshots, and screenshots of interaction states such as an open popover.
