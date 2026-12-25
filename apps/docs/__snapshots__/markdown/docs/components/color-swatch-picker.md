# ColorSwatchPicker

`ColorSwatchPicker` lets a user pick one color from a short list, each shown as a [`ColorSwatch`](https://ui-kit.ai/docs/components/color-swatch).

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/color-swatch-picker)
-   [React Aria](https://react-aria.adobe.com/ColorSwatchPicker)

```tsx
import { ColorSwatchPicker, ColorSwatchPickerItem } from "@ui-kit.ai/components";

<ColorSwatchPicker aria-label="Accent color" defaultValue="#3E63DD">
  <ColorSwatchPickerItem color="#3E63DD" />
  <ColorSwatchPickerItem color="#E54666" />
  <ColorSwatchPickerItem color="#29A383" />
  <ColorSwatchPickerItem color="#FFC53D" />
  <ColorSwatchPickerItem color="#8E4EC6" />
</ColorSwatchPicker>
```

## Examples

### Disabled

```tsx
import { ColorSwatchPicker, ColorSwatchPickerItem } from "@ui-kit.ai/components";

<ColorSwatchPicker aria-label="Accent color" defaultValue="#3E63DD">
  <ColorSwatchPickerItem color="#3E63DD" />
  <ColorSwatchPickerItem color="#E54666" />
  <ColorSwatchPickerItem color="#29A383" />
  <ColorSwatchPickerItem color="#FFC53D" isDisabled />
  <ColorSwatchPickerItem color="#8E4EC6" isDisabled />
</ColorSwatchPicker>
```

### Stacked

```tsx
import { ColorSwatchPicker, ColorSwatchPickerItem } from "@ui-kit.ai/components";

<ColorSwatchPicker
  aria-label="Accent color"
  defaultValue="#3E63DD"
  layout="stack"
>
  <ColorSwatchPickerItem color="#3E63DD" />
  <ColorSwatchPickerItem color="#E54666" />
  <ColorSwatchPickerItem color="#29A383" />
  <ColorSwatchPickerItem color="#FFC53D" />
  <ColorSwatchPickerItem color="#8E4EC6" />
</ColorSwatchPicker>
```

## Props

### ColorSwatchPicker

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `children` | `React.ReactNode` | The children of the ColorSwatchPicker. |
| `className` | `ClassNameOrFunction<ColorSwatchPickerRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `defaultValue` | `string \| Color` | The default value (uncontrolled). |
| `layout` | `"grid" \| "stack"` | Whether the items are arranged in a stack or grid. Default: `"grid"` |
| `onChange` | `(value: Color) => void` | Handler that is called when the value changes. |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", ColorSwatchPickerRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `style` | `StyleOrFunction<ColorSwatchPickerRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `value` | `string \| Color` | The current value (controlled). |

### ColorSwatchPickerItem

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `color` (required) | `string \| Color` | The color of the swatch. |
| `children` | `ChildrenOrFunction<ColorSwatchPickerItemRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. Default: `<ColorSwatch className="block" />` |
| `className` | `ClassNameOrFunction<ColorSwatchPickerItemRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `isDisabled` | `boolean` | Whether the color swatch is disabled. |
| `onClick` | `(e: React.MouseEvent<FocusableElement, MouseEvent>) => void` | **Not recommended – use `onPress` instead.** `onClick` is an alias for `onPress` provided for compatibility with other libraries. `onPress` provides additional event details for non-mouse interactions. |
| `onHoverChange` | `(isHovering: boolean) => void` | Handler that is called when the hover state changes. |
| `onHoverEnd` | `(e: HoverEvent) => void` | Handler that is called when a hover interaction ends. |
| `onHoverStart` | `(e: HoverEvent) => void` | Handler that is called when a hover interaction starts. |
| `onPress` | `(e: PressEvent) => void` | Handler that is called when the press is released over the target. |
| `onPressChange` | `(isPressed: boolean) => void` | Handler that is called when the press state changes. |
| `onPressEnd` | `(e: PressEvent) => void` | Handler that is called when a press interaction ends, either over the target or when the pointer leaves the target. |
| `onPressStart` | `(e: PressEvent) => void` | Handler that is called when a press interaction starts. |
| `onPressUp` | `(e: PressEvent) => void` | Handler that is called when a press is released over the target, regardless of whether it started on the target or not. |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", ColorSwatchPickerItemRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `style` | `StyleOrFunction<ColorSwatchPickerItemRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
