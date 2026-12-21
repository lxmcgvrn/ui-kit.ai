# Form

`Form` stacks a set of fields, checks them when it's submitted, and focuses the first that's invalid.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/form)
-   [React Aria](https://react-aria.adobe.com/Form)

```tsx
import { Button, FieldError, Form, Input, Label, TextField } from "@ui-kit.ai/components";

<Form className="w-full max-w-sm" onSubmit={(event) => event.preventDefault()}>
  <TextField
    isRequired
    name="name"
    validate={(value) =>
      /^[a-z][a-z0-9-]*$/.test(value)
        ? null
        : "Use lowercase letters, numbers and hyphens"
    }
  >
    <Label>Package name</Label>
    <Input />
    <FieldError />
  </TextField>
  <Button type="submit" variant="primary">
    Publish
  </Button>
</Form>
```

## Usage guidelines

A `Form` checks its fields with React Aria's own validation, such as `isRequired` and `validate`, and needs nothing else. Reach for a form library such as React Hook Form only for state that the fields can't hold, such as one field that depends on another. Each field's page shows how to connect it.

### Dos and don'ts

-   **Do:** Give each field a `name`, so its value is submitted and server errors can find it.
-   **Do:** With React Hook Form, give the `ref` to the control, such as the `Input`, not to the field.
-   **Don't:** Mix React Aria's validation with React Hook Form's in one field.

## Examples

### Server errors

```tsx
import { FieldError, Form, Input, Label, TextField } from "@ui-kit.ai/components";

<Form
  className="w-full max-w-sm"
  validationErrors={{ name: "paperkite is already taken" }}
>
  <TextField defaultValue="paperkite" name="name">
    <Label>Package name</Label>
    <Input />
    <FieldError />
  </TextField>
</Form>
```

### With React Hook Form

```tsx
import { Button, FieldError, Form, Input, Label, TextField } from "@ui-kit.ai/components";
import { Controller, useForm } from "react-hook-form";

export default function FormWithReactHookForm() {
  const { control, handleSubmit } = useForm({
    defaultValues: { email: "", username: "" },
  });

  return (
    <Form className="w-full max-w-sm" onSubmit={handleSubmit(() => {})}>
      <Controller
        control={control}
        name="username"
        render={({
          field: { name, onBlur, onChange, ref, value },
          fieldState,
        }) => (
          <TextField
            isInvalid={fieldState.invalid}
            name={name}
            onBlur={onBlur}
            onChange={onChange}
            validationBehavior="aria"
            value={value}
          >
            <Label>Username</Label>
            <Input ref={ref} />
            <FieldError>{fieldState.error?.message}</FieldError>
          </TextField>
        )}
        rules={{ required: "Enter their username" }}
      />
      <Controller
        control={control}
        name="email"
        render={({
          field: { name, onBlur, onChange, ref, value },
          fieldState,
        }) => (
          <TextField
            isInvalid={fieldState.invalid}
            name={name}
            onBlur={onBlur}
            onChange={onChange}
            type="email"
            validationBehavior="aria"
            value={value}
          >
            <Label>Email address</Label>
            <Input ref={ref} />
            <FieldError>{fieldState.error?.message}</FieldError>
          </TextField>
        )}
        rules={{ required: "Enter their email address" }}
      />
      <Button type="submit" variant="primary">
        Send invite
      </Button>
    </Form>
  );
}
```

## Props

### Form

| Prop | Type | Description |
| --- | --- | --- |
| `action` | `string \| ((formData: FormData) => void \| Promise<void>)` | Where to send the form-data when the form is submitted. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form#action). |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `autoCapitalize` | `"characters" \| "none" \| "off" \| "on" \| "sentences" \| "words"` | Controls whether inputted text is automatically capitalized and, if so, in what manner. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/autocapitalize). |
| `autoComplete` | `"off" \| "on"` | Indicates whether input elements can by default have their values automatically completed by the browser. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form#autocomplete). |
| `children` | `React.ReactNode` | The children of the component. |
| `className` | `string` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. |
| `encType` | `"application/x-www-form-urlencoded" \| "multipart/form-data" \| "text/plain"` | The enctype attribute specifies how the form-data should be encoded when submitting it to the server. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form#enctype). |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `method` | `"dialog" \| "get" \| "post"` | The HTTP method to submit the form with. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form#method). |
| `onInvalid` | `(event: React.FormEvent<HTMLFormElement>) => void` | Triggered for each invalid field when a user submits the form. |
| `onReset` | `(event: React.FormEvent<HTMLFormElement>) => void` | Triggered when a user resets the form. |
| `onSubmit` | `(event: React.FormEvent<HTMLFormElement>) => void` | Triggered when a user submits the form. |
| `ref` | `React.ForwardedRef<HTMLFormElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"form", undefined>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `role` | `"presentation" \| "search"` | An ARIA role override to apply to the form element. |
| `style` | `React.CSSProperties` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. |
| `target` | `"_blank" \| "_parent" \| "_self" \| "_top"` | The target attribute specifies a name or a keyword that indicates where to display the response that is received after submitting the form. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form#target). |
| `validationBehavior` | `"aria" \| "native"` | Whether to use native HTML form validation to prevent form submission when a field value is missing or invalid, or mark fields as required or invalid via ARIA. Default: `"native"` |
| `validationErrors` | `ValidationErrors` | Validation errors for the form, typically returned by a server. This should be set to an object mapping from input names to errors. |

Also takes the standard props of its element.
