import { test } from "vitest";
import { userEvent } from "vitest/browser";

import { COLOR_SCHEMES, renderCard } from "../../test/screenshot";
import ColorSwatchPickerDefault from "./examples/default";

test.each(COLOR_SCHEMES)(
  "focus ring around the picked color, in %s",
  async (scheme) => {
    const card = await renderCard(<ColorSwatchPickerDefault />, scheme);
    await userEvent.tab();
    await card.toMatchScreenshot(
      `color-swatch-picker/default/focus-color-${scheme}`,
    );
  },
);
