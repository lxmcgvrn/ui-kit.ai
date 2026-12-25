import { expect, test, vi } from "vitest";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";

import type { PreviewTriggerProps } from "./preview-trigger";

import { Button } from "../button/button";
import { Link } from "../link/link";
import { Popover } from "../popover/popover";
import { PreviewTrigger } from "./preview-trigger";

const onPress = vi.fn();

const preview = (props?: Partial<PreviewTriggerProps>) => (
  <PreviewTrigger closeDelay={0} delay={0} {...props}>
    <Link href="#label">Label</Link>
    <Popover>
      <p>Names a field</p>
      <Button onPress={onPress}>Copy</Button>
    </Popover>
  </PreviewTrigger>
);

test("opens when its link is hovered, and closes when it isn't", async () => {
  const screen = await render(preview());
  const text = screen.getByText("Names a field");
  await expect.element(text).not.toBeInTheDocument();

  await screen.getByRole("link").hover();
  await expect.element(text).toBeVisible();

  await screen.getByRole("link").unhover();
  await expect.element(text).not.toBeInTheDocument();
});

test("opens when its link is focused, and lets a user reach what's inside", async () => {
  const screen = await render(preview());

  await userEvent.tab();
  const copy = screen.getByRole("button", { name: "Copy" });
  await expect.element(copy).toBeVisible();

  await userEvent.tab();
  await expect.element(copy).toHaveFocus();
  await userEvent.keyboard("{Enter}");
  expect(onPress).toHaveBeenCalledOnce();

  await userEvent.keyboard("{Escape}");
  await expect.element(copy).not.toBeInTheDocument();
  await expect.element(screen.getByRole("link")).toHaveFocus();
});

test("doesn't open when disabled", async () => {
  const screen = await render(preview({ isDisabled: true }));

  await userEvent.tab();
  await expect.element(screen.getByRole("link")).toHaveFocus();

  await expect
    .element(screen.getByText("Names a field"))
    .not.toBeInTheDocument();
});
