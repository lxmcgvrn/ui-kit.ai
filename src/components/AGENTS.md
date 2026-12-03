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

# Testing

- Test behaviour: what happens on press, type, select or swap. Don't assert how it looks (sizes, positions, padding, colour, which classes apply). Appearance is tuned by eye, and later by snapshot tests.
- Tests run in Chromium and sit next to their component as `<component>.test.tsx`.
