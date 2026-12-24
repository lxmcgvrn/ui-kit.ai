import { test } from "vitest";
import { userEvent } from "vitest/browser";

import { COLOR_SCHEMES, renderCard } from "../../test/screenshot";
import DateFieldDefault from "./examples/default";

test.each(COLOR_SCHEMES)(
  "focus ring around the field, in %s",
  async (scheme) => {
    const card = await renderCard(<DateFieldDefault />, scheme);
    await userEvent.tab();
    await card.toMatchScreenshot(`date-field/default/focus-field-${scheme}`);
  },
);
