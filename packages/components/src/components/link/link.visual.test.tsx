import { test } from "vitest";
import { userEvent } from "vitest/browser";

import { COLOR_SCHEMES, renderCard } from "../../test/screenshot";
import LinkDefault from "./examples/default";

test.each(COLOR_SCHEMES)("focus ring on a link, in %s", async (scheme) => {
  const card = await renderCard(<LinkDefault />, scheme);
  await userEvent.tab();
  await card.toMatchScreenshot(`link/default/focus-link-${scheme}`);
});
