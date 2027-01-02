import { createRef } from "react";
import { expect, test } from "vitest";
import { render } from "vitest-browser-react";

import { ItemIcon } from "./item-icon";

test("shows its icon", async () => {
  const screen = await render(
    <ItemIcon>
      <svg aria-label="Apple" role="img" />
    </ItemIcon>,
  );

  await expect
    .element(screen.getByRole("img", { name: "Apple" }))
    .toBeInTheDocument();
});

test("allows overriding its styles with `className`, and passes on its other props", async () => {
  const screen = await render(<ItemIcon data-testid="item-icon" />);
  const itemIcon = screen.getByTestId("item-icon");
  await expect.element(itemIcon).toHaveClass("size-8");

  await screen.rerender(
    <ItemIcon className="size-6" data-testid="item-icon" />,
  );

  await expect.element(itemIcon).toHaveClass("size-6");
  await expect.element(itemIcon).not.toHaveClass("size-8");
});

test("gives its ref to its root element", async () => {
  const ref = createRef<HTMLDivElement>();

  const screen = await render(<ItemIcon data-testid="item-icon" ref={ref} />);

  expect(ref.current).toBe(screen.getByTestId("item-icon").element());
});
