import { parseDate } from "@internationalized/date";
import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";

import { Description } from "../description/description";
import { FieldError } from "../field-error/field-error";
import { Label } from "../label/label";
import { DateField, DateInput } from "./date-field";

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

test("gives each part's render props to `className` and `children`", async () => {
  const state = ({ isDisabled }: { isDisabled: boolean }) =>
    isDisabled ? "on" : "off";
  const screen = await render(
    <DateField className={state} data-testid="field" isDisabled>
      {({ isDisabled }) => (
        <>
          <Label>{isDisabled ? "Closed" : "Open"}</Label>
          <DateInput className={state} />
        </>
      )}
    </DateField>,
  );

  await expect.element(screen.getByTestId("field")).toHaveClass("on");
  await expect
    .element(screen.getByRole("group", { name: "Closed" }))
    .toHaveClass("on");
});

test("allows overriding each part's styles with `className`", async () => {
  const parts = (className: Record<string, string> = {}) => (
    <DateField
      aria-label="Release"
      className={className.field}
      data-testid="field"
    >
      <DateInput className={className.input} />
    </DateField>
  );
  const screen = await render(parts());
  const field = screen.getByTestId("field");
  const input = screen.getByRole("group");
  await expect.element(field).toHaveClass("w-full");
  await expect.element(input).toHaveClass("px-3");

  await screen.rerender(parts({ field: "w-64", input: "px-2" }));

  await expect.element(field).toHaveClass("w-64");
  await expect.element(field).not.toHaveClass("w-full");
  await expect.element(input).toHaveClass("px-2");
  await expect.element(input).not.toHaveClass("px-3");
});

test("gives refs to each of its parts", async () => {
  const field = createRef<HTMLDivElement>();
  const input = createRef<HTMLDivElement>();

  const screen = await render(
    <DateField aria-label="Release" data-testid="field" ref={field}>
      <DateInput ref={input} />
    </DateField>,
  );

  expect(field.current).toBe(screen.getByTestId("field").element());
  expect(input.current).toBe(screen.getByRole("group").element());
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
