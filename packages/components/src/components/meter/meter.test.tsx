import { createRef } from "react";
import { expect, test } from "vitest";
import { render } from "vitest-browser-react";

import { Label } from "../label/label";
import { Meter } from "./meter";

test("shows its value opposite its label, which names it", async () => {
  const screen = await render(
    <Meter data-testid="meter" value={40}>
      <Label>Storage</Label>
    </Meter>,
  );

  await expect
    .element(screen.getByRole("meter", { name: "Storage" }))
    .toHaveAttribute("aria-valuenow", "40");
  await expect
    .element(screen.getByTestId("meter"))
    .toHaveTextContent("Storage40%");
});

test("measures its value from `minValue` to `maxValue`", async () => {
  const screen = await render(
    <Meter data-testid="meter" maxValue={30} minValue={10} value={15}>
      <Label>Storage</Label>
    </Meter>,
  );

  await expect
    .element(screen.getByTestId("meter"))
    .toHaveTextContent("Storage25%");
});

test("shows and announces its `valueLabel` in place of a percentage", async () => {
  const screen = await render(
    <Meter data-testid="meter" value={40} valueLabel="4 of 10">
      <Label>Storage</Label>
    </Meter>,
  );

  await expect
    .element(screen.getByTestId("meter"))
    .toHaveTextContent("Storage4 of 10");
  await expect
    .element(screen.getByRole("meter"))
    .toHaveAttribute("aria-valuetext", "4 of 10");
});

test("hides its value when it has no label to show", async () => {
  const screen = await render(<Meter aria-label="Storage" value={40} />);

  await expect
    .element(screen.getByRole("meter", { name: "Storage" }))
    .toHaveTextContent("");
});

test("gives its render props to `className` and `children`", async () => {
  const screen = await render(
    <Meter
      aria-label="Storage"
      className={({ percentage }) => `at-${String(percentage)}`}
      value={40}
    >
      {({ percentage }) => `${String(percentage)} done`}
    </Meter>,
  );

  await expect.element(screen.getByRole("meter")).toHaveClass("at-40");
  await expect.element(screen.getByRole("meter")).toMatchTextContent("40 done");
});

test("allows overriding its styles with `className`", async () => {
  const screen = await render(<Meter aria-label="Storage" value={40} />);
  const element = screen.getByRole("meter");
  await expect.element(element).toHaveClass("w-full");

  await screen.rerender(
    <Meter aria-label="Storage" className="w-32" value={40} />,
  );

  await expect.element(element).toHaveClass("w-32");
  await expect.element(element).not.toHaveClass("w-full");
});

test("gives its ref to its root element", async () => {
  const ref = createRef<HTMLDivElement>();

  const screen = await render(
    <Meter aria-label="Storage" ref={ref} value={40} />,
  );

  expect(ref.current).toBe(screen.getByRole("meter").element());
});
