import { test } from "vitest";
import { userEvent } from "vitest/browser";

import { COLOR_SCHEMES, renderCard } from "../../test/screenshot";
import DateRangePickerDefault from "./examples/default";

test.each(COLOR_SCHEMES)(
  "focus ring around the field, in %s",
  async (scheme) => {
    const card = await renderCard(<DateRangePickerDefault />, scheme);
    await userEvent.tab();
    await card.toMatchScreenshot(
      `date-range-picker/default/focus-field-${scheme}`,
    );
  },
);
