import { parseDate } from "@internationalized/date";
import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";

import { DateField } from "../date-field/date-field";
import { Label } from "../label/label";
import { DateInput } from "./date-input";

const june9 = parseDate("2026-06-09");

test("takes its name and date from its field, and reports what is typed", async () => {
  const onChange = vi.fn();
  const screen = await render(
    <DateField defaultValue={june9} onChange={onChange}>
      <Label>Release</Label>
      <DateInput />
    </DateField>,
  );
  const input = screen.getByRole("group", { name: "Release" });
  await expect.element(input).toHaveTextContent("6/9/2026");

  await userEvent.tab();
  await userEvent.keyboard("07");

  await expect.element(input).toHaveTextContent("7/9/2026");
  expect(onChange).toHaveBeenLastCalledWith(parseDate("2026-07-09"));
});

test("can't be typed in when its field is disabled", async () => {
  const screen = await render(
    <DateField aria-label="Release" isDisabled>
      <DateInput />
    </DateField>,
  );

  await expect
    .element(screen.getByRole("spinbutton", { name: /month/ }))
    .toHaveAttribute("aria-disabled", "true");
});

test("focuses its first part when its ref is focused", async () => {
  const ref = createRef<HTMLDivElement>();
  const screen = await render(
    <DateField aria-label="Release">
      <DateInput ref={ref} />
    </DateField>,
  );

  ref.current?.focus();

  await expect
    .element(screen.getByRole("spinbutton", { name: /month/ }))
    .toHaveFocus();
});

test("gives its render props to `className`", async () => {
  const screen = await render(
    <DateField aria-label="Release">
      <DateInput
        className={({ isFocusWithin }) => (isFocusWithin ? "on" : "off")}
      />
    </DateField>,
  );
  await expect.element(screen.getByRole("group")).toHaveClass("off");

  await userEvent.tab();

  await expect.element(screen.getByRole("group")).toHaveClass("on");
});

test("allows overriding its styles with `className`", async () => {
  const field = (className?: string) => (
    <DateField aria-label="Release">
      <DateInput className={className} />
    </DateField>
  );
  const screen = await render(field());
  const input = screen.getByRole("group");
  await expect.element(input).toHaveClass("px-3");

  await screen.rerender(field("px-2"));

  await expect.element(input).toHaveClass("px-2");
  await expect.element(input).not.toHaveClass("px-3");
});

test("gives its ref to its root element", async () => {
  const ref = createRef<HTMLDivElement>();

  const screen = await render(
    <DateField aria-label="Release">
      <DateInput ref={ref} />
    </DateField>,
  );

  expect(ref.current).toBe(screen.getByRole("group").element());
});
