import { test } from "vitest";
import { userEvent } from "vitest/browser";

import { COLOR_SCHEMES, renderCard } from "../../test/screenshot";
import ColorFieldDefault from "./examples/default";

test.each(COLOR_SCHEMES)(
  "focus ring around the field, in %s",
  async (scheme) => {
    const card = await renderCard(<ColorFieldDefault />, scheme);
    await userEvent.tab();
    await card.toMatchScreenshot(`color-field/default/focus-field-${scheme}`);
  },
);
