import type { Color as RACColor } from "react-aria-components";

import { expect, test, vi } from "vitest";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";

import { ColorField } from "../color-field/color-field";
import { ColorSlider } from "../color-slider/color-slider";
import { Input } from "../input/input";
import { Label } from "../label/label";
import { ColorPicker } from "./color-picker";
import ColorPickerDefault from "./examples/default";

const children = (
  <>
    <ColorSlider aria-label="Hue" channel="hue" colorSpace="hsl" />
    <ColorField>
      <Label>Hex</Label>
      <Input />
    </ColorField>
  </>
);

test("keeps the components inside it on one color", async () => {
  const onChange = vi.fn<(color: RACColor) => void>();
  const screen = await render(
    <ColorPicker defaultValue="#ff0000" onChange={onChange}>
      {children}
    </ColorPicker>,
  );
  const hue = screen.getByRole("slider", { name: "Hue" });
  const hex = screen.getByRole("textbox", { name: "Hex" });
  await expect.element(hue).toHaveValue("0");
  await expect.element(hex).toHaveValue("#FF0000");

  await hex.fill("#0000ff");
  await userEvent.tab();

  await expect.element(hue).toHaveValue("240");
  expect(onChange.mock.lastCall?.[0].toString("hex")).toBe("#0000FF");
});

test("shows a new `value`", async () => {
  const screen = await render(
    <ColorPicker value="#ff0000">{children}</ColorPicker>,
  );

  await screen.rerender(<ColorPicker value="#0000ff">{children}</ColorPicker>);

  await expect
    .element(screen.getByRole("textbox", { name: "Hex" }))
    .toHaveValue("#0000FF");
});

test("gives its render props to `children`", async () => {
  const screen = await render(
    <ColorPicker defaultValue="#ff0000">
      {({ color }) => <p>{color.toString("hex")}</p>}
    </ColorPicker>,
  );

  await expect.element(screen.getByText("#FF0000")).toBeVisible();
});

test("edits its color in a popover, in its example", async () => {
  const screen = await render(<ColorPickerDefault />);

  await screen.getByRole("button", { name: /Accent color/ }).click();
  const hex = screen.getByRole("textbox", { name: "Hex" });
  await hex.fill("#ff0000");
  await userEvent.tab();

  await expect
    .element(screen.getByRole("slider", { name: "Hue" }))
    .toHaveValue("0");
});
