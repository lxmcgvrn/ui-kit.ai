import { parseTime } from "@internationalized/date";
import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";

import { DateInput } from "../date-input/date-input";
import { Description } from "../description/description";
import { FieldError } from "../field-error/field-error";
import { Label } from "../label/label";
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
