import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { render } from "vitest-browser-react";

import { Button } from "../button/button";
import { FileTrigger } from "./file-trigger";

const notes = new File(["Ship it"], "notes.txt", { type: "text/plain" });

test("opens the file picker when its button is pressed", async () => {
  const click = vi
    .spyOn(HTMLInputElement.prototype, "click")
    .mockReturnValue(undefined);
  const screen = await render(
    <FileTrigger>
      <Button>Choose a file</Button>
    </FileTrigger>,
  );

  await screen.getByRole("button", { name: "Choose a file" }).click();

  expect(click).toHaveBeenCalledOnce();
});

test("calls `onSelect` with the chosen files", async () => {
  const onSelect = vi.fn<(files: FileList | null) => void>();
  const screen = await render(
    <FileTrigger data-testid="input" onSelect={onSelect}>
      <Button>Choose a file</Button>
    </FileTrigger>,
  );

  await screen.getByTestId("input").upload(notes);

  await vi.waitFor(() =>
    expect(onSelect.mock.lastCall?.[0]?.[0]?.name).toBe("notes.txt"),
  );
});

test("limits what can be chosen", async () => {
  const screen = await render(
    <FileTrigger
      acceptedFileTypes={["image/png"]}
      allowsMultiple
      data-testid="input"
    >
      <Button>Choose pictures</Button>
    </FileTrigger>,
  );
  const input = screen.getByTestId("input");

  await expect.element(input).toHaveAttribute("accept", "image/png");
  await expect.element(input).toHaveAttribute("multiple");
});

test("gives its ref to its file input", async () => {
  const ref = createRef<HTMLInputElement>();

  const screen = await render(
    <FileTrigger data-testid="input" ref={ref}>
      <Button>Choose a file</Button>
    </FileTrigger>,
  );

  expect(ref.current).toBe(screen.getByTestId("input").element());
});
