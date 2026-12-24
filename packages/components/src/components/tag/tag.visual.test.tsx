import { test } from "vitest";
import { userEvent } from "vitest/browser";

import { COLOR_SCHEMES, renderCard } from "../../test/screenshot";
import TagTagButton from "./examples/tag-button";

test.each(COLOR_SCHEMES)("focus ring on a tag, in %s", async (scheme) => {
  const card = await renderCard(<TagTagButton />, scheme);
  await userEvent.tab();
  await card.toMatchScreenshot(`tag/tag-button/focus-tag-${scheme}`);
});
