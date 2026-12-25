import { test } from "vitest";
import { userEvent } from "vitest/browser";

import { COLOR_SCHEMES, renderCard } from "../../test/screenshot";
import ColorWheelDefault from "./examples/default";

test.each(COLOR_SCHEMES)("focus ring on the thumb, in %s", async (scheme) => {
  const card = await renderCard(<ColorWheelDefault />, scheme);
  await userEvent.tab();
  await card.toMatchScreenshot(`color-wheel/default/focus-thumb-${scheme}`);
});
