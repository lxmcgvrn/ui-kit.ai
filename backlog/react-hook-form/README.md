# Epic: React Hook Form as an optional integration

The `Form*` components are not standalone components: each one binds an existing component (`TextField`, `Select`, ...) to React Hook Form with `useController`. Today `react-hook-form` is a hard dependency and the main entry re-exports every `Form*` component, so every consumer installs and bundles it. This epic makes it an opt-in integration that lives beside the components it adapts.

Paths in these tickets assume the layout from the monorepo epic (`packages/components`, `apps/docs`), so both depend on it being finished.

## Decisions

- **A subpath of the components package**, not a separate package: `@ui-kit.ai/components/react-hook-form`. One install and one version. A separate `@ui-kit.ai/react-hook-form` package was rejected: it would have to import only the public API, and it would bring a second version to keep in step for no gain.
- **Named after the library**, so a later `/tanstack-form` has a place. The component names (`FormTextField`, ...) stay.
- **No re-export from the main entry.** That would pull `react-hook-form` back into every bundle. The library is at 0.x, so the import path just moves, with no deprecation shim.
- **`react-hook-form` is an optional peer dependency** (`^7`), a devDependency of the library for build and tests, and a dependency of the docs app.
- **The boundary is enforced twice**: an ESLint rule bans `react-hook-form` imports outside the adapter folder, and the smoke test installs the packed library without `react-hook-form` and imports the main entry.
- **The adapters live in `packages/components/src/react-hook-form/`** with their own `index.ts`, which is the second entry of the library build.
- **Docs**: each adapter is documented on the page of the component it adapts, under a "With React Hook Form" heading. `Form`, `FormSubmitButton` and `FormResetOnSubmit` have no base component, so one guide page holds them, and it also shows how to wire the base components to other form state by hand.

## Not decided here

- A shared hook for the `useController` steps every adapter repeats (the `name` check, the `defaultValue` fallback, `validationBehavior='aria'`, injecting `FieldError`). It would shrink the adapters, but nothing needs it yet.
