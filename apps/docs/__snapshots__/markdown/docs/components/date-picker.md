# DatePicker

`DatePicker` lets a user type a date one part at a time, or open a [`Calendar`](https://ui-kit.ai/docs/components/calendar) and pick it there.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/date-picker)
-   [React Aria](https://react-aria.adobe.com/DatePicker)

```tsx
import { parseDate } from "@internationalized/date";
import { Calendar, DateInput, DatePicker, DatePickerButton, Description, FieldGroup, Label, Popover, PopoverDialog } from "@ui-kit.ai/components";

<DatePicker defaultValue={parseDate("2026-06-18")}>
  <Label>Release date</Label>
  <FieldGroup>
    <DateInput />
    <DatePickerButton />
  </FieldGroup>
  <Description>When the package is published to npm.</Description>
  <Popover>
    <PopoverDialog className="p-2">
      <Calendar />
    </PopoverDialog>
  </Popover>
</DatePicker>
```

## Usage guidelines

Use it when the weekday matters. For a date people know, such as a birthday, use [DateField](https://ui-kit.ai/docs/components/date-field).

To set a date, create it with [`@internationalized/date`](https://react-aria.adobe.com/internationalized/date/) in a Client Component. Its dates are class instances, which React can't pass to a Client Component from a Server Component.

## Examples

### Date and time

```tsx
import { parseDateTime } from "@internationalized/date";
import { Calendar, DateInput, DatePicker, DatePickerButton, FieldGroup, Label, Popover, PopoverDialog } from "@ui-kit.ai/components";

<DatePicker defaultValue={parseDateTime("2026-06-18T14:30")}>
  <Label>Release date</Label>
  <FieldGroup>
    <DateInput />
    <DatePickerButton />
  </FieldGroup>
  <Popover>
    <PopoverDialog className="p-2">
      <Calendar />
    </PopoverDialog>
  </Popover>
</DatePicker>
```

### Disabled

```tsx
import { parseDate } from "@internationalized/date";
import { Calendar, DateInput, DatePicker, DatePickerButton, FieldGroup, Label, Popover, PopoverDialog } from "@ui-kit.ai/components";

<DatePicker defaultValue={parseDate("2026-06-18")} isDisabled>
  <Label>Release date</Label>
  <FieldGroup>
    <DateInput />
    <DatePickerButton />
  </FieldGroup>
  <Popover>
    <PopoverDialog className="p-2">
      <Calendar />
    </PopoverDialog>
  </Popover>
</DatePicker>
```

### Earliest and latest dates

The calendar disables days outside `minValue` and `maxValue`, and typing one shows an error.

```tsx
import { parseDate } from "@internationalized/date";
import { Calendar, DateInput, DatePicker, DatePickerButton, Description, FieldError, FieldGroup, Label, Popover, PopoverDialog } from "@ui-kit.ai/components";

<DatePicker
  defaultValue={parseDate("2026-06-18")}
  maxValue={parseDate("2026-06-26")}
  minValue={parseDate("2026-06-08")}
>
  <Label>Release date</Label>
  <FieldGroup>
    <DateInput />
    <DatePickerButton />
  </FieldGroup>
  <Description>Between June 8 and June 26, 2026.</Description>
  <FieldError />
  <Popover>
    <PopoverDialog className="p-2">
      <Calendar />
    </PopoverDialog>
  </Popover>
</DatePicker>
```

### Inline calendar

Leave out the `Popover` where there's room for the calendar, such as in a `Dialog`. The calendar takes the focus as soon as it appears, unless you set the calendar's `autoFocus` to `false`.

```tsx
import { parseDate } from "@internationalized/date";
import { Calendar, DateInput, DatePicker, FieldGroup, Label } from "@ui-kit.ai/components";

<DatePicker className="w-fit" defaultValue={parseDate("2026-06-18")}>
  <Label>Release date</Label>
  <FieldGroup className="mb-4">
    <DateInput />
  </FieldGroup>
  <Calendar autoFocus={false} />
</DatePicker>
```

### Invalid

```tsx
import { parseDate } from "@internationalized/date";
import { Calendar, DateInput, DatePicker, DatePickerButton, FieldError, FieldGroup, Label, Popover, PopoverDialog } from "@ui-kit.ai/components";

<DatePicker
  defaultValue={parseDate("2026-06-09")}
  isInvalid
  minValue={parseDate("2026-06-15")}
>
  <Label>Release date</Label>
  <FieldGroup>
    <DateInput />
    <DatePickerButton />
  </FieldGroup>
  <FieldError>Choose a date from June 15, 2026.</FieldError>
  <Popover>
    <PopoverDialog className="p-2">
      <Calendar />
    </PopoverDialog>
  </Popover>
</DatePicker>
```

### Presets

Work out the date of each preset as the popover opens, so that none of them is out of date.

```tsx
import { type CalendarDateTime, getLocalTimeZone, isSameDay, parseDateTime, Time, toCalendarDateTime, today } from "@internationalized/date";
import { Calendar, DateInput, DatePicker, DatePickerButton, FieldGroup, Label, Popover, PopoverDialog, ToggleButton, ToggleButtonGroup } from "@ui-kit.ai/components";
import { useState } from "react";

export default function DatePickerPresets() {
  const [date, setDate] = useState<CalendarDateTime | null>(
    parseDateTime("2026-06-18T17:00"),
  );

  return (
    <DatePicker granularity="minute" onChange={setDate} value={date}>
      <Label>Due date</Label>
      <FieldGroup>
        <DateInput />
        <DatePickerButton />
      </FieldGroup>
      <Popover>
        <PopoverDialog className="p-2">
          <Calendar />
          <Presets onChange={setDate} value={date} />
        </PopoverDialog>
      </Popover>
    </DatePicker>
  );
}

function Presets({
  onChange,
  value,
}: {
  onChange: (date: CalendarDateTime) => void;
  value: CalendarDateTime | null;
}) {
  const start = today(getLocalTimeZone());
  const presets = [
    { date: start, id: "today", label: "Today" },
    { date: start.add({ days: 1 }), id: "1-day", label: "+1 day" },
    { date: start.add({ days: 7 }), id: "7-days", label: "+7 days" },
  ];

  return (
    <ToggleButtonGroup
      aria-label="Quick picks"
      className="mt-2 w-full"
      disallowEmptySelection
      onSelectionChange={(keys) => {
        const preset = presets.find(({ id }) => keys.has(id));
        if (preset != null) {
          // Keeps the time a user has set.
          onChange(toCalendarDateTime(preset.date, value ?? new Time(17)));
        }
      }}
      selectedKeys={presets
        .filter(({ date }) => value != null && isSameDay(value, date))
        .map(({ id }) => id)}
    >
      {presets.map(({ id, label }) => (
        <ToggleButton className="flex-auto px-2" id={id} key={id}>
          {label}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  );
}
```

### Read only

```tsx
import { parseDate } from "@internationalized/date";
import { Calendar, DateInput, DatePicker, DatePickerButton, FieldGroup, Label, Popover, PopoverDialog } from "@ui-kit.ai/components";

<DatePicker defaultValue={parseDate("2026-06-18")} isReadOnly>
  <Label>Release date</Label>
  <FieldGroup>
    <DateInput />
    <DatePickerButton />
  </FieldGroup>
  <Popover>
    <PopoverDialog className="p-2">
      <Calendar />
    </PopoverDialog>
  </Popover>
</DatePicker>
```

### With React Hook Form

Wrap each field in `Controller` to get its value and error. See [React Hook Form's docs](https://react-hook-form.com/get-started#IntegratingwithUIlibraries) for more.

```tsx
import type { CalendarDate } from "@internationalized/date";

import { Button, Calendar, DateInput, DatePicker, DatePickerButton, FieldError, FieldGroup, Form, Label, Popover, PopoverDialog } from "@ui-kit.ai/components";
import { Controller, useForm } from "react-hook-form";

export default function DatePickerWithReactHookForm({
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
          <DatePicker
            isInvalid={fieldState.invalid}
            isRequired
            name={name}
            onBlur={onBlur}
            onChange={onChange}
            value={value}
          >
            <Label>Release date</Label>
            <FieldGroup>
              {/* React Hook Form focuses the element in its ref, so give it the control, not the field. */}
              <DateInput ref={ref} />
              <DatePickerButton />
            </FieldGroup>
            <FieldError>{fieldState.error?.message}</FieldError>
            <Popover>
              <PopoverDialog className="p-2">
                <Calendar />
              </PopoverDialog>
            </Popover>
          </DatePicker>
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
import { Button, Calendar, DateInput, DatePicker, DatePickerButton, FieldError, FieldGroup, Form, Label, Popover, PopoverDialog } from "@ui-kit.ai/components";
import { useRef } from "react";

export default function DatePickerWithTanStackForm({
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
          <DatePicker
            isInvalid={!field.state.meta.isValid}
            isRequired
            name={field.name}
            onBlur={field.handleBlur}
            onChange={field.handleChange}
            value={field.state.value}
          >
            <Label>Release date</Label>
            <FieldGroup>
              <DateInput ref={control} />
              <DatePickerButton />
            </FieldGroup>
            <FieldError>{field.state.meta.errors[0]}</FieldError>
            <Popover>
              <PopoverDialog className="p-2">
                <Calendar />
              </PopoverDialog>
            </Popover>
          </DatePicker>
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
import { Button, Calendar, DateInput, DatePicker, DatePickerButton, FieldError, FieldGroup, Form, Label, Popover, PopoverDialog } from "@ui-kit.ai/components";
import { useRef } from "react";
import * as v from "valibot";

const schema = coerceFormValue(
  v.object({
    date: v.pipe(v.string("Enter a release date"), v.transform(parseDate)),
  }),
);

export default function DatePickerWithConform({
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
      <DatePicker
        isInvalid={!fields.date.valid}
        isRequired
        onBlur={blur}
        onChange={(date) => change(date?.toString() ?? null)}
        value={value === undefined || value === "" ? null : parseDate(value)}
      >
        <Label>Release date</Label>
        <FieldGroup>
          <DateInput ref={control} />
          <DatePickerButton />
        </FieldGroup>
        <FieldError>{fields.date.errors}</FieldError>
        <Popover>
          <PopoverDialog className="p-2">
            <Calendar />
          </PopoverDialog>
        </Popover>
      </DatePicker>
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
import { Button, Calendar, DateInput, DatePicker, DatePickerButton, FieldError, FieldGroup, Form, Label, Popover, PopoverDialog } from "@ui-kit.ai/components";
import * as v from "valibot";

const schema = v.object({
  date: v.instance(CalendarDate, "Enter a release date"),
});

export default function DatePickerWithFormisch({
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
          <DatePicker
            isInvalid={field.errors !== null}
            isRequired
            name={field.props.name}
            onBlur={field.props.onBlur}
            onChange={(date) => field.onChange(date ?? undefined)}
            onFocus={field.props.onFocus}
            value={field.input ?? null}
          >
            <Label>Release date</Label>
            <FieldGroup>
              {/* Formisch focuses the element in its ref, so give it the control, not the field. */}
              {/* Its type expects a form control, but Formisch only focuses it, so `DateInput` works. */}
              <DateInput ref={field.props.ref as Ref<HTMLDivElement>} />
              <DatePickerButton />
            </FieldGroup>
            <FieldError>{field.errors?.[0]}</FieldError>
            <Popover>
              <PopoverDialog className="p-2">
                <Calendar />
              </PopoverDialog>
            </Popover>
          </DatePicker>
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

import { Button, Calendar, DateInput, DatePicker, DatePickerButton, FieldError, FieldGroup, Form, Label, Popover, PopoverDialog } from "@ui-kit.ai/components";
import { useFormik } from "formik";
import { useRef } from "react";

export default function DatePickerWithFormik({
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
      <DatePicker
        isInvalid={touched && error !== undefined}
        isRequired
        name="date"
        onChange={(value) => formik.setFieldValue("date", value)}
        value={formik.values.date}
      >
        <Label>Release date</Label>
        <FieldGroup>
          <DateInput ref={control} />
          <DatePickerButton />
        </FieldGroup>
        <FieldError>{error}</FieldError>
        <Popover>
          <PopoverDialog className="p-2">
            <Calendar />
          </PopoverDialog>
        </Popover>
      </DatePicker>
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

### DatePicker

| Prop | Type | Description |
| --- | --- | --- |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `autoComplete` | `string` | Describes the type of autocomplete functionality the input should provide if any. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#htmlattrdefautocomplete). |
| `autoFocus` | `boolean` | Whether the element should receive focus on render. |
| `children` | `ChildrenOrFunction<DatePickerRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<DatePickerRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `defaultOpen` | `boolean` | Whether the overlay is open by default (uncontrolled). |
| `defaultValue` | `T \| null` | The default value (uncontrolled). |
| `firstDayOfWeek` | `"fri" \| "mon" \| "sat" \| "sun" \| "thu" \| "tue" \| "wed"` | The day that starts the week. |
| `form` | `string` | The `<form>` element to associate the input with. The value of this attribute must be the id of a `<form>` in the same document. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#form). |
| `granularity` | `Granularity` | Determines the smallest unit that is displayed in the date picker. By default, this is `"day"` for dates, and `"minute"` for times. |
| `hideTimeZone` | `boolean` | Whether to hide the time zone abbreviation. Default: `false` |
| `hourCycle` | `12 \| 24` | Whether to display the time in 12 or 24 hour format. By default, this is determined by the user's locale. |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `isDateUnavailable` | `(date: DateValue) => boolean` | Callback that is called for each date of the calendar. If it returns true, then the date is unavailable. |
| `isDisabled` | `boolean` | Whether the input is disabled. |
| `isInvalid` | `boolean` | Whether the input value is invalid. |
| `isOpen` | `boolean` | Whether the overlay is open by default (controlled). |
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
| `onOpenChange` | `(isOpen: boolean) => void` | Handler that is called when the overlay's open state changes. |
| `pageBehavior` | `PageBehavior` | Controls the behavior of paging. Pagination either works by advancing the visible page by visibleDuration (default) or one unit of visibleDuration. Default: `visible` |
| `placeholderValue` | `T \| null` | A placeholder date that influences the format of the placeholder shown when no value is selected. Defaults to today's date at midnight. |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", DatePickerRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `shouldCloseOnSelect` | `boolean \| (() => boolean)` | Determines whether the date picker popover should close automatically when a date is selected. Default: `true` |
| `shouldForceLeadingZeros` | `boolean` | Whether to always show leading zeros in the month, day, and hour fields. By default, this is determined by the user's locale. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `StyleOrFunction<DatePickerRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `validate` | `(value: MappedDateValue<T>) => true \| ValidationError \| null \| undefined` | A function that returns an error message if a given value is invalid. Validation errors are displayed to the user when the form is submitted if `validationBehavior="native"`. For realtime validation, use the `isInvalid` prop instead. |
| `validationBehavior` | `"aria" \| "native"` | Whether to use native HTML form validation to prevent form submission when the value is missing or invalid, or mark the field as required or invalid via ARIA. Default: `"native"` |
| `value` | `T \| null` | The current value (controlled). |

### DatePickerButton

| Prop | Type | Description |
| --- | --- | --- |
| `aria-controls` | `string` | Identifies the element (or elements) whose contents or presence are controlled by the current element. |
| `aria-current` | `"date" \| "false" \| "location" \| "page" \| "step" \| "time" \| "true" \| boolean` | Indicates whether this element represents the current item within a container or set of related elements. |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-disabled` | `"false" \| "true" \| boolean` | Indicates whether the element is disabled to users of assistive technology. |
| `aria-expanded` | `"false" \| "true" \| boolean` | Indicates whether the element, or another grouping element it controls, is currently expanded or collapsed. |
| `aria-haspopup` | `"dialog" \| "false" \| "grid" \| "listbox" \| "menu" \| "tree" \| "true" \| boolean` | Indicates the availability and type of interactive popup element, such as menu or dialog, that can be triggered by an element. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `aria-pressed` | `"false" \| "mixed" \| "true" \| boolean` | Indicates the current "pressed" state of toggle buttons. |
| `autoFocus` | `boolean` | Whether the element should receive focus on render. |
| `children` | `ChildrenOrFunction<ButtonRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. Default: `<IconCalendar aria-hidden />` |
| `className` | `ClassNameOrFunction<ButtonRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `form` | `string` | The `<form>` element to associate the button with. The value of this attribute must be the id of a `<form>` in the same document. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button#form). |
| `formAction` | `string \| ((formData: FormData) => void \| Promise<void>)` | The URL that processes the information submitted by the button. Overrides the action attribute of the button's form owner. |
| `formEncType` | `string` | Indicates how to encode the form data that is submitted. |
| `formMethod` | `string` | Indicates the HTTP method used to submit the form. |
| `formNoValidate` | `boolean` | Indicates that the form is not to be validated when it is submitted. |
| `formTarget` | `string` | Overrides the target attribute of the button's form owner. |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `intent` | `Intent` | The [intent](https://ui-kit.ai/docs/getting-started/theme#intent-api) to express, which restyles the element in its semantic color. |
| `isDisabled` | `boolean` | Whether the button is disabled. |
| `isPending` | `boolean` | Whether the button is in a pending state. This disables press and hover events while retaining focusability, and announces the pending state to screen readers. |
| `name` | `string` | Submitted as a pair with the button's value as part of the form data. |
| `onBlur` | `(e: React.FocusEvent<Element, Element>) => void` | Handler that is called when the element loses focus. |
| `onClick` | `(e: React.MouseEvent<FocusableElement, MouseEvent>) => void` | **Not recommended – use `onPress` instead.** `onClick` is an alias for `onPress` provided for compatibility with other libraries. `onPress` provides additional event details for non-mouse interactions. |
| `onFocus` | `(e: React.FocusEvent<Element, Element>) => void` | Handler that is called when the element receives focus. |
| `onFocusChange` | `(isFocused: boolean) => void` | Handler that is called when the element's focus status changes. |
| `onHoverChange` | `(isHovering: boolean) => void` | Handler that is called when the hover state changes. |
| `onHoverEnd` | `(e: HoverEvent) => void` | Handler that is called when a hover interaction ends. |
| `onHoverStart` | `(e: HoverEvent) => void` | Handler that is called when a hover interaction starts. |
| `onKeyDown` | `(e: KeyboardEvent) => void` | Handler that is called when a key is pressed. |
| `onKeyUp` | `(e: KeyboardEvent) => void` | Handler that is called when a key is released. |
| `onPress` | `(e: PressEvent) => void` | Handler that is called when the press is released over the target. |
| `onPressChange` | `(isPressed: boolean) => void` | Handler that is called when the press state changes. |
| `onPressEnd` | `(e: PressEvent) => void` | Handler that is called when a press interaction ends, either over the target or when the pointer leaves the target. |
| `onPressStart` | `(e: PressEvent) => void` | Handler that is called when a press interaction starts. |
| `onPressUp` | `(e: PressEvent) => void` | Handler that is called when a press is released over the target, regardless of whether it started on the target or not. |
| `preventFocusOnPress` | `boolean` | Whether to prevent focus from moving to the button when pressing it. Caution, this can make the button inaccessible and should only be used when alternative keyboard interaction is provided, such as ComboBox's MenuTrigger or a NumberField's increment/decrement control. |
| `ref` | `React.ForwardedRef<HTMLButtonElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"button", ButtonRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `slotLeft` | `React.JSX.Element` | A decorative element, such as an icon, before the content, with less padding on that side. |
| `slotRight` | `React.JSX.Element` | A decorative element, such as an icon, after the content, with less padding on that side. |
| `style` | `StyleOrFunction<ButtonRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `type` | `"button" \| "reset" \| "submit"` | The behavior of the button when used in an HTML form. Default: `"button"` |
| `value` | `string` | The value associated with the button's name when it's submitted with the form data. |
