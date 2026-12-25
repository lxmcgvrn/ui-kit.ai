import { parseDate } from "@internationalized/date";
import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";

import { DateInput } from "../date-input/date-input";
import { Description } from "../description/description";
import { FieldError } from "../field-error/field-error";
import { Label } from "../label/label";
import { DateField } from "./date-field";

const june9 = parseDate("2026-06-09");

test("has an input of its own when it has no children", async () => {
  const screen = await render(
    <DateField aria-label="Release" defaultValue={june9} />,
  );

  await expect
    .element(screen.getByRole("group", { name: "Release" }))
    .toHaveTextContent("6/9/2026");
});

test("reports the date a user types", async () => {
  const onChange = vi.fn();
  await render(<DateField aria-label="Release" onChange={onChange} />);

  await userEvent.tab();
  await userEvent.keyboard("06092026");

  expect(onChange).toHaveBeenLastCalledWith(june9);
});

test.each([{ isDisabled: true }, { isReadOnly: true }])(
  "can't be changed with %o",
  async (props) => {
    const screen = await render(
      <DateField aria-label="Release" defaultValue={june9} {...props} />,
    );

    await userEvent.tab();
    await userEvent.keyboard("{ArrowUp}");

    await expect
      .element(screen.getByRole("group", { name: "Release" }))
      .toHaveTextContent("6/9/2026");
  },
);

test("is described by its description and its error", async () => {
  const screen = await render(
    <DateField isInvalid>
      <Label>Release</Label>
      <DateInput />
      <Description>In your time zone</Description>
      <FieldError>Enter a date</FieldError>
    </DateField>,
  );

  await expect
    .element(screen.getByRole("group", { name: "Release" }))
    .toHaveAccessibleDescription("In your time zone Enter a date");
});

test("gives its render props to `className` and `children`", async () => {
  const screen = await render(
    <DateField
      className={({ isDisabled }) => (isDisabled ? "on" : "off")}
      data-testid="field"
      isDisabled
    >
      {({ isDisabled }) => <Label>{isDisabled ? "Closed" : "Open"}</Label>}
    </DateField>,
  );

  await expect.element(screen.getByTestId("field")).toHaveClass("on");
  await expect.element(screen.getByText("Closed")).toBeVisible();
});

test("allows overriding its styles with `className`", async () => {
  const screen = await render(
    <DateField aria-label="Release" data-testid="field" />,
  );
  const field = screen.getByTestId("field");
  await expect.element(field).toHaveClass("w-full");

  await screen.rerender(
    <DateField aria-label="Release" className="w-64" data-testid="field" />,
  );

  await expect.element(field).toHaveClass("w-64");
  await expect.element(field).not.toHaveClass("w-full");
});

test("gives its ref to its root element", async () => {
  const ref = createRef<HTMLDivElement>();

  const screen = await render(
    <DateField aria-label="Release" data-testid="field" ref={ref} />,
  );

  expect(ref.current).toBe(screen.getByTestId("field").element());
});

test("focuses its first part when its label is clicked", async () => {
  const screen = await render(
    <DateField>
      <Label>Release</Label>
      <DateInput />
    </DateField>,
  );

  await screen.getByText("Release").click();

  await expect
    .element(screen.getByRole("spinbutton", { name: /month/ }))
    .toHaveFocus();
});
