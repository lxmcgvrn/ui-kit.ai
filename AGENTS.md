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

## Writing styles

Every list of classes has the same shape, and `eslint --fix` sorts it, with no
blank lines:

1. **Name**: `group/field` or `@container/main`, which other classes refer to. A plain
   `group` would also answer to one around it, so lint asks for a name.
2. **At rest**, with a string for each of these, in this order:
   - **Icons**: `svg-lh`, which sizes the icons inside.
   - **Variables**: those we set, such as `[--choice-gap:0px]` or `intent-error`.
   - **Position**: `absolute`, `inset-0`, `z-10`, and moving, turning or scaling.
   - **Layout**: flex and grid.
   - **Spacing**: margin and padding.
   - **Size**: width, height, and their limits.
   - **Text**: size, weight, color, alignment and wrapping.
   - **Background**: its color, and any fill or stroke.
   - **Edges**: border width and color, and corners.
   - **Overflow**: scrolling, scrollbars and clipping.
   - **Shadow**: `shadow-xs` and the like.
   - **Effects**: opacity, blur, masks and blending.
   - **Interaction**: cursor, focus ring and text selection.
   - **Motion**: transitions, with `transform-gpu`, and animations.
3. **Variants**, with a string for each: `hover:`, `pressed:`, `focus:` and `disabled:`,
   then the rest in the order of Tailwind's CSS. `not-first:` goes below `first:`.
4. **`before:` and `after:`**, with the variants that change them, as each is a box of
   its own: `hover:before:` goes here.
5. **Forced colors**, for people who replace a site's colors with their own.

```ts
"group/row",
"svg-lh",
"inline-flex items-center gap-1.5",
"px-4 py-1.25",
"text-sm font-medium text-lo-contrast",
"bg-transparent",
"rounded-sm border border-md-contrast",
"cursor-pointer focus-ring",
"duration-150 ease-out motion-safe:transition-colors",
"hover:border-hi-contrast hover:bg-tint-lo-contrast",
"pressed:border-hi-contrast pressed:bg-tint-md-contrast",
"disabled:cursor-not-allowed disabled:opacity-50",
"has-data-[slot=slot-left]:pl-3",
"has-data-[slot=slot-right]:pr-3",
"selected:bg-tint-md-contrast",
"selected:pressed:bg-tint-hi-contrast",
"forced-colors:border-[ButtonBorder]",
```

- **Comment only on a class that looks wrong, or safe to remove, but isn't**, and say
  why, above its string. Sorting moves a comment with its string, so never use one as
  a heading, and name the class if the string holds others.
- **Give a class that needs `eslint-disable-next-line` a string of its own**, so that the
  rule still covers the rest. Sorting keeps it apart.
- **Put what changes with the width below the group it changes**, such as
  `"md:rounded-lg"` right below `"rounded-none border"`.
- **Keep a string to 60 characters.** A variant that's longer is split into the same
  groups, in the same order, as the classes at rest.
- **Put only strings in a list**. Take another component's styles with `extend`, and use
  a variant for a condition.
- **Put the state that a string is for first**, such as `pressed:hover:` for a press that
  has to win over a hover.
- **Group every list in `tv`**, however short, such as `["w-full", "flex"]`. Classes
  that are all in one group are a plain string. Prettier sorts a plain `className`.
- **Use `tv` for anything more**, such as a condition, an `intent` or another
  component's styles, which it takes with `extend`. `twMerge` and `mergeClassName`
  only add a `className` to one string or `tv` call.
- **Put what every value of a variant shares in `base`**, such as a `border` whose
  color is all that changes, so that each value holds only what's different.
- **Use a default and an exception if a state and its opposite set the same thing**, such
  as `mr-px` and `last:mr-1`, not `not-last:mr-px`. A `className` can override a default.
- **Use a selector for a state**, such as `pressed:`, and a `tv` variant for what's
  set once, such as an orientation, on the element that React Aria gives it to. A
  `className` can't override a selector, as it's more specific than a plain class.
- **Style an element with its own classes**, not its parent's, such as `*:block`.

## Hover and press

Hovering moves a color one step away from the page, and pressing moves it one
more, so every control answers in the same way:

|                                            | Rest                    | Hover                   | Pressed                 |
| ------------------------------------------ | ----------------------- | ----------------------- | ----------------------- |
| Quiet, such as a secondary button or a row | none                    | `bg-tint-lo-contrast`   | `bg-tint-md-contrast`   |
| Tinted, such as a tag                      | `bg-tint-lo-contrast`   | `bg-tint-md-contrast`   | `bg-tint-hi-contrast`   |
| Solid, such as a primary button            | `bg-accent-lo-contrast` | `bg-accent-md-contrast` | `bg-accent-hi-contrast` |

- **Repeat in `pressed:` what `hover:` changes.** A touchscreen never hovers, so
  a press has to stand out from rest on its own.
- **Add `selected:pressed:` to `selected:`.** `selected:` wins over `pressed:`, so
  without the second, pressing what's selected shows nothing. If being selected
  changes every state, as in a checkbox, use a variant instead.
- **Set the text color wherever you set a background**, such as `text-on-accent` on an
  accent. A background changes nothing else, so style each thing on it too.
- **Use the theme's colors**, not one of your own, such as `text-[white]`, nor opacity
  or a mix. Animate them with `motion-safe:transition-colors`.

## Transitions

Lint checks these, and `eslint --fix` adds what's missing:

- **Start it with `motion-safe:`**, so that it only runs for people who haven't asked for
  less motion. Tailwind doesn't do this for us.
- **Name what changes**, such as `transition-colors` or `transition-[opacity,scale]`. A
  plain `transition` animates everything else too.
- **Set a duration**: `duration-150`, or `duration-300` or `duration-450` for something
  larger. Set an easing too, which is `ease-out` unless something is leaving.
- **Add `transform-gpu` to what moves**, turns or changes size.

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
- Declare `children` and `className` in the props of a component that takes
  them. The props table leaves out what comes from React's own types, which
  have no comments.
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

Fill the lines of a page's text. At 1280px wide, the last line of every
paragraph and list item reaches at least 90% of the way across, and `check:site`
names any that stops short. Say something more useful to fill a line, rather
than padding it out.

## Tests

`pnpm turbo check:site` loads every page of the built docs in a browser, and
snapshots each page's size and its Markdown copy. When a change is meant to
change them, run `pnpm turbo check:site -- -u` and commit the snapshots.

### Component tests

Each component is tested in `<name>.test.tsx`, next to it, in a real browser.
Start from the tests of one like it: `link.test.tsx` for a single element, or
`search-field.test.tsx` for one with parts. Test everything here that applies,
in this order and under these titles:

1. What it does: its role and name, what its props change, and what stops it,
   such as `isDisabled`. Each title finishes "It…", as in "clears its value with
   Escape".
2. "gives its render props to `className` and `children`"
3. "allows overriding its styles with `className`"
4. "gives its ref to its root element"
5. For a field, "focuses its control when its label is clicked", then its form
   library examples, as in `text-field.test.tsx`.

Test a component's parts together, as in "gives refs to each of its parts".

- **See each test fail.** Break each thing it tests, and run it. A test that
  still passes is checking something that was true all along: that a state is
  off, that a dialog is closed when it never opened, or that a field is invalid
  without its error.
- **Use it as a person would.** Find an element by its role and name, or by a
  `data-testid` if it has no role. Then check what they'd notice, such as its
  text, its focus or its accessible description.
- **Wait for the page, not the clock.** Check it with `await expect.element()`,
  which retries. If the component has a timer, use Vitest's fake timers.
- **Test only what's ours.** React Aria tests its own behavior, so check once
  that a prop reaches it, not every way it's handled. Screenshots check how it
  looks, so name a class only to test `className`.
- **Keep each test whole.** Render the least that shows the behavior, and share
  only what several tests render. Tests run in a random order, so undo what you
  change with `onTestFinished`. Mocks, focus and the pointer are reset for you.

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
