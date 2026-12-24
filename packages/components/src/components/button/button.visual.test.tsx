import { test } from "vitest";
import { userEvent } from "vitest/browser";

import { COLOR_SCHEMES, renderCard } from "../../test/screenshot";
import ButtonDefault from "./examples/default";

test.each(COLOR_SCHEMES)("focus ring on a button, in %s", async (scheme) => {
  const card = await renderCard(<ButtonDefault />, scheme);
  await userEvent.tab();
  await card.toMatchScreenshot(`button/default/focus-button-${scheme}`);
});
