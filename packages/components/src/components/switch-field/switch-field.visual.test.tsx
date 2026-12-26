import { test } from "vitest";
import { userEvent } from "vitest/browser";

import { COLOR_SCHEMES, renderCard } from "../../test/screenshot";
import SwitchFieldDefault from "./examples/default";

test.each(COLOR_SCHEMES)("focus ring on the switch, in %s", async (scheme) => {
  const card = await renderCard(<SwitchFieldDefault />, scheme);
  await userEvent.tab();
  await card.toMatchScreenshot(`switch-field/default/focus-switch-${scheme}`);
});
