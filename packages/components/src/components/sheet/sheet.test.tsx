import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";

import type { SheetProps } from "./sheet";

import { Button } from "../button/button";
import { DialogCloseButton, DialogTitle } from "../dialog/dialog";
import { Sheet, SheetDialog, SheetTrigger } from "./sheet";

const sheet = (props?: Partial<SheetProps>) => (
  <SheetTrigger>
    <Button>What’s new</Button>
    <Sheet {...props}>
      <SheetDialog>
        <DialogTitle>Release notes</DialogTitle>
        <DialogCloseButton />
      </SheetDialog>
    </Sheet>
  </SheetTrigger>
);

test("opens from its trigger, named by its title", async () => {
  const screen = await render(sheet());

  await screen.getByRole("button", { name: "What’s new" }).click();

  await expect
    .element(screen.getByRole("dialog", { name: "Release notes" }))
    .toBeInViewport({ ratio: 0.5 });
});

test("closes with its close button, and gives focus back", async () => {
  const screen = await render(sheet());
  await screen.getByRole("button", { name: "What’s new" }).click();
  await expect.element(screen.getByRole("dialog")).toHaveFocus();

  await userEvent.tab();
  await expect
    .element(screen.getByRole("button", { name: "Close" }))
    .toHaveFocus();
  await userEvent.keyboard("{Enter}");

  await expect.element(screen.getByRole("dialog")).not.toBeInTheDocument();
  await expect
    .element(screen.getByRole("button", { name: "What’s new" }))
    .toHaveFocus();
});

test("closes with Escape", async () => {
  const screen = await render(sheet());
  await screen.getByRole("button", { name: "What’s new" }).click();
  await expect.element(screen.getByRole("dialog")).toHaveFocus();

  await userEvent.keyboard("{Escape}");

  await expect.element(screen.getByRole("dialog")).not.toBeInTheDocument();
});

test("closes only with its own buttons, if `preventDismissal` is set", async () => {
  const onOpenChange = vi.fn<(isOpen: boolean) => void>();
  const screen = await render(
    sheet({ defaultOpen: true, onOpenChange, preventDismissal: true }),
  );
  await expect.element(screen.getByRole("dialog")).toHaveFocus();

  await userEvent.keyboard("{Escape}");
  expect(onOpenChange).not.toHaveBeenCalled();

  await userEvent.tab();
  await userEvent.keyboard("{Enter}");
  await vi.waitFor(() => {
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });
});

test("gives its render props to `className` and `children`", async () => {
  const screen = await render(
    <Sheet
      className={({ position }) => `on-${position}`}
      defaultOpen
      position="start"
      ref={(element) => {
        element?.setAttribute("data-testid", "sheet");
      }}
    >
      {({ position }) => (
        <SheetDialog aria-label="Release notes">On the {position}</SheetDialog>
      )}
    </Sheet>,
  );

  await expect.element(screen.getByTestId("sheet")).toHaveClass("on-left");
  await expect
    .element(screen.getByRole("dialog"))
    .toHaveTextContent("On the left");
});

test("allows overriding each part's styles with `className`", async () => {
  const ref = createRef<HTMLDivElement>();
  const parts = (className: Record<string, string> = {}) => (
    <Sheet className={className.sheet} defaultOpen ref={ref}>
      <SheetDialog aria-label="Release notes" className={className.dialog}>
        Nothing new
      </SheetDialog>
    </Sheet>
  );
  const screen = await render(parts());
  const dialog = screen.getByRole("dialog");
  await expect.element(dialog).toHaveClass("flex-col");
  expect(ref.current).toHaveClass("rounded-lg");

  await screen.rerender(parts({ dialog: "flex-row", sheet: "rounded-none" }));

  await expect.element(dialog).toHaveClass("flex-row");
  await expect.element(dialog).not.toHaveClass("flex-col");
  expect(ref.current).toHaveClass("rounded-none");
  expect(ref.current).not.toHaveClass("rounded-lg");
});

test("gives refs to each of its parts", async () => {
  const sheet = createRef<HTMLDivElement>();
  const dialog = createRef<HTMLDivElement>();

  const screen = await render(
    <Sheet defaultOpen ref={sheet}>
      <SheetDialog aria-label="Release notes" ref={dialog}>
        Nothing new
      </SheetDialog>
    </Sheet>,
  );

  await expect.element(screen.getByRole("dialog")).toBeVisible();
  expect(dialog.current).toBe(screen.getByRole("dialog").element());
  expect(sheet.current).toContainElement(dialog.current);
});
