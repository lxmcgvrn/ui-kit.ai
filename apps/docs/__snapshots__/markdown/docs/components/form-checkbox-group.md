# FormCheckboxGroup

`FormCheckboxGroup` is a [`CheckboxGroup`](https://ui-kit.ai/docs/components/checkbox-group) that gets its value and errors from its [`Form`](https://ui-kit.ai/docs/components/form), by `name`.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/form-checkbox-group)

```tsx
import { Checkbox, Description, Form, FormCheckboxGroup, Label } from "@ui-kit.ai/components";

<Form onSubmit={() => {}}>
  <FormCheckboxGroup name="preferences">
    <Label>This is a label for a field</Label>
    <Checkbox
      description="Optional description"
      label="Item A"
      value="item-a"
    />
    <Checkbox
      description="Optional description"
      label="Item B"
      value="item-b"
    />
    <Description>This is a description for a field</Description>
  </FormCheckboxGroup>
</Form>
```

## Examples

### Disabled

```tsx
import { Checkbox, Description, Form, FormCheckboxGroup, Label } from "@ui-kit.ai/components";

<Form onSubmit={() => {}}>
  <FormCheckboxGroup isDisabled name="preferences">
    <Label>This is a label for a field</Label>
    <Checkbox
      description="Optional description"
      label="Item A"
      value="item-a"
    />
    <Checkbox
      description="Optional description"
      label="Item B"
      value="item-b"
    />
    <Description>This is a description for a field</Description>
  </FormCheckboxGroup>
</Form>
```

### Invalid

```tsx
import { Checkbox, Description, Form, FormCheckboxGroup, Label } from "@ui-kit.ai/components";

<Form onSubmit={() => {}}>
  <FormCheckboxGroup isInvalid name="preferences">
    <Label>This is a label for a field</Label>
    <Checkbox
      description="Optional description"
      label="Item A"
      value="item-a"
    />
    <Checkbox
      description="Optional description"
      label="Item B"
      value="item-b"
    />
    <Description>This is a description for a field</Description>
  </FormCheckboxGroup>
</Form>
```

## Props

`aria-describedby`

```ts
string
```

Identifies the element (or elements) that describes the object.

`aria-details`

```ts
string
```

Identifies the element (or elements) that provide a detailed, extended description for the object.

`aria-errormessage`

```ts
string
```

Identifies the element that provides an error message for the object.

`aria-label`

```ts
string
```

Defines a string value that labels the current element.

`aria-labelledby`

```ts
string
```

Identifies the element (or elements) that labels the current element.

`children`

```ts
| React.ReactNode
| ((
    values: CheckboxGroupRenderProps & {
      defaultChildren: React.ReactNode
    },
  ) => React.ReactNode)
```

The children of the component. A function may be provided to alter the children based on component state.

`className`

```ts
| string
| ((
    values: CheckboxGroupRenderProps & {
      defaultClassName: string | undefined
    },
  ) => string)
```

The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state.

`defaultValue`

```ts
string[]
```

The default value (uncontrolled).

`id`

```ts
string
```

The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id).

`isDisabled`

```ts
boolean
```

Whether the input is disabled.

`isInvalid`

```ts
boolean
```

Whether the input value is invalid.

`isReadOnly`

```ts
boolean
```

Whether the input can be selected but not changed by the user.

`isRequired`

```ts
boolean
```

Whether user input is required on the input before form submission.

`name`

```ts
string
```

The name of the input element, used when submitting an HTML form. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#htmlattrdefname).

`onBlur`

```ts
(e: React.FocusEvent<Element, Element>) => void
```

Handler that is called when the element loses focus.

`onChange`

```ts
(value: string[]) => void
```

Handler that is called when the value changes.

`onFocus`

```ts
(e: React.FocusEvent<Element, Element>) => void
```

Handler that is called when the element receives focus.

`onFocusChange`

```ts
(isFocused: boolean) => void
```

Handler that is called when the element's focus status changes.

`ref`

```ts
React.ForwardedRef<HTMLDivElement>
```

A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.

`slot`

```ts
string | null
```

A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent.

`style`

```ts
| React.CSSProperties
| ((
    values: CheckboxGroupRenderProps & {
      defaultStyle: React.CSSProperties
    },
  ) => React.CSSProperties | undefined)
```

The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state.

`validate`

```ts
(
  value: string[],
) => true | ValidationError | null | undefined
```

A function that returns an error message if a given value is invalid. Validation errors are displayed to the user when the form is submitted if `validationBehavior="native"`. For realtime validation, use the `isInvalid` prop instead.

`validationBehavior`

```ts
"native" | "aria"
```

Default: `"native"`

Whether to use native HTML form validation to prevent form submission when the value is missing or invalid, or mark the field as required or invalid via ARIA.

`value`

```ts
string[]
```

The current value (controlled).
