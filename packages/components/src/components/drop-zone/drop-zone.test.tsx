import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";

import type { DropZoneProps } from "./drop-zone";

import { DropZone, DropZoneLabel } from "./drop-zone";

const source = (
  <p
    draggable
    onDragStart={(event) => event.dataTransfer.setData("text/plain", "Hello")}
  >
    Drag me
  </p>
);

test("takes what is dropped in it", async () => {
  const onDrop = vi.fn<NonNullable<DropZoneProps["onDrop"]>>();
  const screen = await render(
    <>
      {source}
      <DropZone data-testid="zone" onDrop={onDrop}>
        <DropZoneLabel>Drop text here</DropZoneLabel>
      </DropZone>
    </>,
  );

  await screen.getByText("Drag me").dropTo(screen.getByTestId("zone"));

  await vi.waitFor(() => expect(onDrop).toHaveBeenCalledOnce());
  const [item] = onDrop.mock.lastCall?.[0].items ?? [];
  expect(item?.kind === "text" && (await item.getText("text/plain"))).toBe(
    "Hello",
  );
});

test("takes nothing when disabled", async () => {
  const onDrop = vi.fn();
  const screen = await render(
    <>
      {source}
      <DropZone data-testid="zone" isDisabled onDrop={onDrop}>
        <DropZoneLabel>Drop text here</DropZoneLabel>
      </DropZone>
    </>,
  );

  await screen.getByText("Drag me").dropTo(screen.getByTestId("zone"));

  expect(onDrop).not.toHaveBeenCalled();
  await expect.element(screen.getByRole("button")).toBeDisabled();
});

test("is named by its label, and can be focused to paste into it", async () => {
  const screen = await render(
    <DropZone>
      <DropZoneLabel>Drop text here</DropZoneLabel>
    </DropZone>,
  );

  await userEvent.tab();

  await expect
    .element(screen.getByRole("button", { name: /Drop text here/ }))
    .toHaveFocus();
});

test("gives its render props to `className` and `children`", async () => {
  const screen = await render(
    <DropZone
      className={({ isDisabled }) => (isDisabled ? "on" : "off")}
      data-testid="zone"
      isDisabled
    >
      {({ isDisabled }) => <p>{isDisabled ? "Disabled" : "Enabled"}</p>}
    </DropZone>,
  );

  await expect.element(screen.getByTestId("zone")).toHaveClass("on");
  await expect.element(screen.getByText("Disabled")).toBeVisible();
});

test("allows overriding each part's styles with `className`", async () => {
  const parts = (className: Record<string, string> = {}) => (
    <DropZone className={className.zone} data-testid="zone">
      <DropZoneLabel className={className.label}>Drop text here</DropZoneLabel>
    </DropZone>
  );
  const screen = await render(parts());
  const zone = screen.getByTestId("zone");
  const label = screen.getByText("Drop text here");
  await expect.element(zone).toHaveClass("p-6");
  await expect.element(label).toHaveClass("font-medium");

  await screen.rerender(parts({ label: "font-normal", zone: "p-2" }));

  await expect.element(zone).toHaveClass("p-2");
  await expect.element(zone).not.toHaveClass("p-6");
  await expect.element(label).toHaveClass("font-normal");
  await expect.element(label).not.toHaveClass("font-medium");
});

test("gives refs to each of its parts", async () => {
  const zone = createRef<HTMLDivElement>();
  const label = createRef<HTMLElement>();

  const screen = await render(
    <DropZone data-testid="zone" ref={zone}>
      <DropZoneLabel ref={label}>Drop text here</DropZoneLabel>
    </DropZone>,
  );

  expect(zone.current).toBe(screen.getByTestId("zone").element());
  expect(label.current).toBe(screen.getByText("Drop text here").element());
});
