import { test } from "vitest";
import { userEvent } from "vitest/browser";

import { COLOR_SCHEMES, renderCard } from "../../test/screenshot";
import ColorAreaDefault from "./examples/default";

test.each(COLOR_SCHEMES)("focus ring on the thumb, in %s", async (scheme) => {
  const card = await renderCard(<ColorAreaDefault />, scheme);
  await userEvent.tab();
  await card.toMatchScreenshot(`color-area/default/focus-thumb-${scheme}`);
});
