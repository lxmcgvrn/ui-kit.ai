# FieldError

`FieldError` shows why a field's value is invalid, and screen readers read it out with the field.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/field-error)

```tsx
import { Form, FormTextField, Input, Label } from "@ui-kit.ai/components";

<Form
  onSubmit={() => {}}
  options={{
    errors: {
      name: {
        message: "Full name is required",
        type: "invalid_type",
      },
    },
  }}
>
  <FormTextField name="name">
    <Label className="opacity-50">Full Name</Label>
    <Input className="opacity-50" placeholder="e.g. John Doe" />
  </FormTextField>
</Form>
```

## Examples

### Long Message

```tsx
import { Form, FormTextField, Input, Label } from "@ui-kit.ai/components";

<Form
  onSubmit={() => {}}
  options={{
    errors: {
      name: {
        message: "Full name is required",
        type: "invalid_type",
      },
    },
  }}
>
  <FormTextField name="name">
    <Label className="opacity-50">Full Name</Label>
    <Input className="opacity-50" placeholder="e.g. John Doe" />
  </FormTextField>
</Form>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `React.ReactNode \| ((values: FieldErrorRenderProps & { defaultChildren: React.ReactNode }) => React.ReactNode)` |  | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `string \| ((values: FieldErrorRenderProps & { defaultClassName: string \| undefined }) => string)` |  | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `id` | `string` |  | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `ref` | `React.ForwardedRef<HTMLElement>` |  | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `style` | `React.CSSProperties \| ((values: FieldErrorRenderProps & { defaultStyle: React.CSSProperties }) => React.CSSProperties \| undefined)` |  | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
