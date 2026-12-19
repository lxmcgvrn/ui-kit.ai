# Breadcrumbs

`Breadcrumbs` show where the current page sits in an application, as a trail of links leading to it.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/breadcrumbs)
-   [React Aria](https://react-aria.adobe.com/Breadcrumbs)

```tsx
import { Breadcrumb, Breadcrumbs } from "@ui-kit.ai/components";

<Breadcrumbs>
  <Breadcrumb href="#">Home</Breadcrumb>
  <Breadcrumb href="#">Products</Breadcrumb>
  <Breadcrumb>Current Page</Breadcrumb>
</Breadcrumbs>
```

## Examples

### Custom Items

```tsx
import { Breadcrumb, Breadcrumbs } from "@ui-kit.ai/components";

<Breadcrumbs>
  <Breadcrumb href="#">
    <span className="flex items-center gap-1">
      <span className="text-blue-500">🏠</span>
      <span>Home</span>
    </span>
  </Breadcrumb>
  <Breadcrumb href="#">
    <span className="flex items-center gap-1">
      <span className="text-green-500">📦</span>
      <span>Products</span>
    </span>
  </Breadcrumb>
  <Breadcrumb>
    <span className="flex items-center gap-1">
      <span className="text-purple-500">📄</span>
      <span>Current Page</span>
    </span>
  </Breadcrumb>
</Breadcrumbs>
```

### Disabled

```tsx
import { Breadcrumb, Breadcrumbs } from "@ui-kit.ai/components";

<Breadcrumbs isDisabled>
  <Breadcrumb href="#">Home</Breadcrumb>
  <Breadcrumb href="#">Products</Breadcrumb>
  <Breadcrumb>Current Page</Breadcrumb>
</Breadcrumbs>
```

### Long Path

```tsx
import { Breadcrumb, Breadcrumbs } from "@ui-kit.ai/components";

<Breadcrumbs>
  <Breadcrumb href="#">Home</Breadcrumb>
  <Breadcrumb href="#">Category</Breadcrumb>
  <Breadcrumb href="#">Subcategory</Breadcrumb>
  <Breadcrumb href="#">Section</Breadcrumb>
  <Breadcrumb>Current Page</Breadcrumb>
</Breadcrumbs>
```

## Props

| Prop | Type | Description |
| --- | --- | --- |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `children` | `React.ReactNode \| ((item: T) => React.ReactNode)` | The contents of the collection. |
| `className` | `string` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. Default: `"react-aria-Breadcrumbs"` |
| `dependencies` | `readonly any[]` | Values that should invalidate the item cache when using dynamic collections. |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `isDisabled` | `boolean` | Whether the breadcrumbs are disabled. |
| `items` | `Iterable<T>` | Item objects in the collection. |
| `onAction` | `(key: Key) => void` | Handler that is called when a breadcrumb is clicked. |
| `render` | `DOMRenderFunction<"ol", undefined>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `React.CSSProperties` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. |

Also takes the standard props of its element.
