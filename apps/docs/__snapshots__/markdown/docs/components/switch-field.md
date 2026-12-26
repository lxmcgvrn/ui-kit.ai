# SwitchField

`SwitchField` turns a setting on or off at once. In a form that is submitted, use [`CheckboxField`](https://ui-kit.ai/docs/components/checkbox-field).

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/switch-field)
-   [React Aria](https://react-aria.adobe.com/Switch)

```tsx
import { SwitchButton, SwitchField } from "@ui-kit.ai/components";

<SwitchField defaultSelected>
  <SwitchButton>Automatic updates</SwitchButton>
</SwitchField>
```

## Examples

### Description

```tsx
import { Description, SwitchButton, SwitchField } from "@ui-kit.ai/components";

<SwitchField defaultSelected>
  <SwitchButton>Automatic updates</SwitchButton>
  <Description>Installs each new version overnight</Description>
</SwitchField>
```

### Disabled

```tsx
import { SwitchButton, SwitchField } from "@ui-kit.ai/components";

<SwitchField defaultSelected isDisabled>
  <SwitchButton>Automatic updates</SwitchButton>
</SwitchField>
<SwitchField isDisabled>
  <SwitchButton>Early access</SwitchButton>
</SwitchField>
```

### Invalid

```tsx
import { FieldError, SwitchButton, SwitchField } from "@ui-kit.ai/components";

<SwitchField isInvalid>
  <SwitchButton>Automatic updates</SwitchButton>
  <FieldError>Your team requires automatic updates</FieldError>
</SwitchField>
```

### On the right

```tsx
import { Description, SwitchButton, SwitchField } from "@ui-kit.ai/components";

<SwitchField defaultSelected>
  <SwitchButton className="flex-row-reverse justify-between">
    Automatic updates
  </SwitchButton>
  <Description className="ms-0">
    Installs each new version overnight
  </Description>
</SwitchField>
<SwitchField>
  <SwitchButton className="flex-row-reverse justify-between">
    Early access
  </SwitchButton>
  <Description className="ms-0">
    Shows new features before their release
  </Description>
</SwitchField>
```

### With React Hook Form

Wrap each field in `Controller` to get its value and error. See [React Hook Form's docs](https://react-hook-form.com/get-started#IntegratingwithUIlibraries) for more.

```tsx
import { Button, FieldError, Form, SwitchButton, SwitchField } from "@ui-kit.ai/components";
import { Controller, useForm } from "react-hook-form";

export default function SwitchFieldWithReactHookForm({
  onSubmit,
}: {
  onSubmit?: (values: { automaticUpdates: boolean }) => void;
}) {
  const { control, handleSubmit } = useForm({
    defaultValues: { automaticUpdates: false },
  });

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={handleSubmit((values) => onSubmit?.(values))}
      validationBehavior="aria"
    >
      <Controller
        control={control}
        name="automaticUpdates"
        render={({
          field: { name, onBlur, onChange, ref, value },
          fieldState,
        }) => (
          <SwitchField
            inputRef={ref}
            isInvalid={fieldState.invalid}
            isRequired
            isSelected={value}
            name={name}
            onBlur={onBlur}
            onChange={onChange}
          >
            <SwitchButton>Automatic updates</SwitchButton>
            <FieldError>{fieldState.error?.message}</FieldError>
          </SwitchField>
        )}
        rules={{ required: "Your team requires automatic updates" }}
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
import { Button, FieldError, Form, SwitchButton, SwitchField } from "@ui-kit.ai/components";
import { useRef } from "react";

export default function SwitchFieldWithTanStackForm({
  onSubmit,
}: {
  onSubmit?: (values: { automaticUpdates: boolean }) => void;
}) {
  const control = useRef<HTMLInputElement>(null);
  const form = useForm({
    defaultValues: { automaticUpdates: false },
    onSubmit: ({ value }) => onSubmit?.(value),
    // TanStack Form doesn't move focus, so focus the control when a submit fails.
    onSubmitInvalid: () => control.current?.focus(),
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
        name="automaticUpdates"
        validators={{
          onDynamic: ({ value }) =>
            value ? undefined : "Your team requires automatic updates",
        }}
      >
        {(field) => (
          <SwitchField
            inputRef={control}
            isInvalid={!field.state.meta.isValid}
            isRequired
            isSelected={field.state.value}
            name={field.name}
            onBlur={field.handleBlur}
            onChange={field.handleChange}
          >
            <SwitchButton>Automatic updates</SwitchButton>
            <FieldError>{field.state.meta.errors[0]}</FieldError>
          </SwitchField>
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
import { Button, FieldError, Form, SwitchButton, SwitchField } from "@ui-kit.ai/components";
import { useRef } from "react";
import * as v from "valibot";

// A switch that is off sends nothing, so count it as false.
const schema = coerceFormValue(
  v.object({
    automaticUpdates: v.pipe(
      v.optional(v.boolean(), false),
      v.value(true, "Your team requires automatic updates"),
    ),
  }),
);

export default function SwitchFieldWithConform({
  onSubmit,
}: {
  onSubmit?: (values: { automaticUpdates: boolean }) => void;
}) {
  const { fields, form } = useForm(schema, {
    onSubmit: (event, { value }) => {
      event.preventDefault();
      onSubmit?.(value);
    },
    shouldRevalidate: "onInput",
  });
  const control = useRef<HTMLInputElement>(null);
  const { blur, change, checked, register } = useControl({
    defaultChecked: false,
    onFocus: () => control.current?.focus(),
  });

  return (
    <Form {...form.props} className="w-full max-w-sm" validationBehavior="aria">
      {/* React Aria sets this value without an input event, so Conform reads a named base control in its place. */}
      <BaseControl
        defaultChecked={false}
        name={fields.automaticUpdates.name}
        ref={register}
        type="checkbox"
      />
      <SwitchField
        inputRef={control}
        isInvalid={!fields.automaticUpdates.valid}
        isRequired
        isSelected={checked ?? false}
        onBlur={blur}
        onChange={change}
      >
        <SwitchButton>Automatic updates</SwitchButton>
        <FieldError>{fields.automaticUpdates.errors}</FieldError>
      </SwitchField>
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
import { Button, FieldError, Form, SwitchButton, SwitchField } from "@ui-kit.ai/components";
import * as v from "valibot";

const schema = v.object({
  automaticUpdates: v.pipe(
    v.boolean(),
    v.value(true, "Your team requires automatic updates"),
  ),
});

export default function SwitchFieldWithFormisch({
  onSubmit,
}: {
  onSubmit?: (values: { automaticUpdates: boolean }) => void;
}) {
  const form = useForm({ initialInput: { automaticUpdates: false }, schema });

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={handleSubmit(form, (output) => onSubmit?.(output))}
      validationBehavior="aria"
    >
      <Field of={form} path={["automaticUpdates"]}>
        {(field) => (
          <SwitchField
            inputRef={field.props.ref}
            isInvalid={field.errors !== null}
            isRequired
            isSelected={field.input}
            name={field.props.name}
            onBlur={field.props.onBlur}
            onChange={field.onChange}
            onFocus={field.props.onFocus}
          >
            <SwitchButton>Automatic updates</SwitchButton>
            <FieldError>{field.errors?.[0]}</FieldError>
          </SwitchField>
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
import { Button, FieldError, Form, SwitchButton, SwitchField } from "@ui-kit.ai/components";
import { useFormik } from "formik";
import { useRef } from "react";

export default function SwitchFieldWithFormik({
  onSubmit,
}: {
  onSubmit?: (values: { automaticUpdates: boolean }) => void;
}) {
  const control = useRef<HTMLInputElement>(null);
  const formik = useFormik({
    initialValues: { automaticUpdates: false },
    onSubmit: (values) => onSubmit?.(values),
    validate,
  });
  const { error, touched } = formik.getFieldMeta("automaticUpdates");

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={(event) => {
        formik.handleSubmit(event);
        // Formik doesn't move focus, and sets its errors after this handler, so validate again.
        if (validate(formik.values).automaticUpdates !== undefined) {
          control.current?.focus();
        }
      }}
      validationBehavior="aria"
    >
      <SwitchField
        inputRef={control}
        isInvalid={touched && error !== undefined}
        isRequired
        isSelected={formik.values.automaticUpdates}
        name="automaticUpdates"
        onChange={(value) => formik.setFieldValue("automaticUpdates", value)}
      >
        <SwitchButton>Automatic updates</SwitchButton>
        <FieldError>{error}</FieldError>
      </SwitchField>
      <Button type="submit" variant="primary">
        Save
      </Button>
    </Form>
  );
}

function validate(values: { automaticUpdates: boolean }) {
  return values.automaticUpdates
    ? {}
    : { automaticUpdates: "Your team requires automatic updates" };
}
```

## Props

### SwitchField

| Prop | Type | Description |
| --- | --- | --- |
| `aria-controls` | `string` | Identifies the element (or elements) whose contents or presence are controlled by the current element. |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-errormessage` | `string` | Identifies the element that provides an error message for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `autoFocus` | `boolean` | Whether the element should receive focus on render. |
| `children` | `ChildrenOrFunction<SwitchFieldRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<SwitchFieldRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `defaultSelected` | `boolean` | Whether the element should be selected (uncontrolled). |
| `excludeFromTabOrder` | `boolean` | Whether to exclude the element from the sequential tab order. If true, the element will not be focusable via the keyboard by tabbing. This should be avoided except in rare scenarios where an alternative means of accessing the element or its functionality via the keyboard is available. |
| `form` | `string` | The `<form>` element to associate the input with. The value of this attribute must be the id of a `<form>` in the same document. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#form). |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `inputRef` | `React.Ref<HTMLInputElement \| null>` | A ref for the HTML input element. |
| `isDisabled` | `boolean` | Whether the input is disabled. |
| `isInvalid` | `boolean` | Whether the input value is invalid. |
| `isReadOnly` | `boolean` | Whether the input can be selected but not changed by the user. |
| `isRequired` | `boolean` | Whether user input is required on the input before form submission. |
| `isSelected` | `boolean` | Whether the element should be selected (controlled). |
| `name` | `string` | The name of the input element, used when submitting an HTML form. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#htmlattrdefname). |
| `onBlur` | `(e: React.FocusEvent<Element, Element>) => void` | Handler that is called when the element loses focus. |
| `onChange` | `(isSelected: boolean) => void` | Handler that is called when the element's selection state changes. |
| `onClick` | `(e: React.MouseEvent<FocusableElement, MouseEvent>) => void` | **Not recommended – use `onPress` instead.** `onClick` is an alias for `onPress` provided for compatibility with other libraries. `onPress` provides additional event details for non-mouse interactions. |
| `onFocus` | `(e: React.FocusEvent<Element, Element>) => void` | Handler that is called when the element receives focus. |
| `onFocusChange` | `(isFocused: boolean) => void` | Handler that is called when the element's focus status changes. |
| `onKeyDown` | `(e: KeyboardEvent) => void` | Handler that is called when a key is pressed. |
| `onKeyUp` | `(e: KeyboardEvent) => void` | Handler that is called when a key is released. |
| `onPress` | `(e: PressEvent) => void` | Handler that is called when the press is released over the target. |
| `onPressChange` | `(isPressed: boolean) => void` | Handler that is called when the press state changes. |
| `onPressEnd` | `(e: PressEvent) => void` | Handler that is called when a press interaction ends, either over the target or when the pointer leaves the target. |
| `onPressStart` | `(e: PressEvent) => void` | Handler that is called when a press interaction starts. |
| `onPressUp` | `(e: PressEvent) => void` | Handler that is called when a press is released over the target, regardless of whether it started on the target or not. |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", SwitchFieldRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `StyleOrFunction<SwitchFieldRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `validate` | `(value: boolean) => true \| ValidationError \| null \| undefined` | A function that returns an error message if a given value is invalid. Validation errors are displayed to the user when the form is submitted if `validationBehavior="native"`. For realtime validation, use the `isInvalid` prop instead. |
| `validationBehavior` | `"aria" \| "native"` | Whether to use native HTML form validation to prevent form submission when the value is missing or invalid, or mark the field as required or invalid via ARIA. Default: `"native"` |
| `value` | `string` | The value of the input element, used when submitting an HTML form. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#htmlattrdefvalue). |

### SwitchButton

| Prop | Type | Description |
| --- | --- | --- |
| `children` | `ChildrenOrFunction<SwitchButtonRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<SwitchButtonRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `onHoverChange` | `(isHovering: boolean) => void` | Handler that is called when the hover state changes. |
| `onHoverEnd` | `(e: HoverEvent) => void` | Handler that is called when a hover interaction ends. |
| `onHoverStart` | `(e: HoverEvent) => void` | Handler that is called when a hover interaction starts. |
| `ref` | `React.ForwardedRef<HTMLLabelElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"label", SwitchButtonRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `StyleOrFunction<SwitchButtonRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
