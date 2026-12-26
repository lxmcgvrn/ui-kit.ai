# DateField

`DateField` lets a user type a date, or a date and time, one part at a time, with a label and help.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/date-field)
-   [React Aria](https://react-aria.adobe.com/DateField)

```tsx
import { parseDate } from "@internationalized/date";
import { DateField, DateInput, Description, Label } from "@ui-kit.ai/components";

<DateField defaultValue={parseDate("2026-06-09")}>
  <Label>Release date</Label>
  <DateInput />
  <Description>When the package is published to npm.</Description>
</DateField>
```

## Usage guidelines

Use it for a date people know, such as a birthday. To show them a calendar too, use [DatePicker](https://ui-kit.ai/docs/components/date-picker).

To set a date, create it with [`@internationalized/date`](https://react-aria.adobe.com/internationalized/date/) in a Client Component. Its dates are class instances, which React can't pass to a Client Component from a Server Component.

## Examples

### Date and time

```tsx
import { parseDateTime } from "@internationalized/date";
import { DateField, DateInput, Description, Label } from "@ui-kit.ai/components";

<DateField defaultValue={parseDateTime("2026-06-09T14:30")}>
  <Label>Release date</Label>
  <DateInput />
  <Description>When the package is published to npm.</Description>
</DateField>
```

### Disabled

```tsx
import { parseDate } from "@internationalized/date";
import { DateField, DateInput, Description, Label } from "@ui-kit.ai/components";

<DateField defaultValue={parseDate("2026-06-09")} isDisabled>
  <Label>Release date</Label>
  <DateInput />
  <Description>When the package is published to npm.</Description>
</DateField>
```

### Invalid

```tsx
import { parseDate } from "@internationalized/date";
import { DateField, DateInput, FieldError, Label } from "@ui-kit.ai/components";

<DateField
  defaultValue={parseDate("2026-06-09")}
  isInvalid
  minValue={parseDate("2026-06-15")}
>
  <Label>Release date</Label>
  <DateInput />
  <FieldError>Choose a date from June 15, 2026.</FieldError>
</DateField>
```

### Read only

```tsx
import { parseDate } from "@internationalized/date";
import { DateField, DateInput, Description, Label } from "@ui-kit.ai/components";

<DateField defaultValue={parseDate("2026-06-09")} isReadOnly>
  <Label>Release date</Label>
  <DateInput />
  <Description>When the package is published to npm.</Description>
</DateField>
```

### With React Hook Form

Wrap each field in `Controller` to get its value and error. See [React Hook Form's docs](https://react-hook-form.com/get-started#IntegratingwithUIlibraries) for more.

```tsx
import type { CalendarDate } from "@internationalized/date";

import { Button, DateField, DateInput, FieldError, Form, Label } from "@ui-kit.ai/components";
import { Controller, useForm } from "react-hook-form";

export default function DateFieldWithReactHookForm({
  onSubmit,
}: {
  onSubmit?: (values: { date: CalendarDate | null }) => void;
}) {
  const { control, handleSubmit } = useForm({
    defaultValues: { date: null as CalendarDate | null },
  });

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={handleSubmit((values) => onSubmit?.(values))}
      validationBehavior="aria"
    >
      <Controller
        control={control}
        name="date"
        render={({
          field: { name, onBlur, onChange, ref, value },
          fieldState,
        }) => (
          <DateField
            isInvalid={fieldState.invalid}
            isRequired
            name={name}
            onBlur={onBlur}
            onChange={onChange}
            value={value}
          >
            <Label>Release date</Label>
            {/* React Hook Form focuses the element in its ref, so give it the control, not the field. */}
            <DateInput ref={ref} />
            <FieldError>{fieldState.error?.message}</FieldError>
          </DateField>
        )}
        rules={{ required: "Enter a release date" }}
      />
      <Button type="submit" variant="primary">
        Publish
      </Button>
    </Form>
  );
}
```

### With TanStack Form

Wrap each field in `form.Field` to get its value and errors. See [TanStack Form's docs](https://tanstack.com/form/latest/docs/framework/react/guides/ui-libraries) for more.

```tsx
import type { CalendarDate } from "@internationalized/date";

import { revalidateLogic, useForm } from "@tanstack/react-form";
import { Button, DateField, DateInput, FieldError, Form, Label } from "@ui-kit.ai/components";
import { useRef } from "react";

export default function DateFieldWithTanStackForm({
  onSubmit,
}: {
  onSubmit?: (values: { date: CalendarDate | null }) => void;
}) {
  const control = useRef<HTMLDivElement>(null);
  const form = useForm({
    defaultValues: { date: null as CalendarDate | null },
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
        name="date"
        validators={{
          onDynamic: ({ value }) =>
            value !== null ? undefined : "Enter a release date",
        }}
      >
        {(field) => (
          <DateField
            isInvalid={!field.state.meta.isValid}
            isRequired
            name={field.name}
            onBlur={field.handleBlur}
            onChange={field.handleChange}
            value={field.state.value}
          >
            <Label>Release date</Label>
            <DateInput ref={control} />
            <FieldError>{field.state.meta.errors[0]}</FieldError>
          </DateField>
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

Call the `useForm` hook to get the name and errors of each field. See [Conform's docs](https://conform.guide/integration/ui-libraries) for more.

```tsx
import { BaseControl, useControl, useForm } from "@conform-to/react/future";
import { coerceFormValue } from "@conform-to/valibot/future";
import { type CalendarDate, parseDate } from "@internationalized/date";
import { Button, DateField, DateInput, FieldError, Form, Label } from "@ui-kit.ai/components";
import { useRef } from "react";
import * as v from "valibot";

const schema = coerceFormValue(
  v.object({
    date: v.pipe(v.string("Enter a release date"), v.transform(parseDate)),
  }),
);

export default function DateFieldWithConform({
  onSubmit,
}: {
  onSubmit?: (values: { date: CalendarDate }) => void;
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
      <BaseControl defaultValue="" name={fields.date.name} ref={register} />
      <DateField
        isInvalid={!fields.date.valid}
        isRequired
        onBlur={blur}
        onChange={(date) => change(date?.toString() ?? null)}
        value={value === undefined || value === "" ? null : parseDate(value)}
      >
        <Label>Release date</Label>
        <DateInput ref={control} />
        <FieldError>{fields.date.errors}</FieldError>
      </DateField>
      <Button type="submit" variant="primary">
        Publish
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
import { CalendarDate } from "@internationalized/date";
import { Button, DateField, DateInput, FieldError, Form, Label } from "@ui-kit.ai/components";
import * as v from "valibot";

const schema = v.object({
  date: v.instance(CalendarDate, "Enter a release date"),
});

export default function DateFieldWithFormisch({
  onSubmit,
}: {
  onSubmit?: (values: { date: CalendarDate }) => void;
}) {
  const form = useForm({ schema });

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={handleSubmit(form, (output) => onSubmit?.(output))}
      validationBehavior="aria"
    >
      <Field of={form} path={["date"]}>
        {(field) => (
          <DateField
            isInvalid={field.errors !== null}
            isRequired
            name={field.props.name}
            onBlur={field.props.onBlur}
            onChange={(date) => field.onChange(date ?? undefined)}
            onFocus={field.props.onFocus}
            value={field.input ?? null}
          >
            <Label>Release date</Label>
            {/* Formisch focuses the element in its ref, so give it the control, not the field. */}
            {/* Its type expects a form control, but Formisch only focuses it, so `DateInput` works. */}
            <DateInput ref={field.props.ref as Ref<HTMLDivElement>} />
            <FieldError>{field.errors?.[0]}</FieldError>
          </DateField>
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

Call the `useFormik` hook to get the value and error of each field. See [Formik's docs](https://formik.org/docs/api/useFormik) for more.

```tsx
import type { CalendarDate } from "@internationalized/date";

import { Button, DateField, DateInput, FieldError, Form, Label } from "@ui-kit.ai/components";
import { useFormik } from "formik";
import { useRef } from "react";

export default function DateFieldWithFormik({
  onSubmit,
}: {
  onSubmit?: (values: { date: CalendarDate | null }) => void;
}) {
  const control = useRef<HTMLDivElement>(null);
  const formik = useFormik({
    initialValues: { date: null as CalendarDate | null },
    onSubmit: (values) => onSubmit?.(values),
    validate,
  });
  const { error, touched } = formik.getFieldMeta("date");

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={(event) => {
        formik.handleSubmit(event);
        // Formik doesn't move focus, and sets its errors after this handler, so validate again.
        if (validate(formik.values).date !== undefined) {
          control.current?.focus();
        }
      }}
      validationBehavior="aria"
    >
      <DateField
        isInvalid={touched && error !== undefined}
        isRequired
        name="date"
        onChange={(value) => formik.setFieldValue("date", value)}
        value={formik.values.date}
      >
        <Label>Release date</Label>
        <DateInput ref={control} />
        <FieldError>{error}</FieldError>
      </DateField>
      <Button type="submit" variant="primary">
        Publish
      </Button>
    </Form>
  );
}

function validate(values: { date: CalendarDate | null }) {
  return values.date !== null ? {} : { date: "Enter a release date" };
}
```

## Props

### DateField

| Prop | Type | Description |
| --- | --- | --- |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `autoComplete` | `string` | Describes the type of autocomplete functionality the input should provide if any. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#htmlattrdefautocomplete). |
| `autoFocus` | `boolean` | Whether the element should receive focus on render. |
| `children` | `ChildrenOrFunction<DateFieldRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. Default: `<DateInput />` |
| `className` | `ClassNameOrFunction<DateFieldRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `defaultValue` | `T \| null` | The default value (uncontrolled). |
| `form` | `string` | The `<form>` element to associate the input with. The value of this attribute must be the id of a `<form>` in the same document. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#form). |
| `granularity` | `Granularity` | Determines the smallest unit that is displayed in the date picker. By default, this is `"day"` for dates, and `"minute"` for times. |
| `hideTimeZone` | `boolean` | Whether to hide the time zone abbreviation. Default: `false` |
| `hourCycle` | `12 \| 24` | Whether to display the time in 12 or 24 hour format. By default, this is determined by the user's locale. |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `isDateUnavailable` | `(date: DateValue) => boolean` | Callback that is called for each date of the calendar. If it returns true, then the date is unavailable. |
| `isDisabled` | `boolean` | Whether the input is disabled. |
| `isInvalid` | `boolean` | Whether the input value is invalid. |
| `isReadOnly` | `boolean` | Whether the input can be selected but not changed by the user. |
| `isRequired` | `boolean` | Whether user input is required on the input before form submission. |
| `maxValue` | `DateValue \| null` | The maximum allowed date that a user may select. |
| `minValue` | `DateValue \| null` | The minimum allowed date that a user may select. |
| `name` | `string` | The name of the input element, used when submitting an HTML form. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#htmlattrdefname). |
| `onBlur` | `(e: React.FocusEvent<Element, Element>) => void` | Handler that is called when the element loses focus. |
| `onChange` | `(value: MappedDateValue<T> \| null) => void` | Handler that is called when the value changes. |
| `onFocus` | `(e: React.FocusEvent<Element, Element>) => void` | Handler that is called when the element receives focus. |
| `onFocusChange` | `(isFocused: boolean) => void` | Handler that is called when the element's focus status changes. |
| `onKeyDown` | `(e: KeyboardEvent) => void` | Handler that is called when a key is pressed. |
| `onKeyUp` | `(e: KeyboardEvent) => void` | Handler that is called when a key is released. |
| `placeholderValue` | `T \| null` | A placeholder date that influences the format of the placeholder shown when no value is selected. Defaults to today's date at midnight. |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", DateFieldRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `shouldForceLeadingZeros` | `boolean` | Whether to always show leading zeros in the month, day, and hour fields. By default, this is determined by the user's locale. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `StyleOrFunction<DateFieldRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `validate` | `(value: MappedDateValue<T>) => true \| ValidationError \| null \| undefined` | A function that returns an error message if a given value is invalid. Validation errors are displayed to the user when the form is submitted if `validationBehavior="native"`. For realtime validation, use the `isInvalid` prop instead. |
| `validationBehavior` | `"aria" \| "native"` | Whether to use native HTML form validation to prevent form submission when the value is missing or invalid, or mark the field as required or invalid via ARIA. Default: `"native"` |
| `value` | `T \| null` | The current value (controlled). |
