import { IconPlayerPause, IconPlayerPlay } from "@tabler/icons-react";
import { createRef, useState } from "react";
import { expect, test, vi } from "vitest";
import { render } from "vitest-browser-react";

import { AnimatedIcon } from "./animated-icon";

test("shows a new icon, then takes the old one away", async () => {
  const screen = await render(
    <AnimatedIcon>
      <IconPlayerPlay data-testid="play" />
    </AnimatedIcon>,
  );

  await screen.rerender(
    <AnimatedIcon>
      <IconPlayerPause data-testid="pause" />
    </AnimatedIcon>,
  );

  await expect.element(screen.getByTestId("pause")).toBeInTheDocument();
  await expect.element(screen.getByTestId("play")).not.toBeInTheDocument();
});

function PlayButton() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <button
      onClick={() => {
        setIsPlaying(true);
      }}
    >
      <AnimatedIcon>
        {isPlaying ? (
          <IconPlayerPause data-testid="pause" />
        ) : (
          <IconPlayerPlay data-testid="play" />
        )}
      </AnimatedIcon>
    </button>
  );
}
PlayButton.displayName = "PlayButton";

test("keeps the old icon until its animation ends", async () => {
  let finish = () => {};
  const finished = new Promise<void>((resolve) => {
    finish = resolve;
  });
  vi.spyOn(Element.prototype, "getAnimations").mockReturnValue([
    { finished } as unknown as Animation,
  ]);
  const screen = await render(<PlayButton />);

  await screen.getByRole("button").click();
  await expect.element(screen.getByTestId("pause")).toBeInTheDocument();
  await expect.element(screen.getByTestId("play")).toBeInTheDocument();

  finish();
  await expect.element(screen.getByTestId("play")).not.toBeInTheDocument();
});

test("shows an icon after none, and none after an icon", async () => {
  const screen = await render(<AnimatedIcon>{null}</AnimatedIcon>);

  await screen.rerender(
    <AnimatedIcon>
      <IconPlayerPlay data-testid="play" />
    </AnimatedIcon>,
  );
  await expect.element(screen.getByTestId("play")).toBeInTheDocument();

  await screen.rerender(<AnimatedIcon>{null}</AnimatedIcon>);
  await expect.element(screen.getByTestId("play")).not.toBeInTheDocument();
});

test("keeps its icon in place when only the icon's props change", async () => {
  const screen = await render(
    <AnimatedIcon>
      <IconPlayerPause data-testid="pause" />
    </AnimatedIcon>,
  );
  const pause = screen.getByTestId("pause").element();

  await screen.rerender(
    <AnimatedIcon>
      <IconPlayerPause className="text-hi-contrast" data-testid="pause" />
    </AnimatedIcon>,
  );

  await expect.element(pause).toHaveClass("text-hi-contrast");
  await expect.element(pause).toBeInTheDocument();
});

test("allows overriding its styles with `className`", async () => {
  const screen = await render(
    <AnimatedIcon title="Player">
      <IconPlayerPlay data-testid="play" />
    </AnimatedIcon>,
  );
  const animatedIcon = screen.getByTitle("Player");
  await expect.element(animatedIcon).toHaveClass("inline-grid");

  await screen.rerender(
    <AnimatedIcon className="grid" title="Player">
      <IconPlayerPlay data-testid="play" />
    </AnimatedIcon>,
  );

  await expect.element(animatedIcon).toHaveClass("grid");
  await expect.element(animatedIcon).not.toHaveClass("inline-grid");
});

test("gives its ref to its root element", async () => {
  const ref = createRef<HTMLSpanElement>();

  const screen = await render(
    <AnimatedIcon ref={ref} title="Player">
      <IconPlayerPlay data-testid="play" />
    </AnimatedIcon>,
  );

  expect(ref.current).toBe(screen.getByTitle("Player").element());
});
