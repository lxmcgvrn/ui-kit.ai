# ProgressBar

`ProgressBar` shows how much of a task is done, such as an upload, or just that it is under way.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/progress-bar)
-   [React Aria](https://react-aria.adobe.com/ProgressBar)

```tsx
import { Label, ProgressBar } from "@ui-kit.ai/components";

<ProgressBar className="max-w-sm" value={40}>
  <Label>Installing packages</Label>
</ProgressBar>
```

## Examples

### Circle

```tsx
import { ProgressCircle } from "@ui-kit.ai/components";

<ProgressCircle aria-label="Installing packages" value={40} />
<ProgressCircle aria-label="Installing packages" isIndeterminate />
```

### Indeterminate

```tsx
import { Label, ProgressBar } from "@ui-kit.ai/components";

<ProgressBar className="max-w-sm" isIndeterminate>
  <Label>Installing packages</Label>
</ProgressBar>
```

### Intent

```tsx
import { Label, ProgressBar } from "@ui-kit.ai/components";

<ProgressBar className="max-w-sm" intent="error" value={40} valueLabel="Failed">
  <Label>Installing packages</Label>
</ProgressBar>
```

## Props

### ProgressBar

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `children` | `ChildrenOrFunction<ProgressBarRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<ProgressBarRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `formatOptions` | `Intl.NumberFormatOptions` | The display format of the value label. Default: `{ style: "percent" }` |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `intent` | `Intent` | The [intent](https://ui-kit.ai/docs/getting-started/theme#intent-api) to express, which restyles the element in its semantic color. |
| `isIndeterminate` | `boolean` | Whether presentation is indeterminate when progress isn't known. |
| `maxValue` | `number` | The largest value allowed for the input. Default: `100` |
| `minValue` | `number` | The smallest value allowed for the input. Default: `0` |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", ProgressBarRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `StyleOrFunction<ProgressBarRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `value` | `number` | The current value (controlled). Default: `0` |
| `valueLabel` | `React.ReactNode` | The content to display as the value's label (e.g. 1 of 4). |

### ProgressCircle

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `className` | `ClassNameOrFunction<ProgressBarRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `formatOptions` | `Intl.NumberFormatOptions` | The display format of the value label. Default: `{ style: "percent" }` |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `intent` | `Intent` | The [intent](https://ui-kit.ai/docs/getting-started/theme#intent-api) to express, which restyles the element in its semantic color. |
| `isIndeterminate` | `boolean` | Whether presentation is indeterminate when progress isn't known. |
| `maxValue` | `number` | The largest value allowed for the input. Default: `100` |
| `minValue` | `number` | The smallest value allowed for the input. Default: `0` |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", ProgressBarRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `StyleOrFunction<ProgressBarRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `value` | `number` | The current value (controlled). Default: `0` |
| `valueLabel` | `React.ReactNode` | The content to display as the value's label (e.g. 1 of 4). |
