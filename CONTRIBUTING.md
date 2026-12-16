# Contributing to ui-kit.ai

## Project Setup

This project is a [pnpm workspaces](https://pnpm.io/workspaces) monorepo managed with [Turborepo](https://turbo.build/repo) for task running and caching.

## Monorepo Structure

- `apps/docs` - Documentation site, one `page.mdx` per component
- `packages/components` - Core UI components, each in a folder with its tests and the examples shown in the docs
- `packages/mocks` - Mock data and services
- `packages/theme` - Design tokens and theming
- `tooling/tests` - Repo-wide checks

ESLint, Prettier and TypeScript settings live at the root, in `eslint.config.mjs`, `.prettierrc` and `.tsconfig.base.json`.

## Development Workflow

- Most changes should be made in `packages/components`
- Try your changes in the docs with `pnpm turbo dev --filter=@ui-kit.ai/docs`, which renders the library from source
- A new component needs an example in `packages/components/src/components/<component>/examples/default.tsx` and a docs page in `apps/docs/src/app/docs/components/<component>/page.mdx`; props tables are read from the source
- CI compares the examples with their screenshots; to accept changes or add new ones, add the `visual-regression:accept` label to the pull request. The `default` ones are the docs' cards

## Commits and Releases

- This project follows [Conventional Commits](https://www.conventionalcommits.org/)
- Commit messages are enforced with [commitlint](https://commitlint.js.org/)
- Format: `type(scope): message` (e.g., `feat(button): add size variants`)
- Automated releases are generated based on commit messages

## Pull Request Process

1. Create a branch with format `type/description` (e.g., `feat/button-variants`)
2. Make your changes
3. Ensure tests and linting pass: `pnpm test && pnpm lint`
4. Submit a pull request
