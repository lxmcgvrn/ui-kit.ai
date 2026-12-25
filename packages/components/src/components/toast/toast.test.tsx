import type { ReactNode } from "react";

import { createRef } from "react";
import { expect, onTestFinished, test, vi } from "vitest";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";

import { ToastQueue } from "../../lib/toast-queue";
import ToastWithAction from "./examples/with-action";
import {
  Toast,
  ToastCloseButton,
  ToastContent,
  ToastDescription,
  ToastRegion,
  ToastTitle,
} from "./toast";

const createQueue = (...titles: string[]) => {
  const queue = new ToastQueue<string>({ maxVisibleToasts: 3 });
  titles.forEach((title) => queue.add(title));
  return queue;
};

const region = (queue: ToastQueue<string>, before?: ReactNode) => (
  <>
    {before}
    <ToastRegion queue={queue}>
      {({ toast }) => (
        <Toast toast={toast}>
          <ToastContent>
            <ToastTitle>{toast.content}</ToastTitle>
            <ToastDescription>Find it in your downloads.</ToastDescription>
          </ToastContent>
          <ToastCloseButton />
        </Toast>
      )}
    </ToastRegion>
  </>
);

test("announces its message, named and described by its text", async () => {
  const screen = await render(region(createQueue("Export ready")));
  const toast = screen.getByRole("alertdialog", { name: "Export ready" });

  await expect
    .element(toast)
    .toHaveAccessibleDescription("Find it in your downloads.");
  await expect
    .element(toast.getByRole("alert"))
    .toMatchTextContent("Export ready");
});

test("closes with its button, and gives focus back once none are left", async () => {
  const screen = await render(
    region(createQueue("Export ready"), <button type="button">Export</button>),
  );
  const toast = screen.getByRole("alertdialog");
  await userEvent.tab();
  await expect
    .element(screen.getByRole("button", { name: "Export" }))
    .toHaveFocus();

  await userEvent.keyboard("{F6}");
  await toast.getByRole("button", { name: "Close" }).click();

  await expect.element(toast).not.toBeInTheDocument();
  await expect
    .element(screen.getByRole("button", { name: "Export" }))
    .toHaveFocus();
});

test("closes by itself after its `timeout`", async () => {
  vi.useFakeTimers();
  onTestFinished(() => {
    vi.useRealTimers();
  });
  const queue = createQueue();
  queue.add("Export ready", { timeout: 5000 });
  const screen = await render(region(queue));
  const toast = screen.getByRole("alertdialog");

  await vi.advanceTimersByTimeAsync(4900);
  await expect.element(toast).toBeVisible();

  await vi.advanceTimersByTimeAsync(200);
  await expect.element(toast).not.toBeInTheDocument();
});

test("runs the action in the example, and closes", async () => {
  const screen = await render(<ToastWithAction />);
  const archive = screen.getByRole("button", { name: "Archive project" });
  await archive.click();
  await expect.element(archive).toBeDisabled();

  await screen.getByRole("button", { name: "Undo" }).click();

  await expect.element(archive).toBeEnabled();
  await expect.element(screen.getByRole("alertdialog")).not.toBeInTheDocument();
});

test("takes the colors of its `intent`", async () => {
  const screen = await render(
    <ToastRegion queue={createQueue("Export failed")}>
      {({ toast }) => (
        <Toast intent="error" toast={toast}>
          {toast.content}
        </Toast>
      )}
    </ToastRegion>,
  );

  await expect.element(screen.getByRole("alertdialog")).toHaveClass("error");
});

test("gives its render props to `className` and `children`", async () => {
  const screen = await render(
    <ToastRegion
      className={({ visibleToasts }) => `with-${visibleToasts.length}`}
      queue={createQueue("Export ready")}
    >
      {({ toast }) => (
        <Toast
          className={({ toast }) => (toast.content === "" ? "empty" : "full")}
          toast={toast}
        >
          {({ toast }) => toast.content}
        </Toast>
      )}
    </ToastRegion>,
  );
  const toast = screen.getByRole("alertdialog");

  await expect.element(screen.getByRole("region")).toHaveClass("with-1");
  await expect.element(toast).toHaveClass("full");
  await expect.element(toast).toHaveTextContent("Export ready");
});

test("allows overriding each part's styles with `className`", async () => {
  const queue = createQueue("Export ready");
  const parts = (className: Record<string, string> = {}) => (
    <ToastRegion className={className.region} queue={queue}>
      {({ toast }) => (
        <Toast className={className.toast} toast={toast}>
          <ToastContent className={className.content}>
            <ToastTitle className={className.title}>Title</ToastTitle>
            <ToastDescription className={className.description}>
              Description
            </ToastDescription>
          </ToastContent>
          <ToastCloseButton className={className.closeButton} />
        </Toast>
      )}
    </ToastRegion>
  );
  const screen = await render(parts());
  const region = screen.getByRole("region");
  const toast = screen.getByRole("alertdialog");
  const content = screen.getByRole("alert");
  const title = screen.getByText("Title");
  const description = screen.getByText("Description");
  const closeButton = screen.getByRole("button", { name: "Close" });
  await expect.element(region).toHaveClass("bottom-4");
  await expect.element(toast).toHaveClass("bg-base-raised");
  await expect.element(content).toHaveClass("flex-1");
  await expect.element(title).toHaveClass("font-medium");
  await expect.element(description).toHaveClass("block");
  await expect.element(closeButton).toHaveClass("rounded-sm");

  await screen.rerender(
    parts({
      closeButton: "rounded-full",
      content: "flex-none",
      description: "inline",
      region: "bottom-8",
      title: "font-bold",
      toast: "bg-base",
    }),
  );

  await expect.element(region).toHaveClass("bottom-8");
  await expect.element(region).not.toHaveClass("bottom-4");
  await expect.element(toast).toHaveClass("bg-base");
  await expect.element(toast).not.toHaveClass("bg-base-raised");
  await expect.element(content).toHaveClass("flex-none");
  await expect.element(content).not.toHaveClass("flex-1");
  await expect.element(title).toHaveClass("font-bold");
  await expect.element(title).not.toHaveClass("font-medium");
  await expect.element(description).toHaveClass("inline");
  await expect.element(description).not.toHaveClass("block");
  await expect.element(closeButton).toHaveClass("rounded-full");
  await expect.element(closeButton).not.toHaveClass("rounded-sm");
});

test("gives refs to each of its parts", async () => {
  const region = createRef<HTMLDivElement>();
  const toastRef = createRef<HTMLDivElement>();
  const content = createRef<HTMLDivElement>();
  const title = createRef<HTMLElement>();
  const description = createRef<HTMLElement>();
  const closeButton = createRef<HTMLButtonElement>();

  const screen = await render(
    <ToastRegion queue={createQueue("Export ready")} ref={region}>
      {({ toast }) => (
        <Toast ref={toastRef} toast={toast}>
          <ToastContent ref={content}>
            <ToastTitle ref={title}>Title</ToastTitle>
            <ToastDescription ref={description}>Description</ToastDescription>
          </ToastContent>
          <ToastCloseButton ref={closeButton} />
        </Toast>
      )}
    </ToastRegion>,
  );

  await expect.element(screen.getByRole("alert")).toBeVisible();
  expect(region.current).toBe(screen.getByRole("region").element());
  expect(toastRef.current).toBe(screen.getByRole("alertdialog").element());
  expect(content.current).toBe(screen.getByRole("alert").element());
  expect(title.current).toBe(screen.getByText("Title").element());
  expect(description.current).toBe(screen.getByText("Description").element());
  expect(closeButton.current).toBe(screen.getByRole("button").element());
});
