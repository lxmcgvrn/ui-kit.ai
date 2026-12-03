# Transitions

- For enter/exit and movement transitions, use `ease-out-expo` and `duration-500` unless there is a reason not to. The curve ramps up so steeply that 500ms is perceived as closer to 200-300ms.
- Colour transitions for interaction states (hover, press) keep the 50ms theme default: write `transition-colors`, with no ease or duration.
- Never use `transition-all` or a bare `transition`: they animate every
  property, including `left`/`right`/`top`/`bottom` and `width`/`height` so a resize slides the element. Name
  what changes. Prefer Tailwind's own class (`transition-colors`,
  `transition-opacity`, `transition-shadow`, `transition-transform`). Use
  `transition-[a,b]` only when Tailwind has no class for the property (`scale`,
  `filter`, `translate`), or its class covers more than you animate.
- Never prefix the ease or duration with `entering:`. A transition runs on its end state's timing, so put them on the base style.
- Group transition styles under one `// transition` comment in a single `tv` call: timing first, then all `entering:` styles on one line, then all `exiting:` styles on one line.

```ts
const popoverStyles = tv({
  base: [
    // transition
    'ease-out-expo transition-[opacity,translate] duration-500',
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
  - Specificity: wrap a default that targets children in `:where()`, e.g. `[:where(&)_svg]:size-3`, so the child's own class wins.

# Scrolling

- Anything that scrolls inside a contained element (a popover's list, a dialog's body, a table, a code block) is a `ScrollArea`. Never put `overflow-auto` or `overflow-y-auto` on an element yourself.
- The page itself is the exception: it keeps the browser's own scrolling, so never wrap a page or app shell in a `ScrollArea`.
- Padding can go on the `ScrollArea` itself. Give it `max-h-[inherit]` inside a popover, so that it takes the height React Aria allows.
- When a React Aria collection (`Menu`, `ListBox`, `Table`) would be the scroll container, wrap it in a `ScrollArea` instead. React Aria scrolls the focused item into view through any scrolling ancestor.

# Testing

- Test behaviour: what happens on press, type, select or swap. Don't assert how it looks (sizes, positions, padding, colour, which classes apply). Appearance is tuned by eye, and later by snapshot tests.
- Tests run in Chromium and sit next to their component as `<component>.test.tsx`.
