# Layout

- `src/` has one folder per entry point, each treated as a sub package: `components/` (the root entry, `.`, with `index.ts` and `index.css`), `shiki/` (`./shiki`) and `react-hook-form/` (`./react-hook-form`). Beside them sit the shared `lib/` and `styles/`, `theme/`, and `__tests__/` for the legacy jsdom suites.
- Every component has a folder in its entry, named after it, with the module and its test: `components/button/button.tsx`, `components/button/button.test.tsx`. The entry's `index.ts` exports from these paths. Never add an `index.ts` to a component folder.
- Code for one component sits in that component's `lib/`, such as `components/pagination/lib/get-page-items.ts`. Code shared by several components or entries sits in `src/lib/` (with `hooks/` and `types/`), and shared `tv()` styles in `src/styles/`. Code for one sub package stays in its own `lib/`, such as `shiki/lib/`.
- A sub package may import from `components/`. `components/` never imports from `shiki/` or `react-hook-form/`, tests included. Code that both need, such as `code-highlighter.ts`, lives in `src/lib/`.
- Move files with `git mv`, so history follows them.

# Module layout

- A component module reads top-down. ESLint enforces it in `components/`, and its messages say where code goes.
- A module with one export (a component and its props type) has no section dividers: the export comes first, then its private hooks, components and `tv()` styles, each below its first user.
- A module with several exports splits into sections, one per export. Each opens with a divider titled after its export in sentence case (`TableBody` → "Table body"), then the export, then its private pieces. `eslint --fix` draws and retitles dividers.
- Never nest inline render functions (a function written in JSX that returns JSX, inside another). Move the inner one into its own component, or style its state with Tailwind variants.

# Transitions

- The library has three transitions, and ESLint rejects any other:
  - `transition-motion` for anything that enters, exits or moves: an overlay, a chevron, a switch's thumb. It animates opacity, transform, translate, scale, rotate and filter, over 500ms on `ease-out-expo`. That curve ramps up so steeply that 500ms is perceived as closer to 200-300ms. Add `duration-*` or `ease-*` only where there is a reason to differ.
  - `transition-colors` for interaction states (hover, press). It keeps the 50ms theme default, so add no ease or duration.
  - `transition-opacity` for a fade on hover, also at the 50ms default.
- Size and position snap. Where none of the three covers what changes, name it, as in `transition-[width]`, and disable the rule on that line with the reason.
- Never add a second transition class to an element with `transition-motion`. tailwind-merge can't see the conflict, and Tailwind's own class always wins. That is how a host overrides it.
- Items added to or removed from a list, or swapped in one place, animate opacity, scale and blur only, through `enterExitStyles` in `src/styles/transition.ts`. Never animate their width, height or position: the layout around them snaps. Overlays are different, and still translate as they enter and exit.
- These items sit in a `TransitionGroup`, which marks each one `data-entering` or `data-exiting` and unmounts it once its exit ends. Each item passes its props and `ref` to its root element, and adds `enterExitStyles` itself. Wrap a React Aria collection in `AnimatedCollection` to do the same for its items. `AnimatedIconContainer` swaps icons this way: give it `null` to show nothing.
- Never prefix the ease or duration with `entering:`. A transition runs on its end state's timing, so put them on the base style.
- Group transition styles under one `// transition` comment in a single `tv` call: timing first, then all `entering:` styles on one line, then all `exiting:` styles on one line.

```ts
const popoverStyles = tv({
  base: [
    // transition
    'transition-motion',
    'entering:opacity-0 entering:translate-y-4',
    'exiting:opacity-0 exiting:translate-y-4',
    'exiting:pointer-events-none', // keeps content behind interactive during exit
  ],
})
```

# Open styling

- The host can override any style a component sets. One `className` at the call site beats a fork or a one-off copy of the component.
- Every component accepts `className`, passes it to its root element, and merges it last: `twMerge(defaults, className)`, or `composeRenderProps(props.className, (className) => twMerge(defaults, className))`. `tv()` adds `className` last for you. ESLint flags a `twMerge` call that doesn't end with `className`.
- Leave layout that depends on the parent to the host: `grow`, `flex-1`, outer margins.
- Never use `!` to beat a default. If a host class doesn't win, fix the default instead:
  - Merge order: put `className` last.
  - tailwind-merge can't see the conflict: write `h-(--height-ui-element)`, not the theme utility `h-ui-element`.
  - Specificity: wrap a default that targets children in `:where()`, e.g. `[:where(&)_svg]:size-4`, so the child's own class wins.

# Color

- Colors come from four scales: `neutral`, `red`, `yellow` and `green`. Each has steps `1` to `12` and alpha steps `a1` to `a12`, and every Tailwind color utility takes them: `text-neutral-11`, `border-neutral-a4`.
- `black` has alpha steps only, `a1` to `a12`, and they don't change with the mode. Overlays use them, so they always darken what they cover: a modal's backdrop is `bg-black-a4`.
- Paint with `neutral-*`. Red is for an error, an invalid field or a destructive action, yellow for a warning, green for a success. Each swaps in step for step: `bg-neutral-4` becomes `bg-red-4`.
- A component that can delete something takes `isDestructive`, as a `tv` variant that repeats its neutral colors in red. Nothing inherits a color, so a part that should follow takes the prop too. A field does the same for React Aria's `isInvalid`.
- Only `Alert` and `Meter` take an `intent` (`error`, `warning`, `success`), because they report a status. Anything else a host wants colored, it colors with a class: a tag's icon is `<LucideCheck className='text-green-11' />`.
- There are two backgrounds. The page is `bg-neutral-3 dark:bg-neutral-1`, and everything on it is `bg-neutral-2`: cards, code blocks, drawers, dialogs, popovers.
- A fill is `bg-neutral-4`, or `bg-neutral-5` one step on. A filled element (a field, a tag, a secondary button) rests on `4` and hovers on `5`. A clear one (a row, a tertiary button) hovers on `4`, and is `5` when pressed, selected or current. Both show on either background, in both modes.
- Pick a step that works in both modes before adding a `dark:` class. A host's `bg-red-3` doesn't override a component's `dark:bg-neutral-4`.
- Borders: `border-neutral-a4` for separators and the edges of surfaces, `a5` for controls, `a6` for a control's hover and focus.
- Text: `text-neutral-12` for headings and values, `text-neutral-11` for body text and labels.
- A solid is `bg-neutral-12` with `text-neutral-1`. The `solid` utility adds the shadow, `bg-neutral-12/90` on hover, and the pressed state, and `solid-red` is the same in red.
- Every `bg-*` color utility also sets `--bg`, which scroll shims and sticky headers read to match their background.
- Write a gradient out, as in `bg-[linear-gradient(to_right_in_oklab,var(--neutral-a3),transparent)]`. Tailwind's `from-*`, `via-*` and `to-*` classes add 3 KB between them.
- Reach for the next step before an opacity modifier. Keep a modifier for a see-through layer, such as a dialog's backdrop.
- The stylesheet holds no color values. `src/theme/theme.ts` fills the scales from Radix Colors, as the opt-in default theme.

# Scrolling

- Anything that scrolls inside a contained element (a popover's list, a dialog's body, a table, a code block) is a `ScrollArea`. Never put `overflow-auto` or `overflow-y-auto` on an element yourself.
- The page itself is the exception: it keeps the browser's own scrolling, so never wrap a page or app shell in a `ScrollArea`.
- Padding can go on the `ScrollArea` itself. Give it `max-h-[inherit]` inside a popover, so that it takes the height React Aria allows.
- When a React Aria collection (`Menu`, `ListBox`, `Table`) would be the scroll container, wrap it in a `ScrollArea` instead. React Aria scrolls the focused item into view through any scrolling ancestor.

# Testing

- Test behaviour: what happens on press, type, select or swap. Don't assert how it looks (sizes, positions, padding, colour, which classes apply). Appearance is tuned by eye, and later by snapshot tests.
- Tests run in Chromium and sit next to their component as `<component>.test.tsx`.
