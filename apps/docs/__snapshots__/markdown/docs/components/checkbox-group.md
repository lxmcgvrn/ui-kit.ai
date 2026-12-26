# CheckboxGroup

`CheckboxGroup` lets a user select any number of options from a list, under a single shared label.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/checkbox-group)
-   [React Aria](https://react-aria.adobe.com/CheckboxGroup)

```tsx
import { CheckboxButton, CheckboxField, CheckboxGroup, Description, Label } from "@ui-kit.ai/components";

<CheckboxGroup>
  <Label>Notify me about</Label>
  <CheckboxField value="releases">
    <CheckboxButton>Releases</CheckboxButton>
    <Description>When a new version is out</Description>
  </CheckboxField>
  <CheckboxField value="discussions">
    <CheckboxButton>Discussions</CheckboxButton>
    <Description>When someone replies to you</Description>
  </CheckboxField>
  <Description>You can change this at any time.</Description>
</CheckboxGroup>
```

## Examples

### Disabled

```tsx
import { CheckboxButton, CheckboxField, CheckboxGroup, Description, Label } from "@ui-kit.ai/components";

<CheckboxGroup isDisabled>
  <Label>Notify me about</Label>
  <CheckboxField value="releases">
    <CheckboxButton>Releases</CheckboxButton>
    <Description>When a new version is out</Description>
  </CheckboxField>
  <CheckboxField value="discussions">
    <CheckboxButton>Discussions</CheckboxButton>
    <Description>When someone replies to you</Description>
  </CheckboxField>
  <Description>You can change this at any time.</Description>
</CheckboxGroup>
```

### Invalid

```tsx
import { CheckboxButton, CheckboxField, CheckboxGroup, Description, Label } from "@ui-kit.ai/components";

<CheckboxGroup isInvalid>
  <Label>Notify me about</Label>
  <CheckboxField value="releases">
    <CheckboxButton>Releases</CheckboxButton>
    <Description>When a new version is out</Description>
  </CheckboxField>
  <CheckboxField value="discussions">
    <CheckboxButton>Discussions</CheckboxButton>
    <Description>When someone replies to you</Description>
  </CheckboxField>
  <Description>You can change this at any time.</Description>
</CheckboxGroup>
```

### With React Hook Form

Wrap each field in `Controller` to get its value and error. See [React Hook Form's docs](https://react-hook-form.com/get-started#IntegratingwithUIlibraries) for more.

```tsx
import { Button, CheckboxButton, CheckboxField, CheckboxGroup, FieldError, Form, Label } from "@ui-kit.ai/components";
import { Controller, useForm } from "react-hook-form";

export default function CheckboxGroupWithReactHookForm({
  onSubmit,
}: {
  onSubmit?: (values: { events: string[] }) => void;
}) {
  const { control, handleSubmit } = useForm({
    defaultValues: { events: [] as string[] },
  });

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={handleSubmit((values) => onSubmit?.(values))}
      validationBehavior="aria"
    >
      <Controller
        control={control}
        name="events"
        render={({
          field: { name, onBlur, onChange, ref, value },
          fieldState,
        }) => (
          <CheckboxGroup
            isInvalid={fieldState.invalid}
            isRequired
            name={name}
            onBlur={onBlur}
            onChange={onChange}
            value={value}
          >
            <Label>Notify me about</Label>
            {/* React Hook Form focuses the element in its ref, so give it the first checkbox, not the group. */}
            <CheckboxField inputRef={ref} value="releases">
              <CheckboxButton>Releases</CheckboxButton>
            </CheckboxField>
            <CheckboxField value="discussions">
              <CheckboxButton>Discussions</CheckboxButton>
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

### With TanStack Form

Wrap each field in `form.Field` to get its value and errors. See [TanStack Form's docs](https://tanstack.com/form/latest/docs/framework/react/guides/ui-libraries) for more.

```tsx
import { revalidateLogic, useForm } from "@tanstack/react-form";
import { Button, CheckboxButton, CheckboxField, CheckboxGroup, FieldError, Form, Label } from "@ui-kit.ai/components";
import { useRef } from "react";

export default function CheckboxGroupWithTanStackForm({
  onSubmit,
}: {
  onSubmit?: (values: { events: string[] }) => void;
}) {
  const controlRef = useRef<HTMLInputElement>(null);
  const form = useForm({
    defaultValues: { events: [] as string[] },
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
        name="events"
        validators={{
          onDynamic: ({ value }) =>
            value.length > 0 ? undefined : "Choose at least one",
        }}
      >
        {(field) => (
          <CheckboxGroup
            isInvalid={!field.state.meta.isValid}
            isRequired
            name={field.name}
            onBlur={field.handleBlur}
            onChange={field.handleChange}
            value={field.state.value}
          >
            <Label>Notify me about</Label>
            <CheckboxField inputRef={controlRef} value="releases">
              <CheckboxButton>Releases</CheckboxButton>
            </CheckboxField>
            <CheckboxField value="discussions">
              <CheckboxButton>Discussions</CheckboxButton>
            </CheckboxField>
            <FieldError>{field.state.meta.errors[0]}</FieldError>
          </CheckboxGroup>
        )}
      </form.Field>
      <Button type="submit" variant="primary">
        Save
      </Button>
    </Form>
  );
}
```

### With Conform

Call the `useForm` hook to get the name and errors of each field. See [Conform's docs](https://conform.guide/integration/ui-libraries) for more.

```tsx
import { BaseControl, useControl, useForm } from "@conform-to/react/future";
import { coerceFormValue } from "@conform-to/valibot/future";
import { Button, CheckboxButton, CheckboxField, CheckboxGroup, FieldError, Form, Label } from "@ui-kit.ai/components";
import { useRef } from "react";
import * as v from "valibot";

const schema = coerceFormValue(
  v.object({
    events: v.pipe(v.array(v.string()), v.minLength(1, "Choose at least one")),
  }),
);

export default function CheckboxGroupWithConform({
  onSubmit,
}: {
  onSubmit?: (values: { events: string[] }) => void;
}) {
  const { fields, form } = useForm(schema, {
    onSubmit: (event, { value }) => {
      event.preventDefault();
      onSubmit?.(value);
    },
    shouldRevalidate: "onInput",
  });
  const controlRef = useRef<HTMLInputElement>(null);
  const { blur, change, options, register } = useControl({
    onFocus: () => controlRef.current?.focus(),
  });

  return (
    <Form {...form.props} className="w-full max-w-sm" validationBehavior="aria">
      {/* React Aria sets this value without an input event, so Conform reads a named base control in its place. */}
      <BaseControl
        defaultValue={[]}
        multiple
        name={fields.events.name}
        ref={register}
        type="select"
      />
      <CheckboxGroup
        isInvalid={!fields.events.valid}
        isRequired
        onBlur={blur}
        onChange={change}
        value={options ?? []}
      >
        <Label>Notify me about</Label>
        <CheckboxField inputRef={controlRef} value="releases">
          <CheckboxButton>Releases</CheckboxButton>
        </CheckboxField>
        <CheckboxField value="discussions">
          <CheckboxButton>Discussions</CheckboxButton>
        </CheckboxField>
        <FieldError>{fields.events.errors}</FieldError>
      </CheckboxGroup>
      <Button type="submit" variant="primary">
        Save
      </Button>
    </Form>
  );
}
```

### With Formisch

Wrap each field in `Field` to get its value and validation errors. See [Formisch's docs](https://formisch.dev/react/guides/react-aria/) for more.

```tsx
import { Field, handleSubmit, useForm } from "@formisch/react";
import { Button, CheckboxButton, CheckboxField, CheckboxGroup, FieldError, Form, Label } from "@ui-kit.ai/components";
import * as v from "valibot";

const schema = v.object({
  events: v.pipe(v.array(v.string()), v.minLength(1, "Choose at least one")),
});

export default function CheckboxGroupWithFormisch({
  onSubmit,
}: {
  onSubmit?: (values: { events: string[] }) => void;
}) {
  const form = useForm({ schema });

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={handleSubmit(form, (output) => onSubmit?.(output))}
      validationBehavior="aria"
    >
      <Field of={form} path={["events"]}>
        {(field) => (
          <CheckboxGroup
            isInvalid={field.errors !== null}
            isRequired
            name={field.props.name}
            onBlur={field.props.onBlur}
            onChange={field.onChange}
            onFocus={field.props.onFocus}
            value={field.input}
          >
            <Label>Notify me about</Label>
            {/* Formisch focuses the element in its ref, so give it the first checkbox, not the group. */}
            <CheckboxField inputRef={field.props.ref} value="releases">
              <CheckboxButton>Releases</CheckboxButton>
            </CheckboxField>
            <CheckboxField value="discussions">
              <CheckboxButton>Discussions</CheckboxButton>
            </CheckboxField>
            <FieldError>{field.errors?.[0]}</FieldError>
          </CheckboxGroup>
        )}
      </Field>
      <Button type="submit" variant="primary">
        Save
      </Button>
    </Form>
  );
}
```

### With Formik

Call the `useFormik` hook to get the value and error of each field. See [Formik's docs](https://formik.org/docs/api/useFormik) for more.

```tsx
import { Button, CheckboxButton, CheckboxField, CheckboxGroup, FieldError, Form, Label } from "@ui-kit.ai/components";
import { useFormik } from "formik";
import { useRef } from "react";

export default function CheckboxGroupWithFormik({
  onSubmit,
}: {
  onSubmit?: (values: { events: string[] }) => void;
}) {
  const controlRef = useRef<HTMLInputElement>(null);
  const formik = useFormik({
    initialValues: { events: [] as string[] },
    onSubmit: (values) => onSubmit?.(values),
    validate,
  });
  const { error, touched } = formik.getFieldMeta("events");

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={(event) => {
        formik.handleSubmit(event);
        // Formik doesn't move focus, and sets its errors after this handler, so validate again.
        if (validate(formik.values).events !== undefined) {
          controlRef.current?.focus();
        }
      }}
      validationBehavior="aria"
    >
      <CheckboxGroup
        isInvalid={touched && error !== undefined}
        isRequired
        name="events"
        onChange={(value) => formik.setFieldValue("events", value)}
        value={formik.values.events}
      >
        <Label>Notify me about</Label>
        <CheckboxField inputRef={controlRef} value="releases">
          <CheckboxButton>Releases</CheckboxButton>
        </CheckboxField>
        <CheckboxField value="discussions">
          <CheckboxButton>Discussions</CheckboxButton>
        </CheckboxField>
        <FieldError>{error}</FieldError>
      </CheckboxGroup>
      <Button type="submit" variant="primary">
        Save
      </Button>
    </Form>
  );
}

function validate(values: { events: string[] }) {
  return values.events.length > 0 ? {} : { events: "Choose at least one" };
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
