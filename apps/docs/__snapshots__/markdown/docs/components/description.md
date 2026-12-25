# Description

`Description` gives a field a line of help text, which screen readers read out along with the field.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/description)

```tsx
import { Description } from "@ui-kit.ai/components";

<Description>Use lowercase letters, numbers and hyphens.</Description>
```

## Props

### Description

| Prop | Type | Description |
| --- | --- | --- |
| `children` | `React.ReactNode` | The help text. |
| `className` | `string` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. |
| `elementType` | `string` | The HTML element to render. |
| `ref` | `React.ForwardedRef<HTMLElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"label", undefined>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
