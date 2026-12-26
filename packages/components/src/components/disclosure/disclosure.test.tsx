import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";

import { Link } from "../link/link";
import { Disclosure, DisclosureButton, DisclosurePanel } from "./disclosure";
import DisclosureShowMore from "./examples/show-more";

const children = (
  <>
    <DisclosureButton>Details</DisclosureButton>
    <DisclosurePanel>Fixes the build.</DisclosurePanel>
  </>
);

test("shows and hides its panel when its button is pressed", async () => {
  const onExpandedChange = vi.fn();
  const screen = await render(
    <Disclosure onExpandedChange={onExpandedChange}>{children}</Disclosure>,
  );
  const button = screen.getByRole("button", { name: "Details" });
  await expect.element(button).toHaveAttribute("aria-expanded", "false");
  await expect.element(screen.getByText("Fixes the build.")).not.toBeVisible();

  await button.click();
  await expect.element(button).toHaveAttribute("aria-expanded", "true");
  await expect.element(screen.getByText("Fixes the build.")).toBeVisible();
  expect(onExpandedChange).toHaveBeenLastCalledWith(true);

  await button.click();
  await expect.element(screen.getByText("Fixes the build.")).not.toBeVisible();
  expect(onExpandedChange).toHaveBeenLastCalledWith(false);
});

test("starts open with `defaultExpanded`", async () => {
  const screen = await render(
    <Disclosure defaultExpanded>{children}</Disclosure>,
  );

  await expect.element(screen.getByText("Fixes the build.")).toBeVisible();
});

test("opens with a button of your own, in its show more example", async () => {
  const screen = await render(<DisclosureShowMore />);
  const more = screen.getByText(/^Every component works/);
  await expect.element(more).not.toBeVisible();

  await screen.getByRole("button", { name: "Show more" }).click();
  await expect.element(more).toBeVisible();

  await screen.getByRole("button", { name: "Show less" }).click();
  await expect.element(more).not.toBeVisible();
});

test("can't be opened when disabled", async () => {
  const screen = await render(<Disclosure isDisabled>{children}</Disclosure>);

  await expect.element(screen.getByRole("button")).toBeDisabled();
});

test("gives each part's render props to `className`", async () => {
  const screen = await render(
    <Disclosure
      className={({ isExpanded }) => (isExpanded ? "on" : "off")}
      data-testid="disclosure"
      defaultExpanded
      isDisabled
    >
      <DisclosureButton
        className={({ isDisabled }) => (isDisabled ? "on" : "off")}
      >
        Details
      </DisclosureButton>
      <DisclosurePanel
        className={({ isFocusVisibleWithin }) =>
          isFocusVisibleWithin ? "on" : "off"
        }
      >
        <Link href="/changelog">Changelog</Link>
      </DisclosurePanel>
    </Disclosure>,
  );

  await expect.element(screen.getByTestId("disclosure")).toHaveClass("on");
  await expect.element(screen.getByRole("button")).toHaveClass("on");

  await userEvent.tab();

  await expect.element(screen.getByRole("group")).toHaveClass("on");
});

test("allows overriding each part's styles with `className`", async () => {
  const parts = (className: Record<string, string> = {}) => (
    <Disclosure
      className={className.disclosure}
      data-testid="disclosure"
      defaultExpanded
    >
      <DisclosureButton className={className.button}>Details</DisclosureButton>
      <DisclosurePanel className={className.panel}>
        Fixes the build.
      </DisclosurePanel>
    </Disclosure>
  );
  const screen = await render(parts());
  const disclosure = screen.getByTestId("disclosure");
  const button = screen.getByRole("button");
  const panel = screen.getByRole("group");
  await expect.element(disclosure).toHaveClass("w-full");
  await expect.element(button).toHaveClass("w-full");
  await expect.element(panel).toHaveClass("text-sm");

  await screen.rerender(
    parts({ button: "w-fit", disclosure: "w-64", panel: "text-lg" }),
  );

  await expect.element(disclosure).toHaveClass("w-64");
  await expect.element(disclosure).not.toHaveClass("w-full");
  await expect.element(button).toHaveClass("w-fit");
  await expect.element(button).not.toHaveClass("w-full");
  await expect.element(panel).toHaveClass("text-lg");
  await expect.element(panel).not.toHaveClass("text-sm");
});

test("gives refs to each of its parts", async () => {
  const disclosure = createRef<HTMLDivElement>();
  const button = createRef<HTMLButtonElement>();
  const panel = createRef<HTMLDivElement>();

  const screen = await render(
    <Disclosure data-testid="disclosure" defaultExpanded ref={disclosure}>
      <DisclosureButton ref={button}>Details</DisclosureButton>
      <DisclosurePanel ref={panel}>Fixes the build.</DisclosurePanel>
    </Disclosure>,
  );

  expect(disclosure.current).toBe(screen.getByTestId("disclosure").element());
  expect(button.current).toBe(screen.getByRole("button").element());
  expect(panel.current).toBe(screen.getByRole("group").element());
});
