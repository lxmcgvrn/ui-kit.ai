"use client";

import type { CalendarDate } from "@internationalized/date";

import {
  Button,
  DateInput,
  DateRangePicker,
  DateRangePickerButton,
  DateRangePickerSeparator,
  FieldError,
  FieldGroup,
  Form,
  Label,
  Popover,
  PopoverDialog,
  RangeCalendar,
} from "@ui-kit.ai/components";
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
              <DateRangePickerButton />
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
