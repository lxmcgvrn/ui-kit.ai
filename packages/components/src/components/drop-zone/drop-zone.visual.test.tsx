import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";

import { COLOR_SCHEMES, renderCard } from "../../test/screenshot";
import DropZoneDefault from "./examples/default";

test.each(COLOR_SCHEMES)(
  "focus ring around the drop zone, in %s",
  async (scheme) => {
    const card = await renderCard(<DropZoneDefault />, scheme);
    await userEvent.tab();
    await card.toMatchScreenshot(`drop-zone/default/focus-zone-${scheme}`);
  },
);

test.each(COLOR_SCHEMES)("a drop zone with a file, in %s", async (scheme) => {
  const card = await renderCard(<DropZoneDefault />, scheme);
  await userEvent.upload(
    document.querySelector("input[type=file]") ??
      expect.fail("It has no file input"),
    new File(["Hello"], "notes.txt"),
  );
  await expect.element(page.getByText("notes.txt")).toBeVisible();
  await card.toMatchScreenshot(`drop-zone/default/with-file-${scheme}`);
});
