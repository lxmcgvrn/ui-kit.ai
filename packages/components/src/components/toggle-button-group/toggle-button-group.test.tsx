import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";

import { ToggleButton } from "../toggle-button/toggle-button";
import { ToggleButtonGroup } from "./toggle-button-group";

const children = (
  <>
    <ToggleButton id="day">Day</ToggleButton>
    <ToggleButton id="week">Week</ToggleButton>
  </>
);

test("turns on one button at a time", async () => {
  const onSelectionChange = vi.fn();
  const screen = await render(
    <ToggleButtonGroup
      aria-label="View"
      defaultSelectedKeys={["day"]}
      onSelectionChange={onSelectionChange}
    >
      {children}
    </ToggleButtonGroup>,
  );
  const group = screen.getByRole("radiogroup", { name: "View" });
  const day = group.getByRole("radio", { name: "Day" });
  const week = group.getByRole("radio", { name: "Week" });
  await expect.element(day).toBeChecked();

  await week.click();

  await expect.element(week).toBeChecked();
  await expect.element(day).not.toBeChecked();
  expect(onSelectionChange).toHaveBeenCalledExactlyOnceWith(new Set(["week"]));
});

test("turns on any number of buttons with `selectionMode`", async () => {
  const onSelectionChange = vi.fn();
  const screen = await render(
    <ToggleButtonGroup
      aria-label="View"
      defaultSelectedKeys={["day"]}
      onSelectionChange={onSelectionChange}
      selectionMode="multiple"
    >
      {children}
    </ToggleButtonGroup>,
  );

  await screen.getByRole("button", { name: "Week" }).click();

  expect(onSelectionChange).toHaveBeenCalledExactlyOnceWith(
    new Set(["day", "week"]),
  );
});

test("moves between its buttons with the arrow keys", async () => {
  const screen = await render(
    <ToggleButtonGroup aria-label="View">{children}</ToggleButtonGroup>,
  );

  await userEvent.tab();
  await userEvent.keyboard("{ArrowRight}");

  await expect
    .element(screen.getByRole("radio", { name: "Week" }))
    .toHaveFocus();
});

test("shows a new `selectedKeys`", async () => {
  const screen = await render(
    <ToggleButtonGroup aria-label="View" selectedKeys={["day"]}>
      {children}
    </ToggleButtonGroup>,
  );

  await screen.rerender(
    <ToggleButtonGroup aria-label="View" selectedKeys={["week"]}>
      {children}
    </ToggleButtonGroup>,
  );

  await expect
    .element(screen.getByRole("radio", { name: "Week" }))
    .toBeChecked();
});

test("disables its buttons with `isDisabled`", async () => {
  const screen = await render(
    <ToggleButtonGroup aria-label="View" isDisabled>
      {children}
    </ToggleButtonGroup>,
  );

  await expect
    .element(screen.getByRole("radio", { name: "Day" }))
    .toBeDisabled();
});

test("gives its render props to `className` and `children`", async () => {
  const screen = await render(
    <ToggleButtonGroup
      aria-label="View"
      className={({ isDisabled }) => (isDisabled ? "on" : "off")}
      isDisabled
    >
      {({ isDisabled }) => (isDisabled ? "Disabled" : "Enabled")}
    </ToggleButtonGroup>,
  );
  const group = screen.getByRole("radiogroup");

  await expect.element(group).toHaveTextContent("Disabled");
  await expect.element(group).toHaveClass("on");
});

test("allows overriding its styles with `className`", async () => {
  const screen = await render(<ToggleButtonGroup aria-label="View" />);
  const group = screen.getByRole("radiogroup");
  await expect.element(group).toHaveClass("w-fit");

  await screen.rerender(
    <ToggleButtonGroup aria-label="View" className="w-full" />,
  );

  await expect.element(group).toHaveClass("w-full");
  await expect.element(group).not.toHaveClass("w-fit");
});

test("gives its ref to its root element", async () => {
  const ref = createRef<HTMLDivElement>();

  const screen = await render(
    <ToggleButtonGroup aria-label="View" ref={ref} />,
  );

  expect(ref.current).toBe(screen.getByRole("radiogroup").element());
});
