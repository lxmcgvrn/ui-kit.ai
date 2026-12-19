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

| Prop | Type | Description |
| --- | --- | --- |
| `children` | `ChildrenOrFunction<DisclosureRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<DisclosureRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. Default: `"react-aria-Disclosure"` |
| `defaultExpanded` | `boolean` | Whether the disclosure is expanded by default (uncontrolled). |
| `id` | `Key` | An id for the disclosure when used within a DisclosureGroup, matching the id used in `expandedKeys`. |
| `isDisabled` | `boolean` | Whether the disclosure is disabled. |
| `isExpanded` | `boolean` | Whether the disclosure is expanded (controlled). |
| `onExpandedChange` | `(isExpanded: boolean) => void` | Handler that is called when the disclosure's expanded state changes. |
| `render` | `DOMRenderFunction<"div", DisclosureRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `StyleOrFunction<DisclosureRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |

Also takes the standard props of its element.
