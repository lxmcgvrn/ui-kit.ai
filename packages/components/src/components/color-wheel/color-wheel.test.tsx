import type { Color as RACColor } from "react-aria-components";

import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";

import { ColorWheel } from "./color-wheel";

test("moves its hue with the arrow keys", async () => {
  const onChange = vi.fn<(color: RACColor) => void>();
  const screen = await render(
    <ColorWheel
      aria-label="Accent"
      defaultValue="hsl(100, 100%, 50%)"
      onChange={onChange}
    />,
  );
  const slider = screen.getByRole("slider", { name: "Accent" });
  await expect.element(slider).toHaveValue("100");

  await userEvent.tab();
  await userEvent.keyboard("{ArrowRight}");

  await expect.element(slider).toHaveValue("101");
  expect(onChange.mock.lastCall?.[0].getChannelValue("hue")).toBe(101);
});

test("shows a new `value`", async () => {
  const screen = await render(
    <ColorWheel aria-label="Accent" value="hsl(100, 100%, 50%)" />,
  );

  await screen.rerender(
    <ColorWheel aria-label="Accent" value="hsl(200, 100%, 50%)" />,
  );

  await expect.element(screen.getByRole("slider")).toHaveValue("200");
});

test("can't be moved when disabled", async () => {
  const screen = await render(<ColorWheel aria-label="Accent" isDisabled />);

  await expect.element(screen.getByRole("slider")).toBeDisabled();
});

test("gives its render props to `className`", async () => {
  const screen = await render(
    <ColorWheel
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
    <ColorWheel aria-label="Accent" data-testid="root" />,
  );
  const root = screen.getByTestId("root");
  await expect.element(root).toHaveClass("w-fit");

  await screen.rerender(
    <ColorWheel aria-label="Accent" className="w-32" data-testid="root" />,
  );

  await expect.element(root).toHaveClass("w-32");
  await expect.element(root).not.toHaveClass("w-fit");
});

test("gives its ref to its root element", async () => {
  const ref = createRef<HTMLDivElement>();

  const screen = await render(
    <ColorWheel aria-label="Accent" data-testid="root" ref={ref} />,
  );

  expect(ref.current).toBe(screen.getByTestId("root").element());
});
