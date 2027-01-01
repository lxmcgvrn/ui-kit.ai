import { createRef } from "react";
import { expect, onTestFinished, test, vi } from "vitest";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";

import { Button } from "../button/button";
import { Tooltip, TooltipTrigger } from "../tooltip/tooltip";
import { CopyButton } from "./copy-button";
import "../../test/screenshot.css";

test("copies its value, and says so", async () => {
  const writeText = vi
    .spyOn(navigator.clipboard, "writeText")
    .mockResolvedValue();
  const screen = await render(<CopyButton value="npm i" />);

  await screen.getByRole("button", { name: "Copy" }).click();

  expect(writeText).toHaveBeenCalledWith("npm i");
  await expect.element(screen.getByRole("status")).toHaveTextContent("Copied");
});

test("is named by its children, when it has them", async () => {
  const writeText = vi
    .spyOn(navigator.clipboard, "writeText")
    .mockResolvedValue();
  const screen = await render(
    <CopyButton value="npm i">Copy command</CopyButton>,
  );

  await screen.getByRole("button", { name: "Copy command" }).click();

  expect(writeText).toHaveBeenCalledWith("npm i");
  await expect.element(screen.getByRole("status")).toHaveTextContent("Copied");
});

test("gives its children whether it has copied", async () => {
  vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue();
  const screen = await render(
    <CopyButton value="npm i">
      {({ hasCopied }) => (hasCopied ? "Copied command" : "Copy command")}
    </CopyButton>,
  );

  await screen.getByRole("button", { name: "Copy command" }).click();

  await expect
    .element(screen.getByRole("button", { name: "Copied command" }))
    .toBeVisible();
});

test("gives its children its own icon", async () => {
  const screen = await render(
    <CopyButton value="npm i">
      {({ defaultChildren }) => (
        <>
          {defaultChildren}
          Copy command
        </>
      )}
    </CopyButton>,
  );
  const button = screen.getByRole("button", { name: "Copy command" });

  await expect
    .element(button.getByRole("img", { includeHidden: true }))
    .toBeVisible();
});

test("does not say it copied when the browser refuses", async () => {
  const writeText = vi
    .spyOn(navigator.clipboard, "writeText")
    .mockRejectedValue(new Error("denied"));
  const screen = await render(<CopyButton value="npm i" />);

  await screen.getByRole("button", { name: "Copy" }).click();

  expect(writeText).toHaveBeenCalledOnce();
  expect(screen.getByRole("status").element()).toBeEmptyDOMElement();
});

test('shows "Copied" in its tooltip for a moment after a copy', async () => {
  vi.useFakeTimers({ toFake: ["clearTimeout", "setTimeout"] });
  onTestFinished(() => {
    vi.useRealTimers();
  });
  vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue();
  const screen = await render(<CopyButton value="npm i" />);
  const button = screen.getByRole("button", { name: "Copy" });
  const tooltip = screen.getByRole("tooltip");

  await userEvent.tab();
  await expect.element(tooltip).toHaveTextContent("Copy");

  await button.click();
  await expect.element(tooltip).toHaveTextContent("Copied");

  vi.advanceTimersByTime(1500);
  await expect.element(tooltip).toHaveTextContent("Copy");
});

test("closes its tooltip when another opens", async () => {
  vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue();
  const screen = await render(
    <>
      <CopyButton value="npm i" />
      <TooltipTrigger>
        <Button>Star</Button>
        <Tooltip>Star on GitHub</Tooltip>
      </TooltipTrigger>
    </>,
  );
  const tooltip = screen.getByRole("tooltip");

  await screen.getByRole("button", { name: "Copy" }).click();
  await expect.element(tooltip).toHaveTextContent("Copied");

  await screen.getByRole("button", { name: "Star" }).hover();
  await expect.element(screen.getByText("Star on GitHub")).toBeVisible();
  // Checked once, as "Copied" would close by itself if this retried.
  expect(tooltip.elements()).toHaveLength(1);
});

test("allows overriding its styles with `className`", async () => {
  const screen = await render(<CopyButton value="npm i" />);
  const button = screen.getByRole("button");
  await expect.element(button).toHaveStyle({ paddingInline: "8px" });

  await screen.rerender(<CopyButton className="px-8" value="npm i" />);

  await expect.element(button).toHaveStyle({ paddingInline: "32px" });
});

test("gives its ref to its root element", async () => {
  const ref = createRef<HTMLButtonElement>();

  const screen = await render(<CopyButton ref={ref} value="npm i" />);

  expect(ref.current).toBe(screen.getByRole("button").element());
});
