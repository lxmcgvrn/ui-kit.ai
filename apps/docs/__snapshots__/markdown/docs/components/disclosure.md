# Disclosure

`Disclosure` is a section of content that expands and collapses when a user presses its button.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/disclosure)
-   [React Aria](https://react-aria.adobe.com/Disclosure)

```tsx
import { Disclosure, DisclosureButton, DisclosurePanel } from "@ui-kit.ai/components";

<Disclosure defaultExpanded>
  <DisclosureButton>Toggle Content</DisclosureButton>
  <DisclosurePanel>
    <p>This is the content inside the disclosure panel.</p>
  </DisclosurePanel>
</Disclosure>
```

## Props

`children`

```ts
| React.ReactNode
| ((
    values: DisclosureRenderProps & {
      defaultChildren: React.ReactNode
    },
  ) => React.ReactNode)
```

The children of the component. A function may be provided to alter the children based on component state.

`className`

```ts
| string
| ((
    values: DisclosureRenderProps & {
      defaultClassName: string | undefined
    },
  ) => string)
```

The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state.

`defaultExpanded`

```ts
boolean
```

Whether the disclosure is expanded by default (uncontrolled).

`id`

```ts
Key
```

An id for the disclosure when used within a DisclosureGroup, matching the id used in `expandedKeys`.

`isDisabled`

```ts
boolean
```

Whether the disclosure is disabled.

`isExpanded`

```ts
boolean
```

Whether the disclosure is expanded (controlled).

`onExpandedChange`

```ts
(isExpanded: boolean) => void
```

Handler that is called when the disclosure's expanded state changes.

`slot`

```ts
string | null
```

A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent.

`style`

```ts
| React.CSSProperties
| ((
    values: DisclosureRenderProps & {
      defaultStyle: React.CSSProperties
    },
  ) => React.CSSProperties | undefined)
```

The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state.
