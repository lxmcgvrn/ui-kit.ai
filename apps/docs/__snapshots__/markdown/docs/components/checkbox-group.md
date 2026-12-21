# CheckboxGroup

`CheckboxGroup` lets a user select any number of options from a list, under a single shared label.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/checkbox-group)
-   [React Aria](https://react-aria.adobe.com/CheckboxGroup)

```tsx
import { CheckboxButton, CheckboxField, CheckboxGroup, Description, Label } from "@ui-kit.ai/components";

<CheckboxGroup>
  <Label>This is a label for a field</Label>
  <CheckboxField value="item-a">
    <CheckboxButton>Item A</CheckboxButton>
    <Description>Optional description</Description>
  </CheckboxField>
  <CheckboxField value="item-b">
    <CheckboxButton>Item B</CheckboxButton>
    <Description>Optional description</Description>
  </CheckboxField>
  <Description>This is a description for a field</Description>
</CheckboxGroup>
```

## Examples

### Disabled

```tsx
import { CheckboxButton, CheckboxField, CheckboxGroup, Description, Label } from "@ui-kit.ai/components";

<CheckboxGroup isDisabled>
  <Label>This is a label for a field</Label>
  <CheckboxField value="item-a">
    <CheckboxButton>Item A</CheckboxButton>
    <Description>Optional description</Description>
  </CheckboxField>
  <CheckboxField value="item-b">
    <CheckboxButton>Item B</CheckboxButton>
    <Description>Optional description</Description>
  </CheckboxField>
  <Description>This is a description for a field</Description>
</CheckboxGroup>
```

### Invalid

```tsx
import { CheckboxButton, CheckboxField, CheckboxGroup, Description, Label } from "@ui-kit.ai/components";

<CheckboxGroup isInvalid>
  <Label>This is a label for a field</Label>
  <CheckboxField value="item-a">
    <CheckboxButton>Item A</CheckboxButton>
    <Description>Optional description</Description>
  </CheckboxField>
  <CheckboxField value="item-b">
    <CheckboxButton>Item B</CheckboxButton>
    <Description>Optional description</Description>
  </CheckboxField>
  <Description>This is a description for a field</Description>
</CheckboxGroup>
```

### With React Hook Form

```tsx
import { Button, CheckboxButton, CheckboxField, CheckboxGroup, FieldError, Form, Label } from "@ui-kit.ai/components";
import { Controller, useForm } from "react-hook-form";

export default function CheckboxGroupWithReactHookForm() {
  const { control, handleSubmit } = useForm({ defaultValues: { events: [] } });

  return (
    <Form className="w-full max-w-sm" onSubmit={handleSubmit(() => {})}>
      <Controller
        control={control}
        name="events"
        render={({
          field: { name, onBlur, onChange, ref, value },
          fieldState,
        }) => (
          <CheckboxGroup
            isInvalid={fieldState.invalid}
            name={name}
            onBlur={onBlur}
            onChange={onChange}
            validationBehavior="aria"
            value={value}
          >
            <Label>Notify me about</Label>
            <CheckboxField inputRef={ref} value="releases">
              <CheckboxButton>Releases</CheckboxButton>
            </CheckboxField>
            <CheckboxField value="advisories">
              <CheckboxButton>Security advisories</CheckboxButton>
            </CheckboxField>
            <FieldError>{fieldState.error?.message}</FieldError>
          </CheckboxGroup>
        )}
        rules={{ required: "Choose at least one" }}
      />
      <Button type="submit" variant="primary">
        Save
      </Button>
    </Form>
  );
}
```

## Props

### CheckboxGroup

| Prop | Type | Description |
| --- | --- | --- |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-errormessage` | `string` | Identifies the element that provides an error message for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `children` | `ChildrenOrFunction<CheckboxGroupRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<CheckboxGroupRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `defaultValue` | `string[]` | The default value (uncontrolled). |
| `form` | `string` | The `<form>` element to associate the input with. The value of this attribute must be the id of a `<form>` in the same document. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#form). |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `isDisabled` | `boolean` | Whether the input is disabled. |
| `isInvalid` | `boolean` | Whether the input value is invalid. |
| `isReadOnly` | `boolean` | Whether the input can be selected but not changed by the user. |
| `isRequired` | `boolean` | Whether user input is required on the input before form submission. |
| `name` | `string` | The name of the input element, used when submitting an HTML form. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#htmlattrdefname). |
| `onBlur` | `(e: React.FocusEvent<Element, Element>) => void` | Handler that is called when the element loses focus. |
| `onChange` | `(value: string[]) => void` | Handler that is called when the value changes. |
| `onFocus` | `(e: React.FocusEvent<Element, Element>) => void` | Handler that is called when the element receives focus. |
| `onFocusChange` | `(isFocused: boolean) => void` | Handler that is called when the element's focus status changes. |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", CheckboxGroupRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `StyleOrFunction<CheckboxGroupRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `validate` | `(value: string[]) => true \| ValidationError \| null \| undefined` | A function that returns an error message if a given value is invalid. Validation errors are displayed to the user when the form is submitted if `validationBehavior="native"`. For realtime validation, use the `isInvalid` prop instead. |
| `validationBehavior` | `"aria" \| "native"` | Whether to use native HTML form validation to prevent form submission when the value is missing or invalid, or mark the field as required or invalid via ARIA. Default: `"native"` |
| `value` | `string[]` | The current value (controlled). |

Also takes the standard props of its element.
