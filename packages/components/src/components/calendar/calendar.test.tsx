import { parseDate } from "@internationalized/date";
import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { render } from "vitest-browser-react";

import { Calendar, CalendarGrid, CalendarHeader } from "./calendar";
import CalendarMonthAndYear from "./examples/month-and-year";

const june = parseDate("2026-06-01");

test("picks a day", async () => {
  const onChange = vi.fn();
  const screen = await render(
    <Calendar
      aria-label="Release"
      defaultFocusedValue={june}
      onChange={onChange}
    />,
  );

  await screen.getByRole("button", { name: /June 9, 2026/ }).click();

  await expect
    .element(
      screen.getByRole("gridcell", { name: /June 9, 2026/, selected: true }),
    )
    .toBeVisible();
  expect(onChange).toHaveBeenCalledExactlyOnceWith(parseDate("2026-06-09"));
});

test("picks several days with `selectionMode`", async () => {
  const onChange = vi.fn();
  const screen = await render(
    <Calendar
      aria-label="Release"
      defaultValue={[parseDate("2026-06-04")]}
      onChange={onChange}
      selectionMode="multiple"
    />,
  );

  await screen.getByRole("button", { name: /June 18, 2026/ }).click();

  expect(onChange).toHaveBeenCalledExactlyOnceWith([
    parseDate("2026-06-04"),
    parseDate("2026-06-18"),
  ]);
});

test("can't pick a day outside its `minValue` and `maxValue`", async () => {
  const onChange = vi.fn();
  const screen = await render(
    <Calendar
      aria-label="Release"
      maxValue={parseDate("2026-06-26")}
      minValue={parseDate("2026-06-08")}
      onChange={onChange}
    />,
  );

  await screen
    .getByRole("button", { name: /June 5, 2026/ })
    .click({ force: true });

  expect(onChange).not.toHaveBeenCalled();
});

test("names the month it shows, and changes it with its buttons", async () => {
  const screen = await render(
    <Calendar aria-label="Release" defaultFocusedValue={june} />,
  );
  await expect.element(screen.getByText("June 2026")).toBeVisible();

  // React Aria adds a second one, only for screen readers, below the grid.
  await screen.getByRole("button", { name: "Next" }).first().click();
  await expect.element(screen.getByText("July 2026")).toBeVisible();

  await screen.getByRole("button", { name: "Previous" }).click();
  await expect.element(screen.getByText("June 2026")).toBeVisible();
});

test("shows the month of a date set from outside, and stays on the month a user moves to", async () => {
  const calendar = (date: string) => (
    <Calendar aria-label="Release" value={parseDate(date)} />
  );
  const screen = await render(calendar("2026-06-18"));

  await screen.rerender(calendar("2026-09-18"));
  await expect
    .element(screen.getByRole("grid", { name: /September 2026/ }))
    .toBeVisible();

  await screen.getByRole("button", { name: "Next" }).first().click();
  await screen.rerender(calendar("2026-09-18"));
  await expect
    .element(screen.getByRole("grid", { name: /October 2026/ }))
    .toBeVisible();
});

test("shows a grid for each of several months", async () => {
  const screen = await render(
    <Calendar
      aria-label="Release"
      defaultFocusedValue={june}
      visibleDuration={{ months: 2 }}
    >
      <CalendarGrid />
      <CalendarGrid offset={{ months: 1 }} />
    </Calendar>,
  );

  await expect
    .element(screen.getByRole("grid", { name: /June 2026/ }))
    .toBeVisible();
  await expect
    .element(screen.getByRole("grid", { name: /July 2026/ }))
    .toBeVisible();
  await expect.element(screen.getByText("July 2026")).toBeVisible();
});

test("can't be changed with `isDisabled`", async () => {
  const screen = await render(
    <Calendar aria-label="Release" defaultFocusedValue={june} isDisabled />,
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
    <Calendar
      aria-label="Release"
      className={({ isDisabled }) => (isDisabled ? "on" : "off")}
      data-testid="calendar"
      isDisabled
    >
      {({ isDisabled }) => <p>{isDisabled ? "Closed" : "Open"}</p>}
    </Calendar>,
  );

  await expect.element(screen.getByTestId("calendar")).toHaveClass("on");
  await expect.element(screen.getByText("Closed")).toBeVisible();
});

test("allows overriding each part's styles with `className`", async () => {
  const parts = (className: Record<string, string> = {}) => (
    <Calendar
      aria-label="Release"
      className={className.calendar}
      data-testid="calendar"
    >
      <CalendarHeader className={className.header} data-testid="header" />
      <CalendarGrid className={className.grid} />
    </Calendar>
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
    <Calendar aria-label="Release" data-testid="calendar" ref={calendar}>
      <CalendarHeader data-testid="header" ref={header} />
      <CalendarGrid ref={grid} />
    </Calendar>,
  );

  expect(calendar.current).toBe(screen.getByTestId("calendar").element());
  expect(header.current).toBe(screen.getByTestId("header").element());
  expect(grid.current).toBe(screen.getByRole("grid").element());
});

test("jumps to another month and year with their pickers", async () => {
  const screen = await render(<CalendarMonthAndYear />);

  await screen.getByRole("button", { name: /^1994/ }).click();
  await screen.getByRole("option", { name: "1995" }).click();

  await expect.element(screen.getByText("June 1995")).toBeInTheDocument();
});
