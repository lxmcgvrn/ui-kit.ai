import { test } from "vitest";
import { userEvent } from "vitest/browser";

import { COLOR_SCHEMES, renderCard } from "../../test/screenshot";
import TreeSelection from "./examples/selection";

test.each(COLOR_SCHEMES)("focused row that folds, in %s", async (scheme) => {
  const card = await renderCard(<TreeSelection />, scheme);
  await userEvent.tab();
  await card.toMatchScreenshot(`tree/selection/focus-row-${scheme}`);
});
