import { getLocalTimeZone, parseDate, today } from "@internationalized/date";
import { createRef } from "react";
import { describe, expect, test, vi } from "vitest";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";

import { Calendar } from "../calendar/calendar";
import { DateInput } from "../date-input/date-input";
import { Description } from "../description/description";
import { FieldError } from "../field-error/field-error";
import { FieldGroup } from "../field-group/field-group";
import { Label } from "../label/label";
import { Popover, PopoverDialog } from "../popover/popover";
import {
  DatePicker,
  DatePickerButton,
  type DatePickerProps,
} from "./date-picker";
import DatePickerMinMax from "./examples/min-max";
import DatePickerPresets from "./examples/presets";
import DatePickerWithConform from "./examples/with-conform";
import DatePickerWithFormik from "./examples/with-formik";
import DatePickerWithFormisch from "./examples/with-formisch";
import DatePickerWithReactHookForm from "./examples/with-react-hook-form";
import DatePickerWithTanStackForm from "./examples/with-tanstack-form";
import "../../test/screenshot.css";

const june = parseDate("2026-06-09");

const picker = (props?: DatePickerProps) => (
  <DatePicker defaultValue={june} {...props}>
    <Label>Release</Label>
    <FieldGroup>
      <DateInput />
      <DatePickerButton />
    </FieldGroup>
    <Popover>
      <PopoverDialog>
        <Calendar />
      </PopoverDialog>
    </Popover>
  </DatePicker>
);

test("reports the date a user types", async () => {
  const onChange = vi.fn();
  await render(picker({ defaultValue: null, onChange }));

  await userEvent.tab();
  await userEvent.keyboard("06092026");

  expect(onChange).toHaveBeenLastCalledWith(june);
});

test("opens its calendar with its button, and closes it once a day is picked", async () => {
  const onChange = vi.fn();
  const screen = await render(picker({ onChange }));

  await screen.getByRole("button", { name: /Calendar/ }).click();
  await screen.getByRole("button", { name: /June 22, 2026/ }).click();

  await expect.element(screen.getByRole("dialog")).not.toBeInTheDocument();
  await expect
    .element(screen.getByRole("spinbutton", { name: /^day/ }))
    .toHaveTextContent("22");
  expect(onChange).toHaveBeenCalledExactlyOnceWith(parseDate("2026-06-22"));
});

test("shows the month of a typed date in a calendar without a popover, and keeps the focus", async () => {
  const screen = await render(
    <DatePicker aria-label="Release" defaultValue={june}>
      <DateInput />
      <Calendar autoFocus={false} />
    </DatePicker>,
  );
  const month = screen.getByRole("spinbutton", { name: /^month/ });

  await month.click();
  await userEvent.keyboard("{ArrowUp}{ArrowUp}");

  await expect
    .element(screen.getByRole("grid", { name: /August 2026/ }))
    .toBeVisible();
  await expect.element(month).toHaveFocus();
});

test("picks a preset, keeps its time, and shows which one matches its date", async () => {
  const screen = await render(<DatePickerPresets />);
  const date = today(getLocalTimeZone()).add({ days: 1 });
  const preset = screen.getByRole("radio", { name: "+1 day" });
  const hour = screen.getByRole("spinbutton", { name: /^hour/ });

  await hour.click();
  await userEvent.keyboard("9");
  await screen.getByRole("button", { name: /Calendar/ }).click();
  await expect.element(preset).not.toBeChecked();
  await preset.click();

  await expect.element(preset).toBeChecked();
  await expect.element(preset).toHaveFocus();
  await userEvent.keyboard("{Escape}");
  await expect
    .element(screen.getByRole("spinbutton", { name: /^month/ }))
    .toHaveAttribute("aria-valuenow", String(date.month));
  await expect
    .element(screen.getByRole("spinbutton", { name: /^day/ }))
    .toHaveAttribute("aria-valuenow", String(date.day));
  await expect.element(hour).toHaveTextContent("9");
});

test("shows an error for a typed date outside `minValue` and `maxValue`", async () => {
  const screen = await render(<DatePickerMinMax />);

  await screen.getByRole("spinbutton", { name: /^month/ }).click();
  await userEvent.keyboard("06272026");
  await userEvent.tab();

  await expect
    .element(screen.getByRole("group", { name: "Release date" }))
    .toHaveAccessibleDescription(/Value must be 6\/26\/2026 or earlier/);
});

test("can't be typed in or opened with `isDisabled`", async () => {
  const screen = await render(picker({ isDisabled: true }));

  await expect
    .element(screen.getByRole("spinbutton", { name: /^day/ }))
    .toHaveAttribute("aria-disabled", "true");
  await expect
    .element(screen.getByRole("button", { name: /Calendar/ }))
    .toBeDisabled();
});

test("is described by its description and its error", async () => {
  const screen = await render(
    <DatePicker isInvalid>
      <Label>Release</Label>
      <FieldGroup>
        <DateInput />
      </FieldGroup>
      <Description>In your time zone</Description>
      <FieldError>Enter a date</FieldError>
    </DatePicker>,
  );

  await expect
    .element(screen.getByRole("group", { name: "Release" }))
    .toHaveAccessibleDescription("In your time zone Enter a date");
});

test("gives each part's render props to `className` and `children`", async () => {
  const state = ({ isDisabled }: { isDisabled: boolean }) =>
    isDisabled ? "on" : "off";
  const screen = await render(
    <DatePicker
      aria-label="Release"
      className={state}
      data-testid="picker"
      isDisabled
    >
      {({ isDisabled }) => (
        <>
          <DatePickerButton className={state} />
          <p>{isDisabled ? "Closed" : "Open"}</p>
        </>
      )}
    </DatePicker>,
  );

  await expect.element(screen.getByTestId("picker")).toHaveClass("on");
  await expect.element(screen.getByRole("button")).toHaveClass("on");
  await expect.element(screen.getByText("Closed")).toBeVisible();
});

test("allows overriding each part's styles with `className`", async () => {
  const parts = (className: Record<string, string> = {}) => (
    <DatePicker
      aria-label="Release"
      className={className.picker}
      data-testid="picker"
    >
      <DatePickerButton className={className.button} />
    </DatePicker>
  );
  const screen = await render(parts());
  const root = screen.getByTestId("picker");
  const button = screen.getByRole("button");
  await expect.element(root).toHaveClass("w-full");
  await expect.element(button).toHaveStyle({ paddingInline: "4px" });

  await screen.rerender(parts({ button: "px-2", picker: "w-64" }));

  await expect.element(root).toHaveClass("w-64");
  await expect.element(root).not.toHaveClass("w-full");
  await expect.element(button).toHaveStyle({ paddingInline: "8px" });
});

test("gives refs to each of its parts", async () => {
  const root = createRef<HTMLDivElement>();
  const button = createRef<HTMLButtonElement>();

  const screen = await render(
    <DatePicker aria-label="Release" data-testid="picker" ref={root}>
      <DatePickerButton ref={button} />
    </DatePicker>,
  );

  expect(root.current).toBe(screen.getByTestId("picker").element());
  expect(button.current).toBe(screen.getByRole("button").element());
});

test("focuses its date when its label is clicked", async () => {
  const screen = await render(picker());

  await screen.getByText("Release", { exact: true }).click();

  await expect
    .element(screen.getByRole("spinbutton", { name: /^month/ }))
    .toHaveFocus();
});

describe.each([
  { Example: DatePickerWithReactHookForm, library: "React Hook Form" },
  { Example: DatePickerWithTanStackForm, library: "TanStack Form" },
  { Example: DatePickerWithConform, library: "Conform" },
  { Example: DatePickerWithFormisch, library: "Formisch" },
  { Example: DatePickerWithFormik, library: "Formik" },
])("with $library", ({ Example }) => {
  test("marks it required, and shows no error before it's submitted", async () => {
    const screen = await render(<Example />);
    const month = screen.getByRole("spinbutton", { name: /month/ });

    await month.click();
    await userEvent.keyboard("06182026");
    await userEvent.keyboard("{Backspace>20/}");
    await userEvent.tab();

    await expect
      .element(screen.getByText("Enter a release date"))
      .not.toBeInTheDocument();
    await expect.element(month).toBeRequired();
    await expect.element(month).not.toBeInvalid();
  });

  test("shows its error, focuses it and doesn't submit when a submit fails", async () => {
    const onSubmit = vi.fn();
    const screen = await render(<Example onSubmit={onSubmit} />);
    const month = screen.getByRole("spinbutton", { name: /month/ });

    await screen.getByRole("button", { name: "Publish" }).click();

    await expect
      .element(screen.getByText("Enter a release date"))
      .toBeVisible();
    await expect
      .element(screen.getByRole("group", { name: "Release date" }))
      .toHaveAccessibleDescription("Enter a release date");
    await expect.element(month).toBeInvalid();
    await expect.element(month).toHaveFocus();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  test("focuses it again when another submit fails", async () => {
    const screen = await render(<Example />);
    const month = screen.getByRole("spinbutton", { name: /month/ });
    await screen.getByRole("button", { name: "Publish" }).click();
    await expect.element(month).toHaveFocus();

    await screen.getByRole("button", { name: "Publish" }).click();

    await expect.element(month).toHaveFocus();
  });

  test("clears its error as soon as it's fixed, and shows it again once it's broken", async () => {
    const screen = await render(<Example />);
    const month = screen.getByRole("spinbutton", { name: /month/ });
    await screen.getByRole("button", { name: "Publish" }).click();
    await expect
      .element(screen.getByText("Enter a release date"))
      .toBeVisible();

    await userEvent.keyboard("06182026");

    await expect
      .element(screen.getByText("Enter a release date"))
      .not.toBeInTheDocument();
    await expect.element(month).not.toBeInvalid();

    await userEvent.keyboard("{Backspace>20/}");

    await expect
      .element(screen.getByText("Enter a release date"))
      .toBeVisible();
  });

  test("submits its value", async () => {
    const onSubmit = vi.fn();
    const screen = await render(<Example onSubmit={onSubmit} />);

    await screen.getByRole("spinbutton", { name: /month/ }).click();
    await userEvent.keyboard("06182026");
    await screen.getByRole("button", { name: "Publish" }).click();

    await expect
      .poll(() => onSubmit)
      .toHaveBeenCalledExactlyOnceWith({ date: parseDate("2026-06-18") });
    await expect
      .element(screen.getByText("Enter a release date"))
      .not.toBeInTheDocument();
  });

  test("submits its value once it's fixed after a failed submit", async () => {
    const onSubmit = vi.fn();
    const screen = await render(<Example onSubmit={onSubmit} />);
    await screen.getByRole("button", { name: "Publish" }).click();
    await expect
      .element(screen.getByText("Enter a release date"))
      .toBeVisible();

    await userEvent.keyboard("06182026");
    await screen.getByRole("button", { name: "Publish" }).click();

    await expect
      .poll(() => onSubmit)
      .toHaveBeenCalledExactlyOnceWith({ date: parseDate("2026-06-18") });
  });
});
