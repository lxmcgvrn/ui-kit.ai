import type { Color as RACColor } from "react-aria-components";

import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";

import {
  ColorSwatchPicker,
  ColorSwatchPickerItem,
} from "./color-swatch-picker";

const children = (
  <>
    <ColorSwatchPickerItem color="#f00" />
    <ColorSwatchPickerItem color="#00f" />
  </>
);

test("names its colors, and picks one with the keyboard", async () => {
  const onChange = vi.fn<(color: RACColor) => void>();
  const screen = await render(
    <ColorSwatchPicker
      aria-label="Accent"
      defaultValue="#f00"
      onChange={onChange}
    >
      {children}
    </ColorSwatchPicker>,
  );
  const list = screen.getByRole("listbox", { name: "Accent" });
  const red = list.getByRole("option", { name: /red/ });
  const blue = list.getByRole("option", { name: /blue/ });
  await expect.element(red).toHaveAttribute("aria-selected", "true");

  await userEvent.tab();
  await userEvent.keyboard("{ArrowRight}{Enter}");

  await expect.element(blue).toHaveAttribute("aria-selected", "true");
  await expect.element(red).toHaveAttribute("aria-selected", "false");
  expect(onChange.mock.lastCall?.[0].toString("hex")).toBe("#0000FF");
});

test("shows a new `value`", async () => {
  const screen = await render(
    <ColorSwatchPicker aria-label="Accent" value="#f00">
      {children}
    </ColorSwatchPicker>,
  );

  await screen.rerender(
    <ColorSwatchPicker aria-label="Accent" value="#00f">
      {children}
    </ColorSwatchPicker>,
  );

  await expect
    .element(screen.getByRole("option", { name: /blue/ }))
    .toHaveAttribute("aria-selected", "true");
});

test("can't pick a disabled color", async () => {
  const onChange = vi.fn();
  await render(
    <ColorSwatchPicker
      aria-label="Accent"
      defaultValue="#f00"
      onChange={onChange}
    >
      <ColorSwatchPickerItem color="#f00" />
      <ColorSwatchPickerItem color="#00f" isDisabled />
    </ColorSwatchPicker>,
  );

  await userEvent.tab();
  await userEvent.keyboard("{ArrowRight}{Enter}");

  expect(onChange).not.toHaveBeenCalled();
});

test("gives each part's render props to `className` and `children`", async () => {
  const screen = await render(
    <ColorSwatchPicker
      aria-label="Accent"
      className={({ layout }) => layout}
      defaultValue="#f00"
      layout="stack"
    >
      <ColorSwatchPickerItem
        className={({ isSelected }) => (isSelected ? "on" : "off")}
        color="#f00"
      >
        {({ isSelected }) => (isSelected ? "Picked" : "Not picked")}
      </ColorSwatchPickerItem>
    </ColorSwatchPicker>,
  );
  const item = screen.getByRole("option");

  await expect.element(screen.getByRole("listbox")).toHaveClass("stack");
  await expect.element(item).toHaveClass("on");
  await expect.element(item).toHaveTextContent("Picked");
});

test("allows overriding each part's styles with `className`", async () => {
  const parts = (className: Record<string, string> = {}) => (
    <ColorSwatchPicker aria-label="Accent" className={className.picker}>
      <ColorSwatchPickerItem className={className.item} color="#f00" />
    </ColorSwatchPicker>
  );
  const screen = await render(parts());
  const picker = screen.getByRole("listbox");
  const item = screen.getByRole("option");
  await expect.element(picker).toHaveClass("gap-1");
  await expect.element(item).toHaveClass("rounded-lg");

  await screen.rerender(parts({ item: "rounded-full", picker: "gap-4" }));

  await expect.element(picker).toHaveClass("gap-4");
  await expect.element(picker).not.toHaveClass("gap-1");
  await expect.element(item).toHaveClass("rounded-full");
  await expect.element(item).not.toHaveClass("rounded-lg");
});

test("gives refs to each of its parts", async () => {
  const picker = createRef<HTMLDivElement>();
  const item = createRef<HTMLDivElement>();

  const screen = await render(
    <ColorSwatchPicker aria-label="Accent" ref={picker}>
      <ColorSwatchPickerItem color="#f00" ref={item} />
    </ColorSwatchPicker>,
  );

  expect(picker.current).toBe(screen.getByRole("listbox").element());
  expect(item.current).toBe(screen.getByRole("option").element());
});
