import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";

import { Label } from "../label/label";
import { Slider, SliderOutput, SliderThumb, SliderTrack } from "./slider";

const children = (
  <>
    <Label>Volume</Label>
    <SliderOutput />
    <SliderTrack />
  </>
);

test("moves its thumb with the arrow keys, and shows its value", async () => {
  const onChange = vi.fn();
  const screen = await render(
    <Slider defaultValue={40} onChange={onChange}>
      {children}
    </Slider>,
  );
  const slider = screen.getByRole("slider", { name: "Volume" });
  await expect.element(slider).toHaveValue("40");

  await userEvent.tab();
  await userEvent.keyboard("{ArrowRight}");

  await expect.element(slider).toHaveValue("41");
  await expect.element(screen.getByRole("status")).toHaveTextContent("41");
  expect(onChange).toHaveBeenCalledExactlyOnceWith(41);
});

test("keeps its value to its `minValue`, `maxValue` and `step`", async () => {
  const screen = await render(
    <Slider defaultValue={8} maxValue={10} minValue={5} step={2}>
      {children}
    </Slider>,
  );
  const slider = screen.getByRole("slider");
  await expect.element(slider).toHaveValue("9");

  await userEvent.tab();
  await userEvent.keyboard("{Home}");
  await expect.element(slider).toHaveValue("5");

  await userEvent.keyboard("{ArrowRight}");
  await expect.element(slider).toHaveValue("7");
});

test("shows its value in its `formatOptions`", async () => {
  const screen = await render(
    <Slider
      defaultValue={0.4}
      formatOptions={{ style: "percent" }}
      maxValue={1}
      step={0.1}
    >
      {children}
    </Slider>,
  );

  await expect.element(screen.getByRole("status")).toHaveTextContent("40%");
});

test("has a named thumb for each end of a range", async () => {
  const onChange = vi.fn();
  const screen = await render(
    <Slider defaultValue={[20, 70]} onChange={onChange}>
      <Label>Battery</Label>
      <SliderOutput />
      <SliderTrack>
        <SliderThumb aria-label="From" index={0} />
        <SliderThumb aria-label="To" index={1} />
      </SliderTrack>
    </Slider>,
  );
  await expect
    .element(screen.getByRole("slider", { name: "From Battery" }))
    .toHaveValue("20");
  await expect
    .element(screen.getByRole("slider", { name: "To Battery" }))
    .toHaveValue("70");

  await userEvent.tab();
  await userEvent.keyboard("{ArrowRight}");

  await expect.element(screen.getByRole("status")).toHaveTextContent("21–70");
  expect(onChange).toHaveBeenCalledExactlyOnceWith([21, 70]);
});

test("shows a new `value`", async () => {
  const screen = await render(<Slider value={40}>{children}</Slider>);

  await screen.rerender(<Slider value={60}>{children}</Slider>);

  await expect.element(screen.getByRole("slider")).toHaveValue("60");
});

test("can't be moved when disabled", async () => {
  const screen = await render(
    <Slider defaultValue={40} isDisabled>
      {children}
    </Slider>,
  );

  await expect.element(screen.getByRole("slider")).toBeDisabled();
});

test("gives its render props to `className` and `children`", async () => {
  const screen = await render(
    <Slider
      aria-label="Volume"
      className={({ isDisabled }) => (isDisabled ? "on" : "off")}
      data-testid="slider"
      isDisabled
    >
      {({ isDisabled }) => (
        <>
          <SliderOutput
            className={({ isDisabled }) => (isDisabled ? "on" : "off")}
          >
            {({ state }) => `${String(state.values.length)} value`}
          </SliderOutput>
          <SliderTrack
            className={({ isDisabled }) => (isDisabled ? "on" : "off")}
            data-testid="track"
          >
            {() => (
              <SliderThumb
                className={({ isDisabled }) => (isDisabled ? "on" : "off")}
                data-testid="thumb"
              >
                {({ isDisabled }) => (isDisabled ? "Fixed" : "Free")}
              </SliderThumb>
            )}
          </SliderTrack>
          {isDisabled ? "Muted" : "On"}
        </>
      )}
    </Slider>,
  );

  await expect.element(screen.getByTestId("slider")).toHaveClass("on");
  await expect
    .element(screen.getByTestId("slider"))
    .toMatchTextContent("Muted");
  await expect.element(screen.getByRole("status")).toHaveClass("on");
  await expect.element(screen.getByRole("status")).toHaveTextContent("1 value");
  await expect.element(screen.getByTestId("track")).toHaveClass("on");
  await expect.element(screen.getByTestId("thumb")).toHaveClass("on");
  await expect.element(screen.getByTestId("thumb")).toMatchTextContent("Fixed");
});

test("allows overriding each part's styles with `className`", async () => {
  const parts = (className: Record<string, string> = {}) => (
    <Slider
      aria-label="Volume"
      className={className.slider}
      data-testid="slider"
    >
      <SliderOutput className={className.output} />
      <SliderTrack className={className.track} data-testid="track">
        <SliderThumb className={className.thumb} data-testid="thumb" />
      </SliderTrack>
    </Slider>
  );
  const screen = await render(parts());
  const slider = screen.getByTestId("slider");
  const output = screen.getByRole("status");
  const track = screen.getByTestId("track");
  const thumb = screen.getByTestId("thumb");
  await expect.element(slider).toHaveClass("w-full");
  await expect.element(output).toHaveClass("group-disabled:opacity-50");
  await expect.element(track).toHaveClass("justify-center");
  await expect.element(thumb).toHaveClass("size-4");

  await screen.rerender(
    parts({
      output: "group-disabled:opacity-100",
      slider: "w-64",
      thumb: "size-6",
      track: "justify-start",
    }),
  );

  await expect.element(slider).toHaveClass("w-64");
  await expect.element(slider).not.toHaveClass("w-full");
  await expect.element(output).toHaveClass("group-disabled:opacity-100");
  await expect.element(output).not.toHaveClass("group-disabled:opacity-50");
  await expect.element(track).toHaveClass("justify-start");
  await expect.element(track).not.toHaveClass("justify-center");
  await expect.element(thumb).toHaveClass("size-6");
  await expect.element(thumb).not.toHaveClass("size-4");
});

test("gives refs to each of its parts", async () => {
  const slider = createRef<HTMLDivElement>();
  const output = createRef<HTMLOutputElement>();
  const track = createRef<HTMLDivElement>();
  const thumb = createRef<HTMLDivElement>();

  const screen = await render(
    <Slider aria-label="Volume" data-testid="slider" ref={slider}>
      <SliderOutput ref={output} />
      <SliderTrack data-testid="track" ref={track}>
        <SliderThumb data-testid="thumb" ref={thumb} />
      </SliderTrack>
    </Slider>,
  );

  expect(slider.current).toBe(screen.getByTestId("slider").element());
  expect(output.current).toBe(screen.getByRole("status").element());
  expect(track.current).toBe(screen.getByTestId("track").element());
  expect(thumb.current).toBe(screen.getByTestId("thumb").element());
});

test("focuses its control when its label is clicked", async () => {
  const screen = await render(<Slider>{children}</Slider>);

  await screen.getByText("Volume").click();

  await expect
    .element(screen.getByRole("slider", { name: "Volume" }))
    .toHaveFocus();
});
