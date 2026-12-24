import { test } from "vitest";
import { userEvent } from "vitest/browser";

import { COLOR_SCHEMES, renderCard } from "../../test/screenshot";
import CheckboxFieldDefault from "./examples/default";

test.each(COLOR_SCHEMES)(
  "focus ring on the checkbox, in %s",
  async (scheme) => {
    const card = await renderCard(<CheckboxFieldDefault />, scheme);
    await userEvent.tab();
    await card.toMatchScreenshot(
      `checkbox-field/default/focus-checkbox-${scheme}`,
    );
  },
);
