# RadioGroup

`RadioGroup` lets a user pick one option from a short list. For a longer one, use a [`Select`](https://ui-kit.ai/docs/components/select) instead.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/radio-group)
-   [React Aria](https://react-aria.adobe.com/RadioGroup)

```tsx
import { Label, RadioButton, RadioField, RadioGroup } from "@ui-kit.ai/components";

<RadioGroup defaultValue="system">
  <Label>Theme</Label>
  <RadioField value="system">
    <RadioButton>System</RadioButton>
  </RadioField>
  <RadioField value="light">
    <RadioButton>Light</RadioButton>
  </RadioField>
  <RadioField value="dark">
    <RadioButton>Dark</RadioButton>
  </RadioField>
</RadioGroup>
```

## Examples

### Descriptions

```tsx
import { Description, Label, RadioButton, RadioField, RadioGroup } from "@ui-kit.ai/components";

<RadioGroup defaultValue="system">
  <Label>Theme</Label>
  <RadioField value="system">
    <RadioButton>System</RadioButton>
    <Description>Follows your computer</Description>
  </RadioField>
  <RadioField value="light">
    <RadioButton>Light</RadioButton>
    <Description>Dark text on white</Description>
  </RadioField>
  <RadioField value="dark">
    <RadioButton>Dark</RadioButton>
    <Description>Light text on black</Description>
  </RadioField>
</RadioGroup>
```

### Disabled

```tsx
import { Label, RadioButton, RadioField, RadioGroup } from "@ui-kit.ai/components";

<RadioGroup defaultValue="system" isDisabled>
  <Label>Theme</Label>
  <RadioField value="system">
    <RadioButton>System</RadioButton>
  </RadioField>
  <RadioField value="light">
    <RadioButton>Light</RadioButton>
  </RadioField>
  <RadioField value="dark">
    <RadioButton>Dark</RadioButton>
  </RadioField>
</RadioGroup>
```

### Invalid

```tsx
import { FieldError, Label, RadioButton, RadioField, RadioGroup } from "@ui-kit.ai/components";

<RadioGroup isInvalid>
  <Label>Theme</Label>
  <RadioField value="system">
    <RadioButton>System</RadioButton>
  </RadioField>
  <RadioField value="light">
    <RadioButton>Light</RadioButton>
  </RadioField>
  <RadioField value="dark">
    <RadioButton>Dark</RadioButton>
  </RadioField>
  <FieldError>Choose a theme</FieldError>
</RadioGroup>
```

### With React Hook Form

See [React Hook Form's docs](https://react-hook-form.com/get-started#IntegratingwithUIlibraries) for more.

```tsx
import { Button, FieldError, Form, Label, RadioButton, RadioField, RadioGroup } from "@ui-kit.ai/components";
import { Controller, useForm } from "react-hook-form";

export default function RadioGroupWithReactHookForm({
  onSubmit,
}: {
  onSubmit?: (values: { release: null | string }) => void;
}) {
  const { control, handleSubmit } = useForm({
    defaultValues: { release: null as null | string },
  });

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={handleSubmit((values) => onSubmit?.(values))}
      validationBehavior="aria"
    >
      <Controller
        control={control}
        name="release"
        render={({
          field: { name, onBlur, onChange, ref, value },
          fieldState,
        }) => (
          <RadioGroup
            isInvalid={fieldState.invalid}
            isRequired
            name={name}
            onBlur={onBlur}
            onChange={onChange}
            value={value}
          >
            <Label>Release type</Label>
            {/* React Hook Form focuses the element in its ref, so give it the first radio, not the group. */}
            <RadioField inputRef={ref} value="patch">
              <RadioButton>Patch</RadioButton>
            </RadioField>
            <RadioField value="minor">
              <RadioButton>Minor</RadioButton>
            </RadioField>
            <RadioField value="major">
              <RadioButton>Major</RadioButton>
            </RadioField>
            <FieldError>{fieldState.error?.message}</FieldError>
          </RadioGroup>
        )}
        rules={{ required: "Choose a release type" }}
      />
      <Button type="submit" variant="primary">
        Publish
      </Button>
    </Form>
  );
}
```

### With TanStack Form

See [TanStack Form's docs](https://tanstack.com/form/latest/docs/framework/react/guides/ui-libraries) for more.

```tsx
import { revalidateLogic, useForm } from "@tanstack/react-form";
import { Button, FieldError, Form, Label, RadioButton, RadioField, RadioGroup } from "@ui-kit.ai/components";
import { useRef } from "react";

export default function RadioGroupWithTanStackForm({
  onSubmit,
}: {
  onSubmit?: (values: { release: null | string }) => void;
}) {
  const control = useRef<HTMLInputElement>(null);
  const form = useForm({
    defaultValues: { release: null as null | string },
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
        name="release"
        validators={{
          onDynamic: ({ value }) =>
            value !== null ? undefined : "Choose a release type",
        }}
      >
        {(field) => (
          <RadioGroup
            isInvalid={!field.state.meta.isValid}
            isRequired
            name={field.name}
            onBlur={field.handleBlur}
            onChange={field.handleChange}
            value={field.state.value}
          >
            <Label>Release type</Label>
            <RadioField inputRef={control} value="patch">
              <RadioButton>Patch</RadioButton>
            </RadioField>
            <RadioField value="minor">
              <RadioButton>Minor</RadioButton>
            </RadioField>
            <RadioField value="major">
              <RadioButton>Major</RadioButton>
            </RadioField>
            <FieldError>{field.state.meta.errors[0]}</FieldError>
          </RadioGroup>
        )}
      </form.Field>
      <Button type="submit" variant="primary">
        Publish
      </Button>
    </Form>
  );
}
```

### With Conform

See [Conform's docs](https://conform.guide/integration/ui-libraries) for more.

```tsx
import { BaseControl, useControl, useForm } from "@conform-to/react/future";
import { coerceFormValue } from "@conform-to/valibot/future";
import { Button, FieldError, Form, Label, RadioButton, RadioField, RadioGroup } from "@ui-kit.ai/components";
import { useRef } from "react";
import * as v from "valibot";

const schema = coerceFormValue(
  v.object({ release: v.string("Choose a release type") }),
);

export default function RadioGroupWithConform({
  onSubmit,
}: {
  onSubmit?: (values: { release: string }) => void;
}) {
  const { fields, form } = useForm(schema, {
    onSubmit: (event, { value }) => {
      event.preventDefault();
      onSubmit?.(value);
    },
    shouldRevalidate: "onInput",
  });
  const control = useRef<HTMLInputElement>(null);
  const { blur, change, register, value } = useControl({
    onFocus: () => control.current?.focus(),
  });

  return (
    <Form {...form.props} className="w-full max-w-sm" validationBehavior="aria">
      {/* React Aria sets this value without an input event, so Conform reads a named base control in its place. */}
      <BaseControl defaultValue="" name={fields.release.name} ref={register} />
      <RadioGroup
        isInvalid={!fields.release.valid}
        isRequired
        onBlur={blur}
        onChange={change}
        // With "" as its value, no radio could be reached with Tab.
        value={value === undefined || value === "" ? null : value}
      >
        <Label>Release type</Label>
        <RadioField inputRef={control} value="patch">
          <RadioButton>Patch</RadioButton>
        </RadioField>
        <RadioField value="minor">
          <RadioButton>Minor</RadioButton>
        </RadioField>
        <RadioField value="major">
          <RadioButton>Major</RadioButton>
        </RadioField>
        <FieldError>{fields.release.errors}</FieldError>
      </RadioGroup>
      <Button type="submit" variant="primary">
        Publish
      </Button>
    </Form>
  );
}
```

### With Formisch

See [Formisch's docs](https://formisch.dev/react/guides/react-aria/) for more.

```tsx
import { Field, handleSubmit, useForm } from "@formisch/react";
import { Button, FieldError, Form, Label, RadioButton, RadioField, RadioGroup } from "@ui-kit.ai/components";
import * as v from "valibot";

// Formisch starts a string field at '', which v.string() accepts, so check that it isn't empty.
const schema = v.object({
  release: v.pipe(v.string(), v.nonEmpty("Choose a release type")),
});

export default function RadioGroupWithFormisch({
  onSubmit,
}: {
  onSubmit?: (values: { release: string }) => void;
}) {
  const form = useForm({ schema });

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={handleSubmit(form, (output) => onSubmit?.(output))}
      validationBehavior="aria"
    >
      <Field of={form} path={["release"]}>
        {(field) => (
          <RadioGroup
            isInvalid={field.errors !== null}
            isRequired
            name={field.props.name}
            onBlur={field.props.onBlur}
            onChange={field.onChange}
            onFocus={field.props.onFocus}
            // With "" as its value, no radio could be reached with Tab.
            value={field.input === "" ? null : field.input}
          >
            <Label>Release type</Label>
            {/* Formisch focuses the element in its ref, so give it the first radio, not the group. */}
            <RadioField inputRef={field.props.ref} value="patch">
              <RadioButton>Patch</RadioButton>
            </RadioField>
            <RadioField value="minor">
              <RadioButton>Minor</RadioButton>
            </RadioField>
            <RadioField value="major">
              <RadioButton>Major</RadioButton>
            </RadioField>
            <FieldError>{field.errors?.[0]}</FieldError>
          </RadioGroup>
        )}
      </Field>
      <Button type="submit" variant="primary">
        Publish
      </Button>
    </Form>
  );
}
```

### With Formik

See [Formik's docs](https://formik.org/docs/api/useFormik) for more.

```tsx
import { Button, FieldError, Form, Label, RadioButton, RadioField, RadioGroup } from "@ui-kit.ai/components";
import { useFormik } from "formik";
import { useRef } from "react";

export default function RadioGroupWithFormik({
  onSubmit,
}: {
  onSubmit?: (values: { release: null | string }) => void;
}) {
  const control = useRef<HTMLInputElement>(null);
  const formik = useFormik({
    initialValues: { release: null as null | string },
    onSubmit: (values) => onSubmit?.(values),
    validate,
  });
  const { error, touched } = formik.getFieldMeta("release");

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={(event) => {
        formik.handleSubmit(event);
        // Formik doesn't move focus, and sets its errors after this handler, so validate again.
        if (validate(formik.values).release !== undefined) {
          control.current?.focus();
        }
      }}
      validationBehavior="aria"
    >
      <RadioGroup
        isInvalid={touched && error !== undefined}
        isRequired
        name="release"
        onChange={(value) => formik.setFieldValue("release", value)}
        value={formik.values.release}
      >
        <Label>Release type</Label>
        <RadioField inputRef={control} value="patch">
          <RadioButton>Patch</RadioButton>
        </RadioField>
        <RadioField value="minor">
          <RadioButton>Minor</RadioButton>
        </RadioField>
        <RadioField value="major">
          <RadioButton>Major</RadioButton>
        </RadioField>
        <FieldError>{error}</FieldError>
      </RadioGroup>
      <Button type="submit" variant="primary">
        Publish
      </Button>
    </Form>
  );
}

function validate(values: { release: null | string }) {
  return values.release !== null ? {} : { release: "Choose a release type" };
}
```

## Props

### RadioGroup

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-errormessage` | `string` | Identifies the element that provides an error message for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `children` | `ChildrenOrFunction<RadioGroupRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<RadioGroupRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `defaultValue` | `string \| null` | The default value (uncontrolled). |
| `form` | `string` | The `<form>` element to associate the input with. The value of this attribute must be the id of a `<form>` in the same document. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#form). |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `isDisabled` | `boolean` | Whether the input is disabled. |
| `isInvalid` | `boolean` | Whether the input value is invalid. |
| `isReadOnly` | `boolean` | Whether the input can be selected but not changed by the user. |
| `isRequired` | `boolean` | Whether user input is required on the input before form submission. |
| `name` | `string` | The name of the input element, used when submitting an HTML form. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#htmlattrdefname). |
| `onBlur` | `(e: React.FocusEvent<Element, Element>) => void` | Handler that is called when the element loses focus. |
| `onChange` | `(value: string) => void` | Handler that is called when the value changes. |
| `onFocus` | `(e: React.FocusEvent<Element, Element>) => void` | Handler that is called when the element receives focus. |
| `onFocusChange` | `(isFocused: boolean) => void` | Handler that is called when the element's focus status changes. |
| `orientation` | `Orientation` | The axis the Radio Button(s) should align with. Default: `"vertical"` |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", RadioGroupRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `StyleOrFunction<RadioGroupRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `validate` | `(value: string) => true \| ValidationError \| null \| undefined` | A function that returns an error message if a given value is invalid. Validation errors are displayed to the user when the form is submitted if `validationBehavior="native"`. For realtime validation, use the `isInvalid` prop instead. |
| `validationBehavior` | `"aria" \| "native"` | Whether to use native HTML form validation to prevent form submission when the value is missing or invalid, or mark the field as required or invalid via ARIA. Default: `"native"` |
| `value` | `string \| null` | The current value (controlled). |

### RadioField

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `value` (required) | `string` | The value of the radio button, used when submitting an HTML form. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/radio#Value). |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `autoFocus` | `boolean` | Whether the element should receive focus on render. |
| `children` | `ChildrenOrFunction<RadioFieldRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<RadioFieldRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `inputRef` | `React.Ref<HTMLInputElement \| null>` | A ref for the HTML input element. |
| `isDisabled` | `boolean` | Whether the radio button is disabled or not. Shows that a selection exists, but is not available in that circumstance. |
| `onBlur` | `(e: React.FocusEvent<Element, Element>) => void` | Handler that is called when the element loses focus. |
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
| `render` | `DOMRenderFunction<"div", RadioFieldRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `StyleOrFunction<RadioFieldRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |

### RadioButton

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `children` | `ChildrenOrFunction<RadioButtonRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<RadioButtonRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `onHoverChange` | `(isHovering: boolean) => void` | Handler that is called when the hover state changes. |
| `onHoverEnd` | `(e: HoverEvent) => void` | Handler that is called when a hover interaction ends. |
| `onHoverStart` | `(e: HoverEvent) => void` | Handler that is called when a hover interaction starts. |
| `ref` | `React.ForwardedRef<HTMLLabelElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"label", RadioButtonRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `StyleOrFunction<RadioButtonRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
