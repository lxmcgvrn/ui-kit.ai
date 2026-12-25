# Separator

`Separator` draws a thin line between two groups of content, across a column or down a row.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/separator)
-   [React Aria](https://react-aria.adobe.com/Separator)

```tsx
import { Separator } from "@ui-kit.ai/components";

<p>Components, with their states and keyboard support</p>
<Separator />
<p>A theme of design tokens, in light and dark</p>
```

## Examples

### Vertical

```tsx
import { Link, Separator } from "@ui-kit.ai/components";

<Link href="#">Docs</Link>
<Separator orientation="vertical" />
<Link href="#">Components</Link>
<Separator orientation="vertical" />
<Link href="#">Theme</Link>
```

## Props

### Separator

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `className` | `string` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. |
| `elementType` | `string` | The HTML element type that will be used to render the separator. |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `orientation` | `Orientation` | The orientation of the separator. Default: `"horizontal"` |
| `ref` | `React.ForwardedRef<HTMLElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div" \| "hr", undefined>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `React.CSSProperties` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. |
