import { test } from "vitest";
import { userEvent } from "vitest/browser";

import { COLOR_SCHEMES, renderCard } from "../../test/screenshot";
import MenuDefault from "./examples/default";

test.each(COLOR_SCHEMES)("keyboard focus on an item, in %s", async (scheme) => {
  const card = await renderCard(<MenuDefault />, scheme);
  await userEvent.tab();
  await userEvent.keyboard("{Enter}");
  await card.toMatchScreenshot(`menu/default/focus-item-${scheme}`);
});
