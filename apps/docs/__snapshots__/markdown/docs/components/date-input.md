# DateInput

`DateInput` is the date or time in a [`DateField`](https://ui-kit.ai/docs/components/date-field), [`DatePicker`](https://ui-kit.ai/docs/components/date-picker) or [`TimeField`](https://ui-kit.ai/docs/components/time-field), one part at a time.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/date-input)
-   [React Aria](https://react-aria.adobe.com/DateField)

```tsx
import { parseDate } from "@internationalized/date";
import { DateField, DateInput, Label } from "@ui-kit.ai/components";

<DateField defaultValue={parseDate("2026-06-09")}>
  <Label>Release date</Label>
  <DateInput />
</DateField>
```

## Examples

### Borderless

```tsx
import { parseDate } from "@internationalized/date";
import { DateField, DateInput, Label } from "@ui-kit.ai/components";

<DateField defaultValue={parseDate("2026-06-09")}>
  <Label>Release date</Label>
  <DateInput isBorderless />
</DateField>
```

## Props

### DateInput

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `className` | `ClassNameOrFunction<DateInputRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `isBorderless` | `boolean` | Whether to hide the field's border, such as when it sits inside another bordered element. |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", DateInputRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `StyleOrFunction<DateInputRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
