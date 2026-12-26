import { test } from "vitest";
import { page, userEvent } from "vitest/browser";

import { COLOR_SCHEMES, renderCard } from "../../test/screenshot";
import TextFieldDefault from "./examples/default";

test.each(COLOR_SCHEMES)(
  "focus ring around the field, in %s",
  async (scheme) => {
    const card = await renderCard(<TextFieldDefault />, scheme);
    await userEvent.tab();
    await card.toMatchScreenshot(`text-field/default/focus-field-${scheme}`);
  },
);

test.each(COLOR_SCHEMES)("border of a clicked field, in %s", async (scheme) => {
  const card = await renderCard(<TextFieldDefault />, scheme);
  const input = page.getByRole("textbox");
  await userEvent.click(input);
  await userEvent.unhover(input);
  await card.toMatchScreenshot(`text-field/default/clicked-field-${scheme}`);
});
