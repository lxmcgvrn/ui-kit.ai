import { parseDate } from "@internationalized/date";
import { createRef } from "react";
import { expect, test, vi } from "vitest";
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
  await expect.element(button).toHaveClass("px-1");

  await screen.rerender(parts({ button: "px-2", picker: "w-64" }));

  await expect.element(root).toHaveClass("w-64");
  await expect.element(root).not.toHaveClass("w-full");
  await expect.element(button).toHaveClass("px-2");
  await expect.element(button).not.toHaveClass("px-1");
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
