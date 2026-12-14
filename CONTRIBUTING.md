# Contributing to ui-kit.ai

## Project Setup

This project is a [pnpm workspaces](https://pnpm.io/workspaces) monorepo managed with [Turborepo](https://turbo.build/repo) for task running and caching.

## Monorepo Structure

- `apps/docs` - Documentation site (auto-generated)
- `packages/components` - Core UI components
- `packages/mcp-server` - Model Context Protocol server
- `packages/metadata` - Component metadata
- `packages/mocks` - Mock data and services
- `packages/storybook` - Component development and testing
- `packages/theme` - Design tokens and theming
- `tooling/tests` - Repo-wide checks

ESLint, Prettier and TypeScript settings live at the root, in `eslint.config.mjs`, `.prettierrc` and `.tsconfig.base.json`.

## Development Workflow

- Most changes should be made in `packages/components`
- Validate and test your changes with `packages/storybook`
- The documentation site (`apps/docs`) is primarily auto-generated from Storybook and rarely requires manual updates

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
