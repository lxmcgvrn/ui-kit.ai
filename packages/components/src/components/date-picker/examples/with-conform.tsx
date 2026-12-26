"use client";

import { BaseControl, useControl, useForm } from "@conform-to/react/future";
import { coerceFormValue } from "@conform-to/valibot/future";
import { type CalendarDate, parseDate } from "@internationalized/date";
import {
  Button,
  Calendar,
  DateInput,
  DatePicker,
  DatePickerButton,
  FieldError,
  FieldGroup,
  Form,
  Label,
  Popover,
  PopoverDialog,
} from "@ui-kit.ai/components";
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
