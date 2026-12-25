# Label

`Label` names a field, on screen and for screen readers, which read it out as the field is focused.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/label)

```tsx
import { Label } from "@ui-kit.ai/components";

<Label>Package name</Label>
```

## Props

### Label

| Prop | Type | Description |
| --- | --- | --- |
| `elementType` | `string` | The HTML element to render. |
| `ref` | `React.ForwardedRef<HTMLLabelElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"label", undefined>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |

Also takes any other prop of [the `<label>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/label), such as `role`, `tabIndex` or `onClick`.
