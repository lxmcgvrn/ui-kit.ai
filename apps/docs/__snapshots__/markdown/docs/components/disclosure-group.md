# DisclosureGroup

`DisclosureGroup` is an accordion: a stack of [`Disclosure`](https://ui-kit.ai/docs/components/disclosure)s that keeps only one open by default.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/disclosure-group)
-   [React Aria](https://react-aria.adobe.com/DisclosureGroup)

```tsx
import { Disclosure, DisclosureButton, DisclosureGroup, DisclosurePanel } from "@ui-kit.ai/components";

<DisclosureGroup defaultExpandedKeys={["react"]}>
  <Disclosure id="react">
    <DisclosureButton>
      Which versions of React does it support?
    </DisclosureButton>
    <DisclosurePanel>
      React 19 and later. Components take their ref as an ordinary prop, with no
      forwardRef around them.
    </DisclosurePanel>
  </Disclosure>
  <Disclosure id="tailwind">
    <DisclosureButton>Do I need Tailwind CSS?</DisclosureButton>
    <DisclosurePanel>
      Yes, version 4. Each component is styled with its classes, and takes your
      own in className.
    </DisclosurePanel>
  </Disclosure>
  <Disclosure id="theme">
    <DisclosureButton>Can I change the colors?</DisclosureButton>
    <DisclosurePanel>
      Yes. They all come from the theme, as CSS variables with a value for light
      and one for dark.
    </DisclosurePanel>
  </Disclosure>
</DisclosureGroup>
```

## Examples

### Several open at once

```tsx
import { Disclosure, DisclosureButton, DisclosureGroup, DisclosurePanel } from "@ui-kit.ai/components";

<DisclosureGroup
  allowsMultipleExpanded
  defaultExpandedKeys={["react", "tailwind"]}
>
  <Disclosure id="react">
    <DisclosureButton>
      Which versions of React does it support?
    </DisclosureButton>
    <DisclosurePanel>
      React 19 and later. Components take their ref as an ordinary prop, with no
      forwardRef around them.
    </DisclosurePanel>
  </Disclosure>
  <Disclosure id="tailwind">
    <DisclosureButton>Do I need Tailwind CSS?</DisclosureButton>
    <DisclosurePanel>
      Yes, version 4. Each component is styled with its classes, and takes your
      own in className.
    </DisclosurePanel>
  </Disclosure>
  <Disclosure id="theme">
    <DisclosureButton>Can I change the colors?</DisclosureButton>
    <DisclosurePanel>
      Yes. They all come from the theme, as CSS variables with a value for light
      and one for dark.
    </DisclosurePanel>
  </Disclosure>
</DisclosureGroup>
```

## Props

### DisclosureGroup

| Prop | Type | Description |
| --- | --- | --- |
| `allowsMultipleExpanded` | `boolean` | Whether multiple items can be expanded at the same time. |
| `children` | `ChildrenOrFunction<DisclosureGroupRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<DisclosureGroupRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `defaultExpandedKeys` | `Iterable<Key>` | The initial expanded keys in the group (uncontrolled). |
| `expandedKeys` | `Iterable<Key>` | The currently expanded keys in the group (controlled). |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `isDisabled` | `boolean` | Whether all items are disabled. |
| `onExpandedChange` | `(keys: Set<Key>) => any` | Handler that is called when items are expanded or collapsed. |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", DisclosureGroupRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `style` | `StyleOrFunction<DisclosureGroupRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
