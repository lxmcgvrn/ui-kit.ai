# FieldError

`FieldError` shows why a field's value is invalid, and screen readers read it out with the field.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/field-error)

```tsx
import { FieldError, Input, Label, TextField } from "@ui-kit.ai/components";

<TextField className="w-full max-w-sm" isInvalid>
  <Label>Full name</Label>
  <Input />
  <FieldError>Enter your full name</FieldError>
</TextField>
```

## Examples

### Long Message

```tsx
import { FieldError, Input, Label, TextField } from "@ui-kit.ai/components";

<TextField className="w-full max-w-sm" defaultValue="My Package" isInvalid>
  <Label>Package name</Label>
  <Input />
  <FieldError>
    Use only lowercase letters, numbers and hyphens, and start with a letter,
    such as my-package.
  </FieldError>
</TextField>
```

## Props

### FieldError

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `children` | `ChildrenOrFunction<FieldErrorRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<FieldErrorRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `elementType` | `string` | The HTML element type to render. Defaults to `'span'`. Set to `'div'` when using block-level children (e.g. `<ul>`) to avoid invalid HTML. Default: `"span"` |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `ref` | `React.ForwardedRef<HTMLElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", FieldErrorRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `style` | `StyleOrFunction<FieldErrorRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
