import { createRef } from "react";
import { describe, expect, test } from "vitest";
import { render } from "vitest-browser-react";

import { Label } from "../label/label";
import { ProgressBar, ProgressCircle } from "./progress-bar";

test("shows its value opposite its label, which names it", async () => {
  const screen = await render(
    <ProgressBar data-testid="progress-bar" value={40}>
      <Label>Installing</Label>
    </ProgressBar>,
  );

  await expect
    .element(screen.getByRole("progressbar", { name: "Installing" }))
    .toHaveAttribute("aria-valuenow", "40");
  await expect
    .element(screen.getByTestId("progress-bar"))
    .toHaveTextContent("Installing40%");
});

test("measures its value from `minValue` to `maxValue`", async () => {
  const screen = await render(
    <ProgressBar
      data-testid="progress-bar"
      maxValue={30}
      minValue={10}
      value={15}
    >
      <Label>Installing</Label>
    </ProgressBar>,
  );

  await expect
    .element(screen.getByTestId("progress-bar"))
    .toHaveTextContent("Installing25%");
});

test("shows and announces its `valueLabel` in place of a percentage", async () => {
  const screen = await render(
    <ProgressBar data-testid="progress-bar" value={40} valueLabel="4 of 10">
      <Label>Installing</Label>
    </ProgressBar>,
  );

  await expect
    .element(screen.getByTestId("progress-bar"))
    .toHaveTextContent("Installing4 of 10");
  await expect
    .element(screen.getByRole("progressbar"))
    .toHaveAttribute("aria-valuetext", "4 of 10");
});

test("hides its value when it has no label to show", async () => {
  const screen = await render(
    <ProgressBar aria-label="Installing" value={40} />,
  );

  await expect
    .element(screen.getByRole("progressbar", { name: "Installing" }))
    .toHaveTextContent("");
});

test("has no value while it is indeterminate", async () => {
  const screen = await render(
    <ProgressBar data-testid="progress-bar" isIndeterminate value={40}>
      <Label>Installing</Label>
    </ProgressBar>,
  );

  await expect
    .element(screen.getByRole("progressbar", { name: "Installing" }))
    .not.toHaveAttribute("aria-valuenow");
  await expect
    .element(screen.getByTestId("progress-bar"))
    .toHaveTextContent("Installing");
});

test("gives its render props to `className` and `children`", async () => {
  const screen = await render(
    <ProgressBar
      aria-label="Installing"
      className={({ percentage }) => `at-${String(percentage)}`}
      value={40}
    >
      {({ percentage }) => `${String(percentage)} done`}
    </ProgressBar>,
  );

  await expect.element(screen.getByRole("progressbar")).toHaveClass("at-40");
  await expect
    .element(screen.getByRole("progressbar"))
    .toMatchTextContent("40 done");
});

test("allows overriding its styles with `className`", async () => {
  const screen = await render(
    <ProgressBar aria-label="Installing" value={40} />,
  );
  const element = screen.getByRole("progressbar");
  await expect.element(element).toHaveClass("w-full");

  await screen.rerender(
    <ProgressBar aria-label="Installing" className="w-32" value={40} />,
  );

  await expect.element(element).toHaveClass("w-32");
  await expect.element(element).not.toHaveClass("w-full");
});

test("gives its ref to its root element", async () => {
  const ref = createRef<HTMLDivElement>();

  const screen = await render(
    <ProgressBar aria-label="Installing" ref={ref} value={40} />,
  );

  expect(ref.current).toBe(screen.getByRole("progressbar").element());
});

describe("ProgressCircle", () => {
  test("announces its value", async () => {
    const screen = await render(
      <ProgressCircle aria-label="Installing" value={40} />,
    );

    await expect
      .element(screen.getByRole("progressbar", { name: "Installing" }))
      .toHaveAttribute("aria-valuetext", "40%");
  });

  test("allows overriding its styles with `className`", async () => {
    const screen = await render(
      <ProgressCircle aria-label="Installing" value={40} />,
    );
    const circle = screen.getByRole("progressbar");
    await expect.element(circle).toHaveClass("size-6");

    await screen.rerender(
      <ProgressCircle aria-label="Installing" className="size-4" value={40} />,
    );

    await expect.element(circle).toHaveClass("size-4");
    await expect.element(circle).not.toHaveClass("size-6");
  });

  test("gives its ref to its root element", async () => {
    const ref = createRef<HTMLDivElement>();

    const screen = await render(
      <ProgressCircle aria-label="Installing" ref={ref} value={40} />,
    );

    expect(ref.current).toBe(screen.getByRole("progressbar").element());
  });
});
