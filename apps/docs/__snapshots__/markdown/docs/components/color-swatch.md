# ColorSwatch

`ColorSwatch` shows a preview of a color in a small square, such as next to the field that edits it.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/color-swatch)
-   [React Aria](https://react-aria.adobe.com/ColorSwatch)

```tsx
import { ColorSwatch } from "@ui-kit.ai/components";

<ColorSwatch color="#3E63DD" />
<ColorSwatch color="#E54666" />
<ColorSwatch color="#29A383" />
<ColorSwatch color="#FFC53D" />
```

## Examples

### Custom Size

```tsx
import { ColorSwatch } from "@ui-kit.ai/components";

<ColorSwatch className="size-16" color="#3E63DD" />
<ColorSwatch className="size-16" color="#E54666" />
<ColorSwatch className="size-16" color="#29A383" />
<ColorSwatch className="size-16" color="#FFC53D" />
```

### With Custom Border

```tsx
import { ColorSwatch } from "@ui-kit.ai/components";

<ColorSwatch className="border-2 border-current" color="#3E63DD" />
<ColorSwatch className="border-2 border-current" color="#E54666" />
<ColorSwatch className="border-2 border-current" color="#29A383" />
<ColorSwatch className="border-2 border-current" color="#FFC53D" />
```

## Props

### ColorSwatch

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `className` | `ClassNameOrFunction<ColorSwatchRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `color` | `string \| Color` | The color value to display in the swatch. |
| `colorName` | `string` | A localized accessible name for the color. By default, a description is generated from the color value, but this can be overridden if you have a more specific color name (e.g. Pantone colors). |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", ColorSwatchRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `StyleOrFunction<ColorSwatchRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
