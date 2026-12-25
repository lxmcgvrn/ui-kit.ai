import { createRef } from "react";
import { expect, test } from "vitest";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";

import { Button } from "../button/button";
import { Separator } from "../separator/separator";
import { ToggleButtonGroup } from "../toggle-button-group/toggle-button-group";
import { ToggleButton } from "../toggle-button/toggle-button";
import { Toolbar } from "./toolbar";

const children = (
  <>
    <ToggleButtonGroup aria-label="Text style" data-testid="group">
      <ToggleButton id="bold">Bold</ToggleButton>
    </ToggleButtonGroup>
    <Separator />
    <Button>Undo</Button>
  </>
);

test.each([
  { key: "{ArrowRight}", orientation: "horizontal" },
  { key: "{ArrowDown}", orientation: "vertical" },
] as const)(
  "moves between its controls with $key when $orientation",
  async ({ key, orientation }) => {
    const screen = await render(
      <Toolbar aria-label="Formatting" orientation={orientation}>
        {children}
      </Toolbar>,
    );
    await expect
      .element(screen.getByRole("toolbar", { name: "Formatting" }))
      .toBeVisible();

    await userEvent.tab();
    await userEvent.keyboard(key);

    await expect
      .element(screen.getByRole("button", { name: "Undo" }))
      .toHaveFocus();
  },
);

test("turns its groups the same way as itself, and its separators across it", async () => {
  const screen = await render(
    <Toolbar aria-label="Formatting">{children}</Toolbar>,
  );
  const group = screen.getByTestId("group");
  const separator = screen.getByRole("separator");
  await expect.element(group).toHaveAttribute("data-orientation", "horizontal");
  await expect
    .element(separator)
    .toHaveAttribute("aria-orientation", "vertical");

  await screen.rerender(
    <Toolbar aria-label="Formatting" orientation="vertical">
      {children}
    </Toolbar>,
  );

  await expect.element(group).toHaveAttribute("data-orientation", "vertical");
  await expect.element(separator).not.toHaveAttribute("aria-orientation");
});

test("gives its render props to `className` and `children`", async () => {
  const screen = await render(
    <Toolbar
      aria-label="Formatting"
      className={({ orientation }) => orientation}
      orientation="vertical"
    >
      {({ orientation }) => orientation}
    </Toolbar>,
  );
  const toolbar = screen.getByRole("toolbar");

  await expect.element(toolbar).toHaveTextContent("vertical");
  await expect.element(toolbar).toHaveClass("vertical");
});

test("allows overriding its styles with `className`", async () => {
  const screen = await render(<Toolbar aria-label="Formatting" />);
  const toolbar = screen.getByRole("toolbar");
  await expect.element(toolbar).toHaveClass("w-fit");

  await screen.rerender(<Toolbar aria-label="Formatting" className="w-full" />);

  await expect.element(toolbar).toHaveClass("w-full");
  await expect.element(toolbar).not.toHaveClass("w-fit");
});

test("gives its ref to its root element", async () => {
  const ref = createRef<HTMLDivElement>();

  const screen = await render(<Toolbar aria-label="Formatting" ref={ref} />);

  expect(ref.current).toBe(screen.getByRole("toolbar").element());
});
