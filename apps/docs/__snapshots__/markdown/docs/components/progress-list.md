# ProgressList

`ProgressList` shows the steps of a process, and marks the ones that a user has completed.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/progress-list)
-   [React Aria](https://react-aria.adobe.com/ProgressList)

```tsx
import { ProgressList, ProgressListItem } from "@ui-kit.ai/components";

<ProgressList aria-label="Order" selectedKey="payment">
  <ProgressListItem id="cart">Cart</ProgressListItem>
  <ProgressListItem id="payment">Payment</ProgressListItem>
  <ProgressListItem id="delivery">Delivery</ProgressListItem>
</ProgressList>
```

## Examples

### With descriptions

```tsx
import { Description, ProgressList, ProgressListItem } from "@ui-kit.ai/components";

<ProgressList aria-label="Delivery" selectedKey="sent">
  <ProgressListItem id="packed">
    <div>
      Packed
      <Description>Monday</Description>
    </div>
  </ProgressListItem>
  <ProgressListItem id="sent">
    <div>
      Sent
      <Description>Today</Description>
    </div>
  </ProgressListItem>
  <ProgressListItem id="delivered">
    <div>
      Delivered
      <Description>Friday</Description>
    </div>
  </ProgressListItem>
</ProgressList>
```

## Props

### ProgressList

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `selectedKey` (required) | `Key` | The `id` of the currently selected `ProgressListItem`. Steps before it in the collection are marked as completed, and steps after it are marked as not completed. |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `children` | `React.ReactNode \| ((item: T) => React.ReactNode)` | The contents of the collection. |
| `className` | `string` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. |
| `dependencies` | `readonly any[]` | Values that should invalidate the item cache when using dynamic collections. |
| `items` | `Iterable<T>` | Item objects in the collection. |
| `ref` | `React.ForwardedRef<HTMLOListElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"ol", undefined>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `React.CSSProperties` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. |

### ProgressListItem

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `children` | `ChildrenOrFunction<ProgressListItemRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<ProgressListItemRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `id` | `Key` | A unique id for the step, which is compared against the `selectedKey` of the `ProgressList`. |
| `ref` | `React.ForwardedRef<HTMLLIElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"li", ProgressListItemRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `style` | `StyleOrFunction<ProgressListItemRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
