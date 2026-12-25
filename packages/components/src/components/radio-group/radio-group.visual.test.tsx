import { test } from "vitest";
import { userEvent } from "vitest/browser";

import { COLOR_SCHEMES, renderCard } from "../../test/screenshot";
import RadioGroupDefault from "./examples/default";

test.each(COLOR_SCHEMES)("focus ring on the radio, in %s", async (scheme) => {
  const card = await renderCard(<RadioGroupDefault />, scheme);
  await userEvent.tab();
  await card.toMatchScreenshot(`radio-group/default/focus-radio-${scheme}`);
});
