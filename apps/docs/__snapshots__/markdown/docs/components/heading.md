# Heading

`Heading` titles a section of a page, as an `h1` to an `h6`, in the library's title font and type scale.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/heading)

```tsx
import { Heading } from "@ui-kit.ai/components";

<Heading className="mb-0 truncate" level={1}>
  Heading 1
</Heading>
<Heading className="mb-0 truncate" level={2}>
  Heading 2
</Heading>
<Heading className="mb-0 truncate" level={3}>
  Heading 3
</Heading>
<Heading className="mb-0 truncate" level={4}>
  Heading 4
</Heading>
<Heading className="mb-0 truncate" level={5}>
  Heading 5
</Heading>
<Heading className="mb-0 truncate" level={6}>
  Heading 6
</Heading>
```

## Props

### Heading

| Prop | Type | Description |
| --- | --- | --- |
| `className` | `string` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. |
| `level` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | The heading's level, from `h1` to `h6`. Default: `3` |
| `ref` | `React.ForwardedRef<HTMLHeadingElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"h1", undefined>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |

Also takes any other prop of [any heading element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/Heading_Elements), such as `role`, `tabIndex` or `onClick`.
