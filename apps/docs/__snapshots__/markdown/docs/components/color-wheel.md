# ColorWheel

`ColorWheel` lets a user drag a thumb around a ring of every hue, to adjust the hue of a color.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/color-wheel)
-   [React Aria](https://react-aria.adobe.com/ColorWheel)

```tsx
import { ColorWheel } from "@ui-kit.ai/components";

<ColorWheel aria-label="Accent color" defaultValue="hsl(226, 70%, 55%)" />
```

## Examples

### Disabled

```tsx
import { ColorWheel } from "@ui-kit.ai/components";

<ColorWheel
  aria-label="Accent color"
  defaultValue="hsl(226, 70%, 55%)"
  isDisabled
/>
```

### Size

```tsx
import { ColorWheel } from "@ui-kit.ai/components";

<ColorWheel
  aria-label="Accent color"
  defaultValue="hsl(226, 70%, 55%)"
  innerRadius={40}
  outerRadius={64}
/>
```

## Props

### ColorWheel

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `className` | `ClassNameOrFunction<ColorWheelRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `defaultValue` | `string \| Color` | The default value (uncontrolled). Default: `"hsl(0, 100%, 50%)"` |
| `form` | `string` | The `<form>` element to associate the input with. The value of this attribute must be the id of a `<form>` in the same document. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#form). |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `innerRadius` | `number` | The inner radius of the color wheel. Default: `72` |
| `isDisabled` | `boolean` | Whether the ColorWheel is disabled. |
| `name` | `string` | The name of the input element, used when submitting an HTML form. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#htmlattrdefname). |
| `onChange` | `(value: Color) => void` | Handler that is called when the value changes, as the user drags. |
| `onChangeEnd` | `(value: Color) => void` | Handler that is called when the user stops dragging. |
| `outerRadius` | `number` | The outer radius of the color wheel. Default: `96` |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", ColorWheelRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `StyleOrFunction<ColorWheelRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `value` | `string \| Color` | The current value (controlled). |
