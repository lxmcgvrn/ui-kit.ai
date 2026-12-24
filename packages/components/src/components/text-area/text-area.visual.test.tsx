import { test } from "vitest";
import { userEvent } from "vitest/browser";

import { COLOR_SCHEMES, renderCard } from "../../test/screenshot";
import TextAreaDefault from "./examples/default";

test.each(COLOR_SCHEMES)(
  "focus ring around the field, in %s",
  async (scheme) => {
    const card = await renderCard(<TextAreaDefault />, scheme);
    await userEvent.tab();
    await card.toMatchScreenshot(`text-area/default/focus-field-${scheme}`);
  },
);
