# TextArea

`TextArea` lets a user enter text that spans several lines, such as a comment or a long message.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/text-area)
-   [React Aria](https://react-aria.adobe.com/TextField)

```tsx
import { TextArea } from "@ui-kit.ai/components";

<TextArea placeholder="What changed in this release?" />
```

## Examples

### Borderless

```tsx
import { TextArea } from "@ui-kit.ai/components";

<TextArea isBorderless placeholder="What changed in this release?" />
```

### Disabled

```tsx
import { TextArea } from "@ui-kit.ai/components";

<TextArea disabled placeholder="What changed in this release?" />
```

### Invalid

```tsx
import { TextArea } from "@ui-kit.ai/components";

<TextArea aria-invalid placeholder="What changed in this release?" />
```

### With React Hook Form

Wrap each field in `Controller` to get its value and error. See [React Hook Form's docs](https://react-hook-form.com/get-started#IntegratingwithUIlibraries) for more.

```tsx
import { Button, FieldError, Form, Label, TextArea, TextField } from "@ui-kit.ai/components";
import { Controller, useForm } from "react-hook-form";

export default function TextAreaWithReactHookForm({
  onSubmit,
}: {
  onSubmit?: (values: { notes: string }) => void;
}) {
  const { control, handleSubmit } = useForm({ defaultValues: { notes: "" } });

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={handleSubmit((values) => onSubmit?.(values))}
      validationBehavior="aria"
    >
      <Controller
        control={control}
        name="notes"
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
            <Label>Release notes</Label>
            {/* React Hook Form focuses the element in its ref, so give it the control, not the field. */}
            <TextArea ref={ref} />
            <FieldError>{fieldState.error?.message}</FieldError>
          </TextField>
        )}
        rules={{ required: "Write the release notes" }}
      />
      <Button type="submit" variant="primary">
        Release
      </Button>
    </Form>
  );
}
```

### With TanStack Form

Wrap each field in `form.Field` to get its value and errors. See [TanStack Form's docs](https://tanstack.com/form/latest/docs/framework/react/guides/ui-libraries) for more.

```tsx
import { revalidateLogic, useForm } from "@tanstack/react-form";
import { Button, FieldError, Form, Label, TextArea, TextField } from "@ui-kit.ai/components";
import { useRef } from "react";

export default function TextAreaWithTanStackForm({
  onSubmit,
}: {
  onSubmit?: (values: { notes: string }) => void;
}) {
  const controlRef = useRef<HTMLTextAreaElement>(null);
  const form = useForm({
    defaultValues: { notes: "" },
    onSubmit: ({ value }) => onSubmit?.(value),
    // TanStack Form doesn't move focus, so focus the control when a submit fails.
    onSubmitInvalid: () => controlRef.current?.focus(),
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
        name="notes"
        validators={{
          onDynamic: ({ value }) =>
            value ? undefined : "Write the release notes",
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
            <Label>Release notes</Label>
            <TextArea ref={controlRef} />
            <FieldError>{field.state.meta.errors[0]}</FieldError>
          </TextField>
        )}
      </form.Field>
      <Button type="submit" variant="primary">
        Release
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
import { Button, FieldError, Form, Label, TextArea, TextField } from "@ui-kit.ai/components";
import * as v from "valibot";

const schema = coerceFormValue(
  v.object({ notes: v.string("Write the release notes") }),
);

export default function TextAreaWithConform({
  onSubmit,
}: {
  onSubmit?: (values: { notes: string }) => void;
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
        isInvalid={!fields.notes.valid}
        isRequired
        name={fields.notes.name}
      >
        <Label>Release notes</Label>
        <TextArea />
        <FieldError>{fields.notes.errors}</FieldError>
      </TextField>
      <Button type="submit" variant="primary">
        Release
      </Button>
    </Form>
  );
}
```

### With Formisch

Wrap each field in `Field` to get its value and validation errors. See [Formisch's docs](https://formisch.dev/react/guides/react-aria/) for more.

```tsx
import { Field, handleSubmit, useForm } from "@formisch/react";
import { Button, FieldError, Form, Label, TextArea, TextField } from "@ui-kit.ai/components";
import * as v from "valibot";

const schema = v.object({
  notes: v.pipe(v.string(), v.nonEmpty("Write the release notes")),
});

export default function TextAreaWithFormisch({
  onSubmit,
}: {
  onSubmit?: (values: { notes: string }) => void;
}) {
  const form = useForm({ schema });

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={handleSubmit(form, (output) => onSubmit?.(output))}
      validationBehavior="aria"
    >
      <Field of={form} path={["notes"]}>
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
            <Label>Release notes</Label>
            {/* Formisch focuses the element in its ref, so give it the control, not the field. */}
            <TextArea ref={field.props.ref} />
            <FieldError>{field.errors?.[0]}</FieldError>
          </TextField>
        )}
      </Field>
      <Button type="submit" variant="primary">
        Release
      </Button>
    </Form>
  );
}
```

### With Formik

Call the `useFormik` hook to get the value and error of each field. See [Formik's docs](https://formik.org/docs/api/useFormik) for more.

```tsx
import { Button, FieldError, Form, Label, TextArea, TextField } from "@ui-kit.ai/components";
import { useFormik } from "formik";
import { useRef } from "react";

export default function TextAreaWithFormik({
  onSubmit,
}: {
  onSubmit?: (values: { notes: string }) => void;
}) {
  const controlRef = useRef<HTMLTextAreaElement>(null);
  const formik = useFormik({
    initialValues: { notes: "" },
    onSubmit: (values) => onSubmit?.(values),
    validate,
  });
  const { error, touched } = formik.getFieldMeta("notes");

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={(event) => {
        formik.handleSubmit(event);
        // Formik doesn't move focus, and sets its errors after this handler, so validate again.
        if (validate(formik.values).notes !== undefined) {
          controlRef.current?.focus();
        }
      }}
      validationBehavior="aria"
    >
      <TextField
        isInvalid={touched && error !== undefined}
        isRequired
        name="notes"
        onChange={(value) => formik.setFieldValue("notes", value)}
        value={formik.values.notes}
      >
        <Label>Release notes</Label>
        <TextArea ref={controlRef} />
        <FieldError>{error}</FieldError>
      </TextField>
      <Button type="submit" variant="primary">
        Release
      </Button>
    </Form>
  );
}

function validate(values: { notes: string }) {
  return values.notes ? {} : { notes: "Write the release notes" };
}
```

## Props

### TextArea

| Prop | Type | Description |
| --- | --- | --- |
| `className` | `ClassNameOrFunction<InputRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `isBorderless` | `boolean` | Whether to hide the field's border, such as when it sits inside another bordered element. |
| `onHoverChange` | `(isHovering: boolean) => void` | Handler that is called when the hover state changes. |
| `onHoverEnd` | `(e: HoverEvent) => void` | Handler that is called when a hover interaction ends. |
| `onHoverStart` | `(e: HoverEvent) => void` | Handler that is called when a hover interaction starts. |
| `ref` | `React.ForwardedRef<HTMLTextAreaElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"textarea", InputRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `style` | `StyleOrFunction<InputRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
