import { test } from "vitest";
import { userEvent } from "vitest/browser";

import { COLOR_SCHEMES, renderCard } from "../../test/screenshot";
import GridListDefault from "./examples/default";
import GridListSelection from "./examples/selection";

test.each(COLOR_SCHEMES)("focused row with a button, in %s", async (scheme) => {
  const card = await renderCard(<GridListDefault />, scheme);
  await userEvent.tab();
  await card.toMatchScreenshot(`grid-list/default/focus-row-${scheme}`);
});

test.each(COLOR_SCHEMES)(
  "focused row with a checkbox, in %s",
  async (scheme) => {
    const card = await renderCard(<GridListSelection />, scheme);
    await userEvent.tab();
    await card.toMatchScreenshot(`grid-list/selection/focus-row-${scheme}`);
  },
);
