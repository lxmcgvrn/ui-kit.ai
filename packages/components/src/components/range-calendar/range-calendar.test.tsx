import { parseDate } from "@internationalized/date";
import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { render } from "vitest-browser-react";

import {
  RangeCalendar,
  RangeCalendarGrid,
  RangeCalendarHeader,
} from "./range-calendar";

const june = parseDate("2026-06-01");

test("picks the first and last day of a range", async () => {
  const onChange = vi.fn();
  const screen = await render(
    <RangeCalendar
      aria-label="Release"
      defaultFocusedValue={june}
      onChange={onChange}
    />,
  );

  await screen.getByRole("button", { name: /June 9, 2026/ }).click();
  await screen.getByRole("button", { name: /June 18, 2026/ }).click();

  await expect
    .element(
      screen.getByRole("gridcell", {
        name: /June 12, 2026/,
        selected: true,
      }),
    )
    .toBeVisible();
  expect(onChange).toHaveBeenCalledExactlyOnceWith({
    end: parseDate("2026-06-18"),
    start: parseDate("2026-06-09"),
  });
});

test("keeps the focus under the pointer while a range is picked", async () => {
  const screen = await render(
    <RangeCalendar aria-label="Release" defaultFocusedValue={june} />,
  );
  const lastDay = screen.getByRole("button", { name: /June 25, 2026/ });

  await screen.getByRole("button", { name: /June 18, 2026/ }).click();
  await screen.getByRole("button", { name: /June 9, 2026/ }).hover();
  await lastDay.hover();

  await expect.element(lastDay).toHaveFocus();
});

test("names the month it shows, and changes it with its buttons", async () => {
  const screen = await render(
    <RangeCalendar aria-label="Release" defaultFocusedValue={june} />,
  );
  await expect.element(screen.getByText("June 2026")).toBeVisible();

  // React Aria adds a second one, only for screen readers, below the grid.
  await screen.getByRole("button", { name: "Next" }).first().click();
  await expect.element(screen.getByText("July 2026")).toBeVisible();

  await screen.getByRole("button", { name: "Previous" }).click();
  await expect.element(screen.getByText("June 2026")).toBeVisible();
});

test("shows a grid for each of several months", async () => {
  const screen = await render(
    <RangeCalendar
      aria-label="Release"
      defaultFocusedValue={june}
      visibleDuration={{ months: 2 }}
    >
      <RangeCalendarGrid />
      <RangeCalendarGrid offset={{ months: 1 }} />
    </RangeCalendar>,
  );

  await expect
    .element(screen.getByRole("grid", { name: /June 2026/ }))
    .toBeVisible();
  await expect
    .element(screen.getByRole("grid", { name: /July 2026/ }))
    .toBeVisible();
});

test("can't be changed with `isDisabled`", async () => {
  const screen = await render(
    <RangeCalendar
      aria-label="Release"
      defaultFocusedValue={june}
      isDisabled
    />,
  );

  await expect
    .element(screen.getByRole("button", { name: "Next" }).first())
    .toBeDisabled();
  await expect
    .element(screen.getByRole("button", { name: /June 9, 2026/ }))
    .toHaveAttribute("aria-disabled", "true");
});

test("gives its render props to `className` and `children`", async () => {
  const screen = await render(
    <RangeCalendar
      aria-label="Release"
      className={({ isDisabled }) => (isDisabled ? "on" : "off")}
      data-testid="calendar"
      isDisabled
    >
      {({ isDisabled }) => <p>{isDisabled ? "Closed" : "Open"}</p>}
    </RangeCalendar>,
  );

  await expect.element(screen.getByTestId("calendar")).toHaveClass("on");
  await expect.element(screen.getByText("Closed")).toBeVisible();
});

test("allows overriding each part's styles with `className`", async () => {
  const parts = (className: Record<string, string> = {}) => (
    <RangeCalendar
      aria-label="Release"
      className={className.calendar}
      data-testid="calendar"
    >
      <RangeCalendarHeader className={className.header} data-testid="header" />
      <RangeCalendarGrid className={className.grid} />
    </RangeCalendar>
  );
  const screen = await render(parts());
  const calendar = screen.getByTestId("calendar");
  const header = screen.getByTestId("header");
  const grid = screen.getByRole("grid");
  await expect.element(calendar).toHaveClass("w-fit");
  await expect.element(header).toHaveClass("absolute");
  await expect.element(grid).toHaveClass("border-separate");

  await screen.rerender(
    parts({ calendar: "w-full", grid: "border-collapse", header: "static" }),
  );

  await expect.element(calendar).toHaveClass("w-full");
  await expect.element(calendar).not.toHaveClass("w-fit");
  await expect.element(header).toHaveClass("static");
  await expect.element(header).not.toHaveClass("absolute");
  await expect.element(grid).toHaveClass("border-collapse");
  await expect.element(grid).not.toHaveClass("border-separate");
});

test("gives refs to each of its parts", async () => {
  const calendar = createRef<HTMLDivElement>();
  const header = createRef<HTMLElement>();
  const grid = createRef<HTMLTableElement>();

  const screen = await render(
    <RangeCalendar aria-label="Release" data-testid="calendar" ref={calendar}>
      <RangeCalendarHeader data-testid="header" ref={header} />
      <RangeCalendarGrid ref={grid} />
    </RangeCalendar>,
  );

  expect(calendar.current).toBe(screen.getByTestId("calendar").element());
  expect(header.current).toBe(screen.getByTestId("header").element());
  expect(grid.current).toBe(screen.getByRole("grid").element());
});
