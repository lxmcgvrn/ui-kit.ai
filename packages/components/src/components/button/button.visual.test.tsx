import { test } from "vitest";
import { page, userEvent } from "vitest/browser";

import { COLOR_SCHEMES, renderCard } from "../../test/screenshot";
import ButtonDefault from "./examples/default";

test.each(COLOR_SCHEMES)("focus ring on a button, in %s", async (scheme) => {
  const card = await renderCard(<ButtonDefault />, scheme);
  await userEvent.tab();
  await card.toMatchScreenshot(`button/default/focus-button-${scheme}`);
});

test.each(COLOR_SCHEMES)(
  "border of a hovered secondary button, in %s",
  async (scheme) => {
    const card = await renderCard(<ButtonDefault />, scheme);
    await userEvent.hover(page.getByRole("button", { name: "Secondary" }));
    await card.toMatchScreenshot(`button/default/hover-secondary-${scheme}`);
  },
);
