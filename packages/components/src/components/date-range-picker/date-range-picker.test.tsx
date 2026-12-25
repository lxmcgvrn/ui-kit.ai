import { parseDate } from "@internationalized/date";
import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";

import { DateInput } from "../date-input/date-input";
import { DatePickerButton } from "../date-picker/date-picker";
import { Description } from "../description/description";
import { FieldError } from "../field-error/field-error";
import { FieldGroup } from "../field-group/field-group";
import { Label } from "../label/label";
import { Popover, PopoverDialog } from "../popover/popover";
import { RangeCalendar } from "../range-calendar/range-calendar";
import {
  DateRangePicker,
  type DateRangePickerProps,
  DateRangePickerSeparator,
} from "./date-range-picker";

const june = {
  end: parseDate("2026-06-18"),
  start: parseDate("2026-06-09"),
};

const picker = (props?: DateRangePickerProps) => (
  <DateRangePicker defaultValue={june} {...props}>
    <Label>Release</Label>
    <FieldGroup>
      <DateInput slot="start" />
      <DateRangePickerSeparator />
      <DateInput slot="end" />
      <DatePickerButton />
    </FieldGroup>
    <Popover>
      <PopoverDialog>
        <RangeCalendar />
      </PopoverDialog>
    </Popover>
  </DateRangePicker>
);

test("reports the dates a user types", async () => {
  const onChange = vi.fn();
  await render(picker({ defaultValue: null, onChange }));

  await userEvent.tab();
  await userEvent.keyboard("0609202606182026");

  expect(onChange).toHaveBeenLastCalledWith(june);
});

test("opens its calendar with its button, and closes it once a range is picked", async () => {
  const onChange = vi.fn();
  const screen = await render(picker({ onChange }));

  await screen.getByRole("button", { name: /Calendar/ }).click();
  await screen.getByRole("button", { name: /June 22, 2026/ }).click();
  await screen.getByRole("button", { name: /June 24, 2026/ }).click();

  await expect.element(screen.getByRole("dialog")).not.toBeInTheDocument();
  await expect
    .element(screen.getByRole("spinbutton", { name: /day, End Date/ }))
    .toHaveTextContent("24");
  expect(onChange).toHaveBeenCalledExactlyOnceWith({
    end: parseDate("2026-06-24"),
    start: parseDate("2026-06-22"),
  });
});

test("shows the month of a typed date in a calendar without a popover, and keeps the focus", async () => {
  const screen = await render(
    <DateRangePicker aria-label="Release" defaultValue={june}>
      <DateInput slot="start" />
      <DateInput slot="end" />
      <RangeCalendar autoFocus={false} />
    </DateRangePicker>,
  );
  const startMonth = screen.getByRole("spinbutton", {
    name: /month, Start Date/,
  });
  const endMonth = screen.getByRole("spinbutton", { name: /month, End Date/ });

  await endMonth.click();
  await userEvent.keyboard("{ArrowUp}{ArrowUp}");
  await expect
    .element(screen.getByRole("grid", { name: /August 2026/ }))
    .toBeVisible();
  await expect.element(endMonth).toHaveFocus();

  await startMonth.click();
  await userEvent.keyboard("{ArrowDown}");
  await expect
    .element(screen.getByRole("grid", { name: /May 2026/ }))
    .toBeVisible();
  await expect.element(startMonth).toHaveFocus();
});

test("hides its separator from screen readers", async () => {
  const screen = await render(picker());

  await expect
    .element(screen.getByText("–"))
    .toHaveAttribute("aria-hidden", "true");
});

test("can't be typed in or opened with `isDisabled`", async () => {
  const screen = await render(picker({ isDisabled: true }));

  await expect
    .element(screen.getByRole("spinbutton", { name: /day, Start Date/ }))
    .toHaveAttribute("aria-disabled", "true");
  await expect
    .element(screen.getByRole("button", { name: /Calendar/ }))
    .toBeDisabled();
});

test("is described by its description and its error", async () => {
  const screen = await render(
    <DateRangePicker isInvalid>
      <Label>Release</Label>
      <FieldGroup>
        <DateInput slot="start" />
        <DateInput slot="end" />
      </FieldGroup>
      <Description>In your time zone</Description>
      <FieldError>Enter two dates</FieldError>
    </DateRangePicker>,
  );

  await expect
    .element(screen.getByRole("group", { name: "Release" }))
    .toHaveAccessibleDescription("In your time zone Enter two dates");
});

test("gives its render props to `className` and `children`", async () => {
  const screen = await render(
    <DateRangePicker
      aria-label="Release"
      className={({ isDisabled }) => (isDisabled ? "on" : "off")}
      data-testid="picker"
      isDisabled
    >
      {({ isDisabled }) => <p>{isDisabled ? "Closed" : "Open"}</p>}
    </DateRangePicker>,
  );

  await expect.element(screen.getByTestId("picker")).toHaveClass("on");
  await expect.element(screen.getByText("Closed")).toBeVisible();
});

test("allows overriding each part's styles with `className`", async () => {
  const parts = (className: Record<string, string> = {}) => (
    <DateRangePicker
      aria-label="Release"
      className={className.picker}
      data-testid="picker"
    >
      <DateRangePickerSeparator className={className.separator} />
    </DateRangePicker>
  );
  const screen = await render(parts());
  const root = screen.getByTestId("picker");
  const separator = screen.getByText("–");
  await expect.element(root).toHaveClass("w-full");
  await expect.element(separator).toHaveClass("-mx-2");

  await screen.rerender(parts({ picker: "w-64", separator: "mx-0" }));

  await expect.element(root).toHaveClass("w-64");
  await expect.element(root).not.toHaveClass("w-full");
  await expect.element(separator).toHaveClass("mx-0");
  await expect.element(separator).not.toHaveClass("-mx-2");
});

test("gives refs to each of its parts", async () => {
  const root = createRef<HTMLDivElement>();
  const separator = createRef<HTMLSpanElement>();

  const screen = await render(
    <DateRangePicker aria-label="Release" data-testid="picker" ref={root}>
      <DateRangePickerSeparator ref={separator} />
    </DateRangePicker>,
  );

  expect(root.current).toBe(screen.getByTestId("picker").element());
  expect(separator.current).toBe(screen.getByText("–").element());
});

test("focuses its first date when its label is clicked", async () => {
  const screen = await render(picker());

  await screen.getByText("Release", { exact: true }).click();

  await expect
    .element(screen.getByRole("spinbutton", { name: /month, Start Date/ }))
    .toHaveFocus();
});
