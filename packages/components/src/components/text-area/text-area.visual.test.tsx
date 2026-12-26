import { test } from "vitest";
import { page, userEvent } from "vitest/browser";

import { COLOR_SCHEMES, renderCard } from "../../test/screenshot";
import TextAreaDefault from "./examples/default";

test.each(COLOR_SCHEMES)(
  "focus ring around the field, in %s",
  async (scheme) => {
    const card = await renderCard(<TextAreaDefault />, scheme);
    await userEvent.tab();
    await card.toMatchScreenshot(`text-area/default/focus-field-${scheme}`);
  },
);

test.each(COLOR_SCHEMES)("border of a clicked field, in %s", async (scheme) => {
  const card = await renderCard(<TextAreaDefault />, scheme);
  const input = page.getByRole("textbox");
  await userEvent.click(input);
  await userEvent.unhover(input);
  await card.toMatchScreenshot(`text-area/default/clicked-field-${scheme}`);
});
