import { test } from "vitest";
import { userEvent } from "vitest/browser";

import { COLOR_SCHEMES, renderCard } from "../../test/screenshot";
import TagGroupOnRemove from "./examples/on-remove";

test.each(COLOR_SCHEMES)("focus ring on a tag, in %s", async (scheme) => {
  const card = await renderCard(<TagGroupOnRemove />, scheme);
  await userEvent.tab();
  await card.toMatchScreenshot(`tag-group/on-remove/focus-tag-${scheme}`);
});
