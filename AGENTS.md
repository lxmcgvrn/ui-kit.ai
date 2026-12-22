# Agent guidelines

## General guidelines

- **Be original**: Don't copy other popular open source libraries
  like shadcn/ui, MUI (Material UI), Ant Design, Mantine or anything else.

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

Workflows that run on `main` set `cache-mode: none`, and only the checks that save
caches for pull requests get `write-only`. Nothing on `main` reads a cache, because
a poisoned one could end up in a release.

## Documenting components

Documentation starts in the source. Most people meet a component in their
editor, on hover or through go-to-definition, and agents read the file itself,
so its comments are written to the standard of the docs site. The site reads
the same comments, so a component documented well in its source is documented
well everywhere.

### JSDoc

A component's comment is its page's description, and each prop's is its row in
the props table.

- Say what the reader sees or gets, in the present tense. The props table
  already shows each prop's name, type and default.
- Start a boolean prop with "Whether", an event with "Called when", and any
  other prop with "The" or "A", as React Aria does, so the two libraries read
  alike.
- Add a second sentence only for what the type can't say, such as when to use
  it.
- Name other components with `{@linkcode Button}`: it's go-to-definition in the
  editor, and a link to the component's page in the docs.
- If the component wraps a React Aria component, end its comment with `@see`
  and the React Aria page that documents it, such as their TextField page for
  `TextArea`. Editors show it on hover, and the page's header links to it.
  [Their `llms.txt`](https://react-aria.adobe.com/llms.txt) lists the pages.

Tests and lint check the rest, such as how a comment starts and how long it
is, and say what to change.

### Examples

People learn a component from its examples, and people and agents copy them, so
the examples are the documentation. They live in
`packages/components/src/components/<name>/examples/`, one per file.

- Show one thing. Name the file after it (`is-disabled.tsx`), and say it plainly
  in its heading (`### Disabled`).
- Make it as small as it can be: a few plain items, and no state, handlers, fake
  data or classes unless they're what it shows.
- The docs and screenshots center an example. To lay it out any other way, such
  as a row of buttons, a grid, or the width a component would take from its
  parent, return an element marked `data-example-layout`, with only a
  `className`. The docs and screenshots render it, and the code people read and
  copy leaves it out.
- Give an example that fills its parent, such as a field, a card or a table,
  `w-full max-w-sm`: the width of a screenshot, so that every example of its
  kind lines up. Make it fit, removing a column if it has to.
- Compose, don't configure. Components are styled React Aria primitives, and
  richer behavior is built from children, so show the composition. Reaching for
  a prop that doesn't exist usually means a composition.
- `default` is the component as most people will use it. Its screenshot is the
  component's card on the home page.

### Pages

A component's page is `apps/docs/src/app/docs/components/<name>/page.mdx`, in
a folder named like the component's own. It exports `generateMetadata`, then
shows a `<ComponentHeader>`, the default example, `## Examples` and `## Props`,
with a `###` heading over the table of each component it documents.

When a component has a rule that no example can show, such as where it may sit,
add `## Usage guidelines` after the default example. State the rule first, in a
short paragraph or a list, then add `### Dos and don'ts` with a `<Guidelines>`
list of `<Do>` and `<Dont>` items for the mistakes and details it doesn't
cover. List the dos first, then the don'ts, and keep every item to a line at
1280px wide.

Write under a heading only what its example can't show, such as when to pick
one variant over another, and keep it in the page's HTML, where agents can
read it, not behind a click.

## Tests

`pnpm turbo check:site` loads every page of the built docs in a browser, and
snapshots each page's size and its Markdown copy. When a change is meant to
change them, run `pnpm turbo check:site -- -u` and commit the snapshots.

### Component tests

Each component's behavior is tested in `<name>.test.tsx`, next to it, in a real
browser. Test all of what it does, never one thing alone, and write each test as
the other components do:

1. What it does: its role and name, what its props change, and what stops it,
   such as `isDisabled`.
2. "gives its render props to `className` and `children`"
3. "allows overriding its styles with `className`"
4. "gives its ref to its root element"
5. For a field, "focuses its control when its label is clicked", then its form
   library examples.

Leave out what doesn't apply. For a component with parts, test them together, as
in "allows overriding each part's styles with `className`".

- Don't test how it looks: a visual test does that. Name one of its own classes
  only to test overriding it. Check that it's there, render again with a
  `className` that conflicts, and check that yours has replaced it.
- Don't retest React Aria. Check that the component passes a prop on, not every
  way that React Aria handles it.
- Find elements by role and name. Use a `data-testid` when there's no role, and
  `querySelector` only for what neither can reach, such as highlighted code.
- Act through the locator, as in `button.click()`, and use `userEvent` only for
  the keyboard. Set a value with `fill()`, and add to one with
  `userEvent.type()`.
- Check with `await expect.element()`, which waits. Never wait for a fixed time:
  if the component has a timer, use Vitest's fake timers.
- Check a `ref` against the element itself, not its tag name.
- Point at an element, never at coordinates. To press outside a dialog, press
  some text on the page behind it.
- Check a state that's on, such as `isSelected`. A check that one is off passes
  even when the component gives no state at all. Before checking that something
  closed, check that it opened.
- Render the least that shows the behavior. Share what several tests render, and
  leave mocks alone afterwards, as Vitest restores them.
- Break the component to see each new test fail.

### Visual tests

A behavior test checks what a component does. A screenshot pins how it looks in
a state that's hard to check otherwise, such as a focus ring, a hover, or an
open tooltip or popover and where it sits. Put these tests in
`<name>.visual.test.tsx`, next to the component's other tests. Render an example
or a composition with `renderCard` from `src/test/screenshot.tsx`, bring about
the state with the keyboard or pointer as a person would, and name the
screenshot `<component>/<example>/<state>-<element>-<scheme>`, like
`tooltip/default/open-tooltip-dark`. For a composition, use a short name of its
own in place of `<example>`, and delete its screenshots with the test. Only
`check:visual` runs these files, so keep behavior tests out of them.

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
