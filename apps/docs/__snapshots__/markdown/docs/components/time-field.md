# TimeField

`TimeField` lets a user type a time one part at a time, or change each part with the arrow keys.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/time-field)
-   [React Aria](https://react-aria.adobe.com/TimeField)

```tsx
import { parseTime } from "@internationalized/date";
import { DateInput, Description, Label, TimeField } from "@ui-kit.ai/components";

<TimeField defaultValue={parseTime("14:30")}>
  <Label>Daily reminder</Label>
  <DateInput />
  <Description>In the time zone of your computer.</Description>
</TimeField>
```

## Usage guidelines

Use it for a time on its own, such as a daily reminder. For a date with a time, use [DateField](https://ui-kit.ai/docs/components/date-field).

To set a time, create it with [`@internationalized/date`](https://react-aria.adobe.com/internationalized/date/) in a Client Component. Its times are class instances, which React can't pass as props to a Client Component from a Server Component.

## Examples

### 24 hours

```tsx
import { parseTime } from "@internationalized/date";
import { DateInput, Label, TimeField } from "@ui-kit.ai/components";

<TimeField defaultValue={parseTime("14:30")} hourCycle={24}>
  <Label>Daily reminder</Label>
  <DateInput />
</TimeField>
```

### Disabled

```tsx
import { parseTime } from "@internationalized/date";
import { DateInput, Label, TimeField } from "@ui-kit.ai/components";

<TimeField defaultValue={parseTime("14:30")} isDisabled>
  <Label>Daily reminder</Label>
  <DateInput />
</TimeField>
```

### Invalid

```tsx
import { parseTime } from "@internationalized/date";
import { DateInput, FieldError, Label, TimeField } from "@ui-kit.ai/components";

<TimeField
  defaultValue={parseTime("14:30")}
  isInvalid
  maxValue={parseTime("09:00")}
>
  <Label>Daily reminder</Label>
  <DateInput />
  <FieldError>Choose a time up to 9:00 AM.</FieldError>
</TimeField>
```

### Read only

```tsx
import { parseTime } from "@internationalized/date";
import { DateInput, Label, TimeField } from "@ui-kit.ai/components";

<TimeField defaultValue={parseTime("14:30")} isReadOnly>
  <Label>Daily reminder</Label>
  <DateInput />
</TimeField>
```

### Seconds

```tsx
import { parseTime } from "@internationalized/date";
import { DateInput, Label, TimeField } from "@ui-kit.ai/components";

<TimeField defaultValue={parseTime("14:30:15")} granularity="second">
  <Label>Daily reminder</Label>
  <DateInput />
</TimeField>
```

### With React Hook Form

Wrap each field in `Controller` to get its value and error. See [React Hook Form's docs](https://react-hook-form.com/get-started#IntegratingwithUIlibraries) for more.

```tsx
import type { Time } from "@internationalized/date";

import { Button, DateInput, FieldError, Form, Label, TimeField } from "@ui-kit.ai/components";
import { Controller, useForm } from "react-hook-form";

export default function TimeFieldWithReactHookForm({
  onSubmit,
}: {
  onSubmit?: (values: { time: null | Time }) => void;
}) {
  const { control, handleSubmit } = useForm({
    defaultValues: { time: null as null | Time },
  });

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={handleSubmit((values) => onSubmit?.(values))}
      validationBehavior="aria"
    >
      <Controller
        control={control}
        name="time"
        render={({
          field: { name, onBlur, onChange, ref, value },
          fieldState,
        }) => (
          <TimeField
            isInvalid={fieldState.invalid}
            isRequired
            name={name}
            onBlur={onBlur}
            onChange={onChange}
            value={value}
          >
            <Label>Daily reminder</Label>
            {/* React Hook Form focuses the element in its ref, so give it the control, not the field. */}
            <DateInput ref={ref} />
            <FieldError>{fieldState.error?.message}</FieldError>
          </TimeField>
        )}
        rules={{ required: "Enter a time" }}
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
import type { Time } from "@internationalized/date";

import { revalidateLogic, useForm } from "@tanstack/react-form";
import { Button, DateInput, FieldError, Form, Label, TimeField } from "@ui-kit.ai/components";
import { useRef } from "react";

export default function TimeFieldWithTanStackForm({
  onSubmit,
}: {
  onSubmit?: (values: { time: null | Time }) => void;
}) {
  const control = useRef<HTMLDivElement>(null);
  const form = useForm({
    defaultValues: { time: null as null | Time },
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
        name="time"
        validators={{
          onDynamic: ({ value }) =>
            value !== null ? undefined : "Enter a time",
        }}
      >
        {(field) => (
          <TimeField
            isInvalid={!field.state.meta.isValid}
            isRequired
            name={field.name}
            onBlur={field.handleBlur}
            onChange={field.handleChange}
            value={field.state.value}
          >
            <Label>Daily reminder</Label>
            <DateInput ref={control} />
            <FieldError>{field.state.meta.errors[0]}</FieldError>
          </TimeField>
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
import { parseTime, type Time } from "@internationalized/date";
import { Button, DateInput, FieldError, Form, Label, TimeField } from "@ui-kit.ai/components";
import { useRef } from "react";
import * as v from "valibot";

const schema = coerceFormValue(
  v.object({
    time: v.pipe(v.string("Enter a time"), v.transform(parseTime)),
  }),
);

export default function TimeFieldWithConform({
  onSubmit,
}: {
  onSubmit?: (values: { time: Time }) => void;
}) {
  const { fields, form } = useForm(schema, {
    onSubmit: (event, { value }) => {
      event.preventDefault();
      onSubmit?.(value);
    },
    shouldRevalidate: "onInput",
  });
  const control = useRef<HTMLDivElement>(null);
  const { blur, change, register, value } = useControl({
    onFocus: () => control.current?.focus(),
  });

  return (
    <Form {...form.props} className="w-full max-w-sm" validationBehavior="aria">
      {/* React Aria sets this value without an input event, so Conform reads a named base control in its place. */}
      <BaseControl defaultValue="" name={fields.time.name} ref={register} />
      <TimeField
        isInvalid={!fields.time.valid}
        isRequired
        onBlur={blur}
        onChange={(time) => change(time?.toString() ?? null)}
        value={value === undefined || value === "" ? null : parseTime(value)}
      >
        <Label>Daily reminder</Label>
        <DateInput ref={control} />
        <FieldError>{fields.time.errors}</FieldError>
      </TimeField>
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
import type { Ref } from "react";

import { Field, handleSubmit, useForm } from "@formisch/react";
import { Time } from "@internationalized/date";
import { Button, DateInput, FieldError, Form, Label, TimeField } from "@ui-kit.ai/components";
import * as v from "valibot";

const schema = v.object({
  time: v.instance(Time, "Enter a time"),
});

export default function TimeFieldWithFormisch({
  onSubmit,
}: {
  onSubmit?: (values: { time: Time }) => void;
}) {
  const form = useForm({ schema });

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={handleSubmit(form, (output) => onSubmit?.(output))}
      validationBehavior="aria"
    >
      <Field of={form} path={["time"]}>
        {(field) => (
          <TimeField
            isInvalid={field.errors !== null}
            isRequired
            name={field.props.name}
            onBlur={field.props.onBlur}
            onChange={(time) => field.onChange(time ?? undefined)}
            onFocus={field.props.onFocus}
            value={field.input ?? null}
          >
            <Label>Daily reminder</Label>
            {/* Formisch focuses the element in its ref, so give it the control, not the field. */}
            {/* Its type expects a form control, but Formisch only focuses it, so `DateInput` works. */}
            <DateInput ref={field.props.ref as Ref<HTMLDivElement>} />
            <FieldError>{field.errors?.[0]}</FieldError>
          </TimeField>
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
import type { Time } from "@internationalized/date";

import { Button, DateInput, FieldError, Form, Label, TimeField } from "@ui-kit.ai/components";
import { useFormik } from "formik";
import { useRef } from "react";

export default function TimeFieldWithFormik({
  onSubmit,
}: {
  onSubmit?: (values: { time: null | Time }) => void;
}) {
  const control = useRef<HTMLDivElement>(null);
  const formik = useFormik({
    initialValues: { time: null as null | Time },
    onSubmit: (values) => onSubmit?.(values),
    validate,
  });
  const { error, touched } = formik.getFieldMeta("time");

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={(event) => {
        formik.handleSubmit(event);
        // Formik doesn't move focus, and sets its errors after this handler, so validate again.
        if (validate(formik.values).time !== undefined) {
          control.current?.focus();
        }
      }}
      validationBehavior="aria"
    >
      <TimeField
        isInvalid={touched && error !== undefined}
        isRequired
        name="time"
        onChange={(value) => formik.setFieldValue("time", value)}
        value={formik.values.time}
      >
        <Label>Daily reminder</Label>
        <DateInput ref={control} />
        <FieldError>{error}</FieldError>
      </TimeField>
      <Button type="submit" variant="primary">
        Save
      </Button>
    </Form>
  );
}

function validate(values: { time: null | Time }) {
  return values.time !== null ? {} : { time: "Enter a time" };
}
```

## Props

### TimeField

| Prop | Type | Description |
| --- | --- | --- |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `autoFocus` | `boolean` | Whether the element should receive focus on render. |
| `children` | `ChildrenOrFunction<DateFieldRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. Default: `<DateInput />` |
| `className` | `ClassNameOrFunction<DateFieldRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `defaultValue` | `T \| null` | The default value (uncontrolled). |
| `form` | `string` | The `<form>` element to associate the input with. The value of this attribute must be the id of a `<form>` in the same document. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#form). |
| `granularity` | `"hour" \| "minute" \| "second"` | Determines the smallest unit that is displayed in the time picker. Default: `"minute"` |
| `hideTimeZone` | `boolean` | Whether to hide the time zone abbreviation. |
| `hourCycle` | `12 \| 24` | Whether to display the time in 12 or 24 hour format. By default, this is determined by the user's locale. |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `isDisabled` | `boolean` | Whether the input is disabled. |
| `isInvalid` | `boolean` | Whether the input value is invalid. |
| `isReadOnly` | `boolean` | Whether the input can be selected but not changed by the user. |
| `isRequired` | `boolean` | Whether user input is required on the input before form submission. |
| `maxValue` | `TimeValue \| null` | The maximum allowed time that a user may select. |
| `minValue` | `TimeValue \| null` | The minimum allowed time that a user may select. |
| `name` | `string` | The name of the input element, used when submitting an HTML form. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#htmlattrdefname). |
| `onBlur` | `(e: React.FocusEvent<Element, Element>) => void` | Handler that is called when the element loses focus. |
| `onChange` | `(value: MappedTimeValue<T> \| null) => void` | Handler that is called when the value changes. |
| `onFocus` | `(e: React.FocusEvent<Element, Element>) => void` | Handler that is called when the element receives focus. |
| `onFocusChange` | `(isFocused: boolean) => void` | Handler that is called when the element's focus status changes. |
| `onKeyDown` | `(e: KeyboardEvent) => void` | Handler that is called when a key is pressed. |
| `onKeyUp` | `(e: KeyboardEvent) => void` | Handler that is called when a key is released. |
| `placeholderValue` | `T` | A placeholder time that influences the format of the placeholder shown when no value is selected. Defaults to 12:00 AM or 00:00 depending on the hour cycle. |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", DateFieldRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `shouldForceLeadingZeros` | `boolean` | Whether to always show leading zeros in the hour field. By default, this is determined by the user's locale. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `StyleOrFunction<DateFieldRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `validate` | `(value: MappedTimeValue<T>) => true \| ValidationError \| null \| undefined` | A function that returns an error message if a given value is invalid. Validation errors are displayed to the user when the form is submitted if `validationBehavior="native"`. For realtime validation, use the `isInvalid` prop instead. |
| `validationBehavior` | `"aria" \| "native"` | Whether to use native HTML form validation to prevent form submission when the value is missing or invalid, or mark the field as required or invalid via ARIA. Default: `"native"` |
| `value` | `T \| null` | The current value (controlled). |
