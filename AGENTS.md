# Agent guidelines

## GitHub Actions

`on-*` workflows are entry points: they decide when something runs, and hand the
work to `_*` workflows. Pull requests run their own copy, so they never get a
credential. Anything that needs one runs `main`'s copy.

When a job uses a credential, ask for a human review of any change, and:

- **Do** pass secrets by name, from an environment limited to `main`.
- **Do** treat artifacts and pull request text as untrusted input.
- **Don't** install packages, restore a cache or run a pull request's code.
- **Don't** use `pull_request_target` or `secrets: inherit`.

In every job, grant the fewest permissions and pin actions to a commit SHA. If you
rename one, update the required checks in branch protection.

## Documenting components

People learn a component from its examples, and people and agents copy them, so
the examples are the documentation. Keep the words around them few.

A page is `apps/docs/src/app/docs/components/<name>/page.mdx`: a
`<ComponentHeader>`, the default example, `## Examples`, then `## Props`.

**Examples** live in `packages/components/src/components/<name>/examples/`, one
per file.

- Show one thing. Name the file after it (`is-disabled.tsx`), say it in plain
  words in the heading (`### Disabled`), and show exactly that, nothing more.
- Make it as small as it can be: a few plain items, and no state, handlers, fake
  data or classes unless they're what it shows. If a line can go without
  changing what the example shows, remove it.
- Compose, don't configure. Components are styled React Aria primitives, and
  richer behavior is built from children, so show the composition. Reaching for
  a prop that doesn't exist usually means a composition.
- `default` is the component as most people will use it. Its screenshot is the
  component's card on the home page.
- Use your own content, in one plain domain per page. Don't borrow another
  library's samples, headings or wording.

**Words**

- `description` says what the component is, in a sentence: "Formatted code,
  with syntax highlighting by Shiki."
- Write under a heading only what the example can't show, such as when to pick
  one variant over another. No selling, and no "simply" or "easily".
- Keep everything in the page's HTML, where agents read it. Don't hide guidance
  behind a click.
- If the component wraps a React Aria component, set `reactAriaUrl` to the React
  Aria page that documents it, such as their TextField page for `TextArea`. Find
  it in [their `llms.txt`](https://react-aria.adobe.com/llms.txt), and leave it
  out if there isn't one.

## Tests

`pnpm turbo check:site` loads every page of the built docs in a browser, and
snapshots each page's size. When a change is meant to grow or shrink pages, run
`pnpm turbo check:site -- -u` and commit the snapshot.

## Pull requests

- The PR title becomes the squash commit, which release-please reads:
  `type(scope): description`, with `!` after the scope for breaking changes.
- Write the description by filling in `.github/PULL_REQUEST_TEMPLATE.md`;
  delete sections that don't apply.
- Leave the `visual-regression` markers in the description alone. CI writes changed
  example screenshots between them, and the `visual-regression:accept` label accepts
  them.
- Accepting screenshots adds a commit to the branch, so pull before you carry on.
- With git-spice, don't use `--fill`: it appends the empty template below the
  commit message. Pass `--title` and `--body` with the filled-in template,
  or submit interactively.
