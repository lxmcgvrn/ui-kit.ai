import { test } from "vitest";
import { userEvent } from "vitest/browser";

import { COLOR_SCHEMES, renderCard } from "../../test/screenshot";
import TooltipWithKbdExample from "./examples/with-kbd";

test.each(COLOR_SCHEMES)("a key in a tooltip, in %s", async (scheme) => {
  const card = await renderCard(<TooltipWithKbdExample />, scheme);
  await userEvent.tab();
  await card.toMatchScreenshot(`tooltip/with-kbd/open-tooltip-${scheme}`);
});
