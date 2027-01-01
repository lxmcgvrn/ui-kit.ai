import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { render } from "vitest-browser-react";

import { ToggleButton } from "./toggle-button";
import "../../test/screenshot.css";

test("turns on and off when pressed", async () => {
  const onChange = vi.fn();
  const screen = await render(
    <ToggleButton onChange={onChange}>Pin</ToggleButton>,
  );
  const button = screen.getByRole("button", { name: "Pin" });
  await expect.element(button).toHaveAttribute("aria-pressed", "false");

  await button.click();
  await expect.element(button).toHaveAttribute("aria-pressed", "true");

  await button.click();
  await expect.element(button).toHaveAttribute("aria-pressed", "false");
  expect(onChange.mock.calls).toEqual([[true], [false]]);
});

test("shows a new `isSelected`", async () => {
  const screen = await render(
    <ToggleButton isSelected={false}>Pin</ToggleButton>,
  );

  await screen.rerender(<ToggleButton isSelected>Pin</ToggleButton>);

  await expect
    .element(screen.getByRole("button"))
    .toHaveAttribute("aria-pressed", "true");
});

test("can't be pressed when disabled", async () => {
  const onChange = vi.fn();
  const screen = await render(
    <ToggleButton isDisabled onChange={onChange}>
      Pin
    </ToggleButton>,
  );

  await screen.getByRole("button").click({ force: true });

  expect(onChange).not.toHaveBeenCalled();
});

test("gives its render props to `className` and `children`", async () => {
  const screen = await render(
    <ToggleButton
      className={({ isSelected }) => (isSelected ? "on" : "off")}
      defaultSelected
    >
      {({ isSelected }) => (isSelected ? "Pinned" : "Pin")}
    </ToggleButton>,
  );
  const button = screen.getByRole("button");

  await expect.element(button).toHaveTextContent("Pinned");
  await expect.element(button).toHaveClass("on");
});

test("allows overriding its styles with `className`", async () => {
  const screen = await render(<ToggleButton>Pin</ToggleButton>);
  const button = screen.getByRole("button");
  await expect.element(button).toHaveStyle({ paddingInline: "16px" });

  await screen.rerender(<ToggleButton className="px-8">Pin</ToggleButton>);

  await expect.element(button).toHaveStyle({ paddingInline: "32px" });
});

test("gives its ref to its root element", async () => {
  const ref = createRef<HTMLButtonElement>();

  const screen = await render(<ToggleButton ref={ref}>Pin</ToggleButton>);

  expect(ref.current).toBe(screen.getByRole("button").element());
});
