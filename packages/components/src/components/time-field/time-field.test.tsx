import { parseTime } from "@internationalized/date";
import { createRef } from "react";
import { describe, expect, test, vi } from "vitest";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";

import { DateInput } from "../date-input/date-input";
import { Description } from "../description/description";
import { FieldError } from "../field-error/field-error";
import { Label } from "../label/label";
import TimeFieldWithConform from "./examples/with-conform";
import TimeFieldWithFormik from "./examples/with-formik";
import TimeFieldWithFormisch from "./examples/with-formisch";
import TimeFieldWithReactHookForm from "./examples/with-react-hook-form";
import TimeFieldWithTanStackForm from "./examples/with-tanstack-form";
import { TimeField } from "./time-field";

const halfPastTwo = parseTime("14:30");

test("has an input of its own when it has no children", async () => {
  const screen = await render(
    <TimeField aria-label="Reminder" defaultValue={halfPastTwo} />,
  );

  await expect
    .element(screen.getByRole("spinbutton", { name: "hour, Reminder" }))
    .toHaveTextContent("2");
});

test("reports the time a user types", async () => {
  const onChange = vi.fn();
  await render(<TimeField aria-label="Reminder" onChange={onChange} />);

  await userEvent.tab();
  await userEvent.keyboard("0230p");

  expect(onChange).toHaveBeenLastCalledWith(halfPastTwo);
});

test.each([{ isDisabled: true }, { isReadOnly: true }])(
  "can't be changed with %o",
  async (props) => {
    const screen = await render(
      <TimeField aria-label="Reminder" defaultValue={halfPastTwo} {...props} />,
    );

    await userEvent.tab();
    await userEvent.keyboard("{ArrowUp}");

    await expect
      .element(screen.getByRole("spinbutton", { name: "hour, Reminder" }))
      .toHaveTextContent("2");
  },
);

test("is described by its description and its error", async () => {
  const screen = await render(
    <TimeField isInvalid>
      <Label>Reminder</Label>
      <DateInput />
      <Description>In your time zone</Description>
      <FieldError>Enter a time</FieldError>
    </TimeField>,
  );

  await expect
    .element(screen.getByRole("group", { name: "Reminder" }))
    .toHaveAccessibleDescription("In your time zone Enter a time");
});

test("gives its render props to `className` and `children`", async () => {
  const screen = await render(
    <TimeField
      className={({ isDisabled }) => (isDisabled ? "on" : "off")}
      data-testid="field"
      isDisabled
    >
      {({ isDisabled }) => <Label>{isDisabled ? "Closed" : "Open"}</Label>}
    </TimeField>,
  );

  await expect.element(screen.getByTestId("field")).toHaveClass("on");
  await expect.element(screen.getByText("Closed")).toBeVisible();
});

test("allows overriding its styles with `className`", async () => {
  const screen = await render(
    <TimeField aria-label="Reminder" data-testid="field" />,
  );
  const field = screen.getByTestId("field");
  await expect.element(field).toHaveClass("w-full");

  await screen.rerender(
    <TimeField aria-label="Reminder" className="w-64" data-testid="field" />,
  );

  await expect.element(field).toHaveClass("w-64");
  await expect.element(field).not.toHaveClass("w-full");
});

test("gives its ref to its root element", async () => {
  const ref = createRef<HTMLDivElement>();

  const screen = await render(
    <TimeField aria-label="Reminder" data-testid="field" ref={ref} />,
  );

  expect(ref.current).toBe(screen.getByTestId("field").element());
});

test("focuses its first part when its label is clicked", async () => {
  const screen = await render(
    <TimeField>
      <Label>Reminder</Label>
      <DateInput />
    </TimeField>,
  );

  await screen.getByText("Reminder").click();

  await expect
    .element(screen.getByRole("spinbutton", { name: /hour/ }))
    .toHaveFocus();
});

describe.each([
  { Example: TimeFieldWithReactHookForm, library: "React Hook Form" },
  { Example: TimeFieldWithTanStackForm, library: "TanStack Form" },
  { Example: TimeFieldWithConform, library: "Conform" },
  { Example: TimeFieldWithFormisch, library: "Formisch" },
  { Example: TimeFieldWithFormik, library: "Formik" },
])("with $library", ({ Example }) => {
  test("marks it required, and shows no error before it's submitted", async () => {
    const screen = await render(<Example />);
    const hour = screen.getByRole("spinbutton", { name: /hour/ });

    await hour.click();
    await userEvent.keyboard("0230p");
    await userEvent.keyboard("{Backspace>20/}");
    await userEvent.tab();

    await expect
      .element(screen.getByText("Enter a time"))
      .not.toBeInTheDocument();
    await expect.element(hour).toBeRequired();
    await expect.element(hour).not.toBeInvalid();
  });

  test("shows its error, focuses it and doesn't submit when a submit fails", async () => {
    const onSubmit = vi.fn();
    const screen = await render(<Example onSubmit={onSubmit} />);
    const hour = screen.getByRole("spinbutton", { name: /hour/ });

    await screen.getByRole("button", { name: "Save" }).click();

    await expect.element(screen.getByText("Enter a time")).toBeVisible();
    await expect
      .element(screen.getByRole("group", { name: "Daily reminder" }))
      .toHaveAccessibleDescription("Enter a time");
    await expect.element(hour).toBeInvalid();
    await expect.element(hour).toHaveFocus();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  test("focuses it again when another submit fails", async () => {
    const screen = await render(<Example />);
    const hour = screen.getByRole("spinbutton", { name: /hour/ });
    await screen.getByRole("button", { name: "Save" }).click();
    await expect.element(hour).toHaveFocus();

    await screen.getByRole("button", { name: "Save" }).click();

    await expect.element(hour).toHaveFocus();
  });

  test("clears its error as soon as it's fixed, and shows it again once it's broken", async () => {
    const screen = await render(<Example />);
    const hour = screen.getByRole("spinbutton", { name: /hour/ });
    await screen.getByRole("button", { name: "Save" }).click();
    await expect.element(screen.getByText("Enter a time")).toBeVisible();

    await userEvent.keyboard("0230p");

    await expect
      .element(screen.getByText("Enter a time"))
      .not.toBeInTheDocument();
    await expect.element(hour).not.toBeInvalid();

    await userEvent.keyboard("{Backspace>20/}");

    await expect.element(screen.getByText("Enter a time")).toBeVisible();
  });

  test("submits its value", async () => {
    const onSubmit = vi.fn();
    const screen = await render(<Example onSubmit={onSubmit} />);

    await screen.getByRole("spinbutton", { name: /hour/ }).click();
    await userEvent.keyboard("0230p");
    await screen.getByRole("button", { name: "Save" }).click();

    await expect
      .poll(() => onSubmit)
      .toHaveBeenCalledExactlyOnceWith({ time: halfPastTwo });
    await expect
      .element(screen.getByText("Enter a time"))
      .not.toBeInTheDocument();
  });

  test("submits its value once it's fixed after a failed submit", async () => {
    const onSubmit = vi.fn();
    const screen = await render(<Example onSubmit={onSubmit} />);
    await screen.getByRole("button", { name: "Save" }).click();
    await expect.element(screen.getByText("Enter a time")).toBeVisible();

    await userEvent.keyboard("0230p");
    await screen.getByRole("button", { name: "Save" }).click();

    await expect
      .poll(() => onSubmit)
      .toHaveBeenCalledExactlyOnceWith({ time: halfPastTwo });
  });
});
