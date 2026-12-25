import { test } from "vitest";
import { userEvent } from "vitest/browser";

import { COLOR_SCHEMES, renderCard } from "../../test/screenshot";
import ToggleButtonGroupDefault from "./examples/default";

test.each(COLOR_SCHEMES)(
  "focus ring over the next buttons, in %s",
  async (scheme) => {
    const card = await renderCard(<ToggleButtonGroupDefault />, scheme);
    await userEvent.tab();
    await card.toMatchScreenshot(
      `toggle-button-group/default/focus-button-${scheme}`,
    );
  },
);
