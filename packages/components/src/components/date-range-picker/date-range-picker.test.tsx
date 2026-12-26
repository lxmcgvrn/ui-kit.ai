import { parseDate } from "@internationalized/date";
import { createRef } from "react";
import { describe, expect, onTestFinished, test, vi } from "vitest";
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
import DateRangePickerPresets from "./examples/presets";
import DateRangePickerWithConform from "./examples/with-conform";
import DateRangePickerWithFormik from "./examples/with-formik";
import DateRangePickerWithFormisch from "./examples/with-formisch";
import DateRangePickerWithReactHookForm from "./examples/with-react-hook-form";
import DateRangePickerWithTanStackForm from "./examples/with-tanstack-form";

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

test("shows the month of a preset, and changes its dates only once they're applied", async () => {
  vi.useFakeTimers({ now: new Date(2026, 5, 22), toFake: ["Date"] });
  onTestFinished(() => {
    vi.useRealTimers();
  });
  const screen = await render(<DateRangePickerPresets />);
  const button = screen.getByRole("button", { name: /Calendar/ });
  const dialog = screen.getByRole("dialog");
  const dates = screen.getByRole("group", { name: "Release dates" });
  const preset = screen.getByRole("option", { name: "Last month" });

  await button.click();
  await preset.click();
  await expect.element(dialog.getByText("May 2026")).toBeVisible();
  await screen.getByRole("button", { name: /May 4, 2026/ }).click();
  await screen.getByRole("button", { name: /May 8, 2026/ }).click();
  await screen.getByRole("button", { name: "Cancel" }).click();
  await expect.element(dialog).not.toBeInTheDocument();
  await expect.element(dates).toHaveTextContent("6/9/2026–6/18/2026");

  await button.click();
  await preset.click();
  await screen.getByRole("button", { name: "Apply" }).click();
  await expect.element(dialog).not.toBeInTheDocument();
  await expect.element(dates).toHaveTextContent("5/1/2026–5/31/2026");

  await button.click();
  await expect.element(preset).toHaveAttribute("aria-selected", "true");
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

describe.each([
  { Example: DateRangePickerWithReactHookForm, library: "React Hook Form" },
  { Example: DateRangePickerWithTanStackForm, library: "TanStack Form" },
  { Example: DateRangePickerWithConform, library: "Conform" },
  { Example: DateRangePickerWithFormisch, library: "Formisch" },
  { Example: DateRangePickerWithFormik, library: "Formik" },
])("with $library", ({ Example }) => {
  const required = "Enter a start and an end date";
  const reversed = "Choose an end date after the start date";

  test("marks it required, and shows no error before it's submitted", async () => {
    const screen = await render(<Example />);
    const month = screen.getByRole("spinbutton", { name: /month, Start Date/ });

    await month.click();
    await userEvent.keyboard("0618202606092026");
    await userEvent.keyboard("{Backspace>20/}");
    await userEvent.tab();

    await expect.element(screen.getByText(required)).not.toBeInTheDocument();
    await expect.element(month).toBeRequired();
    await expect.element(month).not.toBeInvalid();
  });

  test("shows its error, focuses it and doesn't submit when a submit fails", async () => {
    const onSubmit = vi.fn();
    const screen = await render(<Example onSubmit={onSubmit} />);
    const month = screen.getByRole("spinbutton", { name: /month, Start Date/ });

    await screen.getByRole("button", { name: "Publish" }).click();

    await expect
      .element(screen.getByRole("group", { name: "Release dates" }))
      .toHaveAccessibleDescription(required);
    await expect.element(month).toBeInvalid();
    await expect.element(month).toHaveFocus();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  test("focuses it again when another submit fails", async () => {
    const screen = await render(<Example />);
    const month = screen.getByRole("spinbutton", { name: /month, Start Date/ });
    await screen.getByRole("button", { name: "Publish" }).click();
    await expect.element(month).toHaveFocus();

    await screen.getByRole("button", { name: "Publish" }).click();

    await expect.element(month).toHaveFocus();
  });

  test("clears its error once both dates are typed, and shows it again once one is deleted", async () => {
    const screen = await render(<Example />);
    await screen.getByRole("button", { name: "Publish" }).click();

    await userEvent.keyboard("06092026");
    await expect.element(screen.getByText(required)).toBeVisible();
    await userEvent.keyboard("06182026");
    await expect.element(screen.getByText(required)).not.toBeInTheDocument();
    await userEvent.keyboard("{Backspace>12/}");

    await expect.element(screen.getByText(required)).toBeVisible();
  });

  test("doesn't submit a range that ends before it starts, until it's fixed in the calendar", async () => {
    const onSubmit = vi.fn();
    const screen = await render(<Example onSubmit={onSubmit} />);
    await screen.getByRole("spinbutton", { name: /month, Start/ }).click();
    await userEvent.keyboard("0618202606092026");
    await screen.getByRole("button", { name: "Publish" }).click();
    await expect.element(screen.getByText(reversed)).toBeVisible();
    expect(onSubmit).not.toHaveBeenCalled();

    await screen.getByRole("button", { name: /Calendar/ }).click();
    await screen.getByRole("button", { name: /June 22, 2026/ }).click();
    await screen.getByRole("button", { name: /June 24, 2026/ }).click();
    await expect.element(screen.getByText(reversed)).not.toBeInTheDocument();
    await screen.getByRole("button", { name: "Publish" }).click();

    await expect
      .poll(() => onSubmit)
      .toHaveBeenCalledExactlyOnceWith({
        dates: { end: parseDate("2026-06-24"), start: parseDate("2026-06-22") },
      });
  });

  test("submits its value", async () => {
    const onSubmit = vi.fn();
    const screen = await render(<Example onSubmit={onSubmit} />);

    await screen.getByRole("spinbutton", { name: /month, Start/ }).click();
    await userEvent.keyboard("0609202606182026");
    await screen.getByRole("button", { name: "Publish" }).click();

    await expect
      .poll(() => onSubmit)
      .toHaveBeenCalledExactlyOnceWith({ dates: june });
    await expect.element(screen.getByText(required)).not.toBeInTheDocument();
  });
});
