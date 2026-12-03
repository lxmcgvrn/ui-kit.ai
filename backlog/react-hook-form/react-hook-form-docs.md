---
title: Document the React Hook Form components on their base component pages
status: todo
priority: p2
type: docs
size: m
depends_on: [react-hook-form-subpath]
---

## Context

The docs list `form-text-field`, `form-number-field`, `form-select`, `form-combo-box`, `form-radio-group`, `form-checkbox-group`, `form-switch`, `form-submit-button` and `form-reset-on-submit` as standalone component pages, beside `form`. They are adapters for components that already have pages: `text-field`, `number-field`, `select`, `combo-box`, `radio-group`, `checkbox-group` and `switch`.

Read `backlog/react-hook-form/README.md` for the decisions, `apps/docs/AGENTS.md` and the monorepo epic's README for the docs rules (static `page.mdx` routes only, example source must appear in the served HTML), then two of the current form pages and their examples to see what to move.

## Work required

1. On each of the seven base pages, add a "With React Hook Form" section. It holds the adapter's example (moved from its `form-*` page), the import from `@ui-kit.ai/components/react-hook-form`, and a `PropsTable` for the adapter's props.
2. Rewrite the `form` page as the guide. It covers installing `react-hook-form`, the subpath import, `Form`, `FormSubmitButton` and `FormResetOnSubmit` (absorbing those two pages), and a section on other form state: one runnable example that wires a base component to plain React state through `value`, `onChange`, `isInvalid` and `FieldError`, with no form library.
3. Delete the nine `form-*` pages and the examples that moved. Fix every link and mention of a deleted page, in the docs, the sidebar and the search data.
4. Keep the examples' import lines visible in the served HTML, as the docs rules require.

## Acceptance criteria

- [ ] Each of the seven base pages has a "With React Hook Form" section with a rendering example and a props table.
- [ ] `ls apps/docs/app/docs/components | grep '^form-'` prints nothing.
- [ ] The `form` page covers `Form`, `FormSubmitButton`, `FormResetOnSubmit` and a working example with no form library.
- [ ] `grep -rn "components/form-" apps/docs --include='*.mdx' --include='*.tsx'` finds nothing outside `out/`.
- [ ] After `pnpm build`, `apps/docs/out/docs/components/text-field.html` contains the `react-hook-form` subpath import.
- [ ] `pnpm check` and `pnpm build` pass.

## Out of scope

- Changing the adapters' code or the package layout (the previous ticket did that).
- Rewriting the base components' existing docs.
- Examples for form libraries other than React Hook Form.
