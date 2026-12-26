# Form

`Form` stacks fields, checks them with React Aria's validation, and focuses the first invalid one.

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

A `Form` checks its fields with React Aria's validation, such as `isRequired` and `validate`, and each field shows its error in a `FieldError`. With a form library, the library checks the fields instead, and each field then shows the library's error with `isInvalid` and a `FieldError`.

For reference, the examples below and on each field's page use a few form libraries, provided as is. See each library's docs to learn more. If you need another one documented, [open an issue](https://github.com/lxmcgvrn/ui-kit.ai/issues/new/choose).

### Dos and don'ts

-   **Do:** Give each field a `name`, so that its value is submitted and server errors can find it.
-   **Do:** Set `validationBehavior='aria'` on a `Form` whose fields a form library checks.
-   **Do:** Mark every required field `isRequired`, so that assistive technology announces it.
-   **Don't:** Check the same field with both React Aria's own validation and a form library's.
-   **Don't:** Give a form library's `ref` to the field itself: it's a `div`, which can't take the focus.
-   **Don't:** Add a form library to a form that React Aria's validation covers. Reach for one when its fields depend on each other, or if you want every form in your app to work the same way.

## Examples

### Server errors

```tsx
import { FieldError, Form, Input, Label, TextField } from "@ui-kit.ai/components";

<Form
  className="w-full max-w-sm"
  validationErrors={{ name: "react is already taken" }}
>
  <TextField defaultValue="react" name="name">
    <Label>Package name</Label>
    <Input />
    <FieldError />
  </TextField>
</Form>
```

### With React Hook Form

Wrap each field in `Controller` to get its value and error. See [React Hook Form's docs](https://react-hook-form.com/get-started#IntegratingwithUIlibraries) for more.

```tsx
import { Button, FieldError, Form, Input, Label, TextField } from "@ui-kit.ai/components";
import { Controller, useForm } from "react-hook-form";

export default function FormWithReactHookForm({
  onSubmit,
}: {
  onSubmit?: (values: { email: string; username: string }) => void;
}) {
  const { control, handleSubmit } = useForm({
    defaultValues: { email: "", username: "" },
  });

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={handleSubmit((values) => onSubmit?.(values))}
      validationBehavior="aria"
    >
      <Controller
        control={control}
        name="email"
        render={({
          field: { name, onBlur, onChange, ref, value },
          fieldState,
        }) => (
          <TextField
            isInvalid={fieldState.invalid}
            isRequired
            name={name}
            onBlur={onBlur}
            onChange={onChange}
            type="email"
            value={value}
          >
            <Label>Email address</Label>
            {/* React Hook Form focuses the element in its ref, so give it the control, not the field. */}
            <Input ref={ref} />
            <FieldError>{fieldState.error?.message}</FieldError>
          </TextField>
        )}
        rules={{ required: "Enter their email address" }}
      />
      <Controller
        control={control}
        name="username"
        render={({
          field: { name, onBlur, onChange, ref, value },
          fieldState,
        }) => (
          <TextField
            isInvalid={fieldState.invalid}
            isRequired
            name={name}
            onBlur={onBlur}
            onChange={onChange}
            value={value}
          >
            <Label>Username</Label>
            <Input ref={ref} />
            <FieldError>{fieldState.error?.message}</FieldError>
          </TextField>
        )}
        rules={{ required: "Enter their username" }}
      />
      <Button type="submit" variant="primary">
        Send invite
      </Button>
    </Form>
  );
}
```

### With TanStack Form

Wrap each field in `form.Field` to get its value and errors. See [TanStack Form's docs](https://tanstack.com/form/latest/docs/framework/react/guides/ui-libraries) for more.

```tsx
import { revalidateLogic, useForm } from "@tanstack/react-form";
import { Button, FieldError, Form, Input, Label, TextField } from "@ui-kit.ai/components";
import { useRef } from "react";

export default function FormWithTanStackForm({
  onSubmit,
}: {
  onSubmit?: (values: { email: string; username: string }) => void;
}) {
  const emailInputRef = useRef<HTMLInputElement>(null);
  const usernameInputRef = useRef<HTMLInputElement>(null);
  const form = useForm({
    defaultValues: { email: "", username: "" },
    onSubmit: ({ value }) => onSubmit?.(value),
    // TanStack Form doesn't move focus, so focus the first invalid control when a submit fails.
    onSubmitInvalid: ({ formApi }) => {
      if (formApi.getFieldMeta("email")?.isValid === false) {
        emailInputRef.current?.focus();
      } else {
        usernameInputRef.current?.focus();
      }
    },
    validationLogic: revalidateLogic(),
  });

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={(event) => {
        event.preventDefault();
        void form.handleSubmit();
      }}
      validationBehavior="aria"
    >
      <form.Field
        name="email"
        validators={{
          onDynamic: ({ value }) =>
            value ? undefined : "Enter their email address",
        }}
      >
        {(field) => (
          <TextField
            isInvalid={!field.state.meta.isValid}
            isRequired
            name={field.name}
            onBlur={field.handleBlur}
            onChange={field.handleChange}
            type="email"
            value={field.state.value}
          >
            <Label>Email address</Label>
            <Input ref={emailInputRef} />
            <FieldError>{field.state.meta.errors[0]}</FieldError>
          </TextField>
        )}
      </form.Field>
      <form.Field
        name="username"
        validators={{
          onDynamic: ({ value }) =>
            value ? undefined : "Enter their username",
        }}
      >
        {(field) => (
          <TextField
            isInvalid={!field.state.meta.isValid}
            isRequired
            name={field.name}
            onBlur={field.handleBlur}
            onChange={field.handleChange}
            value={field.state.value}
          >
            <Label>Username</Label>
            <Input ref={usernameInputRef} />
            <FieldError>{field.state.meta.errors[0]}</FieldError>
          </TextField>
        )}
      </form.Field>
      <Button type="submit" variant="primary">
        Send invite
      </Button>
    </Form>
  );
}
```

### With Conform

Call the `useForm` hook to get the name and errors of each field. See [Conform's docs](https://conform.guide/integration/ui-libraries) for more.

```tsx
import { useForm } from "@conform-to/react/future";
import { coerceFormValue } from "@conform-to/valibot/future";
import { Button, FieldError, Form, Input, Label, TextField } from "@ui-kit.ai/components";
import * as v from "valibot";

const schema = coerceFormValue(
  v.object({
    email: v.string("Enter their email address"),
    username: v.string("Enter their username"),
  }),
);

export default function FormWithConform({
  onSubmit,
}: {
  onSubmit?: (values: { email: string; username: string }) => void;
}) {
  const { fields, form } = useForm(schema, {
    onSubmit: (event, { value }) => {
      event.preventDefault();
      onSubmit?.(value);
    },
    shouldRevalidate: "onInput",
  });

  return (
    <Form {...form.props} className="w-full max-w-sm" validationBehavior="aria">
      <TextField
        isInvalid={!fields.email.valid}
        isRequired
        name={fields.email.name}
        type="email"
      >
        <Label>Email address</Label>
        <Input />
        <FieldError>{fields.email.errors}</FieldError>
      </TextField>
      <TextField
        isInvalid={!fields.username.valid}
        isRequired
        name={fields.username.name}
      >
        <Label>Username</Label>
        <Input />
        <FieldError>{fields.username.errors}</FieldError>
      </TextField>
      <Button type="submit" variant="primary">
        Send invite
      </Button>
    </Form>
  );
}
```

### With Formisch

Wrap each field in `Field` to get its value and validation errors. See [Formisch's docs](https://formisch.dev/react/guides/react-aria/) for more.

```tsx
import { Field, handleSubmit, useForm } from "@formisch/react";
import { Button, FieldError, Form, Input, Label, TextField } from "@ui-kit.ai/components";
import * as v from "valibot";

const schema = v.object({
  email: v.pipe(v.string(), v.nonEmpty("Enter their email address")),
  username: v.pipe(v.string(), v.nonEmpty("Enter their username")),
});

export default function FormWithFormisch({
  onSubmit,
}: {
  onSubmit?: (values: { email: string; username: string }) => void;
}) {
  const form = useForm({ schema });

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={handleSubmit(form, (output) => onSubmit?.(output))}
      validationBehavior="aria"
    >
      <Field of={form} path={["email"]}>
        {(field) => (
          <TextField
            isInvalid={field.errors !== null}
            isRequired
            name={field.props.name}
            onBlur={field.props.onBlur}
            onChange={field.onChange}
            onFocus={field.props.onFocus}
            type="email"
            value={field.input}
          >
            <Label>Email address</Label>
            {/* Formisch focuses the element in its ref, so give it the control, not the field. */}
            <Input ref={field.props.ref} />
            <FieldError>{field.errors?.[0]}</FieldError>
          </TextField>
        )}
      </Field>
      <Field of={form} path={["username"]}>
        {(field) => (
          <TextField
            isInvalid={field.errors !== null}
            isRequired
            name={field.props.name}
            onBlur={field.props.onBlur}
            onChange={field.onChange}
            onFocus={field.props.onFocus}
            value={field.input}
          >
            <Label>Username</Label>
            <Input ref={field.props.ref} />
            <FieldError>{field.errors?.[0]}</FieldError>
          </TextField>
        )}
      </Field>
      <Button type="submit" variant="primary">
        Send invite
      </Button>
    </Form>
  );
}
```

### With Formik

Call the `useFormik` hook to get the value and error of each field. See [Formik's docs](https://formik.org/docs/api/useFormik) for more.

```tsx
import { Button, FieldError, Form, Input, Label, TextField } from "@ui-kit.ai/components";
import { useFormik } from "formik";
import { useRef } from "react";

export default function FormWithFormik({
  onSubmit,
}: {
  onSubmit?: (values: { email: string; username: string }) => void;
}) {
  const emailInputRef = useRef<HTMLInputElement>(null);
  const usernameInputRef = useRef<HTMLInputElement>(null);
  const formik = useFormik({
    initialValues: { email: "", username: "" },
    onSubmit: (values) => onSubmit?.(values),
    validate,
  });
  const email = formik.getFieldMeta("email");
  const username = formik.getFieldMeta("username");

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={(event) => {
        formik.handleSubmit(event);
        // Formik doesn't move focus, and sets its errors after this handler, so validate again.
        const errors = validate(formik.values);
        if (errors.email !== undefined) {
          emailInputRef.current?.focus();
        } else if (errors.username !== undefined) {
          usernameInputRef.current?.focus();
        }
      }}
      validationBehavior="aria"
    >
      <TextField
        isInvalid={email.touched && email.error !== undefined}
        isRequired
        name="email"
        onChange={(value) => formik.setFieldValue("email", value)}
        type="email"
        value={formik.values.email}
      >
        <Label>Email address</Label>
        <Input ref={emailInputRef} />
        <FieldError>{email.error}</FieldError>
      </TextField>
      <TextField
        isInvalid={username.touched && username.error !== undefined}
        isRequired
        name="username"
        onChange={(value) => formik.setFieldValue("username", value)}
        value={formik.values.username}
      >
        <Label>Username</Label>
        <Input ref={usernameInputRef} />
        <FieldError>{username.error}</FieldError>
      </TextField>
      <Button type="submit" variant="primary">
        Send invite
      </Button>
    </Form>
  );
}

function validate(values: { email: string; username: string }) {
  return {
    ...(values.email ? {} : { email: "Enter their email address" }),
    ...(values.username ? {} : { username: "Enter their username" }),
  };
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
