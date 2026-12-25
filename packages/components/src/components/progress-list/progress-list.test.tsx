import { createRef } from "react";
import { expect, test } from "vitest";
import { render } from "vitest-browser-react";

import { ProgressList, ProgressListItem } from "./progress-list";

const steps = (
  <>
    <ProgressListItem id="cart">Cart</ProgressListItem>
    <ProgressListItem id="payment">Payment</ProgressListItem>
    <ProgressListItem id="delivery">Delivery</ProgressListItem>
  </>
);

test("tells screen readers how far along each step is", async () => {
  const screen = await render(
    <ProgressList aria-label="Order" selectedKey="payment">
      {steps}
    </ProgressList>,
  );
  const list = screen.getByRole("list", { name: "Order" });

  await expect
    .element(list.getByRole("img", { name: /^Completed.*Cart/ }))
    .toBeVisible();
  await expect
    .element(list.getByRole("img", { name: /^Current.*Payment/ }))
    .toBeVisible();
  await expect
    .element(list.getByRole("img", { name: /^Not completed.*Delivery/ }))
    .toBeVisible();
});

test("shows a step's number until it's completed", async () => {
  const screen = await render(
    <ProgressList aria-label="Order" selectedKey="payment">
      {steps}
    </ProgressList>,
  );
  await expect.element(screen.getByText("2")).toBeVisible();

  await screen.rerender(
    <ProgressList aria-label="Order" selectedKey="delivery">
      {steps}
    </ProgressList>,
  );

  await expect.element(screen.getByText("2")).not.toBeInTheDocument();
  await expect.element(screen.getByText("3")).toBeVisible();
});

test("gives its render props to each step's `className` and `children`", async () => {
  const screen = await render(
    <ProgressList aria-label="Order" selectedKey="cart">
      <ProgressListItem
        className={({ isCurrent }) => (isCurrent ? "on" : "off")}
        id="cart"
      >
        {({ isCurrent }) => (isCurrent ? "Now" : "Later")}
      </ProgressListItem>
    </ProgressList>,
  );
  const item = screen.getByRole("listitem");

  await expect.element(item).toHaveClass("on");
  await expect.element(item).toMatchTextContent("Now");
});

test("allows overriding each part's styles with `className`", async () => {
  const parts = (className: Record<string, string> = {}) => (
    <ProgressList
      aria-label="Order"
      className={className.list}
      selectedKey="cart"
    >
      <ProgressListItem className={className.item} id="cart">
        Cart
      </ProgressListItem>
    </ProgressList>
  );
  const screen = await render(parts());
  const list = screen.getByRole("list");
  const item = screen.getByRole("listitem");
  await expect.element(list).toHaveClass("gap-2");
  await expect.element(item).toHaveClass("pt-2");

  await screen.rerender(parts({ item: "pt-4", list: "gap-4" }));

  await expect.element(list).toHaveClass("gap-4");
  await expect.element(list).not.toHaveClass("gap-2");
  await expect.element(item).toHaveClass("pt-4");
  await expect.element(item).not.toHaveClass("pt-2");
});

test("gives refs to each of its parts", async () => {
  const list = createRef<HTMLOListElement>();
  const item = createRef<HTMLLIElement>();

  const screen = await render(
    <ProgressList aria-label="Order" ref={list} selectedKey="cart">
      <ProgressListItem id="cart" ref={item}>
        Cart
      </ProgressListItem>
    </ProgressList>,
  );

  expect(list.current).toBe(screen.getByRole("list").element());
  expect(item.current).toBe(screen.getByRole("listitem").element());
});
