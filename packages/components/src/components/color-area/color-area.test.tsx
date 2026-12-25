import type { Color as RACColor } from "react-aria-components";

import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";

import { ColorArea } from "./color-area";

test("moves each of its channels with the arrow keys", async () => {
  const onChange = vi.fn<(color: RACColor) => void>();
  await render(
    <ColorArea
      aria-label="Accent"
      defaultValue="hsb(226, 50%, 50%)"
      onChange={onChange}
      xChannel="saturation"
      yChannel="brightness"
    />,
  );

  await userEvent.tab();
  await userEvent.keyboard("{ArrowRight}{ArrowDown}");

  expect(onChange.mock.lastCall?.[0].toString("hsb")).toBe(
    "hsb(226, 51%, 49%)",
  );
});

test("shows a new `value`", async () => {
  const screen = await render(
    <ColorArea
      aria-label="Accent"
      value="hsb(226, 50%, 50%)"
      xChannel="saturation"
    />,
  );

  await screen.rerender(
    <ColorArea
      aria-label="Accent"
      value="hsb(226, 70%, 50%)"
      xChannel="saturation"
    />,
  );

  await expect.element(screen.getByRole("slider").first()).toHaveValue("70");
});

test("can't be moved when disabled", async () => {
  const screen = await render(<ColorArea aria-label="Accent" isDisabled />);

  await expect.element(screen.getByRole("slider").first()).toBeDisabled();
});

test("gives its render props to `className`", async () => {
  const screen = await render(
    <ColorArea
      aria-label="Accent"
      className={({ isDisabled }) => (isDisabled ? "on" : "off")}
      data-testid="root"
      isDisabled
    />,
  );

  await expect.element(screen.getByTestId("root")).toHaveClass("on");
});

test("allows overriding its styles with `className`", async () => {
  const screen = await render(
    <ColorArea aria-label="Accent" data-testid="root" />,
  );
  const root = screen.getByTestId("root");
  await expect.element(root).toHaveClass("w-full");

  await screen.rerender(
    <ColorArea aria-label="Accent" className="w-32" data-testid="root" />,
  );

  await expect.element(root).toHaveClass("w-32");
  await expect.element(root).not.toHaveClass("w-full");
});

test("gives its ref to its root element", async () => {
  const ref = createRef<HTMLDivElement>();

  const screen = await render(
    <ColorArea aria-label="Accent" data-testid="root" ref={ref} />,
  );

  expect(ref.current).toBe(screen.getByTestId("root").element());
});
