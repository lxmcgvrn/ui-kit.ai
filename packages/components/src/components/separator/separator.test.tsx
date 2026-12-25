import { createRef } from "react";
import { expect, test } from "vitest";
import { render } from "vitest-browser-react";

import { Separator } from "./separator";

test("separates a column, or a row with `orientation`", async () => {
  const screen = await render(<Separator />);
  const separator = screen.getByRole("separator");
  await expect.element(separator).not.toHaveAttribute("aria-orientation");

  await screen.rerender(<Separator orientation="vertical" />);

  await expect
    .element(separator)
    .toHaveAttribute("aria-orientation", "vertical");
});

test("allows overriding its styles with `className`", async () => {
  const screen = await render(<Separator />);
  const separator = screen.getByRole("separator");
  await expect.element(separator).toHaveClass("border-lo-contrast");

  await screen.rerender(<Separator className="border-hi-contrast" />);

  await expect.element(separator).toHaveClass("border-hi-contrast");
  await expect.element(separator).not.toHaveClass("border-lo-contrast");
});

test("gives its ref to its root element", async () => {
  const ref = createRef<HTMLElement>();

  const screen = await render(<Separator ref={ref} />);

  expect(ref.current).toBe(screen.getByRole("separator").element());
});
