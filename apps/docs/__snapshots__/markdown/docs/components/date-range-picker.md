# DateRangePicker

`DateRangePicker` lets a user type the start and end of a range, or pick it in a [`RangeCalendar`](https://ui-kit.ai/docs/components/range-calendar).

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/date-range-picker)
-   [React Aria](https://react-aria.adobe.com/DateRangePicker)

```tsx
import { parseDate } from "@internationalized/date";
import { DateInput, DatePickerButton, DateRangePicker, DateRangePickerSeparator, Description, FieldGroup, Label, Popover, PopoverDialog, RangeCalendar } from "@ui-kit.ai/components";

<DateRangePicker
  defaultValue={{
    end: parseDate("2026-06-18"),
    start: parseDate("2026-06-09"),
  }}
>
  <Label>Release dates</Label>
  <FieldGroup>
    <DateInput slot="start" />
    <DateRangePickerSeparator />
    <DateInput slot="end" />
    <DatePickerButton />
  </FieldGroup>
  <Description>Only show changes released between these dates.</Description>
  <Popover>
    <PopoverDialog className="p-2">
      <RangeCalendar />
    </PopoverDialog>
  </Popover>
</DateRangePicker>
```

## Usage guidelines

Use it for a start and an end, such as to filter a list by date. For a single date, use [DatePicker](https://ui-kit.ai/docs/components/date-picker).

To set a date, create it with [`@internationalized/date`](https://react-aria.adobe.com/internationalized/date/) in a Client Component. Its dates are class instances, which React can't pass to a Client Component from a Server Component.

## Examples

### Disabled

```tsx
import { parseDate } from "@internationalized/date";
import { DateInput, DatePickerButton, DateRangePicker, DateRangePickerSeparator, Description, FieldGroup, Label, Popover, PopoverDialog, RangeCalendar } from "@ui-kit.ai/components";

<DateRangePicker
  defaultValue={{
    end: parseDate("2026-06-18"),
    start: parseDate("2026-06-09"),
  }}
  isDisabled
>
  <Label>Release dates</Label>
  <FieldGroup>
    <DateInput slot="start" />
    <DateRangePickerSeparator />
    <DateInput slot="end" />
    <DatePickerButton />
  </FieldGroup>
  <Description>Only show changes released between these dates.</Description>
  <Popover>
    <PopoverDialog className="p-2">
      <RangeCalendar />
    </PopoverDialog>
  </Popover>
</DateRangePicker>
```

### Earliest and latest dates

The calendar disables days outside `minValue` and `maxValue`, and typing one shows an error.

```tsx
import { parseDate } from "@internationalized/date";
import { DateInput, DatePickerButton, DateRangePicker, DateRangePickerSeparator, Description, FieldError, FieldGroup, Label, Popover, PopoverDialog, RangeCalendar } from "@ui-kit.ai/components";

<DateRangePicker
  defaultValue={{
    end: parseDate("2026-06-18"),
    start: parseDate("2026-06-09"),
  }}
  maxValue={parseDate("2026-06-26")}
  minValue={parseDate("2026-06-08")}
>
  <Label>Release dates</Label>
  <FieldGroup>
    <DateInput slot="start" />
    <DateRangePickerSeparator />
    <DateInput slot="end" />
    <DatePickerButton />
  </FieldGroup>
  <Description>Between June 8 and June 26, 2026.</Description>
  <FieldError />
  <Popover>
    <PopoverDialog className="p-2">
      <RangeCalendar />
    </PopoverDialog>
  </Popover>
</DateRangePicker>
```

### Inline calendar

Leave out the `Popover` where there's room for the calendar, such as in a `Dialog`. The calendar takes the focus as soon as it appears, unless you set the calendar's `autoFocus` to `false`.

```tsx
import { parseDate } from "@internationalized/date";
import { DateInput, DateRangePicker, DateRangePickerSeparator, FieldGroup, Label, RangeCalendar } from "@ui-kit.ai/components";

<DateRangePicker
  className="w-fit"
  defaultValue={{
    end: parseDate("2026-06-18"),
    start: parseDate("2026-06-09"),
  }}
>
  <Label>Release dates</Label>
  <FieldGroup className="mb-4">
    <DateInput slot="start" />
    <DateRangePickerSeparator />
    <DateInput slot="end" />
  </FieldGroup>
  <RangeCalendar autoFocus={false} className="mx-auto" />
</DateRangePicker>
```

### Invalid

```tsx
import { parseDate } from "@internationalized/date";
import { DateInput, DatePickerButton, DateRangePicker, DateRangePickerSeparator, FieldError, FieldGroup, Label, Popover, PopoverDialog, RangeCalendar } from "@ui-kit.ai/components";

<DateRangePicker
  defaultValue={{
    end: parseDate("2026-06-02"),
    start: parseDate("2026-06-09"),
  }}
  isInvalid
>
  <Label>Release dates</Label>
  <FieldGroup>
    <DateInput slot="start" />
    <DateRangePickerSeparator />
    <DateInput slot="end" />
    <DatePickerButton />
  </FieldGroup>
  <FieldError>Choose an end date after the start date.</FieldError>
  <Popover>
    <PopoverDialog className="p-2">
      <RangeCalendar />
    </PopoverDialog>
  </Popover>
</DateRangePicker>
```

### Presets

Work out the dates of each preset as the popover opens, so that they're never out of date.

```tsx
import { type CalendarDate, DateFormatter, endOfMonth, getLocalTimeZone, parseDate, startOfMonth, startOfYear, today } from "@internationalized/date";
import { Button, DateInput, DatePickerButton, DateRangePicker, DateRangePickerSeparator, FieldGroup, Label, ListBox, Popover, PopoverDialog, RangeCalendar } from "@ui-kit.ai/components";
import { useState } from "react";
import { useLocale } from "react-aria-components";

interface Range {
  end: CalendarDate;
  start: CalendarDate;
}

export default function DateRangePickerPresets() {
  const [range, setRange] = useState<null | Range>({
    end: parseDate("2026-06-18"),
    start: parseDate("2026-06-09"),
  });

  return (
    <DateRangePicker onChange={setRange} value={range}>
      <Label>Release dates</Label>
      <FieldGroup>
        <DateInput slot="start" />
        <DateRangePickerSeparator />
        <DateInput slot="end" />
        <DatePickerButton />
      </FieldGroup>
      <Popover>
        <PopoverDialog className="flex flex-col p-0">
          <DraftRange defaultValue={range} onApply={setRange} />
        </PopoverDialog>
      </Popover>
    </DateRangePicker>
  );
}

/**
 * Keeps the picked dates to itself until a user applies them.
 */
function DraftRange({
  defaultValue,
  onApply,
}: {
  defaultValue: null | Range;
  onApply: (range: null | Range) => void;
}) {
  const [range, setRange] = useState(defaultValue);
  const presets = getPresets();
  const selected = presets.find(
    ({ value }) =>
      range?.start.compare(value.start) === 0 &&
      range.end.compare(value.end) === 0,
  );

  return (
    <>
      <div className="flex min-h-0 overflow-auto max-md:flex-col">
        <ListBox
          aria-label="Quick picks"
          className="px-2 py-3"
          disallowEmptySelection
          items={[{ id: "presets", items: presets, textValue: "Quick picks" }]}
          onSelectionChange={(keys) => {
            const [key] = keys;
            setRange(presets.find(({ id }) => id === key)?.value ?? range);
          }}
          selectedKeys={selected == null ? [] : [selected.id]}
          selectionMode="single"
        />
        {/* Without a slot, it doesn't change the picker's own value. */}
        <RangeCalendar
          aria-label="Release dates"
          autoFocus
          className="mx-3.5 my-3 md:ml-2.5"
          onChange={setRange}
          slot={null}
          value={range}
        />
      </div>
      <div className="border-lo-contrast flex justify-end gap-2 border-t px-4 py-3">
        <RangeText range={range} />
        <Button slot="close" variant="secondary">
          Cancel
        </Button>
        <Button
          onPress={() => {
            onApply(range);
          }}
          slot="close"
        >
          Apply
        </Button>
      </div>
    </>
  );
}

function getPresets() {
  const end = today(getLocalTimeZone());
  const lastMonth = end.subtract({ months: 1 });

  return [
    {
      id: "7-days",
      textValue: "Last 7 days",
      value: { end, start: end.subtract({ days: 6 }) },
    },
    {
      id: "30-days",
      textValue: "Last 30 days",
      value: { end, start: end.subtract({ days: 29 }) },
    },
    {
      id: "this-month",
      textValue: "This month",
      value: { end, start: startOfMonth(end) },
    },
    {
      id: "last-month",
      textValue: "Last month",
      value: { end: endOfMonth(lastMonth), start: startOfMonth(lastMonth) },
    },
    {
      id: "this-year",
      textValue: "This year",
      value: { end, start: startOfYear(end) },
    },
  ];
}

/**
 * The dates in full, as a range can be longer than the month in view.
 */
function RangeText({ range }: { range: null | Range }) {
  const { locale } = useLocale();

  if (range == null) {
    return null;
  }

  const formatter = new DateFormatter(locale, {
    dateStyle: "medium",
    timeZone: "UTC",
  });

  return (
    <p className="text-lo-contrast mr-auto self-center text-sm max-md:hidden">
      {formatter.formatRange(
        range.start.toDate("UTC"),
        range.end.toDate("UTC"),
      )}
    </p>
  );
}
```

### Read only

```tsx
import { parseDate } from "@internationalized/date";
import { DateInput, DatePickerButton, DateRangePicker, DateRangePickerSeparator, Description, FieldGroup, Label, Popover, PopoverDialog, RangeCalendar } from "@ui-kit.ai/components";

<DateRangePicker
  defaultValue={{
    end: parseDate("2026-06-18"),
    start: parseDate("2026-06-09"),
  }}
  isReadOnly
>
  <Label>Release dates</Label>
  <FieldGroup>
    <DateInput slot="start" />
    <DateRangePickerSeparator />
    <DateInput slot="end" />
    <DatePickerButton />
  </FieldGroup>
  <Description>Only show changes released between these dates.</Description>
  <Popover>
    <PopoverDialog className="p-2">
      <RangeCalendar />
    </PopoverDialog>
  </Popover>
</DateRangePicker>
```

### With React Hook Form

Wrap each field in `Controller` to get its value and error. See [React Hook Form's docs](https://react-hook-form.com/get-started#IntegratingwithUIlibraries) for more.

```tsx
import type { CalendarDate } from "@internationalized/date";

import { Button, DateInput, DatePickerButton, DateRangePicker, DateRangePickerSeparator, FieldError, FieldGroup, Form, Label, Popover, PopoverDialog, RangeCalendar } from "@ui-kit.ai/components";
import { Controller, useForm } from "react-hook-form";

interface ReleaseDates {
  end: CalendarDate;
  start: CalendarDate;
}

export default function DateRangePickerWithReactHookForm({
  onSubmit,
}: {
  onSubmit?: (values: { dates: null | ReleaseDates }) => void;
}) {
  const { control, handleSubmit } = useForm({
    defaultValues: { dates: null as null | ReleaseDates },
  });

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={handleSubmit((values) => onSubmit?.(values))}
      validationBehavior="aria"
    >
      <Controller
        control={control}
        name="dates"
        render={({ field: { onBlur, onChange, ref, value }, fieldState }) => (
          <DateRangePicker
            isInvalid={fieldState.invalid}
            isRequired
            onBlur={onBlur}
            onChange={onChange}
            value={value}
          >
            <Label>Release dates</Label>
            <FieldGroup>
              {/* React Hook Form focuses the element in its ref, so give it a control, not the field. */}
              <DateInput ref={ref} slot="start" />
              <DateRangePickerSeparator />
              <DateInput slot="end" />
              <DatePickerButton />
            </FieldGroup>
            <FieldError>{fieldState.error?.message}</FieldError>
            <Popover>
              <PopoverDialog className="p-2">
                <RangeCalendar />
              </PopoverDialog>
            </Popover>
          </DateRangePicker>
        )}
        rules={{
          required: "Enter a start and an end date",
          validate: (dates) =>
            dates === null ||
            dates.end.compare(dates.start) >= 0 ||
            "Choose an end date after the start date",
        }}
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
import { Button, DateInput, DatePickerButton, DateRangePicker, DateRangePickerSeparator, FieldError, FieldGroup, Form, Label, Popover, PopoverDialog, RangeCalendar } from "@ui-kit.ai/components";
import { useRef } from "react";

interface ReleaseDates {
  end: CalendarDate;
  start: CalendarDate;
}

export default function DateRangePickerWithTanStackForm({
  onSubmit,
}: {
  onSubmit?: (values: { dates: null | ReleaseDates }) => void;
}) {
  const control = useRef<HTMLDivElement>(null);
  const form = useForm({
    defaultValues: { dates: null as null | ReleaseDates },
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
        name="dates"
        validators={{ onDynamic: ({ value }) => validateDates(value) }}
      >
        {(field) => (
          <DateRangePicker
            isInvalid={!field.state.meta.isValid}
            isRequired
            onBlur={field.handleBlur}
            onChange={field.handleChange}
            value={field.state.value}
          >
            <Label>Release dates</Label>
            <FieldGroup>
              <DateInput ref={control} slot="start" />
              <DateRangePickerSeparator />
              <DateInput slot="end" />
              <DatePickerButton />
            </FieldGroup>
            <FieldError>{field.state.meta.errors[0]}</FieldError>
            <Popover>
              <PopoverDialog className="p-2">
                <RangeCalendar />
              </PopoverDialog>
            </Popover>
          </DateRangePicker>
        )}
      </form.Field>
      <Button type="submit" variant="primary">
        Publish
      </Button>
    </Form>
  );
}

function validateDates(dates: null | ReleaseDates) {
  if (dates === null) {
    return "Enter a start and an end date";
  }
  if (dates.end.compare(dates.start) < 0) {
    return "Choose an end date after the start date";
  }
  return undefined;
}
```

### With Conform

Call the `useForm` hook to get the name and errors of each field. See [Conform's docs](https://conform.guide/integration/ui-libraries) for more.

```tsx
import { BaseControl, useControl, useForm } from "@conform-to/react/future";
import { coerceFormValue } from "@conform-to/valibot/future";
import { type CalendarDate, parseDate } from "@internationalized/date";
import { Button, DateInput, DatePickerButton, DateRangePicker, DateRangePickerSeparator, FieldError, FieldGroup, Form, Label, Popover, PopoverDialog, RangeCalendar } from "@ui-kit.ai/components";
import { useRef } from "react";
import * as v from "valibot";

interface ReleaseDates {
  end: CalendarDate;
  start: CalendarDate;
}

const schema = coerceFormValue(
  v.object({
    dates: v.pipe(
      v.string("Enter a start and an end date"),
      v.transform(parseDates),
      v.check(
        ({ end, start }) => end.compare(start) >= 0,
        "Choose an end date after the start date",
      ),
    ),
  }),
);

export default function DateRangePickerWithConform({
  onSubmit,
}: {
  onSubmit?: (values: { dates: ReleaseDates }) => void;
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
      {/* React Aria sets these dates without an input event, so Conform reads a named base control in their place. */}
      <BaseControl defaultValue="" name={fields.dates.name} ref={register} />
      <DateRangePicker
        isInvalid={!fields.dates.valid}
        isRequired
        onBlur={blur}
        onChange={(dates) =>
          change(dates === null ? null : `${dates.start}/${dates.end}`)
        }
        value={value === undefined || value === "" ? null : parseDates(value)}
      >
        <Label>Release dates</Label>
        <FieldGroup>
          <DateInput ref={control} slot="start" />
          <DateRangePickerSeparator />
          <DateInput slot="end" />
          <DatePickerButton />
        </FieldGroup>
        <FieldError>{fields.dates.errors}</FieldError>
        <Popover>
          <PopoverDialog className="p-2">
            <RangeCalendar />
          </PopoverDialog>
        </Popover>
      </DateRangePicker>
      <Button type="submit" variant="primary">
        Publish
      </Button>
    </Form>
  );
}

// Conform reads a form's text, so both dates are kept as one string, such as "2026-06-09/2026-06-18".
function parseDates(dates: string): ReleaseDates {
  const [start = "", end = ""] = dates.split("/");
  return { end: parseDate(end), start: parseDate(start) };
}
```

### With Formisch

Wrap each field in `Field` to get its value and validation errors. See [Formisch's docs](https://formisch.dev/react/guides/react-aria/) for more.

```tsx
import type { CalendarDate } from "@internationalized/date";
import type { Ref } from "react";

import { Field, handleSubmit, useForm } from "@formisch/react";
import { Button, DateInput, DatePickerButton, DateRangePicker, DateRangePickerSeparator, FieldError, FieldGroup, Form, Label, Popover, PopoverDialog, RangeCalendar } from "@ui-kit.ai/components";
import * as v from "valibot";

interface ReleaseDates {
  end: CalendarDate;
  start: CalendarDate;
}

const schema = v.object({
  dates: v.pipe(
    v.custom<ReleaseDates>(
      (dates) => dates !== undefined,
      "Enter a start and an end date",
    ),
    v.check(
      ({ end, start }) => end.compare(start) >= 0,
      "Choose an end date after the start date",
    ),
  ),
});

export default function DateRangePickerWithFormisch({
  onSubmit,
}: {
  onSubmit?: (values: { dates: ReleaseDates }) => void;
}) {
  const form = useForm({ schema });

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={handleSubmit(form, (output) => onSubmit?.(output))}
      validationBehavior="aria"
    >
      <Field of={form} path={["dates"]}>
        {(field) => (
          <DateRangePicker
            isInvalid={field.errors !== null}
            isRequired
            onBlur={field.props.onBlur}
            onChange={(dates) => field.onChange(dates ?? undefined)}
            onFocus={field.props.onFocus}
            value={field.input ?? null}
          >
            <Label>Release dates</Label>
            <FieldGroup>
              {/* Formisch focuses the element in its ref, so give it a control, not the field. */}
              {/* Its type expects a form control, but Formisch only focuses it, so `DateInput` works. */}
              <DateInput
                ref={field.props.ref as Ref<HTMLDivElement>}
                slot="start"
              />
              <DateRangePickerSeparator />
              <DateInput slot="end" />
              <DatePickerButton />
            </FieldGroup>
            <FieldError>{field.errors?.[0]}</FieldError>
            <Popover>
              <PopoverDialog className="p-2">
                <RangeCalendar />
              </PopoverDialog>
            </Popover>
          </DateRangePicker>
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

import { Button, DateInput, DatePickerButton, DateRangePicker, DateRangePickerSeparator, FieldError, FieldGroup, Form, Label, Popover, PopoverDialog, RangeCalendar } from "@ui-kit.ai/components";
import { useFormik } from "formik";
import { useRef } from "react";

interface ReleaseDates {
  end: CalendarDate;
  start: CalendarDate;
}

export default function DateRangePickerWithFormik({
  onSubmit,
}: {
  onSubmit?: (values: { dates: null | ReleaseDates }) => void;
}) {
  const control = useRef<HTMLDivElement>(null);
  const formik = useFormik({
    initialValues: { dates: null as null | ReleaseDates },
    onSubmit: (values) => onSubmit?.(values),
    validate,
  });
  const { error, touched } = formik.getFieldMeta("dates");

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={(event) => {
        formik.handleSubmit(event);
        // Formik doesn't move focus, and sets its errors after this handler, so validate again.
        if (validate(formik.values).dates !== undefined) {
          control.current?.focus();
        }
      }}
      validationBehavior="aria"
    >
      <DateRangePicker
        isInvalid={touched && error !== undefined}
        isRequired
        onChange={(value) => formik.setFieldValue("dates", value)}
        value={formik.values.dates}
      >
        <Label>Release dates</Label>
        <FieldGroup>
          <DateInput ref={control} slot="start" />
          <DateRangePickerSeparator />
          <DateInput slot="end" />
          <DatePickerButton />
        </FieldGroup>
        <FieldError>{error}</FieldError>
        <Popover>
          <PopoverDialog className="p-2">
            <RangeCalendar />
          </PopoverDialog>
        </Popover>
      </DateRangePicker>
      <Button type="submit" variant="primary">
        Publish
      </Button>
    </Form>
  );
}

function validate({ dates }: { dates: null | ReleaseDates }) {
  if (dates === null) {
    return { dates: "Enter a start and an end date" };
  }
  if (dates.end.compare(dates.start) < 0) {
    return { dates: "Choose an end date after the start date" };
  }
  return {};
}
```

## Props

### DateRangePicker

| Prop | Type | Description |
| --- | --- | --- |
| `allowsNonContiguousRanges` | `boolean` | When combined with `isDateUnavailable`, determines whether non-contiguous ranges, i.e. ranges containing unavailable dates, may be selected. |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `autoFocus` | `boolean` | Whether the element should receive focus on render. |
| `children` | `ChildrenOrFunction<DateRangePickerRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<DateRangePickerRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `defaultOpen` | `boolean` | Whether the overlay is open by default (uncontrolled). |
| `defaultValue` | `RangeValue<T> \| null` | The default value (uncontrolled). |
| `endName` | `string` | The name of the end date input element, used when submitting an HTML form. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#htmlattrdefname). |
| `firstDayOfWeek` | `"fri" \| "mon" \| "sat" \| "sun" \| "thu" \| "tue" \| "wed"` | The day that starts the week. |
| `form` | `string` | The `<form>` element to associate the input with. The value of this attribute must be the id of a `<form>` in the same document. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#form). |
| `granularity` | `Granularity` | Determines the smallest unit that is displayed in the date picker. By default, this is `"day"` for dates, and `"minute"` for times. |
| `hideTimeZone` | `boolean` | Whether to hide the time zone abbreviation. Default: `false` |
| `hourCycle` | `12 \| 24` | Whether to display the time in 12 or 24 hour format. By default, this is determined by the user's locale. |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `isDateUnavailable` | `(date: DateValue, anchorDate: CalendarDate \| null) => boolean` | Callback that is called for each date of the calendar. If it returns true, then the date is unavailable. |
| `isDisabled` | `boolean` | Whether the input is disabled. |
| `isInvalid` | `boolean` | Whether the input value is invalid. |
| `isOpen` | `boolean` | Whether the overlay is open by default (controlled). |
| `isReadOnly` | `boolean` | Whether the input can be selected but not changed by the user. |
| `isRequired` | `boolean` | Whether user input is required on the input before form submission. |
| `maxValue` | `DateValue \| null` | The maximum allowed date that a user may select. |
| `minValue` | `DateValue \| null` | The minimum allowed date that a user may select. |
| `onBlur` | `(e: React.FocusEvent<Element, Element>) => void` | Handler that is called when the element loses focus. |
| `onChange` | `(value: RangeValue<MappedDateValue<T>> \| null) => void` | Handler that is called when the value changes. |
| `onFocus` | `(e: React.FocusEvent<Element, Element>) => void` | Handler that is called when the element receives focus. |
| `onFocusChange` | `(isFocused: boolean) => void` | Handler that is called when the element's focus status changes. |
| `onKeyDown` | `(e: KeyboardEvent) => void` | Handler that is called when a key is pressed. |
| `onKeyUp` | `(e: KeyboardEvent) => void` | Handler that is called when a key is released. |
| `onOpenChange` | `(isOpen: boolean) => void` | Handler that is called when the overlay's open state changes. |
| `pageBehavior` | `PageBehavior` | Controls the behavior of paging. Pagination either works by advancing the visible page by visibleDuration (default) or one unit of visibleDuration. Default: `visible` |
| `placeholderValue` | `T \| null` | A placeholder date that influences the format of the placeholder shown when no value is selected. Defaults to today's date at midnight. |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", DateRangePickerRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `shouldCloseOnSelect` | `boolean \| (() => boolean)` | Determines whether the date picker popover should close automatically when a date is selected. Default: `true` |
| `shouldForceLeadingZeros` | `boolean` | Whether to always show leading zeros in the month, day, and hour fields. By default, this is determined by the user's locale. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `startName` | `string` | The name of the start date input element, used when submitting an HTML form. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#htmlattrdefname). |
| `style` | `StyleOrFunction<DateRangePickerRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `validate` | `(value: RangeValue<MappedDateValue<T>>) => true \| ValidationError \| null \| undefined` | A function that returns an error message if a given value is invalid. Validation errors are displayed to the user when the form is submitted if `validationBehavior="native"`. For realtime validation, use the `isInvalid` prop instead. |
| `validationBehavior` | `"aria" \| "native"` | Whether to use native HTML form validation to prevent form submission when the value is missing or invalid, or mark the field as required or invalid via ARIA. Default: `"native"` |
| `value` | `RangeValue<T> \| null` | The current value (controlled). |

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

### DateRangePickerSeparator

| Prop | Type | Description |
| --- | --- | --- |
| `className` | `string` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. |
| `ref` | `React.ForwardedRef<HTMLSpanElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
